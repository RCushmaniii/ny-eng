# Conversion measurement: findings and decision

**Status: decided by Robert on 2026-12-21.** The baseline uses what already exists. No new
analytics tool, no paid plan and no new counter. Sections 1 and 2 are the verified findings;
section 3 is the decision; section 4 is how the baseline is taken.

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

Robert, 2026-12-21: no Vercel upgrade for custom events, no Google Analytics, no other paid
platform. The first-party counter that this document recommended earlier is **deferred**, not
rejected; it can be reopened if the baseline below proves too thin to judge a release.

Options considered, for the record:

- **Existing sources only. Chosen.** No cost, no new code, no new data about visitors.
- First-party counter on the booking worker. Deferred.
- Vercel Pro for custom events. Declined.
- Google Analytics. Declined.

What this costs: clicks on a particular button and the number of people who start the booking form
without finishing stay unknown. The redesign is judged on outcomes (bookings and inquiries) and on
page views, not on button-level behaviour.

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

## 5. What ships

Nothing for measurement. The one related change is a privacy fix, separate from the redesign: the
booking wizard no longer writes visitor details to the browser console (pull request 360, waiting
for Robert's approval to merge).

The broken analytics call in `LeadMagnetForm.astro` and the unused `data-analytics-event`
attribute do nothing today and collect nothing. They are removed when their pages are migrated.
