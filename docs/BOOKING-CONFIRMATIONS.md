# Booking confirmations (email, WhatsApp, morning summary)

The full guide lives in the cushlabs repo, because the logic is shared by both booking Workers:
**`cushlabs/docs/BOOKING-CONFIRMATIONS.md`** (https://github.com/RCushmaniii/cushlabs/blob/main/docs/BOOKING-CONFIRMATIONS.md).

What is specific to this repo:

- Booking Worker `plain-mode-42c4` = `cloudflare-worker.js`; shared logic in `lib/booking-confirm.js`,
  which must stay **identical** to `cushlabs/workers/lib/booking-confirm.js`.
- `wrangler.toml` is **gitignored**. `wrangler.toml.example` has every var; the real file was rebuilt on
  2026-09-29 from the live Worker's settings (D1 `ny-eng-booking`). Do not deploy from a stale copy.
- WhatsApp reminders go from the **NY English number** (`WA_SENDER = "nye"`).
- This Worker does **not** send the 08:00 summary (`DAILY_SUMMARY = "off"`). cushlabs-booking reads
  this Worker's list from `/internal/todays-bookings` (secret `SUMMARY_SECRET`) and sends one combined
  message.
- The booking form (`src/components/booking/BookingFormSteps.astro`) sends `phone` and `whatsappOptIn`.
  Until 2026-09-29 it collected the phone and never sent it.
- **Deploy only with `npm run deploy:worker`** (check) and `npm run deploy:worker -- --apply`. It compares
  `wrangler.toml` with the live Worker, refuses on any difference and prints the undo command. On
  2026-12-21 the main checkout's copy lacked 8 of the 16 live settings, the WhatsApp binding and the
  schedule; deploying it would have stopped the reminders.
- **A web booking can be retried safely.** The form sends a one-time `ref`, used as the calendar event's
  id. The Worker looks for that event before booking and answers with it if it is there
  (`existing: true`). Google also refuses a repeated id, but does not promise to notice every time.
  After a cancellation the new booking uses a second id made from the same `ref`. If Google refuses the
  id and no live event can be read, the Worker books nothing and answers `booking_uncertain`: a missing
  event is not proof of a cancellation. **Never add a fallback that books without the reference.**
- The Worker also counts booking steps for the website (`POST /event`, `lib/conversion-events.js`): see
  `docs/MEASUREMENT.md`.
