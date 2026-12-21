# Hosting: is this site allowed on Vercel's free plan?

**Status: decided by Robert, 2026-12-21. The site stays on Vercel's Hobby plan for now.** No Vercel
Pro upgrade, no Cloudflare migration, no added recurring cost. The eligibility risk below is known
and accepted. Hosting is reconsidered if Vercel formally raises an eligibility issue or operating
needs change. Cloudflare (option B) is kept as the contingency; no development time goes into it
unless Robert authorizes it.

## The finding

**No, not under Vercel's published terms.** The site runs on the Hobby plan. Vercel's Terms of
Service, section 4 (last updated 2026-10-19), limit that plan to "personal or non-commercial use".
A website that promotes paid coaching and takes bookings for it is commercial on any ordinary
reading.

- Source: https://vercel.com/legal/terms (read 2026-12-21).
- The terms do not define "commercial". Vercel's fair-use page no longer carries the definition it
  once did. https://vercel.com/docs/limits/fair-use-guidelines (read 2026-12-21).
- Consequence stated in the same section: Vercel may disable or remove a project "with or without
  notice".

What is not known: how often Vercel enforces this against a small site. No source gives a rate, so
this document does not guess one. The exposure is that the booking path, the larger revenue line,
could go offline without warning.

## The two realistic answers

### A. Vercel Pro

- Cost: 20 US dollars a month for one seat, with 20 dollars of usage credit included.
  https://vercel.com/docs/plans/pro-plan (read 2026-12-21).
- Migration: none. Same project, same address, same configuration.
- Side effects: removes the 100-deployments-a-day limit that has blocked a production deploy
  before, and makes custom analytics events available.
- It is a new recurring cost, which Robert has said he does not want to take on for analytics. This
  is a different reason: compliance with the host's terms.

### B. Move to Cloudflare, at no additional cost

Cloudflare already sits in front of the site and already runs the booking service. Its developer
platform terms contain no commercial-use restriction (verified as absent, which is weaker than an
explicit permission). https://www.cloudflare.com/service-specific-terms-developer-platform/

Limits on the free plan, against what this site needs (read 2026-12-21):

- Static files: requests are free and unlimited; 20,000 files a deployment. The site builds about
  730 pages plus assets.
  https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Redirects: 2,000 static and 100 dynamic. `vercel.json` has 178 redirects, 12 of them dynamic
  (measured 2026-12-21). It fits.
  https://developers.cloudflare.com/workers/static-assets/redirects/
- Header rules: 100. The site has 25. The longest header value is 849 characters, under the
  2,000-character line limit.
  https://developers.cloudflare.com/workers/static-assets/headers/
- Builds: 3,000 minutes a month, one at a time. A build takes about two minutes.
  https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/
- Server code: 100,000 requests a day, 10 milliseconds of processor time a request.
  https://developers.cloudflare.com/workers/platform/limits/

What would have to be rebuilt:

1. **The four server functions in `api/`** (quiz, corporate guide, text to speech, capstone upload)
   rewritten from Vercel's handler shape to Cloudflare's. The 10-millisecond processor limit is the
   risk for the upload and the guide download; it has not been measured.
2. **The redirects file**, converted to Cloudflare's format, including both slash forms of every
   rule.
3. **The language redirect on the bare domain.** Cloudflare's redirects file cannot redirect by
   the visitor's language. It needs a few lines of server code or two zone-level rules, and must
   stay a temporary (307) redirect.
4. **Security headers**, converted to Cloudflare's format.
5. **File storage for capstone uploads**, moved from Vercel Blob to Cloudflare R2.
6. **The database connection** to Neon, switched to Neon's driver for this kind of server.
7. **Page-view analytics**, replaced by Cloudflare Web Analytics, and the security policy updated.
8. **Repository tooling that assumes Vercel**: the deploy guard, the redirect validator, the
   live-site check workflow.

Estimate: a few hours of agent work plus careful verification of every redirect and of the booking
path on the new host. It would be its own project with its own pre-mortem, not part of the
redesign, and it should not overlap a redesign release.

### Not viable

- **Netlify free plan**: 300 credits a month and 15 credits a production deploy; a few deploys a
  day exhausts it, and all sites pause when credits run out.
- **GitHub Pages**: its terms prohibit running an online business on it, and it has no server
  functions.
- **Render free static sites**: 5 GB of bandwidth a month and no server functions.

## Decision and what it means in practice

- Stay on Vercel Hobby. The risk accepted: Vercel's terms allow it to disable a Hobby project used
  commercially, with or without notice.
- If Vercel writes about plan eligibility, treat it as urgent: the contingency is option B above,
  which needs its feasibility stage (measuring the server functions against Cloudflare's free
  limits) before any switch.
- Nothing in the redesign should deepen dependence on Vercel-only features, so the contingency
  stays cheap. Conversion measurement is built on the booking service already on Cloudflare.

## What was not verified

- Whether the heavier server functions fit Cloudflare's 10-millisecond processor limit.
- Whether Vercel has ever contacted this account about plan use.
- Cloudflare's zone-level rule for language redirects was inferred from its documentation, not
  tested.
