# Conversion measurement: findings and proposed release

**Status: waiting for one decision from Robert (section 3).** Nothing is built yet.

## 1. What was verified on 2026-12-21

| Question                                             | Answer                                                                                                              | How it was checked                                                              |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Is page-view analytics running?                      | Yes. The script is served on the live site and the dashboard shows data.                                            | `GET /_vercel/insights/script.js` returned 200; dashboard read in the browser   |
| Can the current plan record custom events?           | **No.** The dashboard's Events panel says custom events need a Pro team. The team is on Hobby.                      | Vercel dashboard, Analytics, Events panel                                       |
| Does the one existing custom event do anything?      | No. `LeadMagnetForm.astro` sends a guide-download event that the plan discards.                                     | Same panel: "No custom events"                                                  |
| Is there a record of each created appointment?       | Yes. The booking worker writes one row per created calendar event, with the event id, after the booking succeeds.   | `cloudflare-worker.js` line 331, `lib/booking-confirm.js` `recordBooking`       |
| Does the `data-analytics-event` on the WhatsApp button do anything? | No. Nothing listens for it.                                                                          | Search of `src/` and `public/js`                                                |
| Is Google Analytics installed?                       | No. The security policy allows its hosts, but no page loads it.                                                     | Search of `src/`                                                                |

Traffic for scale, last 7 days in the dashboard: 687 visitors, 912 page views, 58 visitors to
the English homepage, 91% desktop. The largest single country is Singapore at 22%, which
suggests a share of this is automated traffic. Early conversion numbers will be small and should
be read as counts, not rates.

## 2. What can be measured today, with no release at all

- Visits to the homepage, each service page and the booking page, by language: page views.
- **Completed bookings: the booking worker's own table.** One row per created appointment, keyed
  by the calendar event id, so a count cannot double. This is the source of truth, as requested.

What cannot be measured today: which button was clicked, how many people started the booking
form, and corporate inquiries sent.

## 3. The decision

Three ways to record clicks, starts and inquiries. One is needed.

**A. A small first-party counter (recommended).** One new same-origin endpoint, `/api/event`,
using the rate limiter and database this site already has. It stores a count per event name, page,
language, position and day. No cookies, no visitor id, no personal data, no new vendor, no change
to the security policy, no cost. It is separate from the booking system, so a fault in it cannot
affect a booking.

**B. Upgrade Vercel to Pro.** Custom events then work with the script already on the site, and the
Hobby deployment limits go away. This is a monthly cost and an account-wide change; it is a
business decision, not a technical one.

**C. Google Analytics.** Free, with channel reports. It adds a third-party script and cookies to
every page, which brings a consent banner and a privacy-policy change.

Recommendation: A, with confidence 80%. The remaining 20% is that channel attribution in A is
limited to the referrer and campaign tags the browser sends; if detailed channel reports matter
more than simplicity, B is the better answer.

## 4. Proposed events (same under A or B)

| Event               | Fires when                                                         | Recorded with it                         |
| ------------------- | ------------------------------------------------------------------ | ---------------------------------------- |
| `booking_cta_click` | A link to the booking page is clicked                              | page, language, position (hero, header…) |
| `booking_started`   | A date is first selected in the wizard                             | language                                 |
| `booking_completed` | The booking API answers success with an event id                   | language                                 |
| `corporate_inquiry` | The corporate guide form or contact form is accepted by the server | page, language                           |
| `whatsapp_click`    | The WhatsApp booking button is clicked                             | page, language                           |

Rules:

- `booking_completed` fires only on the API's success answer and once per event id (remembered in
  the browser for the session). The worker's table remains the authoritative count; the event
  exists so completion can be tied to language and page in the same report as clicks.
- A click is never reported as a booking.
- No name, email, phone, message text, date or time of the appointment in any event.
- Bots: events fire only on a real pointer or keyboard activation.

## 5. Release shape

- Its own branch from `main`, its own pull request, its own approval and deploy.
- Touches: one small script included by the layout, the endpoint (option A), the booking form's
  success handler (one call added), the two forms' success handlers, and removal of the console
  logging of the visitor's name and email in the booking script.
- No visual change to any page.
- Checks: build and tests; a booking made locally against the worker's test path; the live check
  after deploy; events visible from a production test.
- Undo: revert the one merge.
