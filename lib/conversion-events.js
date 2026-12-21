/**
 * Conversion counter for the marketing site.
 *
 * Why it lives here: the site's host does not record custom events on its free
 * plan, and the business rule is no new vendor and no recurring cost. This
 * Worker and its D1 database already exist.
 *
 * What it stores: COUNTS. One row per (day, event, language, channel, path,
 * place) with a number that goes up. The table holds no visitor id, no IP
 * address, no cookie, no user agent, no referrer URL, no free text. Every field
 * is checked against a fixed list or a strict pattern before it is used, so the
 * table cannot be made to hold anything else.
 *
 * The one place an address appears is the shared `rate_limit` table, which every
 * route here already uses: a short-lived row per request, purged after a day,
 * never joined to a count.
 *
 * What it is NOT: the count of completed bookings. That comes from the
 * `bookings` table (one row per created calendar event). `booking_submitted`
 * here means a visitor sent a complete form; it may fail, be retried or be
 * refused. Never report it as bookings.
 */
import { checkRateLimit, clientKey } from "./rate-limit-d1.js";

export const EVENTS = [
  "cta_click", // a link to the booking page was followed
  "booking_view", // the booking page was opened
  "booking_started", // a date was chosen in the wizard
  "booking_submitted", // a complete form was sent to be booked (not a completed booking)
  "whatsapp_intent", // the "book on WhatsApp" link was followed
  "corporate_guide", // the corporate guide was requested: a download, not an inquiry
  "contact_sent", // the contact form was accepted by the server
];
export const LANGS = ["en", "es"];
export const CHANNELS = ["direct", "search", "social", "referral", "campaign", "internal", "test"];
export const PLACES = ["header", "hero", "body", "pricing", "closing", "footer", "page"];

const PATH_RE = /^\/(en|es)(\/[a-z0-9-]{1,120}){0,5}\/$/;
// Only the live site counts. A local build or another site gets the same 204 and adds nothing.
const SITE_ORIGINS = ["https://www.nyenglishteacher.com", "https://nyenglishteacher.com"];
const BOT_RE =
  /bot|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|monitor|curl|wget|python|node-fetch/i;
const MAX_BODY = 400;
const MAX_PER_HOUR = 120; // per client address
const MAX_PER_DAY = 3000; // everyone together; the site had 912 page views in a week (2026-12-21)

// Keyed by the database object, so a second database (tests, a rebound binding) gets its table.
const schemaReady = new WeakSet();
async function ensureSchema(db) {
  if (schemaReady.has(db)) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS conversion_events (
        day TEXT NOT NULL,
        event TEXT NOT NULL,
        lang TEXT NOT NULL,
        channel TEXT NOT NULL,
        path TEXT NOT NULL,
        place TEXT NOT NULL,
        count INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (day, event, lang, channel, path, place)
      )`,
    )
    .run();
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS conversion_totals (day TEXT PRIMARY KEY, count INTEGER NOT NULL)`,
    )
    .run();
  schemaReady.add(db);
}

/** The calendar day in the business's time zone, as YYYY-MM-DD. */
export function dayIn(timeZone, now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}`;
}

/**
 * Checks a request body. Returns the clean event, or null when anything is off.
 * Nothing from the body is stored unless it passes here.
 */
export function parseEvent(raw) {
  if (typeof raw !== "string" || raw.length === 0 || raw.length > MAX_BODY) return null;
  let b;
  try {
    b = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!b || typeof b !== "object" || Array.isArray(b)) return null;
  const { e, l, c, p, w } = b;
  if (!EVENTS.includes(e) || !LANGS.includes(l) || !CHANNELS.includes(c)) return null;
  if (typeof p !== "string" || !PATH_RE.test(p) || !p.startsWith(`/${l}/`)) return null;
  const place = w === undefined ? "page" : w;
  if (!PLACES.includes(place)) return null;
  return { event: e, lang: l, channel: c, path: p, place };
}

// Once a limit is hit, this isolate stops asking the database about it, so a flood
// costs booking nothing. The database stays the authority on both limits.
const quietUntil = new Map(); // "day" or a client key -> time in ms
const MAX_REMEMBERED = 500;
const isQuiet = (key) => (quietUntil.get(key) || 0) > Date.now();
function quiet(key, ms) {
  if (quietUntil.size >= MAX_REMEMBERED) quietUntil.clear();
  quietUntil.set(key, Date.now() + ms);
}

/**
 * POST /event. Always answers 204 with no body, whether or not the event was
 * counted, so the endpoint tells a caller nothing and a page never waits on it.
 *
 * Off switch: set CONVERSION_TRACKING to "off" on the Worker. Booking is untouched.
 */
export async function handleConversionEvent(request, env, { clientIp, respond }) {
  const done = () => respond(204);
  try {
    if (!env.DB || env.CONVERSION_TRACKING === "off") return done();
    if (!SITE_ORIGINS.includes(request.headers.get("origin") || "")) return done();
    if (BOT_RE.test(request.headers.get("user-agent") || "")) return done();
    const client = `ev:${clientKey(clientIp)}`;
    if (isQuiet("day") || isQuiet(client)) return done();
    const event = parseEvent(await request.text());
    if (!event) return done();

    const limit = await checkRateLimit(env.DB, client, MAX_PER_HOUR, 3600000);
    if (!limit.allowed) {
      quiet(client, Math.min(limit.resetIn, 3600) * 1000);
      return done();
    }

    await ensureSchema(env.DB);
    const day = dayIn(env.TIMEZONE || "America/Mexico_City");
    // One statement, so requests arriving together cannot pass the ceiling: no row
    // comes back once the day's total has reached it.
    const room = await env.DB.prepare(
      `INSERT INTO conversion_totals (day, count) VALUES (?, 1)
       ON CONFLICT (day) DO UPDATE SET count = count + 1 WHERE count < ?
       RETURNING count`,
    )
      .bind(day, MAX_PER_DAY)
      .first();
    if (!room) {
      quiet("day", 10 * 60000);
      return done();
    }
    await env.DB.prepare(
      `INSERT INTO conversion_events (day, event, lang, channel, path, place, count)
       VALUES (?, ?, ?, ?, ?, ?, 1)
       ON CONFLICT (day, event, lang, channel, path, place) DO UPDATE SET count = count + 1`,
    )
      .bind(day, event.event, event.lang, event.channel, event.path, event.place)
      .run();
  } catch (err) {
    // Measurement must never break the service or surface an error to a visitor.
    console.error(`conversion event not counted: ${err?.message || err}`);
  }
  return done();
}
