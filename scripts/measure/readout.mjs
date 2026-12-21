/**
 * Prints the conversion table for a fixed window, for docs/branding/BASELINE.md.
 *
 *   node scripts/measure/readout.mjs                 28 days, ending yesterday
 *   node scripts/measure/readout.mjs --days 7
 *   node scripts/measure/readout.mjs --end 2027-01-20
 *
 * Read-only. Reads the booking Worker's D1 database through wrangler, so it needs a
 * wrangler login on this machine. Prints counts only: it never selects a name, an
 * email address, a phone number or a note.
 *
 * Completed bookings come from the `bookings` table (one row per created appointment).
 * `booking_submitted` is a form sent, which can fail; it is never reported as a booking.
 */
import { execFileSync } from "node:child_process";

const DATABASE = "ny-eng-booking";
const TIME_ZONE_OFFSET = "-6 hours"; // Guadalajara: UTC-6 all year, no daylight saving

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? undefined : process.argv[i + 1];
};
const days = Number(arg("days") ?? 28);
if (!Number.isInteger(days) || days < 1 || days > 400)
  throw new Error("--days must be a whole number from 1 to 400");
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mexico_City" }).format(
  new Date(),
);
const shift = (day, n) =>
  new Date(Date.parse(`${day}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
const end = arg("end") ?? shift(today, -1);
if (!/^\d{4}-\d{2}-\d{2}$/.test(end) || Number.isNaN(Date.parse(end)))
  throw new Error("--end must be YYYY-MM-DD");
const start = shift(end, 1 - days);

function query(sql) {
  // One fixed command line; the only values placed in the SQL are the two dates checked above.
  const out = execFileSync(
    `npx --yes wrangler@4 d1 execute ${DATABASE} --remote --json --command "${sql}"`,
    {
      shell: true,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  return JSON.parse(out.slice(out.indexOf("[")))[0].results;
}

const hasCounter =
  query("SELECT name FROM sqlite_master WHERE type='table' AND name='conversion_events'").length >
  0;
const between = (col) => `${col} BETWEEN '${start}' AND '${end}'`;
const events = hasCounter
  ? query(
      `SELECT event, lang, channel, place, SUM(count) AS n FROM conversion_events WHERE ${between("day")} GROUP BY event, lang, channel, place`,
    )
  : [];
const first = hasCounter ? query("SELECT MIN(day) AS day FROM conversion_events")[0]?.day : null;
const bookings = query(
  `SELECT lang, COUNT(*) AS n, SUM(cancelled_at IS NOT NULL) AS cancelled FROM bookings WHERE ${between(`date(created_at, '${TIME_ZONE_OFFSET}')`)} GROUP BY lang`,
);

const sum = (rows, test = () => true) => rows.filter(test).reduce((n, r) => n + Number(r.n), 0);
const row = (label, rows) =>
  `| ${label} | ${sum(rows, (r) => r.lang === "en")} | ${sum(rows, (r) => r.lang === "es")} | ${sum(rows)} |`;
const of = (event) => events.filter((r) => r.event === event);
// Before the counter existed nothing was counted, and "0" would read as "nobody did it".
const counted = (label, event) =>
  first && first <= end
    ? row(label, of(event))
    : `| ${label} | not counted | not counted | not counted |`;

console.log(`Window: ${start} to ${end} (${days} days, Guadalajara time)`);
if (!first)
  console.log(
    "The counter has recorded nothing yet. Only the completed bookings below are real figures.",
  );
else if (first > start)
  console.log(
    `The counter's first day is ${first}: click and form counts do not cover the whole window.`,
  );

console.log("\n| Step | English | Spanish | Total |\n| --- | --- | --- | --- |");
console.log(counted("Booking link clicked", "cta_click"));
console.log(counted("Booking page opened", "booking_view"));
console.log(counted("Date chosen", "booking_started"));
console.log(counted("Booking form sent", "booking_submitted"));
console.log(row("**Completed bookings** (booking table)", bookings));
console.log(counted("WhatsApp booking link followed", "whatsapp_intent"));
console.log(counted("Corporate guide requested", "corporate_inquiry"));
console.log(counted("Contact form sent", "contact_sent"));
console.log(
  `\nOf the completed bookings, ${bookings.reduce((n, r) => n + Number(r.cancelled || 0), 0)} were later cancelled.`,
);

for (const [title, key, event] of [
  ["Booking page opened, by channel", "channel", "booking_view"],
  ["Booking link clicked, by place on the page", "place", "cta_click"],
]) {
  const rows = of(event);
  if (!rows.length) continue;
  console.log(`\n${title}\n`);
  for (const k of [...new Set(rows.map((r) => r[key]))].sort())
    console.log(`- ${k}: ${sum(rows, (r) => r[key] === k)}`);
}
