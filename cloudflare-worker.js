/**
 * NY English Teacher – Cloudflare Worker v3.2
 *
 * NEW IN V3.2:
 * - Include user notes/comments in calendar event description
 *
 * V3.1:
 * - Rate limiting on booking endpoint
 * - OAuth token caching (1 hour TTL)
 * - Slots caching (5 minute TTL)
 * - Secured debug endpoint
 *
 * NEW IN V3:
 * - Split business hours (morning + afternoon blocks)
 * - Saturday support with custom hours
 * - Sunday automatically blocked
 *
 * Endpoints:
 *   GET  /slots/:date?lang=en|es
 *   POST /book           { name, email, date: 'YYYY-MM-DD', time: 'HH:MM', lang? }
 *   POST /contact        { name, email, message, lang? }
 *
 * Environment Variables:
 *   Required:
 *     GOOGLE_CLIENT_ID
 *     GOOGLE_CLIENT_SECRET
 *     GOOGLE_REFRESH_TOKEN
 *     CALENDAR_ID                  (work calendar — bookings are created here)
 *     PERSONAL_CALENDAR_ID         (personal calendar — checked for busy times to prevent conflicts)
 *
 *   Optional:
 *     WEEKDAY_MORNING_HOURS     (default: 09:00-14:00)
 *     WEEKDAY_AFTERNOON_HOURS   (default: 16:00-20:00)
 *     SATURDAY_HOURS            (default: 09:00-13:00)
 *     ALLOWED_ORIGINS           (comma-separated)
 *     TIMEZONE                  (default: America/Mexico_City)
 *     CONTACT_WEBHOOK_URL       (optional)
 *     DEBUG_ENABLED             (set to "true" to enable /debug endpoint)
 *     DEBUG_KEY                 (optional auth key for /debug)
 *     RATE_LIMIT_MAX            (default: 5 bookings per window)
 *     RATE_LIMIT_WINDOW_MS      (default: 3600000 = 1 hour)
 */

/* ------------------------ Rate Limiting ------------------------ */

// D1-backed and shared across isolates. The Map that used to live here counted
// per-isolate, so "5 bookings per hour" was really 5 per isolate with the count
// resetting on every cold start. See lib/rate-limit-d1.js.
import {
  checkRateLimit,
  checkRateLimitEnforcement,
  clientKey,
} from "./lib/rate-limit-d1.js";

// Day-before "please confirm" email plus the /confirm and /cancel pages it
// links to. Shared verbatim with cushlabs/workers/lib/booking-confirm.js.
import {
  handleConfirmationRoutes,
  recordBooking,
  sendDailySummary,
  sendDueConfirmations,
} from "./lib/booking-confirm.js";

// Conversion counter for the marketing site: counts only, nothing about a person.
import { handleConversionEvent } from "./lib/conversion-events.js";

// Client address, best header first. Kept here because three surfaces need it.
function clientIpOf(request) {
  return (
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/**
 * True when the request arrived over the `NYE_BOOKING` service binding from
 * cushlabs-whatsapp (the WhatsApp booking Flow). A service-binding fetch can use
 * any hostname and nothing on the public internet can reach this Worker as
 * "booking", so the hostname is a safe internal marker — the same convention
 * cushlabs/workers/booking-worker.js uses for its demo bot.
 */
function isInternalCall(url) {
  return url.hostname === "booking";
}

/* ------------------------ Token Cache ------------------------ */

// Cached access token (persists within worker isolate)
let cachedToken = null;
let tokenExpiresAt = 0;

/* ------------------------ Slots Cache ------------------------ */

// Cached slots (5 minute TTL)
const slotsCache = new Map();
const SLOTS_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function getCachedSlots(dateStr) {
  const cached = slotsCache.get(dateStr);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }
  // Clean up expired entry
  if (cached) slotsCache.delete(dateStr);
  return null;
}

function setCachedSlots(dateStr, data) {
  // Limit cache size to prevent memory issues
  if (slotsCache.size > 30) {
    // Remove oldest entries
    const oldest = Array.from(slotsCache.entries())
      .sort((a, b) => a[1].expiresAt - b[1].expiresAt)
      .slice(0, 10);
    oldest.forEach(([key]) => slotsCache.delete(key));
  }
  slotsCache.set(dateStr, { data, expiresAt: Date.now() + SLOTS_CACHE_TTL });
}

export default {
  // Cron trigger (every 30 min): send the day-before confirmation emails.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      Promise.all([
        sendDueConfirmations(env).then((r) =>
          console.log(`confirmations: ${JSON.stringify(r)}`),
        ),
        sendDailySummary(env).then((r) =>
          console.log(`daily summary: ${JSON.stringify(r)}`),
        ),
      ]),
    );
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const lang = getLang(url, request);
    const tz = env.TIMEZONE || "America/Mexico_City";

    // CORS preflight
    if (request.method === "OPTIONS") return corsPreflight(request, env);

    try {
      const confirmation = await handleConfirmationRoutes(
        request,
        env,
        url,
        path,
        {
          getAccessToken,
          calendarId: env.GOOGLE_CALENDAR_ID || env.CALENDAR_ID,
        },
      );
      if (confirmation) return confirmation;

      // Health check
      if (request.method === "GET" && path === "/") {
        // Reports whether the limiter is ENFORCING, not merely reachable. The
        // limiter this replaced failed silently — a counter that counts nothing
        // looks identical from outside to one that works — so this returns 503
        // when enforcement cannot be proven.
        const rateLimit = await checkRateLimitEnforcement(env.DB);
        return json(
          {
            ok: rateLimit.ok,
            service: "NY English Teacher API v3",
            endpoints: ["/slots/:date", "/book", "/contact", "/debug"],
            features: ["split-hours", "saturday-support"],
            rateLimit,
          },
          rateLimit.ok ? 200 : 503,
          request,
          env,
        );
      }

      // Debug endpoint - verify environment variables
      // SECURED: Requires DEBUG_ENABLED=true and optional DEBUG_KEY for authentication
      if (request.method === "GET" && path === "/debug") {
        // Only allow debug endpoint if explicitly enabled
        if (env.DEBUG_ENABLED !== "true") {
          return json(
            { ok: false, error: "Debug endpoint is disabled" },
            404,
            request,
            env,
          );
        }

        // If DEBUG_KEY is set, require it in the request header
        if (env.DEBUG_KEY) {
          const providedKey = request.headers.get("X-Debug-Key");
          if (providedKey !== env.DEBUG_KEY) {
            return json(
              { ok: false, error: "Unauthorized" },
              401,
              request,
              env,
            );
          }
        }

        return json(
          {
            ok: true,
            env_check: {
              has_google_client_id: !!env.GOOGLE_CLIENT_ID,
              has_google_client_secret: !!env.GOOGLE_CLIENT_SECRET,
              has_google_refresh_token: !!env.GOOGLE_REFRESH_TOKEN,
              has_calendar_id: !!(env.CALENDAR_ID || env.GOOGLE_CALENDAR_ID),
              // Removed: No longer exposing partial calendar ID
              timezone: env.TIMEZONE || "America/Mexico_City (default)",
              weekday_morning:
                env.WEEKDAY_MORNING_HOURS || "09:00-14:00 (default)",
              weekday_afternoon:
                env.WEEKDAY_AFTERNOON_HOURS || "16:00-20:00 (default)",
              saturday_hours: env.SATURDAY_HOURS || "09:00-13:00 (default)",
              allowed_origins: env.ALLOWED_ORIGINS ? "(configured)" : "* (default)",
            },
          },
          200,
          request,
          env,
        );
      }

      // Slots: GET /slots/2025-10-15 (with caching)
      if (request.method === "GET" && path.startsWith("/slots/")) {
        const dateStr = path.split("/slots/")[1];
        const skipCache = url.searchParams.get("nocache") === "1";

        // Check cache first (unless explicitly bypassed)
        if (!skipCache) {
          const cachedResult = getCachedSlots(dateStr);
          if (cachedResult) {
            // If debug=1 in query, return debug info with cache indicator
            if (url.searchParams.get("debug") === "1") {
              return json({ ok: true, ...cachedResult, cached: true }, 200, request, env);
            }
            return json({ ok: true, slots: cachedResult.slots, cached: true }, 200, request, env);
          }
        }

        // Only a cache MISS reaches Google, so only a miss is limited. A cached
        // response costs nothing and must not consume budget, or a student
        // clicking through dates on the booking widget would be punished for
        // ordinary use. This is also what stops ?nocache=1 being a free
        // passthrough to the Calendar API.
        const slotsCheck = await checkRateLimit(
          env.DB,
          `slots:${clientKey(clientIpOf(request))}`,
          parseInt(env.SLOTS_RATE_LIMIT_MAX || "60"),
          3600000,
        );
        if (!slotsCheck.allowed) {
          return json(
            {
              ok: false,
              error: t(lang, "rate_limited"),
              retryAfter: slotsCheck.resetIn,
            },
            429,
            request,
            env,
          );
        }

        // Fetch fresh data
        const result = await getAvailableSlots(dateStr, env, tz);

        // Cache the result
        setCachedSlots(dateStr, result);

        // If debug=1 in query, return debug info
        if (url.searchParams.get("debug") === "1") {
          return json({ ok: true, ...result, cached: false }, 200, request, env);
        }
        return json({ ok: true, slots: result.slots, cached: false }, 200, request, env);
      }

      // Conversion counter: counts only, nothing about a person. See lib/conversion-events.js.
      if (request.method === "POST" && path === "/event") {
        return handleConversionEvent(request, env, {
          clientIp: clientIpOf(request),
          respond: (status) => new Response(null, { status, headers: corsHeaders(request, env) }),
        });
      }

      // Book: POST /book (with rate limiting)
      if (request.method === "POST" && path === "/book") {
        // Rate limiting configuration
        const maxRequests = parseInt(env.RATE_LIMIT_MAX || "5");
        const windowMs = parseInt(env.RATE_LIMIT_WINDOW_MS || "3600000"); // 1 hour

        // WhatsApp bookings all arrive from one internal caller, so an IP bucket
        // would let five strangers lock everyone else out for an hour. Key them
        // by the booker's phone instead.
        const internal = isInternalCall(url);
        const payload = await safeJson(request);
        const rateKey = internal
          ? `book:wa:${clientKey(String(payload?.phone || "unknown"))}`
          : `book:${clientKey(clientIpOf(request))}`;
        const rateCheck = await checkRateLimit(env.DB, rateKey, maxRequests, windowMs);
        if (!rateCheck.allowed) {
          return json(
            {
              ok: false,
              error: t(lang, "rate_limited"),
              retryAfter: rateCheck.resetIn,
            },
            429,
            request,
            env,
          );
        }

        // Re-check the slot against the calendar right now. The slot list is
        // cached for 5 minutes and a WhatsApp booker may sit on the time screen
        // for a while, so without this two people could take the same opening.
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(payload?.date))) {
          const fresh = await getAvailableSlots(payload.date, env, tz);
          if (!fresh.slots.includes(payload?.time)) {
            slotsCache.delete(payload.date);
            // The time may be busy because this same visitor's earlier attempt went
            // through and the reply never reached them. That is their booking, not
            // someone else's: say so instead of sending them to book a second one.
            const { event: mine } = await findBookingByRef(payload?.ref, env);
            if (mine) return existingBooking(mine, payload, env, lang, request);
            return json(
              { ok: false, code: "slot_taken", error: t(lang, "slot_taken") },
              409,
              request,
              env,
            );
          }
        }

        // Look for an earlier attempt before booking: Google does not promise to
        // notice a repeated id every time, so its 409 is only the second line of defence.
        const earlier = await findBookingByRef(payload?.ref, env);
        if (earlier.event) return existingBooking(earlier.event, payload, env, lang, request);
        let created;
        try {
          if (earlier.spent) throw Object.assign(new Error("booking reference used up"), { status: 409 });
          created = await createBooking(
            { ...payload, eventId: earlier.id, viaWhatsApp: internal },
            env,
            tz,
            lang,
          );
        } catch (err) {
          // 409 = Google already has an event with this id.
          if (err?.status !== 409 || !eventIdFor(payload?.ref)) throw err;
          const { event: mine } = await findBookingByRef(payload.ref, env);
          if (mine) return existingBooking(mine, payload, env, lang, request);
          // The id is taken but no live event can be read. That does not prove a
          // cancellation, so never book again here: the form tells the visitor to
          // check their email and offers WhatsApp.
          console.error("booking uncertain: event id refused, no live event found");
          return json(
            { ok: false, code: "booking_uncertain", error: "Booking could not be confirmed" },
            503,
            request,
            env,
          );
        }
        const { startsAt, ...result } = created;
        slotsCache.delete(payload.date);
        await recordBooking(env, {
          eventId: result.eventId,
          startsAt,
          name: sanitizeInput(payload.name),
          email: sanitizeInput(payload.email).toLowerCase(),
          lang,
          meetLink: result.meetLink,
          phone: sanitizeInput(payload.phone || ""),
          whatsappOptIn: payload.whatsappOptIn === true,
        });
        return json(
          { ok: true, ...result, message: t(lang, "book_success") },
          200,
          request,
          env,
        );
      }

      // Contact: POST /contact
      if (request.method === "POST" && path === "/contact") {
        // This sends an email and had no limit at all — an open relay for
        // anyone who found the URL. Tighter than booking on purpose: a real
        // person sends one message, not five, and the cost of abuse here is
        // Robert's inbox plus whatever the mail provider does about it.
        const contactCheck = await checkRateLimit(
          env.DB,
          `contact:${clientKey(clientIpOf(request))}`,
          parseInt(env.CONTACT_RATE_LIMIT_MAX || "3"),
          3600000,
        );
        if (!contactCheck.allowed) {
          return json(
            {
              ok: false,
              error: t(lang, "rate_limited"),
              retryAfter: contactCheck.resetIn,
            },
            429,
            request,
            env,
          );
        }

        const payload = await safeJson(request);
        await handleContact(payload, env, lang);
        return json(
          { ok: true, message: t(lang, "contact_success") },
          200,
          request,
          env,
        );
      }

      return json({ ok: false, error: "Not found" }, 404, request, env);
    } catch (err) {
      console.error("Worker error:", err);
      return json(
        { ok: false, error: err?.message || String(err) },
        500,
        request,
        env,
      );
    }
  },
};

/* ------------------------ Core Handlers ------------------------ */

async function getAvailableSlots(dateStr, env, timeZone) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr))
    throw new Error("Invalid date format. Use YYYY-MM-DD");

  const d = new Date(`${dateStr}T00:00:00`);
  const dow = d.getUTCDay();

  // Sunday (0) is blocked - return consistent object structure
  if (dow === 0) return { slots: [], debug: { reason: "Sunday is blocked" } };

  // Get the appropriate hours based on day of week
  let timeBlocks = [];

  if (dow === 6) {
    // Saturday
    const satHours = env.SATURDAY_HOURS || "09:00-13:00";
    timeBlocks = [satHours];
  } else {
    // Monday-Friday (weekdays)
    const morningHours = env.WEEKDAY_MORNING_HOURS || "09:00-14:00";
    const afternoonHours = env.WEEKDAY_AFTERNOON_HOURS || "16:00-20:00";
    timeBlocks = [morningHours, afternoonHours];
  }

  const accessToken = await getAccessToken(env);

  // Get the earliest start and latest end for freeBusy query
  const allTimes = timeBlocks.flatMap((block) => block.split("-"));
  const earliestStart = allTimes[0];
  const latestEnd = allTimes[allTimes.length - 1];

  const timeMin = toISO(dateStr, earliestStart, timeZone);
  const timeMax = toISO(dateStr, latestEnd, timeZone);

  // Fetch busy times from BOTH calendars to avoid double-bookings:
  //   GOOGLE_CALENDAR_ID = rcushmaniii@gmail.com (bookings created here)
  //   PERSONAL_CALENDAR_ID = shared work calendar (checked for conflicts only)
  const personalCalendar = env.PERSONAL_CALENDAR_ID || env.GOOGLE_CALENDAR_ID || env.CALENDAR_ID;
  const workCalendar = env.GOOGLE_CALENDAR_ID || env.CALENDAR_ID;

  const freeBusy = await fetchJSON(
    "https://www.googleapis.com/calendar/v3/freeBusy",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeMin,
        timeMax,
        items: [{ id: personalCalendar }, { id: workCalendar }],
      }),
    },
  );

  // Combine busy times from both calendars
  const personalBusy = freeBusy?.calendars?.[personalCalendar]?.busy || [];
  const workBusy = freeBusy?.calendars?.[workCalendar]?.busy || [];
  const allBusy = [...personalBusy, ...workBusy];

  const busy = allBusy.map((b) => ({
    start: new Date(b.start),
    end: new Date(b.end),
  }));

  // Generate slots for each time block
  const allSlots = [];
  for (const block of timeBlocks) {
    const [startTime, endTime] = block.split("-");
    const blockSlots = generateSlots(startTime, endTime, 30); // 30-min slots
    allSlots.push(...blockSlots);
  }

  // Get current time in the target timezone
  const nowUTC = new Date();
  // Add 3.5 hour buffer for preparation time (210 minutes)
  const minBookingTime = new Date(nowUTC.getTime() + 210 * 60 * 1000);

  // Filter out busy slots AND past slots (with 3.5 hour buffer)
  // Convert local time slots to UTC for comparison with busy times
  const availableSlots = allSlots.filter((time) => {
    // Parse time in Mexico City timezone (UTC-6) and convert to UTC
    const [h, m] = time.split(":").map(Number);
    // Create ISO string with explicit timezone offset for Mexico City (UTC-6)
    // When it's 16:00 in Mexico City, it's 22:00 UTC (16 + 6)
    const slotStart = new Date(`${dateStr}T${pad(h)}:${pad(m)}:00-06:00`);
    const slotEnd = new Date(slotStart.getTime() + 30 * 60 * 1000);

    // Filter out slots that are less than 3.5 hours from now
    if (slotStart < minBookingTime) return false;

    // Filter out slots that overlap with busy times
    return !busy.some((b) => overlaps(slotStart, slotEnd, b.start, b.end));
  });

  return {
    slots: availableSlots,
    debug: {
      personalBusy,
      workBusy,
      allBusy,
      busyParsed: busy.map((b) => ({
        start: b.start.toISOString(),
        end: b.end.toISOString(),
      })),
    },
  };
}

/**
 * Sanitize user input to prevent injection attacks
 * Removes potentially dangerous characters while preserving readability
 */
function sanitizeInput(str) {
  if (!str || typeof str !== "string") return "";
  return str
    .trim()
    .slice(0, 200) // Limit length
    .replace(/[<>]/g, "") // Remove HTML brackets
    .replace(/[\x00-\x1F\x7F]/g, ""); // Remove control characters
}

/**
 * A visitor's one-time booking reference as a Google Calendar event id, or null.
 * Google refuses a second event with the same id, which is what makes a retry safe
 * even when two requests arrive together. Ids allow only a-v and 0-9.
 */
function eventIdFor(ref) {
  return typeof ref === "string" && /^[0-9a-f]{32}$/.test(ref) ? `book${ref}` : null;
}

/**
 * What earlier attempts with this reference left on the calendar.
 *   event  the live appointment, or null
 *   id     the event id a new appointment must use (null without a valid reference)
 *   spent  true when both ids belong to cancelled appointments
 * A cancelled event's id cannot be used again, so booking after a cancellation moves
 * to a second id made from the same reference. That keeps the new booking as safe to
 * retry as the first. Only an event Google reports as cancelled counts as cancelled.
 */
async function findBookingByRef(ref, env) {
  const first = eventIdFor(ref);
  if (!first) return { event: null, id: null };
  const calendarId = env.GOOGLE_CALENDAR_ID || env.CALENDAR_ID;
  for (const id of [first, `${first}r`]) {
    let event;
    try {
      event = await fetchJSON(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events/${id}`,
        { headers: { Authorization: `Bearer ${await getAccessToken(env)}` } },
      );
    } catch (err) {
      if (err?.status === 404 || err?.status === 410) return { event: null, id };
      throw err;
    }
    if (event?.status !== "cancelled") return { event, id };
  }
  return { event: null, id: null, spent: true };
}

/** Answer a repeated attempt with the appointment that already exists. */
async function existingBooking(event, payload, env, lang, request) {
  const startsAt = event.start?.dateTime;
  const meetLink = event.hangoutLink || null;
  // The first attempt normally wrote the reminder record. If it died before that,
  // write it now; the age check leaves a first attempt still in flight to do its own.
  try {
    const row = await env.DB?.prepare("SELECT 1 AS found FROM bookings WHERE event_id = ?").bind(event.id).first();
    if (!row && Date.now() - Date.parse(event.created) > 60000) {
      await recordBooking(env, {
        eventId: event.id,
        startsAt,
        name: sanitizeInput(payload.name),
        email: sanitizeInput(payload.email).toLowerCase(),
        lang,
        meetLink,
        phone: sanitizeInput(payload.phone || ""),
        whatsappOptIn: payload.whatsappOptIn === true,
      });
    }
  } catch (err) {
    console.error(`booking record check failed: ${err?.message || err}`);
  }
  // Mexico City is UTC-6 all year; the page wants its wall-clock date and time.
  const local = new Date(Date.parse(startsAt) - 6 * 3600000).toISOString();
  return json(
    {
      ok: true,
      existing: true,
      eventId: event.id,
      meetLink,
      date: local.slice(0, 10),
      time: local.slice(11, 16),
      message: t(lang, "book_success"),
    },
    200,
    request,
    env,
  );
}

async function createBooking(data, env, timeZone, lang) {
  const { name: rawName, email: rawEmail, date, time, notes: rawNotes, viaWhatsApp } = data || {};
  // Email is optional only for WhatsApp bookings: the person is already reachable
  // on WhatsApp, and the Meet link and reminders go there. The web form keeps it
  // required — without it a web booker has no way to receive the invite.
  if (!rawName || (!rawEmail && !viaWhatsApp) || !date || !time)
    throw new Error(t(lang, "missing_fields"));

  // Sanitize user inputs
  const name = sanitizeInput(rawName);
  const email = sanitizeInput(rawEmail || "").toLowerCase();
  const notes = rawNotes ? sanitizeInput(rawNotes) : "";
  const phone = sanitizeInput(data?.phone || "");

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (email && !emailRegex.test(email)) {
    throw new Error(lang === "es" ? "Email inválido" : "Invalid email");
  }

  // Validate date format (YYYY-MM-DD)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(lang === "es" ? "Fecha inválida" : "Invalid date");
  }

  // Validate time format (HH:MM)
  if (!/^\d{2}:\d{2}$/.test(time)) {
    throw new Error(lang === "es" ? "Hora inválida" : "Invalid time");
  }

  const accessToken = await getAccessToken(env);

  // For event creation, use simple datetime strings with timezone field
  const startDateTime = `${date}T${time}:00`;
  const [h, m] = time.split(":").map(Number);
  const endMinutes = h * 60 + m + 30;
  const endH = Math.floor(endMinutes / 60);
  const endM = endMinutes % 60;
  const endTime = `${String(endH).padStart(2, "0")}:${String(endM).padStart(2, "0")}`;
  const endDateTime = `${date}T${endTime}:00`;

  // This worker backs nyenglishteacher.com bookings only. The invitee sees this
  // title in their own invite email, so it must read NY English, never CushLabs.
  const summary =
    lang === "es" ? `Consulta NY English: ${name}` : `NY English Consultation: ${name}`;
  const notesLine = notes
    ? lang === "es"
      ? `\nNotas: ${notes}`
      : `\nNotes: ${notes}`
    : "";
  const via = viaWhatsApp ? (lang === "es" ? "\nReservado por WhatsApp" : "\nBooked via WhatsApp") : "";
  const emailLine = email ? `\nEmail: ${email}` : "";
  const phoneLine = phone ? (lang === "es" ? `\nTeléfono: ${phone}` : `\nPhone: ${phone}`) : "";
  const description =
    lang === "es"
      ? `Consulta gratuita de inglés de negocios${via}\nNombre: ${name}${emailLine}${phoneLine}${notesLine}`
      : `Free business English consultation${via}\nName: ${name}${emailLine}${phoneLine}${notesLine}`;

  const calendarId = env.GOOGLE_CALENDAR_ID || env.CALENDAR_ID;
  const resp = await fetchJSON(
    `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events?conferenceDataVersion=1&sendUpdates=all`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...(data?.eventId ? { id: data.eventId } : {}),
        summary,
        description,
        start: { dateTime: startDateTime, timeZone },
        end: { dateTime: endDateTime, timeZone },
        attendees: email ? [{ email }] : [],
        conferenceData: {
          createRequest: {
            requestId: `booking-${Date.now()}-${Math.random().toString(36).substring(7)}`,
            conferenceSolutionKey: { type: "hangoutsMeet" },
          },
        },
        reminders: {
          useDefault: false,
          overrides: [
            { method: "email", minutes: 24 * 60 },
            { method: "email", minutes: 60 },
          ],
        },
      }),
    },
  );

  const meetLink =
    resp.hangoutLink ||
    resp?.conferenceData?.entryPoints?.find((p) => p?.uri)?.uri ||
    null;

  return { eventId: resp.id, meetLink, startsAt: resp.start?.dateTime };
}

async function handleContact(data, env, lang) {
  const { name, email, message } = data || {};
  if (!name || !email || !message) throw new Error(t(lang, "contact_missing"));

  if (env.CONTACT_WEBHOOK_URL) {
    await fetch(env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, ts: Date.now() }),
    });
  } else {
    // No webhook configured - contact form submission not forwarded
    // Set CONTACT_WEBHOOK_URL env var to enable forwarding
    console.warn("CONTACT_WEBHOOK_URL not configured - contact submission not forwarded");
  }
}

/* ------------------------ Google OAuth (with caching) ------------------------ */

async function getAccessToken(env) {
  // Check if we have a valid cached token (with 5 minute buffer before expiry)
  const now = Date.now();
  if (cachedToken && tokenExpiresAt > now + 300000) {
    return cachedToken;
  }

  // Refresh the token
  const body = `client_id=${encodeURIComponent(env.GOOGLE_CLIENT_ID)}&client_secret=${encodeURIComponent(env.GOOGLE_CLIENT_SECRET)}&refresh_token=${encodeURIComponent(env.GOOGLE_REFRESH_TOKEN)}&grant_type=refresh_token`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) throw new Error(`OAuth error: ${await res.text()}`);
  const tokenData = await res.json();
  if (!tokenData?.access_token)
    throw new Error("No access_token returned by Google");

  // Cache the token (Google tokens typically expire in 1 hour = 3600 seconds)
  cachedToken = tokenData.access_token;
  const expiresIn = tokenData.expires_in || 3600;
  tokenExpiresAt = now + expiresIn * 1000;

  return cachedToken;
}

/* ------------------------ Helpers ------------------------ */

function getLang(url, request) {
  const forced = url.searchParams.get("lang");
  if (forced) return forced.toLowerCase() === "es" ? "es" : "en";
  const header = request.headers.get("accept-language") || "";
  return header.toLowerCase().startsWith("es") ? "es" : "en";
}

function t(lang, key) {
  const dict = {
    book_success: {
      en: "Your consultation is confirmed.",
      es: "Tu consulta ha sido confirmada.",
    },
    contact_success: {
      en: "Thanks! Your message has been sent.",
      es: "¡Gracias! Tu mensaje fue enviado.",
    },
    missing_fields: {
      en: "Missing required fields: name, email, date, time",
      es: "Faltan campos obligatorios: nombre, email, fecha, hora",
    },
    contact_missing: {
      en: "Missing required fields: name, email, message",
      es: "Faltan campos obligatorios: nombre, email, mensaje",
    },
    slot_taken: {
      en: "Someone just booked that time. Please pick another.",
      es: "Alguien acaba de reservar ese horario. Elige otro, por favor.",
    },
    rate_limited: {
      en: "Too many booking requests. Please try again later.",
      es: "Demasiadas solicitudes de reserva. Por favor, inténtalo más tarde.",
    },
  };
  return dict[key]?.[lang] || dict[key]?.en || key;
}

function toISO(dateStr, hhmm, timeZone) {
  const [h, m] = hhmm.split(":").map(Number);
  // For Mexico City: Create date in local time, then format as ISO
  // Mexico City is typically UTC-6 (CST) or UTC-5 (CDT during DST)
  // Using -06:00 as Mexico doesn't observe DST as of 2022
  const date = new Date(`${dateStr}T${pad(h)}:${pad(m)}:00-06:00`);
  return date.toISOString();
}

function generateSlots(startHHMM, endHHMM, stepMin = 30) {
  const out = [];
  let [h, m] = startHHMM.split(":").map(Number);
  const [eh, em] = endHHMM.split(":").map(Number);

  while (h < eh || (h === eh && m < em)) {
    // Last slot must end before or at close time
    if (h === eh && m > em - stepMin) break;
    out.push(`${pad(h)}:${pad(m)}`);
    m += stepMin;
    if (m >= 60) {
      h += 1;
      m -= 60;
    }
  }
  return out;
}

function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

async function fetchJSON(url, init) {
  const res = await fetch(url, init);
  if (!res.ok)
    throw Object.assign(new Error(`${url} → ${res.status} ${await res.text()}`), { status: res.status });
  return await res.json();
}

async function safeJson(request) {
  const text = await request.text();
  try {
    return JSON.parse(text || "{}");
  } catch {
    throw new Error("Invalid JSON body");
  }
}

function pad(n) {
  return String(n).padStart(2, "0");
}

/* ------------------------ CORS ------------------------ */

function corsHeaders(request, env) {
  const origin = request.headers.get("origin") || "";

  // SECURITY: Warn if ALLOWED_ORIGINS is not configured
  // In production, set ALLOWED_ORIGINS to your domain(s), e.g., "https://www.nyenglishteacher.com,https://nyenglishteacher.com"
  if (!env.ALLOWED_ORIGINS) {
    console.warn(
      "CORS WARNING: ALLOWED_ORIGINS not configured. Using wildcard (*). Set ALLOWED_ORIGINS env var for production.",
    );
  }

  const allowed = (env.ALLOWED_ORIGINS || "*")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const allowOrigin = allowed.includes("*")
    ? "*"
    : allowed.includes(origin)
      ? origin
      : "";

  const base = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };
  return allowOrigin
    ? { ...base, "Access-Control-Allow-Origin": allowOrigin }
    : base;
}

function corsPreflight(request, env) {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(request, env),
  });
}

function json(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders(request, env),
  });
}
