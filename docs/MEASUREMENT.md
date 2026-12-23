# Measuring the path to a paying client

Run `node scripts/measure/readout.mjs`. Add `--attended N --clients N` for the two figures no system holds.

| Stage | Source |
| --- | --- |
| Website visitors | Vercel Analytics |
| Booking page opened, date chosen, form sent | The counter (`lib/conversion-events.js`) |
| Appointments created and cancelled | The booking table, one row per calendar event |
| Consultations attended, new paying clients | Robert |

## What the counts are not

- They count actions, not people. Someone who opens the booking page three times adds three.
- "Booking form sent" is an attempt. Only the booking table says an appointment exists.
- An appointment is not a consultation. "Not cancelled and the time has passed" includes no-shows.
- A corporate guide request is a download, not an inquiry. The contact form does not ask whether a
  message is corporate, so corporate inquiries are counted by reading the messages.
- Some visitors are missing: those who block scripts or send a privacy signal (Do Not Track or Global
  Privacy Control). Some automated traffic is included, because not every robot says it is one.
- "Channel" is how that browser tab arrived. It does not follow a person across visits or devices.

## What is stored

The counter's tables hold a day, an event, a language, a channel, a page, a place on the page and a
number. No name, contact detail, message, cookie or visitor id. A channel label is kept in the
visitor's own browser until the tab is closed.

The booking service's rate limiter, shared by booking and contact, stores the visitor's IP address (the
/64 block for IPv6) with a time for each request. The counter uses it too. Rows are never joined to a
count, and those older than 24 hours are removed in passing by later requests, not at a fixed hour.

## Testing in production

Open a page with `?measure=test`. Everything counted in that tab is labelled "test" and left out of the
figures. Use a name containing "test" or "prueba" for a trial booking, for the same reason.

## Turning it off

In `wrangler.toml` set `CONVERSION_TRACKING = "off"`, then run
`npm run deploy:worker -- --change CONVERSION_TRACKING --apply`. Booking, contact and reminders do not
read that setting. Limits: 120 events an hour per address, 3,000 a day in total.

## Release record

Fill a row in as each release is checked on the live site, never before. "Undo" is the exact command or
pull request to revert. Undoing the Worker does not undo the website, and the reverse.

| Release | Live since (Guadalajara) | Worker version | Website commit | Checked live, with result | Undo |
| --- | --- | --- | --- | --- | --- |
| Before these releases | 2026-10-05 | `4c73b374-a1de-41b1-9b01-553dce5e27b8` | `6c4532a` | | |
| Booking retry fix | 2026-12-21, evening | `fb6c7cc5-76ca-4781-bc09-7a34e0c85c17` | `a01b071` | One real booking, repeated at another time: one calendar event, one reminder record. Live page: failure shown, details kept, retry confirmed. `live-check.mjs` passed. The guest invitation email could not be checked: the test address owns the calendar. | Worker: `npx wrangler@4 rollback 4c73b374-a1de-41b1-9b01-553dce5e27b8 --name plain-mode-42c4`. Website: revert pull request 363 |
| Conversion counter | 2026-12-21, evening | `6a4f3555-1f2b-45ad-b221-d2be5daa80aa` | `cac7f1d` | Real booking on the Spanish page, day-before email received, cancelled from the cancel page, time open again. Test events stored and left out of the read-out. Wrong origin, bot and unknown event ignored. Hourly limit held while booking kept working. `live-check.mjs` passed. | Off switch above, or Worker: `npx wrangler@4 rollback fb6c7cc5-76ca-4781-bc09-7a34e0c85c17 --name plain-mode-42c4`. Website: revert pull request 362 |
| Confirmed copy | 2026-12-21, evening | unchanged | `8e3777c` | Both corporate pages name the approved accounts; the removed claims are gone; the counter loads on all 10 pages checked. `live-check.mjs` passed. | Website: revert pull request 364 |
| Brand Kit 2.1, whole site | 2026-12-22, 19:04 | unchanged (`6a4f3555`) | `d233500` | `live-check.mjs` passed on every sitemap page. 11 key pages at phone and desktop width: no script errors, no failed requests, no sideways scroll, booking times load, chat connected. One real booking on the English page: simulated failure shown, details kept, retry confirmed, then cancelled and the time open again. Test events labelled test. | Website: revert pull request 365, or promote the deployment of `8e3777c` in Vercel |
