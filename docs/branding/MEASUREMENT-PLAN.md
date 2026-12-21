# Conversion measurement: findings and decision

**Status: revised by Robert on 2026-12-21 (implementation authorization).** Conversion measurement
is required, at no recurring cost, on existing infrastructure. Section 3 is the decision; section 4
the baseline; section 5 what is built.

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

- No Vercel upgrade, no Google Analytics, no paid platform (unchanged).
- **The first-party counter is no longer deferred.** Robert requires booking button clicks,
  bookings started, WhatsApp intent and corporate inquiries to be measured, by language and channel
  where available. Vercel's free plan cannot record those, so they are counted by the booking
  service that already runs on Cloudflare, in its existing database. No new vendor, no cost.
- Completed bookings are counted only from the booking table: one row per created appointment.
  A click, a page load or a refresh of the confirmation screen is never a completed booking.
- No names, email addresses, phone numbers, messages or coaching content are recorded.

## 4. The baseline: five sources, one record

Taken once before release 1, then again four weeks after each release. Each figure is a count for
a fixed four-week window; with about 60 homepage visitors a week, weekly figures are noise.

1. **Vercel Analytics (page views).** Visitors and page views for the homepage, the booking page,
   the coaching pages, the corporate pages and the contact page, in each language.
2. **Google Search Console.** Clicks, impressions and average position for the same pages. Read
   with `node scripts/seo/gsc-performance.mjs`.
3. **Booking records.** Completed bookings from the booking worker's own table: one row per
   created appointment, keyed by the calendar event id, so a count cannot double. Split by language
   and by channel (calendar or WhatsApp).
4. **Corporate inquiry and contact records.** Submissions received through the contact form and the
   corporate guide form, counted from where they arrive.
5. **Business records.** New paying clients and corporate accounts in the window, from Robert.

The record is a small table in `docs/branding/BASELINE.md`, written when the first window is
read. It holds counts only: no names, no email addresses, no message text.

Two derived figures are reported, both as counts with the rate beside them: bookings per 100
booking-page visitors, and booking-page visitors per 100 homepage visitors.

## 5. What is built (the measurement release)

Its own branch from `main`, its own review, and Robert's approval before the site or the booking
service is deployed.

- **One endpoint on the booking service** that accepts an event name from a fixed list, the page
  language, the page path and a channel label (search, direct, social, referral, campaign), and
  adds one to a daily count. It stores counts, not visits: no visitor id, no address, no cookie.
  Rate limited, and it rejects anything not on the list.
- **Events**: `cta_click` (with the button's place on the page), `booking_view`,
  `booking_started` (first date chosen), `booking_submitted`, `whatsapp_intent`,
  `corporate_inquiry`, `contact_sent`.
- **A few lines on the site** that send those events without delaying navigation, and never block
  or break a page if the endpoint is unreachable.
- **A read-out script** that prints the four-week table for `docs/branding/BASELINE.md`, joining
  the counts with completed bookings from the booking table.
- Removed in the same change: the analytics call in `LeadMagnetForm.astro` that Vercel discards,
  and the `data-analytics-event` attribute nothing listens to.

The privacy fix shipped separately on 2026-12-21 (pull request 360).
