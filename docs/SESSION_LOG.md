# Session Log — ny-eng

Entries are newest-first. Each entry documents one Claude Code working session.
Standing context that never gets checked off — diagnosis history, cross-repo
facts, strategy, settled decisions, reusable commands — lives in
`docs/PROJECT-CONTEXT.md`.

---

## Open Items

Standing register. Pinned above the dated entries, carried forward every session.

**Scope: ny-eng only.** Every repo keeps its own register in its own
`docs/SESSION_LOG.md`. Work belonging to another repo does not get tracked here,
however related it feels — that is how the old `HANDOFF.md` ended up carrying
voice-agent and messenger-bot items inside the website repo, where nobody looking
for them would find them.

**An item leaves this list only when it has been verified end to end.** "Tests
pass" and "the config looks right" are not verification — PR #218's redirects
were verified and still dead for 11 days, and `validate:all` sat green over a
permanently-red sub-validator twice. Each item below names what closing it
actually requires.

Last swept 2026-08-06, when `docs/HANDOFF.md` was folded in and every item it
carried was re-checked. Two closed on verification — Instagram publishing and the
`camila-demo-test@example.com` bounce — and are written up in
`docs/PROJECT-CONTEXT.md` §8. Three were not ny-eng work and moved to the repos
that own them: outbound PSTN calling and Vapi billing to `cushlabs-ai-voice-agent`,
`META_GRAPH_API.md` staleness to `cushlabs-messenger-bot`.

---

- [ ] **`learn.nyenglishteacher.com` is approved but does not exist, and must be gated before it does.**
  Robert approved the address on 2026-12-20 and then said "gate first. Let's make sure we have a
  quality product before we go live." No DNS record, Vercel project or access gate has been
  created. Still his to decide: which gate (EE-068; recommendation Cloudflare Access, whose free
  tier and the bypass through the `*.vercel.app` address need confirming on Cloudflare's own
  pages) and the hosting terms (EE-069: Vercel Hobby is for non-commercial use). Unverified
  before any deploy: the app calls `/api/mode` and `/api/assess`, which exist only on the local
  Node pilot server, so on a static host those paths return `index.html`; nobody has checked
  that the app falls back cleanly to self-review. Blocks: any learner outside this machine
  using the app. **Next:** Robert picks the gate; then load the `pre-mortem` skill, check the
  static fallback locally with `vite preview`, and only then create the project and the record.
- [ ] **The live site check can cry wolf and can stay silent.** The feature team's trial run on
  2026-12-19 (code-auditor, verdict accept) found two faults in `scripts/seo/live-check.mjs` and
  `.github/workflows/live-check.yml`: a crash of the checker opens the same alarm as a site
  fault, and fetches have no timeout, so a job that times out opens no issue at all. Nothing
  was changed, by instruction. **Next:** on Robert's word ("fix the live check"), add a fetch
  timeout and separate "checker failed" from "site failed".
- [ ] **Ben: development is paused until the coaching reviewers answer.** On 2026-12-27 Robert paused
  feature work and asked for a coaching baseline for independent product and educational review. It
  is written, with five questions for the reviewers, at
  `docs/executive-english/private/COACHING-EVALUATION-BASELINE.md` (ignored by Git, on Robert's
  computer only). Paused: avatar and video work, the second listen (sending recorded audio is not
  authorized), new speaking practice, UI redesign, new purchases, and any request for Robert to
  test or record. Blocks: every coaching change, and any student using Ben. **Next:** Robert sends
  the file to the reviewers. **Closes when** their answers are in and Robert has chosen the first
  controlled experiment.
- [ ] **Ben's coaching has two confirmed code faults, not fixed on purpose.** In
  `apps/learn/server/coach.mjs`: (1) `loose()` strips the word "am" as if it were a time marker, so
  "I am agree" to "I agree" looks unchanged and is always thrown away; (2) when the checker reports a
  real error that the coach called style, the code ignores it, so a mistake is shown as a style
  suggestion. A rejected correction can also end as "There is nothing to correct in this call".
  Blocks: trusting any coaching result, because the faults distort every experiment. **Next:** on
  Robert's word, fix both with a test for each before anyone changes the prompt. **Closes when**
  "I am agree" reaches the learner as a correction in a real coaching run.
- [ ] **The written-rewrite coach still misses one real language error, so it is not accepted.**
  Opened 2026-12-31. Blocks: educator acceptance of the Natural English exercise, and any exercise
  that relies on the coach to judge free answers. The repaired version is on the local branch
  `feat/ee-coaching-credit` (commit `874006d`, on one computer only, not pushed by instruction; the
  previous version is tagged `ei-01b-frozen`). Two approaches have failed on the same error: the
  model looks at the phrase and accepts it. Evidence and the recommendation are in the git-ignored
  file `docs/executive-english/private/EI-01B.1-TECHNICAL-RESULTS.md`.
  *Next:* with Robert's explicit approval, correct the heading "This isn't a request yet" (wrong
  when the message is a request, only not for information), then run one small stronger-model
  comparison. *Closes when:* the error is caught on every repeat, no correct English is
  "corrected", and Robert accepts the cards himself.

- [ ] **Expression library: waiting for the teaching archive and five approvals.** Opened
  2026-12-31. Blocks: building the library (EI-01C). Robert's teaching archive is not in this
  repository. The site's own phrase banks are a good start but were drafted by AI and never read
  end to end, so they are candidates, not approved teaching. Inventory and five sample entries:
  `docs/executive-english/private/EI-01C-LIBRARY-INVESTIGATION.md` (git-ignored).
  *Next:* Robert says where the archive is kept and approves, changes or rejects each sample.

- [ ] **Ben's live video and voice are not proven smooth.** Robert held real calls on 2026-12-24 and
  2026-12-25 and found them jerky and awkward. The one call made with the latest code (2026-12-25,
  20:27) finished with coaching and recorded no video freeze. One call is not proof, and no phone has
  been tried. Do not ask Robert to test while the pause above holds. **Closes when** he has judged a
  full call good and one phone has been tried.
- [ ] **Executive English needs a spoken pilot of the selected Simulator.** On
  2026-12-16 Robert rejected the CEO challenge as not being language practice. The four public
  pages (`/en/executive-english/` ↔ `/es/ingles-ejecutivo/` and the challenge) stay unpublished
  on branch `feat/executive-english-foundation`. What replaced the approach is Lesson 1 in
  `apps/learn` (listening, speaking with browser speech recognition, comprehension). Read the
  "Direction change" section of `docs/executive-english/STATUS.md` before touching any of it.
  2026-12-17: Robert's first try failed (he reached the old recording rig, and the microphone
  invited speech before it was open). Speaking was rebuilt as a given sentence, single words and
  impromptu answers, each showing what was heard. He then did that rebuild aloud: the microphone
  and recognition worked, and a review of his screenshots found the feedback wrong on his own
  answers (a clear statement of uncertainty graded "not heard"; a word-order error explained as
  "depends on"). Third rebuild the same day: open answers checked for ideas with his words
  quoted, sentence diagnosis, "recognized" in place of "Correct", one situation with four
  colleagues, results that lead with achievement, and a training screen with practice days,
  points and a personal mistakes log kept in the browser. The next review led to three functional
  desktop concepts of Ben's final question at `/concepts/b`. See the screenshots and audit in
  [STATUS.md](executive-english/STATUS.md). Robert selected B. [Simulator pilot](executive-english/SIMULATOR.md) covers the updated flow, Home and Practice, offline voice assets, dashboard and open checks.
  Closes when Robert has done Challenge 1 aloud and either approved the format (EE-050) or the
  branch is dropped. A paid OpenAI trial (EE-060) and pronunciation scoring (EE-054) remain open. EE-052 has 29 Google recordings for review. The new page also shares a name with `/en/services/executive-english/`, which Google
  has never crawled (EE-019).

- [ ] **Google indexes 335 of the 586 sitemap pages, and skips several sales pages.**
  Baseline from the URL Inspection API, 2026-12-15. Never crawled:
  `/en/corporate-english-training-guadalajara/`, `/en/services/executive-english/`,
  `/es/servicios/ingles-para-tecnologia/`, `/es/servicios/ingles-para-fundadores-de-startups/`,
  `/es/servicios/ingles-para-presentaciones/`. Footer links to the corporate page and the six
  main services shipped 2026-12-15.
  *Closes when:* URL Inspection reports those five pages as indexed, or as crawled and
  rejected (then it is a content problem, not a linking one). First re-check 2027-01-12.

- [ ] **`/en/courses/` fell from about position 5 to about 40 in Google.**
  It brought in 80 of the 147 clicks on the top 25 pages over the 90 days to 2026-12-15, and 3 in
  the last 28 days. The slide began in late September; the steep part coincides with Google's
  November 2026 core update (Nov 10 to 24). That is timing, not proof of cause.
  *Closes when:* the page is back in the top 10 for "free english classes for spanish speakers",
  or Robert decides to stop pursuing that query. Re-check 2027-01-12.

- [ ] **Human review of the 2026-11-23 course content — none has happened.**
  92 new pages went live in one day (PRs #319, #320, #321): the collocations reference and
  seven job-role versions, five Conversation Briefings, and three ten-lesson master classes.
  All of it was drafted by AI against written briefs and checked by scripts and by reading
  samples, not read end to end by a person. Highest risk first: the two religion briefings
  (`/en/course/conversation/catholicism/`, `/en/course/conversation/protestantism/`), then
  every Spanish half, then the medical role banks (doctors, surgeons).
  *Added 2026-11-24/25, same status:* three more briefings (workplace conflict, impromptu
  speaking, winning people over, PR #323) and the construction superintendents role bank
  (PR #329), whose first real reader is Robert's superintendent student.
  *Added 2026-12-09:* the two new versions of every final-exam question (eight exams, files
  `src/data/**/exam*-variants.ts`, PR #332) and the new Executive final exam. Checked by
  `validate:exam-pools` and browser runs, not read by a person.
  *Known deliberate oddity:* the last Writing Better lesson leaves small errors in its
  intermediate "after" texts on purpose (proofreading is the final pass) — a reader who skips
  the explanation could take them as correct.
  *Closes when:* Robert or a native es-MX reviewer has read the religion briefings and at
  least one full course in Spanish, and corrections (if any) are merged.

- [ ] **Connected-English rollout — only the social posts remain.**
  *Guide shipped 2026-10-12 (PR #302):* "From Correct to Connected" (EN 8 pages, ES 9)
  sits behind the form at the end of both posts; delivery verified end to end in
  production (both emails arrived, `delivered_at` set, test rows deleted).
  *Next:* Robert posts the Facebook + GBP drafts from
  `content-marketing/why-correct-english-sounds-disconnected-social.md` (LinkedIn stays
  on HOLD: no LinkedIn Page).
  *Closes when:* those posts are live.

- [ ] **First real inbound corporate lead: "Tony", UST, 2026-10-10.**
  *Found 2026-10-12.* Downloaded the corporate audit from
  `/en/services/corporate-package/` (EN); the guide was delivered. The 2026-09-07 row is
  Robert's own test ("cush labs"). This overturns the "zero real leads, ever" baseline in
  the on-site-numbers item below. Contact details are in the Neon console, table
  `corporate_guide_leads` (not printed here).
  *Next:* Robert decides whether to send a personal follow-up.
  *Closes when:* followed up or consciously skipped.

- [x] **`/en/courses/` slip re-checked 2026-11-10, no rewrite.** Average position 16.0 over 28 days, but
  clicks recovered to ~8/week and the exact target query ranks 1.9; the loss is on non-"free" variants the
  current title is not aimed at. Detail in the 2026-11-03 / 2026-11-10 entry.

- [x] **Invented quiz testimonials removed 2026-10-12 (PRs #301, #303).** The hub and all
  four quiz landings (EN+ES, 26 invented quotes plus a "Google, Meta, Amazon" trust line)
  now show verbatim excerpts from published client testimonials via
  `src/data/quiz/real-testimonials.ts`, which fails the build if an excerpt drifts.
  *Still unbacked on those landings:* statistics with no source ("67% of executives",
  "over-explain by 40%", "10-20% of your package", "80%"). Next: find a source for each or
  cut it; ask Robert before rewriting.

- [ ] **On-site numbers exist but are dominated by non-human traffic.**
  **Vercel Web Analytics works** (confirmed 2026-08-31 from the dashboard): 829 visitors,
  1,057 page views, 91% bounce over 30 days. The API 404 is a plan limitation, not a
  disabled toggle - it still 404s with the correct project AND team IDs while the dashboard
  renders. Pull these by hand; do not script them.
  *The traffic is mostly not people.* Singapore 68%, desktop 94%, GNU/Linux 15%, and only
  ~66 of 829 visitors carry a search referrer. Mexico is 4%, about 33 visitors, consistent
  with GSC's 18 clicks/28 days. **The headline visitor count and its +/-% are not a
  readership signal and must not be read as one.**
  *Corporate conversions are now measured separately and are bot-proof*, added 2026-09-01.
  A corporate lead requires a form submission, which a crawler does not do, so
  `corporate_guide_leads.source_page` is a clean signal where pageviews are not. Read it
  with `node --env-file=.env.local scripts/seo/corporate-leads.mjs`.
  **Baseline at the time of writing: ZERO real inbound corporate leads, ever.** The five rows
  in the table are dated 2026-04-28, the day after the lead magnet shipped, with companies
  like "III the third" and "IIII" - Robert's launch-day tests. The 2026-09-01 entry first
  read this as "dormant, not dead"; corrected the same day on checking the company column.
  The corporate funnel has never produced an inbound lead, and that is the honest baseline.
  *Closes when:* readership is judged by GSC clicks and corporate by this report, with the
  Vercel headline number explicitly ignored - or a bot-filtered view exists.

- [ ] **The corporate page still has no real photo of Robert coaching.**
  *Logos shipped 2026-10-12 (PR #297)* — Driscoll's, Continental, Sanmina, CEVA and
  Terramar now render as logos on both corporate pages. What remains is the cartoon
  illustration in the problem section.
  *Blocks:* perceived seniority on the page that carries the larger revenue line.
  *Next:* Robert supplies one real photo of himself coaching (a session on screen or in an
  office), and it replaces the illustration.

- [ ] **Bing "identical meta descriptions" (421 pages) — fixed, awaiting Bing's re-crawl.**
  *Opened 2026-10-31.* Cause: Bing credited the chat widget iframe's description to host pages.
  Fixed in PR #309 (widget loads on first interaction) and in ny-ai-chatbot (chat host now
  `X-Robots-Tag: noindex, nofollow`, no default description). Blog pages 2–8 got unique text.
  *Next:* on 2026-11-14 Robert re-downloads the failing-URLs CSV from Bing Webmaster → SEO.
  *Closes when:* the report shows near zero, or the remaining rows are traced.

- [x] **`GMB-LOG.md` refreshed 2026-10-12.** 4.8 / 20 reviews / 263 interactions. The only
  1-star review (Desarrollo Sustentable, reported 2026-09-05) is escalated with Google;
  the decision comes by email to Robert.

- [x] **Ahrefs audit of 2026-10-12 fixed in PR #305, verified by a production re-crawl.**
  The two errors were the footer's `/en/quiz/` and `/es/quiz/` links (vercel.json 308s
  both to the IT-services landing, so every page linked a redirect and the sitemap listed
  two 3XX URLs). Also fixed: Course rich-result fields (31), `Service.inLanguage` (3),
  role-quiz near-orphans, 22 long titles. The sitemap now drops any literal vercel.json
  redirect source automatically. Left on purpose: the apex/http redirect chain (Vercel
  domain layer) and the hreflang-crawl notice (Ahrefs crawl budget).
  *Next:* Robert's next Ahrefs crawl should show 0 errors. Re-open only if it does not.

- [x] **Personal name on NY English: parked 2026-10-12.** Robert: no LinkedIn Page exists
  and none is ready. HARO as NY English founder is **not** approved. Off-site work stays
  business-entity only. Re-open only if Robert raises it.

- [x] **Cold outreach to Guadalajara HR/L&D: "not now," 2026-10-12.** Calendar is full; the
  target remains one account if it ever reopens. Sending-domain notes stay in git history
  of this file (commit before `chore/session-log-2026-10-12`).

> **Scope rule, added 2026-08-06.** This register holds **ny-eng items only.** Work
> belonging to another repo goes in that repo's own log — `cushlabs-ai-voice-agent` and
> `cushlabs-messenger-bot` both have a `SESSION_LOG.md`, and the latter also has
> `docs/OPEN-QUESTIONS.md`. Four cross-repo items (Vapi auto-recharge, outbound PSTN
> calling, `META_GRAPH_API.md`, the `camila-demo-test@example.com` email) were briefly
> re-added here on 2026-08-06 and removed again the same day — they are real and still
> open, they are simply not this repo's business. Their full text is in this file's git
> history at commit `f81fef9` if they need to be moved rather than rewritten.

---

- [ ] **Brand Kit 2.1: next build step is the measurement release, then release 1.** All design
      review material is on `feat/brand-v2-three-page-pilot` (draft PR #359, never merge). Release
      sequence: `docs/branding/ROADMAP-ASSESSMENT.md` on that branch, section "Current release
      sequence". Release 1 = shared groundwork, full-width header and footer, homepage, booking,
      contact, on a fresh branch from `main`. Release 1's booking wizard must check whether a booking
      exists before offering a retry, send a one-time reference so a retry cannot double-book, and be
      tested end to end (success, taken slot, validation, network failure, retry, double submit,
      confirmation email, reminder). **Closes when** release 1 is deployed with Robert's approval and
      the live check prints PASSED.
- [ ] **Measurement release, work in progress on `feat/conversion-counter`.** Done and tested
      (21 tests pass): `POST /event` on the booking Worker (`lib/conversion-events.js`) storing daily
      counts only, and `public/js/measure.js` (not yet loaded by any page). **Next:** load
      `measure.js` from `src/layouts/Base.astro`; confirm `connect-src` in `vercel.json` already allows
      the Worker; send `corporate_inquiry` and `contact_sent` on server acceptance in
      `LeadMagnetForm.astro` and `Contact.astro`; remove the dead `window.va` call; write the
      read-out script; open a PR. Deploying the Worker and merging both need Robert's approval.
      Completed bookings are counted only from the D1 `bookings` table, never from events.
- [ ] **Six factual questions for Robert block publishing the coaching and corporate pages**
      (not the build). Listed at the top of `docs/branding/previews/README.md` on the pilot branch:
      which companies contracted corporate programs directly; "Alberto Escobar USA"; Hugo Lopez's
      title; client name accents; the 24-hour reply promise; quiz "60 seconds" vs "90 segundos".
      **Closes when** Robert answers and the answers are in the testimonial data.
- [ ] **Hosting eligibility risk, accepted.** Vercel Terms §4 restrict Hobby to non-commercial
      use; Robert chose on 2026-12-21 to stay, with no paid upgrade and no migration. Contingency
      plan (shelved): Cloudflare Workers static assets; redirects (178, 12 dynamic) and headers (25)
      fit the free limits; server functions unmeasured. **Closes when** Vercel raises it (then run the
      contingency's feasibility stage) or Robert revisits it. Not a task to work unprompted.

## Session: 2026-12-30/31 — The rewrite coach was rebuilt twice and is still not accepted; the specialist team grew to 12

### Accomplished

- The feature team now has 12 specialists: `mobile-specialist` and `marketing-specialist` were
  added (`81f713c`), and all of them run on Fable (`ff861a2`). Both commits are on `main`.
- The written-rewrite coach was rebuilt in two approved rounds on `feat/ee-coaching-credit`
  (`583f645`, then `874006d`). It now makes the smallest correction first, then the app checks that
  the correction, the explanation and the praise agree, and withholds feedback that contradicts
  itself. Grammar no longer lowers the judgment of someone's tone.
- Live result of the second round: 16 of 22 evaluations clean. Intent was judged correctly 22 of 22
  times and no correct English was "corrected". One real error was missed in 4 of 5 repeats.
  Automated tests passed (55 pilot server, 8 assessment server, 281 app).
- Read-only inventory of phrases already on the site, with five sample library entries for approval.

### Decisions Made

- No retry, model change or educator review after the failed round. The agreed rule is one
  controlled stronger-model comparison, which needs Robert's approval first.
- Unfamiliar test answers are written by an agent that has not seen the code or the instructions.
- An answer withheld for an internal contradiction does not count as a success.

### Immediate Next Steps

Ordered by irreversible loss first, then leverage.

- [ ] Robert: allow or refuse a push of `feat/ee-coaching-credit`, which exists on one computer.
- [ ] Robert: approve or refuse the heading fix and the stronger-model comparison.
- [ ] Robert: say where the teaching archive is, and review the five samples.

### Technical Debt

- The coach's praise is accurate but generic, its alternatives lean on one phrase, and practice
  prompts can be unrelated to the point just taught. Left for the expression library.

### Open Questions / Blockers

- Whether a stronger model catches the missed error is unknown.
- Lesson: putting correction first did not help, because the model's own judgment of the phrase is
  unreliable. More instructions about looking carefully are unlikely to fix it.

---
- [ ] **Booking confirmations still go out through Brevo, and may carry a "Sent with Brevo" badge.**
  Nobody has looked at a real one. Blocks: nothing today; a badge would look unprofessional to a
  new prospect. The sending code (`lib/booking-confirm.js`) is shared with the cushlabs repo, so a
  move to Resend changes both sites. **Next:** read the bottom of the next real confirmation.
  **Closes when** one is seen without the badge, or bookings send through Resend.
- [ ] **Two coaching commits for Ben are not on `main`.** Branch `feat/ee-coaching-credit`
  (583f645 and 874006d, 2026-12-30, EE-063), from another session and not reviewed in this one.
  Blocks: nothing live. **Next:** the Executive English session decides whether to merge them, given
  the pause above. **Closes when** the branch is merged or dropped.

## Session: 2026-12-30/31 — Website email made reliable, contact form off Formspree, consent box removed

### Accomplished

- PR #377: quiz, guide, capstone and contact emails now use `api/_lib/send-email.ts`, which waits for
  Resend's answer and raises a Sentry alert when an email is refused. Rules: "Website email" in `AGENTS.md`.
- PR #377: the contact form moved from Formspree to `api/contact/submit.ts`. It saves to Neon
  (`contact_messages`) first, then emails Robert with reply-to set to the visitor. Privacy policy updated, EN + ES.
- PR #378: the required terms and privacy checkbox became a one-line privacy notice, EN + ES. The
  Spanish corporate audit email now uses "tú" throughout.
- Seen working live: contact form, quiz lead email, English audit guide email (Robert) and the failure
  alert. `live-check.mjs` passed after both deploys.

### Decisions Made

- No new paid email platform until there is serious client revenue (Robert). Resend free tier for website
  email (100 a day, 3,000 a month); Brevo stays for bookings so one outage cannot stop both.
- No consent checkbox on the contact form: it asks for no sensitive data. The notice promises the details
  are used only to reply, so any newsletter use needs its own optional checkbox.

### Immediate Next Steps

- [ ] Check the next real booking confirmation for a Brevo badge (Open Items). First because the booking
  path is what pays; nothing else from this session is waiting.

### Technical Debt

- `delivered_at` on guide downloads before 2026-12-30 may be wrong: refused emails were marked delivered.
- Not seen live: the corrected Spanish guide email, the capstone email, and a visitor's own quiz copy
  in a real inbox.
- The old Formspree account and form still exist, unused.

### Open Questions / Blockers

- None.

---

## Session: 2026-12-24 to 2026-12-28 — Ben steadied and simplified, then paused for an independent coaching review

### Ben Carter handover

- **Where it stands.** Everything built is on `main` and runs only on Robert's computer. Nothing is
  deployed. Development is **paused** (first Ben item in Open Items). Do not restart it unprompted.
- **Read first:** the private baseline, `docs/executive-english/private/COACHING-EVALUATION-BASELINE.md`.
  Its raw evidence is beside it in `coaching-baseline-evidence/`. Then `apps/learn/BEN-PILOT.md`.

### Accomplished

- Rebuilt the call as one simple flow: one start screen in English and Spanish, fly-out menu, Ben on
  live video, an older voice, faster replies and lighter phone images.
- Replaced the scenario with a simpler one: move a meeting to a better time.
- The coach no longer judges what the microphone can get wrong: capitals, punctuation, pauses, fluency.
- Wrote the coaching baseline: 18 cases and 11 repeats copied word for word, known faults, costs, and
  what is missing. No paid request was made for it and no code changed.

### Decisions Made

- Limits raised by Robert on 2026-12-25: coaching to US$3.00 and video starts to 40. 25 video starts
  are used and 15 remain. `ben.sqlite` is never reset.
- Pause and review before more coaching work (Robert, 2026-12-27). The second listen stays an idea.
- Merged without a specialist review. The app has no public address, and the baseline is the review.

### Immediate Next Steps

- [ ] Robert sends the baseline to the reviewers. It is first because it unblocks everything else.
- [ ] When they answer, agree the first experiment. Recommendation: fix the two code faults first,
      with a test for each, then repeat the same 18 cases before touching the prompt.
- [ ] Get a teacher to write the expected answers. Today's were written by the AI developer.

### Technical Debt

- The benchmark reuses phrases that are in the coach's own instructions, and does not check whether
  the learner reached the goal. In one case the learner accepted the wrong time and it still passed.
- Run 1 and Run 2 are not a clean comparison: the checker changed between them.

### Lessons

- Chrome's recognition test had short silences (up to 0.78 s), so "unbroken" was too strong. The
  stray capital still fell inside a phrase.
- Claude Code stopped Ben's server twice for low memory. If the page is dead, check the server first.

---

## Session: 2026-12-24 — Executive English: the Ben conversation reached `main`, with a stronger coach

### Ben Carter handover, first version (2026-12-24)

- **What merged.** The private Ben conversation (live voice, optional video, interruption, coaching),
  a two-step practice before it, and new coaching. It is still only on Robert's computer: nothing is
  deployed and there is no public address. How to run it: `apps/learn/BEN-PILOT.md`.
- **Ben's video is finished.** The avatar was generated, verified and run live on 2026-12-23. Never
  submit another. All 15 allowed video starts are used, so he runs as voice until Robert approves more.
- **Coaching was rewritten (EE-072).** Each review now gives what worked, one real correction if there
  is one, and "Say it with more influence": the learner's own facts in more persuasive wording, with
  the technique named. If two meanings are possible it asks. Each part is checked separately, so a
  rejected rewrite no longer removes a sound correction.
- **Model decision.** Coaching moved from `gpt-6-luna` to `gpt-6.2-sol`. On 12 fictional lines Luna
  found the errors but its persuasive versions were mostly rejected; Terra 6.1 was accurate and
  plain; Sol was the best writer and quicker than Terra. About US$0.006 a review against US$0.0004.
  Ben's own replies stay on the cheaper models.
- **Spending guard.** The US$4.95 total did not change. US$1 moved from speech to coaching: text and
  coaching US$1.25, speech US$3.70.
- **GitHub now runs the server tests** (spending caps, access, coaching). It never had.
- **Lessons.** Playwright 1.55 makes audio worklets hang in Chrome 159, which looks like a broken
  microphone; use 1.65 or later. An inherited check rejected correct fixes such as "stays" to "stay".
- **Not in the repo.** 33 design-comparison files from before the brand launch moved to the ignored
  folder `docs/executive-english/private/design-comparison-2026-12-20/`.

---

## 2026-12-23: honest quiz pages, encouraging results, Guadalajara online only

- The four quizzes (EN and ES) are now described as what they are: a six-question
  self-assessment. Removed every statistic, money figure and promise that had no source,
  including a "30-day roadmap" the report never contained.
- Results labels are encouraging in the report and in the email. The internal tier names stay
  in the database only. Labels, results email and AI instructions live in one file,
  `api/_lib/quiz-copy.ts`; `tests/quiz-copy.test.mjs` fails if an old claim returns.
- The email used to print the raw English label to Spanish speakers, and the AI paragraph was
  not told the score is a self-assessment. Both fixed; the AI is asked for Mexican
  Professional Spanish with "tú".
- Scoring fault fixed: High-Stakes has no negotiation question, and that counted as 0, so every
  report named "Persuasion & Defense" as the weakest area. Skills a quiz does not ask about are
  now left out. Total scores and score bands did not change. Stored High-Stakes rows from before
  this date still carry the wrong first focus area.
- The Guadalajara corporate pages say sessions are online by Google Meet.
- `/en/quiz/` and `/es/quiz/` still hold old copy and old sample images, but nobody can reach
  them: `vercel.json` redirects both.

## Session: 2026-12-22 — Brand Kit 2.1 completed across the site (approved 2026-12-23)

- **Done:** all 712 pages measured before and after with one rule set: Complete 284 to 710,
  Partial 81 to 2, Legacy 347 to 0. The first audit's figures (196 / 322 / 194) used an earlier,
  partly hand-labelled rule set and are not comparable. The approved pilot pages (course library,
  Drive the Decision, scenarios) are on the branch in both languages. Rules, exceptions and
  rollback: `docs/BRAND-COMPLETION.md`.
- **Also fixed:** three corrupt icon files plus a live-check rule for them, unlabelled inputs,
  scrollable tables without keyboard focus, the contents links in the "real cost" article, and the
  Spanish quiz report redirect that went to the English assessments page.
- **2026-12-23, on approval:** the "In development" Executive English section came off both course
  libraries (component kept). The Spanish quiz report was in English because `QuizReport.tsx`
  loaded the English configuration on every page; it now reads the existing Spanish one and its
  button goes to `/es/reservar/`.
- **Lessons:** a bulk colour change merged two of the four tense colours; a check for "two colours
  became one" caught it. The first exercise comparison passed only because the exercises had not
  loaded; count distinct states before trusting a match.
- **Launched 2026-12-23:** pull request 368 merged as 61dfedb. On production: `live-check.mjs`
  PASSED (588 sitemap pages, icons included), 176 of 176 redirects, 48 page views with no fault, and
  54 of 54 conversion checks with every submission intercepted. Rollback: promote the Vercel
  deployment `ny-a4src4a0q` (d233500), or revert 61dfedb.
- **Still untested:** Safari, physical phones, a real booking and a real form submission.

---

## Session: 2026-12-21 — Brand Kit 2.1 execution: inventory, gallery, commercial previews, privacy fix (PR #360), hosting and measurement decisions

**Where the work lives.** Almost everything is review material on the pilot branch
`feat/brand-v2-three-page-pilot` (draft PR #359, https://github.com/RCushmaniii/ny-eng/pull/359),
which is **never merged**: each release is cut fresh from `main`. Read
`docs/branding/ROADMAP-ASSESSMENT.md` ("Current release sequence") on that branch first. Only
PR #360 reached `main`.

### Accomplished

- **PR #360 merged and verified on production** (Robert approved). The booking wizard wrote 15
  debug lines to the browser console, one of them the full booking request (name, email, phone,
  notes). All removed; deletions only. Live `/en/book/` and `/es/reservar/` contain no
  `console.log`; `node scripts/seo/live-check.mjs` printed PASSED.
- **Template inventory**: 728 built pages in 21 families, every page assigned, EN = ES in every
  family (`docs/branding/TEMPLATE-INVENTORY.md`, check script `docs/branding/tools/inventory-check.mjs`).
- **Component gallery** in EN and es-MX (`docs/branding/gallery/`): buttons, full-width header,
  phone header and menu, cards, forms, booking states, learning controls, footer.
- **Homepage concept (Direction A) approved** in positioning, structure and copy direction; final
  wording applied, including Robert's CTA benefit line and client-company wording. Testimonials
  checked against `src/data/testimonials/`; one restored to its published opening words.
- **Commercial previews approved in visual direction**, EN and es-MX, with live captures:
  booking (page plus nine states), private coaching, corporate program, contact
  (`docs/branding/previews/`). Robert's coaching headline and contact closing applied; the accent
  line and the unsupported "3-5 sessions" claim removed.
- **Automated review-page check** (one h1, heading order, labels, error wiring, keyboard reach,
  focus, overflow at six widths 320–1440): all eleven review pages pass. It caught overflow at
  320 px that a 390 px check had missed on three pages.
- **Hosting finding** (`docs/branding/HOSTING-ELIGIBILITY.md`): Vercel's Terms §4 limit Hobby to
  non-commercial use. Robert's decision: stay on Hobby, risk accepted, no Pro, no migration;
  Cloudflare kept as a shelved contingency.
- **Measurement decision**: required, zero recurring cost, as a counter on the existing booking
  Worker. Started on branch `feat/conversion-counter` (WIP; see Open Items).
- **Photography inventory** (`docs/branding/PHOTOGRAPHY-INVENTORY.md`).

### Decisions (Robert, 2026-12-21)

- No new recurring platform cost is a firm rule (no Vercel Pro, no Google Analytics, no paid tool).
- Stay on Vercel Hobby until Vercel raises eligibility or needs change.
- Five releases, each from `main`; full-width header site-wide; pilot branch never merged.
- The free first call has one name: "Book your free 30-minute call" / "Agenda tu llamada sin costo".
- Coaching is for professionals with a base in English; beginners go to the free courses.
  Industries: logistics, manufacturing, technology (startups, IT), agriculture, finance, medicine.
- No aggregate career-year count anywhere ("17 years" stays out).

### Technical debt / findings

- The live coaching and corporate pages carry copy that breaks the agreed tone or claims policy
  ("Your English isn't keeping up", "for over a decade", the accent line, unsupported timelines).
  Listed in `docs/branding/previews/README.md` on the pilot branch; fixed when each page migrates.
- `LeadMagnetForm.astro` calls `window.va("event")`, which Vercel Hobby discards; the
  `data-analytics-event` attribute on the WhatsApp button has no listener. Both removed by the
  measurement release.
- `FeaturedTestimonial.astro` hard-codes the English label "Client Success Story" on Spanish pages.

### Lessons

- Check narrow phones at 320 px, not only 390 px.
- Read counts from `git diff --numstat` before writing them into a commit message (26 was written
  for 15, then corrected).
- The secrets hook matches words in command text (`h.key`, the word "secrets" in an echo label);
  put multi-line checks in a script file.

---
## Session: 2026-12-19/20 — The Executive English app reached `main` without its rejected pages, the address was chosen, and the app got its own skyline mark

### Accomplished

- The learning app and its planning documents are on `main` (PR #356). The rejected public
  pages and the 60-second CEO challenge were deliberately left out and remain only on
  `feat/executive-english-foundation` (draft PR #353, which must not be merged). The production
  deploy succeeded and the live check printed PASSED.
- The scripted journey check failed about one run in three. Cause: in the development build
  React re-runs mount effects, and the cleanup in `useVoice` (`Sound.tsx`) canceled a
  recognition session the script had started milliseconds after the screen mounted. The script
  now lets the screen settle and the cleanup calls `cancel()`. 8 passes out of 8. Learners were
  never affected: production does not double-mount.
- Feature team (one skill, ten review-only agents) merged in PR #352 and ran once on the live
  check; its two findings are in Open Items.
- The app header and tab icon now show the Empire State skyline Robert supplied, redrawn as one
  vector path (PR #357). 263 tests, type check, build and the journey check pass.

### Decisions Made

- Address: `learn.nyenglishteacher.com`, approved by Robert 2026-12-20 (EE-024).
- Gate before going live, and quality before either (Robert, 2026-12-20).
- The skyline mark belongs to the learning pages only. The main site keeps its Statue of
  Liberty logo and its favicon; a trial of the skyline in the site header was reverted unshipped.
- A second opinion's three challenges were checked and recorded as EE-068 and EE-069: `noindex`
  is not access control, Vercel Hobby is for non-commercial use, and the microphone argument for
  a separate origin was overstated.

### Immediate Next Steps

Ordered by the operating ladder; the first item is there because it protects what pays (the
booking site's presentation on phones), the second because it is the nearest step to revenue.

- [ ] Repair the three corrupt favicon files, on Robert's word.
- [ ] Robert chooses the access gate (EE-068) and the hosting terms (EE-069) for the app.
- [ ] Check that the app works with no `/api` server before any deploy.
- [ ] Fix the two live-check faults, on Robert's word.

### Technical Debt

- Recordings in `apps/learn` are WAV and add about 7 MB.
- The app's report still uses its own vocabulary where the learner review asked for First try,
  Recovered and Skipped.
- Not checked by anyone: a real microphone on a real phone, Safari, a screen reader, the
  recordings by ear, AI feedback against a live model.

### Open Questions / Blockers

- EE-019: "Executive English" names a coaching service, a free course and this product. Robert
  decides; nothing is renamed until then.

---

## Session: 2026-12-20 — Lesson schema for 14 pages that had none

### Accomplished

- Robert asked what Ahrefs "Machine readability" (60) means and whether to add Product schema to
  the 11 free course pages it flags. Answer: no. The pages already say what they are, and the
  label is a classifier error (11 of 169 English course pages, none of the 169 Spanish twins).
- Opening the list found a real gap behind the wrong label: 12 course pages (five level exams
  and the reflex drill, both languages) carried only the site-wide nodes, and the two corporate
  audit guide pages had no Article node or dates. PR #354 fixed all 14 in
  `LessonArticleSchema.astro`.
- `live-check.mjs` now fails on a course page with no Article, LearningResource or Course node.
  Live check after the deploy: PASSED, 588 pages, 0 such pages. The 14 URLs went to IndexNow.

### Decisions Made

- No Product schema on free lessons: a second, conflicting type helps no reader. A price of 0
  would not be a false claim, and Google's penalty is loss of rich results, not ranking.
- The Ahrefs issue stays switched on: it becomes useful when a paid product page ships.

### Immediate Next Steps

- [ ] After the next Ahrefs crawl, read Machine readability again. The two "Article page" counts
      should fall by the two guide pages; the Product count may not move.

### Technical Debt

- None

### Open Questions / Blockers

- Ahrefs' 2026-12-18 crawl added "Slow server response for AI crawlers: 8". Google's own average
  is 169 ms and the live check's median is 123 ms; the cause of Ahrefs' reading is still unknown.

---

## Session: 2026-12-18 — Ahrefs Health Score back to 100, a live check that runs after every deploy, and the missing logo it found

### Accomplished

- **PR #346, deployed and verified.** The 2026-12-16 Ahrefs crawl (the first at the 800-page
  limit) showed 11 errors and a score of 99. All 11 were one cause: Cloudflare rewrites each
  `mailto:` link on the FAQ and legal pages to `/cdn-cgi/l/email-protection#…`, and a crawler that
  drops the `#` part gets a 404. `public/robots.txt` now has `Disallow: /cdn-cgi/`.
- **Confirmed by a new Ahrefs crawl, started by hand on 2026-12-18:** Health Score 100, 0 errors,
  1,005 URLs without errors, no 4xx, and "Blocked by robots.txt: 10" (the 10 former broken links).
- **`scripts/seo/live-check.mjs` now follows internal links that leave the sitemap** and exits 1 on
  any 4xx or 5xx. It failed on production before the fix, naming this link, and passes after it.
- **All 588 sitemap pages submitted to IndexNow** (accepted, HTTP 200). That notice is gone.
- **Every issue in the report has a verdict** in `docs/AHREFS-LESSONS.md`, checked against Ahrefs'
  own URL lists rather than inferred from the counts.

**Second half of the session, after Robert asked how to stop this recurring (PRs #348, #350):**

- **The live check now runs by itself.** `.github/workflows/live-check.yml` runs it after every
  production deploy and every Monday. A failure opens an issue labelled `seo-live-check`; the next
  passing run closes it. Proven end to end: a deliberate failure opened #349 and the next deploy's
  run closed it. `AGENTS.md` tells every session to run the check after a deploying merge and to
  look for that label at session start.
- **The check covers more:** `noindex`, redirected, untitled or non-canonical sitemap pages; a
  missing share image; any `robots.txt` rule this repo did not write; refused search and AI
  crawlers; `/llms.txt`; and every URL a page names in JSON-LD or as its share image.
- **That last check found a fault Ahrefs never reported.** The organization and publisher logo in
  every page's structured data (`/images/logos/logo-512.png`, and a second file on quiz pages)
  returned 404; neither file was ever in git. Found in Search Console's Crawl stats. All seven
  schema files now name `/images/logos/new-york-english-sq-og.jpg`.
- **Five old addresses Google still requests are redirected** (`/private-english-lessons`,
  `/schedule-english-lessons`, `/home`, `/feed`, `/es/sobre-mi`). `npm run validate:redirects`:
  176 of 176 land on a 200. The bare domain still sends Spanish browsers to `/es/`.

### Decisions Made

- **Not a skill, and not a pre-merge audit.** The faults were on the live site only, so the check
  has to read production after the deploy, and it has to run without anyone remembering it.
- **Block the path, keep the obfuscation.** Turning Cloudflare's email obfuscation off, or wrapping
  each address in `email_off` comments, would also clear the error but expose
  `robert@nyenglishteacher.com` to scrapers. Cloudflare's own documentation recommends the robots rule.
- **The four-parameter `utm_` links from corporate posts to the HR page stay.** The guide download
  form saves those values with each lead. The Ahrefs notice has no effect on the score.
- **`dateModified` is not bumped for a shared-component change.** The 48 flagged posts changed only
  in the footer.

### Immediate Next Steps

- [ ] **Robert's call: turn off "Product page missing Product schema" in Ahrefs.** It is why
      "Machine readability" reads 60: Ahrefs labels 11 free lessons as product pages. Adding the
      schema would claim something is for sale. Claude can switch it off through Chrome on a yes.
- [ ] Next Ahrefs email: `docs/AHREFS-LESSONS.md` first, then `node scripts/seo/live-check.mjs`.

### Technical Debt

- The 2026-12-18 crawl reports 130 slow pages (1 on 2026-12-16). During that crawl, production
  measured a 146 ms median with 0 of 588 pages over 500 ms. Noise by the rule in the lessons file;
  compare with Search Console Crawl stats before acting.
- The two corporate guide pages carry `FAQPage` but no `Article` node. Optional.
- The first alarm step fired on a GitHub 503 during checkout, not on a site fault. Fixed in #350;
  the checkout-failure path itself could not be re-tested.
- Ahrefs measured 624 of its URLs slower than 300 ms on the 2026-12-18 crawl; Search Console's
  90-day average is 169 ms and the live check's median was 96 to 146 ms. Cause unknown.
- PR #346 was merged while GitHub CI was still running. The local build had passed, and CI on
  `main` passed afterwards.

### Open Questions / Blockers

- None. Open Items register reviewed: this session neither opened nor closed an item.

**How the work was kept off the learning app:** everything was done in a separate git worktree cut
from `main`, because the main checkout was on `feat/executive-english-foundation` with uncommitted
work. That checkout was not touched.

---

## Session: 2026-12-14/15 — Translator crash fixed; Ahrefs audit, AI discoverability and speed pass

**Shipped:** PR #339 (browser page translators no longer crash React islands; Sentry NY-ENG-C
resolved) and the 2026-12-15 SEO pass, listed item by item in `docs/SEO-MARKETING-PLAN.md`.

**Measured on production, Lighthouse mobile, before to after (two runs):** home 85 to 86-94,
courses 85 to 87-91, corporate 88 to 90-91, Spanish unit 1 88 to 90-92, Spanish logistics
interview post 81 to 87-88. Local runs scored 90 to 99, so do not quote local numbers.

**Deployed and verified (PR #340).** Sitemap resubmitted to Google; changed pages and the five
never-crawled sales pages submitted to Bing and IndexNow. `feedback-framework.pdf` still serves
an older Cloudflare copy without the canonical header (one-year cache); others checked are fine.

**Lessons**
- `public/fonts.css` had overridden the font faces in `global.css`, so the site preloaded a font it
  otherwise did not need. The faces now live only in `global.css`.
- All 21 Spanish guides named an author URL (`/es/sobre-mi/`) that returns 404. Now `/es/about/`.
- Ahrefs crawls about 200 of the 586 pages, so its "one internal link" and hreflang notices are
  artifacts of that limit. Its "0 traffic" is an estimate; Search Console is the real number.

**Decided by Robert, 2026-12-15:** AI training and AI agents are both allowed. Cloudflare,
Security, Settings, "AI Crawler and Agent access policies": Search, Training and Agents are all
on Allow. Verified live: robots.txt has no AI blocks, and GPTBot, ClaudeBot, ChatGPT-User and
PerplexityBot user agents get 200. Saving that dialog regenerates robots.txt from every setting in
it: with Agents on "Block on pages with ads" it disallowed ChatGPT-User and Claude-User sitewide,
so re-read the live robots.txt after any change there.

**Requested in Search Console, 2026-12-15:** indexing of the five never-crawled sales pages in
Open Items. All five were accepted into Google's priority crawl queue.

---

## Session: 2026-12-09/10 — Final exams draw from question pools, a prospect page in both languages, and every page must now ship EN + ES

### Accomplished

- PR #332: all eight final exams draw one of 3 versions per question slot, avoid the last attempt's versions (localStorage), and shuffle order. New Executive final exam (EN+ES). `validate:exam-pools` runs inside `npm run build`.
- PR #333 + #334: `/es/clases/` and `/en/classes/`, noindex pages to send WhatsApp prospects, paired by tkey `classes`. New build gate `bilingual-pairs-gate.mjs` fails any page without a built en-US and es-MX twin; it caught 26 pages emitting bare `hreflang="en"`/`"es"` (Base.astro bug, fixed) and a duplicate x-default on chat-test.
- PR #335: `/en/classes/` quotes $500 MXN only; no USD figure, because the exchange rate drifts (Robert).
- PR #336: chatbot welcome note shows only at ≥1024px with a mouse; phones and tablets get the bare icon. Uses the embed's `data-show-welcome-message` override; verified live at five device sizes.
- PR #337: removed "15 years of working with tech executives in Mexico, Colombia, and Brazil" from the sample intro in the 60-second template (EN+ES). A scan of all built pages found no other career-year claim about Robert.

### Decisions Made

- Exam pools: 3 versions per slot, drawn per slot so every attempt has the same coverage and difficulty (Robert chose 3).
- Every page ships in EN + ES, including noindex share pages (Robert, 2026-12-09; memory `feedback_every_page_bilingual`).
- Rewriting the other sales pages in the `/classes/` wording: Robert said leave things as they are (2026-12-10). Do not re-propose unprompted.

### Found, not this repo's work

- The ny-ai-chatbot admin Bot tab still carries CushLabs leftovers (name "CushLabs AI Assistant", CushLabs.ai instructions; widget switch is off, so the nyenglishteacher.com bubble is unaffected). `chat.nyenglishteacher.com/` redirects to a CushLabs-branded `/demo`. The live bubble answered "Robert spent 20 years in IT, 17 of them at a Fortune 500 company", which breaks claims-policy. All three are fixed in a ny-ai-chatbot session; Robert chose to leave them for now.

### Technical Debt

- Unused tkey `quiz/report` still in `src/lib/i18n.ts` (both report pages now use customHreflangs).

---


## Session: 2026-11-24/25 — The new courses became findable: footer and site map links, share images, a launch article, a reciprocal backlink, and a set for a superintendent student

### Accomplished

- PR #323: three more Conversation Briefings, EN+ES: workplace conflict (86 terms), impromptu speaking (85), winning people over (85). The series now has eight.
- PR #324: a "Free Courses" footer column on every page and a Free Courses section on the site index. Both read one list (`src/data/courseLinks.ts`) built from the registries. Also fixed a 21px horizontal overflow.
- PR #325: 40 dedicated 1200x630 social-share images for the 102 data-driven course pages, which used to show the generic logo. `scripts/og/course-og.py` generates them, and `src/lib/courseOg.ts` fails the build when one is missing.
- PR #326: the site index is now an interactive mind-map site map (six branches, 149 pages, search that ignores accents). It renders fully expanded without JS, so every link stays crawlable.
- PR #327: launch article "Your English Is Fluent. These Five Situations Are Where It Still Breaks." (EN + es-MX, tú). About 30 internal links per language. Social copy is in `content-marketing/` and has not been posted.
- PR #328: reciprocal backlink with Tom Otto's Speak Tech English. Our link to speaktechenglish.com is in the Keep Reading list of the senior-developers post. His side points to /en/services/tech-english/ and to the homepage (Launch Llama Tools link). Robert emailed Tom saying our link is live.
- PR #329: a Construction Superintendents collocations set (35 items, 5 groups, EN+ES), built for Robert's Colorado superintendent student. In the launch article, the job list is now bullets and every "Where to start" item links to the exact lesson.
- Every new URL is verified live in production and was submitted to Google (sitemap), Bing and IndexNow. Seven production deploys across the two days.

### Decisions Made

- The backlink to Speak Tech English lives in a blog post, not the footer or services pages. It sells self-study to the same audience.
- Tom's Speak Tech English link targets /en/services/tech-english/, not the homepage, because it carries topical relevance for a tech-English site.
- Robert's student is a young advanced learner who wants to improve his writing. Recommended Writing Better plus the Advanced course.

### Lessons

- Adding a role bank needs its OG images before the build passes, because `courseOg()` throws. The generator re-renders all 42 images, so revert the unchanged ones with `git checkout -- public/images/og/course/` and keep only the new files.
- Running `npm run preview` and the generator in one background command never reached Python. Run them as two separate commands.
- The collocations drill builds its bank selector on the client, so a new role is absent from the drill page's HTML by design. To confirm it's there, check the JS bundle.

### Immediate Next Steps

- [ ] (Don't break what pays: credibility with senior readers) Have the course content reviewed by a person, per the Open Items entry. The superintendent set gets a real reader first, through Robert's student.
- [ ] (Leverage, domain authority) When Tom Otto replies with his two URLs, check each one: our link is present, it points to the right target, and it has no `rel="nofollow"`.
- [ ] (Leverage) Robert posts the launch-article social copy from `content-marketing/` (X thread, Facebook EN and ES).
- [ ] (Leverage) Around 2026-12-08, check GSC for whether the new course pages are indexed or stuck in "Discovered – not indexed".

### Technical Debt

- `astro check` still reports the 6 pre-existing `TKey` errors in `src/lib/i18n.ts`. Not touched.
- Prettier reformatted parts of `src/lib/i18n.ts` in PR #329. The change is formatting only, but it adds noise to that file's blame.

---

## Session: 2026-11-23 — Robert's artifacts became site courses: collocations by job, Conversation Briefings, three master classes

### Accomplished

- PR #319: "The Right Words for the Job" artifact ported as a collocations reference + type-the-preposition drill under Verb Patterns (EN+ES, 155 expressions).
- PR #320: seven job-role collocation banks (logistics, finance, IT managers, software developers, doctors, surgeons, salon owners; 35 expressions each) with their own pages, sharing the one drill via `?role=`. Plus **Conversation Briefings** at `/en/course/conversation/`: American politics (Robert's artifact, 156 terms), Catholicism, Protestant Christianity, American suburbs, professional networking, each with search, filters and a ten-question check.
- PR #321: three master classes on a new shared lesson engine, ten lessons each, EN+ES — Speak to Persuade (`/en/course/persuasive-speaking/`, from Robert's "Observe, Infer, Narrate" deck and its six pictures), Disagree Without Damage (`/en/course/productive-conflict/`), Writing Better (`/en/course/business-writing/`, his writing artifact reworked from academic to business).
- All 92 new URLs returned 200 in production, are in the sitemap with hreflang, and were submitted to Google (sitemap), Bing and IndexNow. Three production deploys.

### Decisions Made

- "IT developer" and "full stack developer" were merged into one Software Developers bank; Robert listed them separately.
- The job-role pages extend the documented exception to "No Verb Patterns cheat sheet" (`docs/PROJECT-CONTEXT.md`); each targets "English collocations for <role>", not "verb patterns".
- Role pages got reference pages only; one shared drill page avoids 14 more near-duplicate URLs.
- The five topic pages were grouped as one series ("Conversation Briefings") with one card on the courses hub instead of five separate courses.
- New courses are data, not pages: `src/data/masterclass/types.ts` defines the lesson blocks and one component renders them. Adding a lesson needs a data file, a registry line and a tkey.
- Disagree Without Damage is scoped to peer conflict and debate so it does not re-teach the Executive Pushback frameworks.
- Spanish slugs for role pages use the field (`medicina`, `cirugia`) rather than a gendered job title.

### Lessons

- Six content writers launched at once exhausted the usage allowance mid-run and two died with work half done. Launch at most two at a time, and have each write one file completely before starting the next so a failure loses one lesson, not five.
- `global.css` beat Tailwind text colors again inside cards and dark boxes (`text-slate-300` rendered dark on a dark panel). New components set text color with an inline style or a scoped class. Caught only by looking at the screenshot.
- Astro collapses the whitespace between adjacent `{expr}` in markup ("Think60s"). Build the string in one template literal.
- A static `course/<name>/` directory and a dynamic `course/[masterclass]/` directory coexist without conflict; static routes win.

### Immediate Next Steps

- [ ] (Don't break what pays — public credibility with senior readers) Read the two religion briefings and one full course in Spanish; see the Open Items entry for the order.
- [ ] (Leverage) In about two weeks, check GSC for whether the new course pages are indexed or sitting in "Discovered – not indexed"; this domain needs internal links for new pages to get crawled, and the new courses are linked only from the courses hub.
- [ ] (Leverage) Add audio to the three master classes if they get traffic; the older courses have Azure TTS on every phrase and the new ones have none.

### Technical Debt

- `astro check` still reports 6 pre-existing errors in `src/lib/i18n.ts` (`category/pronunciation`, `category/corporate-english-training` missing from `TKey`). Not introduced this session, not fixed.
- The courses hub hero now lists eight master classes in one sentence; it wants a redesign rather than another clause.

---

## Session: 2026-11-03 / 2026-11-10

### Accomplished

- PR #315: email post (EN+ES) got Robert's photo hero (plate at `src/assets/blog-sources/business-email.webp`, cards moved to `gen-blog-photo-cards.mjs`) and a mid-article Do / Don't graphic (`scripts/one-off/gen-email-do-dont.py`). Also removed the logistics cards from `gen-blog-cards.mjs`: both generators wrote that path, so running the flat script overwrote the live photo hero.
- PR #316: Robert's "openings and closings by tone" graphics placed after the Quick answer, EN+ES, ~2 MB PNG → ~127 KB webp each.
- 2026-11-10: the email post was **orphaned** — zero internal links, and GSC showed both URLs "Discovered – currently not indexed", never crawled, 10 days after publishing. Linked from `email-phrases-that-make-you-sound-junior`, `slack-english-write-like-a-pro` and `english-register-for-spanish-speakers`, EN+ES (six links).
- `/en/courses/` re-check done (was due 2026-10-26), 28 days to 2026-11-10: 34 clicks / 411 impressions, average position **16.0** (14-day: 18.1). Clicks recovered (~8/week vs 4 at the low) even though average position fell. The exact target query "free online english classes for spanish speakers" sits at **1.9**; the slippage is on non-"free" variants ("online english classes for spanish speakers" 22.8, "english for spanish speakers" 67). The title already matches the winning query, so no rewrite.

### Lessons

- Astro double-escapes a straight `'` in markdown image alt text (`Don&amp;#x27;t` in the HTML, read aloud literally). Use a typographic `’` or reword.
- The publish checklist's "update internal links" step is the one that gets skipped. A new post with no inbound links sits in "Discovered – not indexed" on this low-authority domain.
- The site's highest-impression URL is the PDF `/assets/documents/10-common-mistakes-executive-english.pdf` (1,443 impressions, position 7.5, 0 clicks, 28 days). GSC withholds its queries (anonymized), so there is nothing to act on yet.

### Immediate Next Steps

- [ ] (Leverage) Around 2026-11-24, re-inspect both email-post URLs in GSC; if still "Discovered – not indexed", add a link from a high-traffic page (`/en/courses/` is not topical — pick a corporate or resources page).
- [ ] (Leverage) Next cluster post: "How to introduce yourself in English at work", idea 3 in `docs/seo/BING-AI-PERFORMANCE-2026-10-31.md` — ship it with its internal links in the same PR.

---

## Session: 2026-10-31

### Accomplished

- PR #308: booking form compares time zones on the booked day, not today (Chicago visitor, March slot now shows 11:00 AM CDT); label "Mexico City time (GMT-6)"; AGENTS.md migration (lossless split, `ignoreCommand` 228 chars, guard kept). Closes ny-eng in the fleet AGENTS.md rollout.
- Bing Webmaster key: literal removed from the public repo and rotated; old key verified dead (HTTP 400), new key in `.env` only (HTTP 200).
- PR #309: chat widget loads on first interaction (Bing was crediting the chat iframe's description to 421 pages); paginated blog descriptions made unique. ny-ai-chatbot shipped the matching host-side fix in its own session; verified here.
- Bing: top 100 pages submitted via SubmitUrlBatch, all 476 via IndexNow (twice). Removed two dead 2023 WordPress sitemaps (`eng-lesson-sitemap.xml`, `page-sitemap.xml`, both 404) from Bing; resubmitted `sitemap-index.xml`. Google Search Console already clean.
- PR #310: root cleanup (30 → 21 files). PR #311: `docs/seo/BING-AI-PERFORMANCE-2026-10-31.md`.

### Decisions Made

- **Off-site goal is domain authority and credibility, not corporate clients** (Robert, 2026-10-31). Judge backlink ideas on referring domains, not buyer reach.
- Bing key literal replaced with its env var name rather than carried into AGENTS.md: repo is public.

### Immediate Next Steps

- [x] (Don't break what pays) Re-pull `/en/courses/` position, overdue since 2026-10-26 — done 2026-11-10: `node scripts/seo/gsc-performance.mjs --by page --top 40`.
- [x] (Leverage) Build the ES email reference page ("Cómo escribir un correo en inglés…") + EN twin, per the Bing AI research doc.
- [ ] (Leverage) Robert runs the stories-repo session: footer link to www + his own story.

### Technical Debt

- `scripts/seo/.submissions/bing-webmaster.jsonl` logs only `bing-submit.mjs`; the batch scheduler and IndexNow scripts write nothing, so "what was submitted" can't be answered from the repo.

### Lessons

- Bing `GetUrlInfo` throttles (`ThrottleHost`) after ~20 calls and does not recover at 1 call / 30 s; per-URL index status is not obtainable in bulk. Submit instead.
- Bing `GetLinkCounts` reported **zero** inbound links on 2026-10-31.
- `/embed` on the chat host is a 404; the widget's real iframe is `/embed/chat`. The 404 page carried the layout's default description.

---

## Session: 2026-10-14

### Accomplished

- **Deployment rules written into `CLAUDE.md`** ("Vercel Deployments — Hobby plan
  limits"): one PR = one production deploy, preview guard stays (PR #307, `ignoreCommand`
  214/256 chars), pre-2026-10-13 branches merge `main` before first push, docs-only paths
  skip the build, no preview links, merge in one sitting.
- **Booking time-zone bug fixed on `fix/booking-timezone-label` (not yet merged).** The
  booking form compared the visitor's zone with Mexico City on *today's* date, so a US
  visitor booking across a DST change saw an unconverted, hour-wrong time labelled
  "Central Time (GMT-6)". It now compares on the booked date and the label reads
  "Mexico City time (GMT-6)" / "Hora de Ciudad de México (GMT-6)". `main` (with #307)
  merged into the branch. Robert is holding the merge for a Class 20 screenshot.

### Lessons

- `fix/privacy-website-chat-assistant` (local only, 2 commits, not on `main`) predates the
  preview guard — merge `main` into it before any push.

---


## Session: 2026-10-12

### Accomplished

- **GSC re-check pulled** (the ~2026-09-02 window, six weeks late). 73 clicks / 2,856
  impressions by page over 28 days, up from 18 clicks at the 2026-08-30 pull. Legacy-URL
  impressions did transfer: `/courses/` shows 1 impression, `/en/courses/` 402. The
  comparison pages and verb-pattern pages are indexed and sit at positions 4–16 with
  single-digit impressions. The connected-English pair shows no impressions at all. The
  real finding is the `/en/courses/` slip from 6.4 to 11.4 — new Open Item.
- **PR #297 merged and verified live.** Ungated audit guide at
  https://www.nyenglishteacher.com/en/guide/corporate-english-training-audit/ and
  https://www.nyenglishteacher.com/es/guia/auditoria-ingles-corporativo/ (FAQPage schema,
  hreflang pair, linked from both HR pages). The NotebookLM PDFs are replaced by PDFs
  generated from `src/data/corporate-audit.ts` via `scripts/build-audit-pdf.mjs` — real
  text, no watermark, correct accents, ES links `/es/reservar/`. Client logos on both
  corporate pages. Sitemap resubmitted to GSC; both URLs to Bing + IndexNow.
- **Unbacked numbers removed.** `200+` → `150+` (Robert's count) in the bio and quiz copy;
  every "200+ assessed" claim removed because the quiz has 6 submissions; Sourceability
  removed from the quiz pages.
- **`feat/verb-patterns-course` deleted.** All 19 files it added were already on `main`
  (squash-merged as PRs #212–#217); the course is live. Tip `ddf107d` if ever needed.

### Decisions (Robert, 2026-10-12)

- Bio number is **150+**. Logo use approved for the five companies above.
- Personal name: no LinkedIn Page, HARO not approved — parked.
- Cold outreach: not now.

### Lessons

- **Another Claude session committed to this working tree mid-session** (`ny-ai-chatbot`,
  PR #296 at 14:10), so `git checkout -b` branched from its commit, not `main`. Caught
  before commit via `git reflog`; rebranched from `main`. That session now uses a worktree.
- `@lib/*` is **not** a path alias here — import `src/lib` relatively.
- `astro check` has 6 pre-existing errors on `main` (category TKeys, corporate-package
  prop types). The deploy build does not run it.

---

## Session: 2026-09-12

### Accomplished

- **Removed every aggregate career-year count from the site** (PR #286, merged). The author
  bio opened "I spent 20 years in IT—17 at a Fortune 500," which `claims-policy.json`
  `biographical_facts.no_total_career_year_counts` and `voice-dna-nyet.json`
  `voice_boundaries.never_do` ban **by those exact two numbers**. Robert spotted it on a
  resource page.
- **Blast radius was 42 pages, not one.** The bio lives in one shared component,
  `src/components/free/GenericFreeAsset.tsx:894/899`, rendered by
  `src/pages/{en/resources,es/recursos}/[slug].astro` across all 21 EN + 21 ES free
  resources. Plus both About pages — body copy *and* `seoDescription`.
- Replaced with altitude and reach per the policy's own prescribed substitution: developer
  to Senior Manager, global teams across 42 countries. No duration anywhere.
- **Also fixed `5-minute-negotiation-script.json`** — its byline carried
  `15+ years experience | Based in New York`: a second year total, plus a location that is
  simply wrong (Guadalajara).
- **Verified all 21 resource PDFs are clean** — they do not carry the author bio, so future
  bio changes need only the component.

### Decisions Made

- **Fixed the year counts, left the company names.** The year count is a named hard rule
  with zero ambiguity; `200+ professionals` and the four client companies in the same
  paragraph are judgement calls that belong to Robert. Logged as an Open Item rather than
  silently rewritten.
- **`Fortune 500` stays.** It is an approved credibility anchor in the claims ladder — only
  the *duration* attached to it was banned.

### Immediate Next Steps

- [ ] Robert: confirm whether `200+ professionals` is counted or estimated, and whether the
      four client companies stay in the first-person bio. One reply clears both.

### Technical Debt

- None added.

### Open Questions / Blockers

- See the new Open Items entry — both are Robert-decisions, neither blocks a deploy.

### Lessons / Surprises

- **A naive PDF text scan can return a confident zero and prove nothing.** The first pass
  inflated raw `stream`/`endstream` blocks with zlib and reported 0 hits across 21 PDFs —
  but a positive control showed it extracted **0 characters** from a file that has text.
  `pypdf` then pulled 184,495 characters cleanly. *Any* extractor result is worthless
  without a positive control confirming it can see text that is definitely there.
- **One shared component is why a copy rule breaks at scale.** A single `aboutContent`
  object put a policy violation on 42 live pages. When auditing copy for a rule, grep the
  components before the pages.

---

## Session: 2026-09-11 — An outside review of the corporate page, acted on: a laptop-width header bug, one primary CTA, real proof, and a photo that shows the pressure

An external reviewer looked at the Spanish corporate program page against its English
twin and returned two rounds of findings — first copy and structure, then look and feel.
This session verified each claim by rendering both pages rather than reasoning about them,
fixed everything that was code, and said plainly which items need assets or a client's
permission and therefore are not code at all.

### Accomplished

- **PR #283 — the header wrap, which turned out to be worse than reported.** The reviewer
  saw two Spanish nav labels wrapping at 1280–1366px. Measured on the live site, Spanish
  wrapped `Sobre mí` and `Casos de Éxito` at **every width from 1024 to 1349** and crushed
  the logo to between 0 and 138px; **English hid the logo entirely at 1024–1100** and nobody
  had noticed. The desktop nav now appears from `xl` (1280) instead of `lg` (1024), nav
  labels are `whitespace-nowrap`, the logo link is `shrink-0`, and gaps tighten between 1280
  and 1535. Verified at 1024/1180/1263/1280/1349/1366/1536/1920 in both languages.
- **PR #283 — one dominant CTA on the corporate pages.** The hero gained a single "Agendar
  llamada de descubrimiento" / "Schedule a discovery call" button. The quiz CTA and the
  lead-magnet callout were demoted to text links via new opt-in props (`quizCta.style`,
  `LeadMagnetCallout variant`), both defaulting to the old button so the other 17 quiz pages
  and the two HR pages are untouched.
- **PR #283 — three verbatim pull-quotes** under the client roster (Driscoll's COO,
  Continental, Terramar COO), each asserted at build time to be a substring of the published
  testimonial. A retired testimonial drops its quote; a drifted excerpt fails the build
  rather than shipping a quote that is no longer verbatim.
- **PR #283 — the phone pricing table.** At 390px the team totals wrapped over three lines
  with the `≈` orphaned on its own row. MXN moved into the column headers, numeric cells are
  `whitespace-nowrap`, type is compact below 640px. Fits with no horizontal scroll at
  360/390/414 in both languages.
- **PR #284 — the product is finally visible.** The page spends four cards describing formal
  written deliverables and had never shown one. A styled sample of the Initial Student
  Profile now sits beside the card describing it, built only from the four section headings
  the page already claims plus neutral placeholder bars, labelled "Ejemplo del formato" /
  "Sample format". No fabricated participant data. Phase cards became flex columns with the
  price line pinned to the bottom, so Phases 2 and 3 stop floating. The client roster is set
  uppercase and letter-spaced so it reads as deliberate wordmarks rather than an unfinished
  placeholder.
- **PR #285 — the problem-section image.** Robert supplied a boardroom photo showing a
  manager under visible strain while a colleague presents. It replaced a stylised
  illustration that was shared with the executive-English page and did not match the
  flat-card aesthetic. Source PNG 1.79MB to an optimised JPG at 133KB, served as a 1024px
  webp.

### Decisions Made

- **`Challenge.astro` gained `imageAspect`, it did not get its crop changed.** The component
  hard-crops to `w-80 h-80 object-cover` — a 320px square — and ~18 service pages depend on
  that. The new prop defaults to `"square"`, and only the two corporate pages pass
  `"landscape"`. Verified after the change that both executive-English pages still serve the
  old 320x320 asset.
- **Client logo marks were not generated, and should not be.** The reviewer's top-priority
  item was replacing the text roster with real logos. No logo files exist in the repo, and
  putting Driscoll's, Sanmina or CEVA trademarks on a commercial sales page needs each
  client's permission. Generating lookalikes would be worse than the text. Escalated to
  Robert as a request to make, not a task to do.
- **The FAQ stayed at seven questions.** The reviewer suggested trimming to 3–4 and moving
  the rest to the HR page to stop duplicating effort. Checked: only one question overlaps
  between the two pages, so there is no duplication to consolidate. Declined with the reason.
- **The long copy was not cut.** The reviewer's own read was that length is not the problem
  and thin proof is. Proof was added instead.

### Debugging conclusions worth keeping

- **A scripted string-replace can silently no-op and everything still goes green.** The edit
  script for the image swap was reformatted by a PostToolUse formatter between being written
  and being run, so its EN replacement matched zero times. `npm run build` passed, the
  type-check passed, and the English page quietly kept the old image — caught only because
  both pages were rendered and their `img.currentSrc` compared. Every scripted edit in this
  session that asserted its match count behaved correctly; the one that used a bare
  `String.replace` on a formatted heredoc did not. **Assert match counts, then verify the
  rendered artefact, not the source.**
- **The header bug was a language-width bug, not a breakpoint-choice bug.** The nav was set
  to appear at `lg` (1024) and the English labels happened to fit there. Spanish labels are
  ~36px wider in total and never did. A layout budget that only works in the shorter language
  is not a working layout.

### Immediate Next Steps

Ordered by the operating ladder. **Revenue proximity puts the logo permissions on top** —
the corporate page carries the larger revenue line, and the reviewer's assessment and this
session's own reading agree that proof, not copy, is its weakest element.

1. **Ask three or four clients for permission to show their logo**, then add the marks to
   the roster. Driscoll's, Continental, Sanmina and CEVA are the strongest names and all
   four already have named published testimonials, which makes the ask easy. Cheapest
   credibility gain available on the page; blocked only on the ask.
2. **Resolve the Hugo López title mismatch.** English says "Testing & EPM Manager", Spanish
   says "Gerente Senior de Programas", and the pull-quote now surfaces it on the corporate
   page in both languages. One is wrong. Fix the `position` field in whichever of
   `src/data/testimonials/{en,es}.ts` is stale.
3. **Optional: three more deliverable mockups** matching the Initial Student Profile sample,
   so all four deliverable cards carry a visual. Pure code, no assets. Held back because four
   document mockups in one section may read as repetitive rather than as proof.

### Technical Debt

- **`src/components/sections/Logos.astro` is used by no page**, and
  `src/assets/images/logos/logoipsum-*.svg` are eight unremoved template placeholder logos.
  If real client logos arrive, that component is where they should render — it already does
  grayscale-to-colour on hover. If they never arrive, both the component and the eight SVGs
  should be deleted. Do not delete before the roster decision above is settled.
- **`<Image>` in the square branch of `Challenge.astro` still has no `width`**, so ~18 pages
  ship a 400px-wide asset into a 320px box. Minor, pre-existing, and left alone deliberately
  to keep this session's blast radius to the corporate pages.

### Open Questions / Blockers

- **Will the clients say yes to logo use?** Unknown until asked, and the answer decides
  whether `Logos.astro` gets revived or deleted.
- **The hero background photo and a second brand accent colour were both raised by the
  reviewer and both deliberately left alone.** The hero needs a real asset; the accent colour
  is a brand decision that would reach every page on the site through the CSS custom
  properties behind `tailwind.config.mjs`.

### Files Touched

- `src/components/Header.astro` — nav breakpoint `lg` to `xl`, nowrap labels, `shrink-0` logo,
  lang-switcher JS and CSS hooks moved from breakpoint class names to `data-switcher` attributes
- `src/components/sections/InnerHero.astro` — optional single `cta`
- `src/components/sections/Challenge.astro` — `quizCta.style`, `imageAspect`
- `src/components/sections/LeadMagnetCallout.astro` — `variant`
- `src/pages/es/servicios/paquete-corporativo.astro`
- `src/pages/en/services/corporate-package.astro`
- `src/assets/images/services/corporate-meeting-pressure.jpg` (new)

---
## Session: 2026-09-08 — The corporate pages stopped selling English lessons and started selling performance

### Accomplished

- **#280 / #281 — repositioned both corporate pages** on a sentence Robert set and wants protected:
  *El problema no es el conocimiento del inglés. Es el desempeño en inglés bajo presión profesional.*
  It is now the problem-section H2 in both languages. New ES hero: *"Tus gerentes ya hablan inglés.
  El reto empieza cuando la junta importa."* Seven observable outcomes replaced five abstractions;
  Phase 2 renamed to *Desempeño frente al Equipo Directivo*; `equipo de gestión` and
  `presión de pares` / "peer pressure" are gone from the codebase outside blog content.
- **#278 — closed four contradictions between the home page and the corporate page**: the 600 vs
  500 MXN premium is now explained rather than repriced, the "formal reviews" deliverables section
  was ported EN→ES (its absence was why the ES meta promised *seguimiento mensual* with nothing
  behind it), the ES page stopped linking the EN quiz, and the home pages finally link the program.
- **#279 — the site now says 30 minutes**, which `cloudflare-worker.js` has always booked
  (`:389` 30-min slots, `:406` 30-min window, `:473` event = start + 30). Copy said 15 or 20 in
  29 files. Also fixed a stray space before the comma in `TestimonialCard` /
  `ExpandableTestimonialCard` — shared, so it was on every testimonial site-wide.
- **Answered the GSC "Not found (404)" alert** with a new `scripts/seo/gsc-404-audit.mjs`:
  **215 ranking pages, zero 404s**; 476/476 sitemap URLs return 200; five intentional 308s.
- **Reviewed the corporate audit PDF** and bulk-submitted all 476 URLs to IndexNow, clearing
  Ahrefs' "changed pages not submitted" (+89, caused by our own shared-component edits).

### Decisions Made

- **30 minutes is the discovery-call standard** — Robert's call, from experience (sometimes 20,
  usually 30 once questions start). It also matches what the calendar invite always said.
- **Did not reprice the corporate rate.** 600 MXN was consistent across page, HR page and schema,
  so it was deliberate; the missing thing was the sentence saying what the extra 100 buys.
- **Held the EN port back one cycle** while the Spanish positioning was still being shaped, then
  shipped it — divergent hreflang twins were the larger risk once Spanish settled.

### Immediate Next Steps

- [ ] Open the 2026-09-08 Ahrefs crawl in the Site Audit UI and read the 2 errors by URL.
- [ ] Build the ungated `/es/guia/auditoria-ingles-corporativo/` page (+ EN twin).
- [ ] Robert: regenerate the audit PDF, or approve rebuilding it as HTML slides.

### Technical Debt

- `scripts/seo/gsc-performance.mjs` **truncates the page column when it prints**, so piping its
  stdout yields chopped URLs. It cost a wrong result this session (80 "broken" pages that were
  measurement artifacts). Use `gsc-404-audit.mjs` or the API directly for anything programmatic.
- Four pre-existing `TKey` type errors in `src/lib/i18n.ts` (`category/pronunciation`,
  `category/corporate-english-training`) fail `build:check` but not `build`. Untouched.

### Open Questions / Blockers

- None blocking. Five production deployments used today.

---

## Session: 2026-09-06 — Homepage social proof made honest, and the bare domain stopped bouncing through JavaScript

Four PRs, #273 through #276, across two calendar days. All merged, all verified in
production.

### Accomplished

- **PR #273** — replaced the mid-page CTA band on both homepages. It was
  `bg-gradient-to-r from-primary to-secondary` (blue → gold) with a second blurred
  gradient stacked on top; Robert called it a rainbow smear. Now a solid brand-navy panel
  with corporate-scale padding. Same PR brought the English homepage level with the
  Spanish one after #272: matching trust line, 500 MXN hero microcopy, 15-minute
  diagnostic framing on both CTAs, and the offer/pricing panel after the testimonials.
- **PR #274** — fixed the CTA body copy, which shipped invisible. See Decisions.
- **PR #275** — the homepage now names four companies in the hero and shows those same
  four in the cards below. It had been naming one set and showing another, including
  Smarttie after Smarttie was removed from the trust line.
- **PR #276** — the bare domain now 307s at the edge for every visitor. Spanish already
  did; everyone else got a 200 and a 28.7 KB page whose only job was
  `window.location.replace("/en/")` in client JS. `src/pages/index.astro` deleted.

### Decisions Made

- **Homepage companies: Driscoll's México, Continental, Sanmina Corporation, CEVA
  Logistics.** Chosen on recognition with Guadalajara senior professionals, researched
  rather than assumed. Continental runs ~2,700 people in Tlajomulco since 2001; Sanmina is
  named with Flex, Jabil and Foxconn as an anchor of the GDL electronics cluster
  (+60,000 direct jobs 2020–2024).
- **Terramar Brands stays off the homepage.** It is a *multinivel* direct-sales cosmetics
  company out of Aguascalientes — its own LinkedIn says so. Alberto Escobar (COO) and
  José Antonio López (HR Director) are real clients and stay on the testimonials page, but
  the brand signals a different market than the C-suite and IT audience the homepage
  addresses. **100 Ladrillos** also dropped from the four: a genuine CNBV-regulated fintech
  and the only founder voice, but narrower recognition. One-line swap if Robert disagrees.
- **Trust-line company names deliberately left unlinked.** The hero has one job and #272
  cut it to a single CTA; four links there create four exits from the
  highest-converting block. The whole line remains one low-prominence link to the
  testimonials page. An anchor jump to `#testimonials` would be worse — it throws a cold
  visitor past the problem and the offer straight to proof they have no context for.
- **English stays the default fallback at `/`.** Browsers set to Spanish already get
  `/es/` from the `^es.*` rule; the fallback only catches visitors who chose an English
  browser, and English is the right guess for them. The mechanism was the bug, not the
  default.
- **Both `/` rules are 307, not 301, on purpose.** The response varies by
  `Accept-Language`; a permanent redirect gets cached by the browser and pins a visitor to
  one language for good.

### Debugging conclusions worth keeping

- **`src/styles/global.css:83` beats every Tailwind text-colour utility.**
  `.site-container h2, h3, p, li { color: inherit }` has specificity (0,1,1); `text-gray-300`
  has (0,1,0). So a `<p>` inside `.site-container` inherits the section colour and ignores
  its class — which is why the CTA description shipped invisible on the navy panel. The
  headline survived only because `global.css:50` declares `.text-white` with `!important`.
  Working dark sections on this site get around it with `text-white` on the container plus
  an inline `style="color:…"`. **The root fix — rewriting the rule as
  `:where(.site-container) p` — was deliberately not taken: it changes text colour on
  500+ pages.**
- **`vercel.json` rejects unknown keys.** A `"comment"` property inside a redirect object
  fails schema validation and breaks the deploy. Caught before pushing; the rule-order
  note went into `CLAUDE.md` instead.
- **Verify visual changes by rendering them.** PR #273 shipped unreadable text because
  class presence in the built CSS was treated as proof of contrast. Headless Chrome is
  already on the machine — no Playwright needed — and
  `--run-all-compositor-stages-before-draw` is required or the screenshot comes back blank.
  Full recipe in the `feedback_render_before_shipping_visual_change` memory.

### Immediate Next Steps

- [ ] Fix the Sourceability claim on the quiz pages (new Open Item). Revenue-proximate by
      the operating ladder — it is an unbacked public claim on a buyer-facing page, and
      "don't break what pays" outranks everything else on the list.
- [ ] Decide whether to strip Free Courses, Quiz Promotion and Recent Posts off the English
      homepage so it matches the Spanish funnel exactly. Left undone on purpose: those are
      the largest internal-linking surface on the site, so it is an SEO decision, not a
      design one.
- [ ] Watch the GSC window for `/` — it was `noindex` and crawled 2026-09-03; it is now a
      307. Nothing should change, since it was never indexed.

### Technical Debt

- `global.css` overriding Tailwind text utilities is unfixed and will bite again. Every new
  dark panel needs `text-white` on the container or an inline colour.
- Card quotes for Continental and Sanmina are hand-trimmed excerpts living in
  `src/data/testimonials.ts` / `testimonials-es.ts`, separate from the full versions in
  `src/data/testimonials/`. A comment now ties the card set to the hero trust line, but
  nothing enforces it.

### Open Questions / Blockers

- None. Everything opened this session is either merged or in the register above.

---

## Session: 2026-09-05 — Spanish homepage rebuilt around qualified coaching calls

### Accomplished

- Reordered `/es/` around the paid-coaching decision: real-work methodology and named
  testimonials now precede the offer; the nine-course library, assessment and blog were
  reduced to secondary links after the conversion content instead of competing with it.
- Rewrote the hero to name the audience, mechanism, investment and client proof above the
  fold. Added a dedicated offer block for the 500 MXN private session and 6,000 MXN
  12-session plan.
- Standardized the primary action as a free 15-minute professional-English diagnostic,
  removing the homepage's contradictory 30-minute promise and aligning `/es/reservar/`,
  the FAQ and booking widget.
- Added booking qualification for role/company, the real professional situation to prepare,
  and readiness for the 500 MXN investment. Answers are appended to the existing booking
  `notes` payload, so the Cloudflare booking API required no change.
- Formatted all five implementation files. Changed-file ESLint passed; `git diff --check`
  passed; both local routes returned 200 and contained the new conversion and qualification
  content. Blog SEO validation and all 21 JSON resource audits passed during prebuild.

### Decisions Made

- Price is shown before booking because the objective is qualified calls, not maximum call
  volume. A prospect who cannot invest 500 MXN should self-select before taking a calendar
  slot.
- Free learning content remains discoverable, but no longer interrupts the paid homepage
  narrative.
- Qualification data stays inside the established notes field until lead volume justifies a
  schema or API expansion.

### Immediate Next Steps

- [ ] After deployment, verify the desktop and mobile homepage, submit one test booking, and
      confirm the role/company and investment-readiness lines arrive in the calendar event.
- [ ] Compare qualified bookings over the next 30 days against the pre-change baseline.

### Technical Debt

- Full Astro build could not start Vite inside the restricted Windows sandbox (`spawn EPERM`).
  Prebuild validations and changed-file lint are green; production/CI build remains the final
  verification gate.

### Open Questions / Blockers

- None in the implementation. Production verification remains open until deployment.

---

## Session: 2026-09-02 — Ahrefs health score fixed to 0/0, and Robert set the real corporate target

### Accomplished

- **Fixed the four Ahrefs findings that were genuinely this site's fault** (PRs #270, #271 —
  full detail already logged under 2026-09-01's entry, since the fix work started there and
  finished after midnight): `serviceType` removed from `ProfessionalService` schema, 12 dead
  category links closed at the source, ~200 links to a trailing-slash redirect fixed, and a
  stale `vercel.json` rule that was shadowing the new corporate hub behind a 308 removed.
  Verified against production: `validator.schema.org` 0 errors/0 warnings,
  `npm run validate:redirects` 166/166 clean, full sitemap resubmitted to IndexNow (476 URLs).
- **Robert answered the capacity-ceiling question** in `docs/CORPORATE-ACQUISITION-STRATEGY.md`
  directly: his teaching calendar is full, and the real corporate target is **one more
  account, ideally 2–3 students** — not the ~5-seat account the plan modeled, and not urgent.
  Strategy doc and Open Items updated same-session so outreach volume doesn't get scaled to a
  bigger number than the one he actually wants.
- Ran closeout: memory swept for unwritten decisions (found and fixed one — the capacity
  answer — before it could be lost), session log reconciled, accomplishment logged.

### Decisions Made

- **Corporate outreach target is small, not a growth campaign.** Robert's own words: "not
  worried about it." Reframes items 1–3 in the strategy doc as opportunistic, not urgent.

### Immediate Next Steps

- [ ] Confirm the next Ahrefs crawl reads 100 (see Open Items — 85% confidence, named
      uncertainty is the unnamed "orphan page" finding).
- [ ] Book the referral asks and GBP refresh (strategy doc Tier 1) — cheapest, closest to
      money, and now has a concrete small target to hit.

### Technical Debt

- None new this session.

### Open Questions / Blockers

- None new — see Open Items register for standing items (cold outreach, GMB log, GSC
  re-check windows, the personal-name decision).

---

## Session: 2026-09-01 — A second opinion overturned yesterday's corporate conclusion, and the corporate search foundation got built

### Accomplished

- **Took a critique seriously and it was right on three counts.** Yesterday's conclusion —
  "organic is not a corporate channel, and it isn't a keyword problem" — did not survive
  checking. (1) The diagnosis counted `capacitación ×7, corporativo ×17` and called that a
  keyword check; the Spanish corporate page's **title and H1 contained none of `para
  empresas`, `capacitación` or `Guadalajara`**, so the page had never attempted the category.
  (2) Berlitz, EF and Harmon Hall were named as the competitive wall **without the SERP ever
  being looked at**; searching returns none of them, and three of six results target
  Guadalajara **Spain**, two advertising `cursos bonificados`, a Spanish FUNDAE term with no
  Mexican meaning. (3) The `tú` cleanup had not reached the corporate pages.
- **PR #269 — the corporate search foundation.** New category page
  `/es/ingles-para-empresas-guadalajara/` plus its English twin, both leading with the
  category term in title and H1. The three corporate pages now target three different
  intents instead of one keyword: category page → broad term, `paquete-corporativo` →
  the 12-week program, `para-rh` → the HR evaluator.
- **Fixed the orphan problem I created.** The new pages were linked from nothing but
  `i18n.ts`. Now linked from both services indexes and both program pages. An unlinked page
  does not rank, so shipping them as-is would have wasted the whole exercise.
- **Corporate conversions are now measurable, and nothing new had to be built.** Every
  corporate-guide download already wrote `source_page` to Neon; the category pages simply
  were not wired to that form, and nothing read the column back. Added
  `scripts/seo/corporate-leads.mjs`. **Baseline: 5 leads in 365 days, all April 2026, none
  since.** Crucially this signal is bot-proof — a crawler does not submit a form — which
  makes it trustworthy where the Vercel pageview number is not.
- **11 `usted` strings converted to `tú`** across `LeadMagnetCallout` and `LeadMagnetForm`,
  including success and error states.
- **`para-rh` title cut from 79 to 42 characters.** Google truncates around 60, so half of
  it had never been visible.
- **PR #267 homepage titles reworked** to carry category, city and differentiator together
  rather than differentiation alone.
- **PRs #270 and #271 — the Ahrefs health score, back from 99.** Reproduced the crawl's
  findings locally against `dist/` instead of trusting it. (1) The 201-page structured-data
  error was `serviceType` on `ProfessionalService`, which `validator.schema.org` names as an
  unknown field — it belongs to `Service`. Removed; production now validates 0 errors /
  0 warnings. (2) Twelve dead category targets: `CategoryPill` slugified any free-text post
  category into a `/category/` URL whether or not a hub existed. It now renders unmatched
  categories as text, and Pronunciation and Corporate English Training became real hubs
  (five posts each) with i18n and translation-map entries. (3) Every quiz entry link lacked
  the trailing slash the site is canonical on — 32 source files plus two site-index template
  strings. `/es/book/` was hitting a 301 from three sources. (4) Four `vercel.json` rules
  written to rescue the old corporate-category slug were now **hiding the new hub behind a
  308**; removed, and `validate:redirects` confirms 166/166 rules land 200. Not touched:
  the AI-bot block (robots.txt disallows nothing, so it is a Cloudflare edge setting — Robert's
  call), the hreflang-crawl notice (Ahrefs analysed 205 of ~500 URLs; that is its crawl
  budget), and the quiz-results flow redirect (intentional, on a lead surface).

### Decisions Made

- **Category page owns the broad term; program and HR pages do not.** A comment on each new
  page records the rule, because the predictable future error is someone "improving" a title
  straight back into cannibalisation.
- **Client rosters are filtered against published testimonials, never hardcoded.** A company
  name renders only while it still has a live named testimonial, so pulling a testimonial
  retires the claim automatically.
- **Kept the differentiator in the homepage title** rather than accepting the proposed
  pure-category replacement. Both fit inside 60 characters, so the trade-off was false.

### Lessons and Surprises

- **Counting word occurrences is not a keyword check.** This was the sharpest correction of
  the session. Title, H1 and intent alignment decide targeting; frequency in body copy does
  not, and reporting frequency as evidence produced a confidently wrong conclusion.
- **Naming competitors without looking at the SERP is the same failure as any other
  unverified assertion** — and it was used to argue *against* doing work, which is the
  expensive direction to be wrong in.
- **An audit's scope is part of its result.** The `tú` audit covered
  `src/content/blog/es/` and reported the register item settled. Two shared components on
  the corporate conversion surfaces still said `usted`. The finding should have been stated
  as "all blog posts use tú," not "the site uses tú."
- **A helper that prepends will duplicate a block if the anchor is also inside the
  replacement.** Did exactly that on the services index, caught it by grepping the count
  rather than by reading the diff.

### Files Touched

`src/pages/{es/ingles-para-empresas-guadalajara,en/corporate-english-training-guadalajara}/index.astro`
(new), `src/lib/i18n.ts`, `src/pages/{en,es}` services indexes and corporate/HR pages,
`src/components/sections/LeadMagnet{Callout,Form}.astro`,
`scripts/seo/corporate-leads.mjs` (new), `scripts/azure-pronounce-lab.mjs`,
`docs/SESSION_LOG.md`.

---

## Session: 2026-08-30 — Reader-chosen TTS voices, a brand pronunciation lexicon, the logistics post, and a register sweep

Started as "this British voice sounds mechanical" and ended up rebuilding how audio works
across the whole site.

### Accomplished

- **PR #261 — the voice layer.** The mechanical sound was never the voice: every speakable
  page ran through a hardcoded `prosody rate="0.9"`, and time-stretching a neural voice is
  what makes it sound synthetic. Rate is now per-post (`ttsRate`), defaulting to the same
  0.9 every existing page was authored against. Added `ttsVoiceOptions`, a reader-facing
  Male/Female switcher rendered above the post and repeated down it, every instance driving
  one page-wide setting through a single delegated listener. The British posts pair
  `en-GB-Ollie:DragonHDLatestNeural` with `en-GB-Ada:DragonHDLatestNeural`; all 12 other
  speakable posts pair `en-US-Andrew:DragonHDLatestNeural` with `en-US-Ava:DragonHDLatestNeural`,
  male first. Both members of each pair are the same DragonHD tier on purpose — an HD male
  against a standard female makes choosing the female voice feel like a downgrade.
- **The apostrophe dependency, removed.** `SpeakEnglish.astro` stripped U+0022 and U+0027.
  Contractions survived *only* because smartypants had already rewritten the apostrophe to
  U+2019 during the build. Turning smartypants off for any unrelated reason would have
  silently started sending "Thats" to Azure on every speakable page, with nothing visibly
  wrong in review. Now strips double quotes only. Measured: of 57 speakable phrases on the
  British post, 9 contain an apostrophe; with smartypants simulated off the old class dropped
  all 9, the new one drops none.
- **A brand pronunciation lexicon.** Azure said "CushLabs" wrong. Robert picked
  `ˈkʊʃlæbz` by ear from generated samples — the vowel in *cushion*, not *hush*. Implemented
  as `PRONUNCIATIONS` in `api/tts/synthesize.ts`, applied to every request, rather than a
  `data-phoneme` attribute per mention: a per-mention tag has to be remembered forever and
  the one that gets forgotten is the one that mispronounces the company. The page still
  spells CushLabs correctly. Works mid-sentence, case-sensitive, word-bounded.
- **PR #262 — logistics job interview post, EN + ES.** Written against the NYET voice and
  ICP. Ten before/after answers on real operational vocabulary, 22 speakable phrases per
  language, FAQPage schema. Links to the `interview-prep` and `logistics-english` service
  pages, which had no blog content feeding them. Carries Andrea Oliveira's testimonial
  (Director of Business Development, CEVA Logistics) — already published on the site and
  cleared by Robert; she was coached on interviews specifically, which is exactly what the
  post teaches.
- **Register sweep.** GSC pulled (see the open item), the ICP banned-claim item closed on
  verification, the cold-email sending domain verified over DNS, the Vercel Analytics 404
  reproduced and narrowed to a single dashboard question.
- **Social files** written for both the British and logistics posts in `content-marketing/`,
  which the CLAUDE.md publishing checklist requires and which had been skipped for both.
- **Spanish register recorded.** All ~40 published ES posts use `tú`; none use `usted`. The
  writing system's `copywriting` router asserts NYET is `usted` and is wrong about this repo.
  Robert confirmed `tú`. Written into this repo's CLAUDE.md so it stops being re-litigated,
  and the three remaining `Escuche` card footers were regenerated as `Escucha`.

### Decisions Made

- **Did not change the global 0.9 rate**, even though 1.0 fixed the reported problem. Twelve
  other posts were authored against 0.9 and several are pronunciation drills where slow is
  the pedagogical point. Rate became per-post instead. Robert later confirmed 1.0 site-wide
  reads fine.
- **Lexicon over per-span attribute** for the brand name, per above.
- **`tú` over `usted`** for Spanish, matching forty published posts rather than a skill file.
- **Kept the English answer lines in English inside the Spanish post.** The reader is going
  to say those sentences in an interview; translating them would destroy the deliverable.

### Lessons and Surprises

- **A green type-check is not evidence the code works.** The first lexicon implementation
  passed `astro check` with zero errors and was completely broken: a word boundary written
  inside a template literal became a backspace character, so it would have matched nothing
  and shipped a mispronounced company name looking perfectly healthy. Only executing it
  caught that. The function was rewritten to contain no escape sequences at all, and the
  real source is now exercised directly rather than trusted because it compiles.
- **The tool chain silently ate backslashes** in heredocs three separate times, which is what
  produced that bug. Anything containing escape sequences now goes through the Write tool.
- **Three deploy-wait cycles were lost to bad detectors**, roughly 25 minutes, each time
  waiting on a deployment that had already succeeded — Astro inlines the component script, so
  looking for it in external JS found nothing; esbuild rewrites `\u` escapes to literal
  characters, so searching for the escaped form found nothing. Check what the build actually
  emits before writing a detector against it.
- **The repo's own SEO gate earns its keep.** It caught both new meta descriptions over 160
  characters before they could ship.
- **Guessed URLs are worth checking.** Two Spanish service paths in the new post were wrong
  on the first pass (`preparacion-entrevistas`, `ingles-logistica`) and were caught by
  resolving all 13 internal links against `dist/` rather than trusting them.

### Files Touched

`api/tts/synthesize.ts`, `src/components/blog/SpeakEnglish.astro`, `src/content.config.ts`,
`src/pages/{en,es}/blog/[slug].astro`, all 14 speakable blog posts, `astro.config.mjs`,
`scripts/gen-blog-cards.mjs`, `scripts/gen-blog-photo-cards.mjs` (new),
`scripts/azure-list-voices.mjs` + `azure-voice-samples.mjs` + `azure-pronounce-lab.mjs`,
`docs/AZURE-TTS-VOICES.md`, `CLAUDE.md`, `content-marketing/` (2 new files).

---

## Session: 2026-08-25/26 — Duplicate quiz submissions fixed, every paid API surface rate limited

Started as consultation prep for a live lead and turned into two production fixes.

### Accomplished

- **Lead prep for Luis E. Garcia** (10:00 consult, executives quiz, 35/100 "Credibility
  Gap"). Reconstructed his exact answers from Neon. The diagnostic that mattered: he
  self-scored **confidence 60 but clarity 15**, picking the rock-bottom option on Q1 —
  "people leave with different interpretations of the same message." Confident and
  unclear, not nervous. There is **no shareable results URL** — `QuizReport.tsx` is
  `client:only` and renders from `sessionStorage`, so the report only ever existed in the
  lead's browser. Reproduced it via a console snippet that seeds the three keys.
- **PR #251 — duplicate quiz submissions.** One lead produced 3 DB rows, 3 admin emails,
  3 emails to the lead, and 3 billed Haiku generations. Two compounding causes: the
  submit handler had no in-flight lock or button disable, and the API generated the AI
  assessment (up to 8s) **before** the INSERT — so the button looked dead long enough to
  invite re-clicks, and a re-click arriving mid-flight found no row to collide with.
  INSERT now runs first with the assessment written back by UPDATE; a same-email +
  same-quiz submission inside 10 minutes short-circuits. Fixed in both `en` and `es`.
- **PR #252 — rate limiting on every paid API surface.** All four `api/` endpoints were
  public, unauthenticated, and spent money per call. Added `api/_lib/rate-limit.ts`,
  a Postgres-backed sliding window, plus `rate_limit_hits` (migration applied to Neon).
  `quiz/submit` and `corporate-guide/download` 5/min + 20/hr, `capstone/blob-upload`
  3/min + 15/hr, `tts/synthesize` 30/min + 300/hr.
- **PR #253 — rate-limit window keys.** Caught by verifying against production rather
  than trusting the build. Every window both reads and writes the counter table and all
  windows of a rule shared one key, so each counted the others' inserts and the rule
  burned its budget N times faster. Window length is now part of the key.
- **Deleted Luis's 2 duplicate rows**, kept `f5aa76e1` (earliest). Verified first: zero
  `quiz_answers` rows referenced them and all three were identical (`status: new`, no
  admin notes, CTA never clicked).

### Decisions Made

- **Postgres instead of the Upstash Redis default for rate limiting.** Provisioning
  Upstash needs an interactive dashboard flow, and the property that actually matters is
  a durable store _shared across serverless instances_ — an in-memory `Map` is worthless
  on Vercel. These endpoints see a handful of requests a day, so Redis latency buys
  nothing. `consume()` swaps to `@upstash/ratelimit` without touching call sites.
- **The limiter fails open.** These are lead-capture endpoints: losing a real lead to a
  limiter hiccup is worse than briefly letting abuse through, and every caller needs the
  same database one line later anyway.
- **`api/capstone/listen.ts` deliberately not limited** — GET playback proxy with strict
  blob-hostname validation; throttling it would break a learner replaying their own
  recording.
- **Imports use the `.js` extension form.** The project is `"type": "module"` and a
  build-time resolution failure in the shared lib would 500 all four endpoints.

### Verified in Production

- Duplicate guard: two identical submissions 3.3s apart (the real incident's interval)
  → 1 row, same `submission_id`, second flagged `duplicate: true`. Test row deleted.
- Rate limiter after #253: `400, 400, 400, 400, 400, 429, 429` — exactly 5 through, 429
  with `Retry-After: 60` on the 6th, and each window key holding its own 5 rows.
  Limiter rows deleted.

### Technical Debt

- `quiz_answers` table is **never written**. `api/quiz/submit.ts` stores per-question data
  in the `answers` JSON column instead, and `src/lib/db.ts`'s `getSubmission()` still joins
  the empty table. Dead schema plus a second copy of the query path.
- The limiter's count-then-insert is one statement but not a true transaction — two
  genuinely simultaneous requests can both pass. Accepted: this stops budget floods, not
  exact quotas.
- Carried from 2026-08-24: `src/lib/db.ts` / `src/lib/neon.ts` remain unimported duplicates
  of the logic `api/quiz/submit.ts` implements inline.

### Immediate Next Steps

- [ ] Delete the two `TEST DELETE ME - dupe guard` emails in the inbox — artifacts of the
      duplicate-guard verification, not leads.
- [ ] Reply to Luis Garcia. He viewed his report but never clicked its CTA — he booked by
      some other path, worth asking how.

### Open Questions / Blockers

- Three different AI assessments were generated for Luis (one per duplicate). Which one his
  browser rendered is unknowable — they are stored per row and only one reached him.

---

## Session: 2026-08-24 — Hostinger decommissioned, leaked DB password redacted

### Accomplished

- PR #247 — redacted live Hostinger MySQL connection values (host, database, user,
  password) from `docs/features/DATABASE_MIGRATION.md`. They were committed in plaintext
  on 2025-12-21 and sat in this **public** repo for ~8 months. Added a HISTORICAL banner.
- PR #248 — HISTORICAL banners on `docs/architecture/HYBRID-ARCHITECTURE.md`,
  `docs/deployment/DEPLOYMENT-GUIDE.md`, `docs/SESSION-SUMMARY-2025-11-27.md`;
  `docs/BUSINESS-CASE.md` hosting line corrected Hostinger → Vercel.
- PR #249 — deleted `public/.htaccess`. It was served publicly at
  `https://www.nyenglishteacher.com/.htaccess` (HTTP 200), exposing the CSP and
  security-header config. Removed the "update BOTH `vercel.json` AND `public/.htaccess`"
  instruction from `CLAUDE.md`, `docs/AZURE-TTS.md`, `docs/BLOG-SYSTEM-PLAYBOOK.md`.
- Robert deleted the Hostinger database, files, and plan. **Verified after:** `/.htaccess`
  → 404, homepage → 200, all six security headers live, 3 Cloudflare MX records intact,
  `api/quiz/submit` → 200. NY English Teacher is fully off Hostinger.

### Decisions Made

- Skipped exporting the MySQL database before deletion: Robert's call, the rows were his
  own test submissions from the Dec 2025–Feb 2026 window.
- No git-history rewrite for the leaked password. Deleting the database it opened is the
  real remediation; force-pushing a public repo's history buys nothing once the target is gone.
- Kept `src/lib/db.ts` / `src/lib/neon.ts` despite having zero importers — `api/quiz/submit.ts`
  uses its own inline `neon()` client. Not deleted this session; noted below.

### Immediate Next Steps

- [ ] Change that password anywhere else it is reused — the only remaining exposure.

### Technical Debt

- `src/lib/db.ts` and `src/lib/neon.ts` are unimported duplicates of the DB logic that
  `api/quiz/submit.ts` implements inline. Two copies of the quiz schema can drift silently.
  Carried since the 2026-02-09 Neon migration; first flagged 2026-06-13.

### Open Questions / Blockers

- None.

---

## Session: 2026-08-13 — connected-English content sprint: blog pair, hero, four comparison pages

### Accomplished

- PR #242 — blog pair "Why Grammatically Correct English Can Still Sound Disconnected"
  (`why-correct-english-sounds-disconnected` / `ingles-correcto-pero-desconectado`), repositioning
  Robert's 30-page academic-writing lesson as executive frameworks (Claim→Evidence→Explanation→Link,
  Look Back→Connect→Move Forward). Live, GSC/Bing/IndexNow submitted, structured data verified.
- PR #243 — hero image (1600×900 webp, 88 KB) on both language versions.
- PR #244 — four X-vs-Y comparison pages EN+ES (8 URLs): `i-hear-you-but-vs-and`,
  `i-disagree-vs-i-see-it-differently` (Executive Pushback); `i-think-vs-my-read-is`,
  `does-that-make-sense` (Drive the Decision). i18n registered, hub-linked, all 200 in production,
  all submitted. **Closed the register's top item, verified end to end.**
- Social drafts at `content-marketing/why-correct-english-sounds-disconnected-social.md`.

### Decisions Made

- Comparison topics pulled from each course's own cheat-sheet material, not keyword tools —
  matches the Past Tenses model that entered around position 10.
- LinkedIn social variant marked HOLD — off-site remains business-entity channels only per 2026-08-06.
- No custom images for comparison pages: the template is icon-based; Robert's image offer declined.

### Immediate Next Steps

- [ ] Robert posts the Facebook + GBP drafts (register item).
- [ ] Asset 2: executive guide PDF on the lead-magnet pipeline (register item).

### Technical Debt

- The two identical blog hero webp files dedupe to one hashed asset carrying the ES filename on
  both pages' og:image — cosmetic only.

### Open Questions / Blockers

- LinkedIn Page decision (admin-only vs skip) still unanswered; blocks the LinkedIn variant.

---

## Session: 2026-08-09 (02:20 MX) — the Sentry MCP was repointed org-wide, and it can write

Robert repointed the Sentry MCP server and asked whether that fixed the access problem. It did — both
halves of it. This closes the Technical Debt item raised in the entry below, which was written two
hours earlier and said no credential in the Projects tree could archive an issue.

### Accomplished

- **Confirmed the project pin is gone.** `~/.claude.json` now reads
  `https://mcp.sentry.dev/mcp/cushlabsai`; the old URL ended `/cushlabs-marketsignal` and refused
  every other project with "Issue is outside the active project constraint."
  `find_projects` returns all **24** projects.
- **Confirmed cross-project READ.** Fetched `NY-ENGLISH-MESSENGER-BOT-2` — the exact issue the pin
  refused two hours earlier — full tags, `psid`, `meta_code=551`, `archived_forever`.
- **Confirmed issue WRITE, which no auth token in any repo has.** Resolved
  `CUSHLABS-INVESTMENT-MODEL-1` and `-2` (both self-labeled "Safe to resolve/delete" smoke tests
  from the Sentry install) with an activity-feed comment on each. Real cleanup, not a synthetic
  probe. **Archiving no longer requires Robert in the UI.**
- **`ny-eng` is clean** — zero unresolved issues in the last 30 days, confirming last night's
  archive of `NY-ENG-8` / `NY-ENG-9` held.
- Updated the `reference-sentry-access` memory: MCP first, env tokens demoted to a documented dead
  fallback, plus the OAuth scopes and the per-session auth behaviour.

### Decisions Made

- **The MCP is now the default path to Sentry; the REST-API-with-env-token route is the fallback.**
  It was only ever a workaround for the project pin, and it never had `event:write`.
- **The auth grant is per-session, not persistent.** When only `authenticate` /
  `complete_authentication` are exposed, the server is unauthenticated — call `authenticate` and
  hand Robert the URL. Don't conclude the pin is back.

### Immediate Next Steps

- [ ] None in this repo. Register below is unchanged.

### Technical Debt

- **Closed:** "No Sentry token in the Projects tree can write an issue" (entry below). Still true of
  the tokens; no longer a blocker, because the MCP has `event:write`.

### Open Questions / Blockers

- None.

---

## Session: 2026-08-08 evening → 2026-08-09 (Sentry triage: two issues, neither ours — and half the filter was never running)

Robert brought two unresolved Sentry issues on `/en/resources/client-call-opening-closing-framework/`.
The messenger-bot half of this session is logged in that repo.

### Accomplished

- **Triaged `NY-ENG-8` (`t.entries.at is not a function`) and `NY-ENG-9` (`this.i.at`) to third-party
  noise.** Single stack frame is `static.cloudflareinsights.com/beacon.min.js` — Cloudflare's RUM
  beacon, injected by the proxy, not shipped by us. The throw is in its vendored `web-vitals` calling
  `entries.at(-1)`; `Array.prototype.at` shipped Chrome 92 / Safari 15.4 / Firefox 90, so only a
  pre-mid-2021 browser can hit it. `src/` has zero `.at(` calls. 4 + 2 events, 0 real users.
- **Found that half the Sentry noise filtering had never run.** `@sentry/astro` injects
  `sentry.client.config.mjs` **instead of** the options passed to the `sentry()` integration when
  that file exists (`integration/index.js:154`). The `ignoreErrors`/`denyUrls` block added to
  `astro.config.mjs` in PR #234 was dead from the day it landed.
- **PR #239** — beacon added to `denyUrls` plus a narrow `/\.at is not a function/`; the entries that
  existed only in the dead list folded into the live config; dead block deleted with a comment naming
  the precedence rule so it does not come back.
- **Verified against production, not the local build** (local skips Sentry — no `SENTRY_DSN` in
  shell): pre-deploy chunk carried `removeHighlight`, a string unique to the client config, proving
  which file ships; post-deploy chunk `page.C5QVN6zM.js` contains the beacon rule.
- Robert archived both forever; verified `archived_forever` via the Sentry API.

### Decisions Made

- **`ignoreErrors` as well as `denyUrls`.** `denyUrls` matches the frame URL and would miss `NY-ENG-9`
  if it resolves to our own bundle — Sentry's own tracing also calls `entries.at(-1)`.
- **Runtime SDK options live in `sentry.client.config.mjs` only.** Build-time options (source maps,
  org/project) stay in `astro.config.mjs`. Splitting them is what created the dead list.

### Immediate Next Steps

- [ ] None. Register below is unchanged by this session.

### Technical Debt

- **No Sentry token in the Projects tree can write an issue** — all four return 403 on status update
  and on `GET /org-auth-tokens/`, so every archive needs Robert in the UI. One org token with
  `event:write` would end this. Cross-repo; recorded in the `reference-sentry-access` memory.

### Open Questions / Blockers

- None.

---

## Session: 2026-08-06 (Off-site marketing gets an operating doc — and hits a brand wall)

Continuation of the 2026-08-05 session across midnight. That entry covers the technical work.

### Accomplished

- **Cut `v3.1.0`**, first release since April, notes from PRs #211–234. Version had drifted three ways — highest tag `v3.0.1`, "Latest" badge on `v2.1.0` (2026-04-17), `package.json` at `2.2.0`. Now aligned. https://github.com/RCushmaniii/ny-eng/releases/tag/v3.1.0
- **`docs/OFF-SITE-MARKETING.md`** — new operating document for everything outside the site. Every item carries an owner, effort, a **closes-when** line, and a booked calendar slot. Includes an explicit "Explicitly not doing" table so rejected tactics stop being re-proposed.
- **Eight calendar events booked** on Robert's primary, all 30 min at 06:30 `America/Mexico_City`, each body carrying the full click-path and exact NAP so the event stands alone. Weekly Friday habit + monthly first-Wednesday review with Claude.
- **`content-marketing/2026-08-gbp-reviews-push.md`** — two es-MX GBP posts (per `google-business-post` skill; QA clean, 0 Iberian markers) and three review-request variants.
- **`content-marketing/haro-featured-pitch-kit.md`** — credential block, four angles, answer template. Verified via Gmail that the Featured account exists (2026-03-23) and has received **zero digests in 12 months**; free tier is 3 answers/month, browse-not-push.
- **Rule added to `CLAUDE.md` (6 lines):** off-site recommendations require a doc entry **and** a booked 06:00–09:00 calendar slot in the same turn. Chat prose is an incomplete deliverable.

### Decisions Made

- **The founder-authority tier is unavailable to NY English, structurally.** Robert has one personal identity and it is committed to CushLabs AI consulting (first paying client 2026-08-04). "English teacher" and "AI consultant" do not coexist in one public identity in this market, and the damage runs one direction — coaching gains nothing from the AI association; AI consulting is harmed by the coaching one. Since founder authority is by definition personal, NY English's off-site ceiling is **business-entity channels only**.
- **HARO blocked, not scheduled.** A placement is a permanent indexed byline under his real name. Unlike a LinkedIn Page there is no admin-only version. Recommendation on record: repoint the pitch kit at **CushLabs**, same free channel, better brand. Robert declined to do that work from this repo — correct call, it belongs in `cushlabs`.
- **LinkedIn Company Page downgraded A→B, admin-only.** Verified 2026-08-06 that Page admins are **not** publicly visible and cannot be listed by outsiders, so ownership without association is mechanically possible — but reach comes from employee amplification, and the only available employee is the one person who cannot be associated. Leaves a `sameAs` target, not a cornerstone.
- **Citations will not move the numbers, and this is now written down.** Local pack already won (positions 1.5 / 1.0 / 3.3); ranking #1 there yielded 3 impressions and 1 click in 90 days. GBP posts are not a ranking factor and Robert has run them with no effect. Corrects the "next push is reviews, GBP and off-page authority" line in the 2026-08-05 entry — reviews still compound, the rest largely does not.

### Immediate Next Steps

- [ ] **Robert decides on HARO** (Wed 2026-08-12 slot is a decision, not a task) and on whether the LinkedIn Page is worth 30 minutes at all.
- [ ] **Cold outreach to Guadalajara HR/L&D leads** — Robert's idea, recorded in `OFF-SITE-MARKETING.md` Tier A+, deliberately **unbooked** pending his go-ahead. It is the strongest remaining channel because it makes no public indexed claim about who he is. Email from `@nyenglishteacher.com`, never LinkedIn DM.
- [ ] Verify a warmed `@nyenglishteacher.com` sending domain exists **before** any first send.

### Technical Debt

- `icp-nyet.json` `objections_and_rebuttals.past_failures` contains **"20 years in Fortune 500 boardrooms"** — a banned aggregate career-year claim the claims policy purged 2026-08-03. It will keep re-seeding into copy until the source file is fixed. Cross-repo (`operating-system`).
- `GMB-LOG.md` still stale since 2026-03-30; blocked on Robert supplying current review count and interactions.

### Open Questions / Blockers

- **Does NY English deserve any 06:30 slots at all?** Coaching bills 500 MXN/hr against CushLabs consulting engagements. Robert is explicitly transitioning out of teaching, and considers the weak organic ceiling "not necessarily a bad thing." Unresolved by design — it is his call, and the doc records it as open.

---

## Session: 2026-08-05 (Redirects were matching only the unslashed form — 85 of 90 were dead)

### Accomplished

- **PR #231 — found and closed the reason the SEO recovery work had not moved the numbers.** Vercel matches a redirect `source` literally. 85 of the 90 rules in `vercel.json` were written without a trailing slash, so they fired on `/path` and returned a **hard 404** on `/path/`. Measured against GSC over a 480-day window, **19 of the top 25 legacy URLs are indexed with the slash**, as are both retired free-courses posts. Emitted both forms for every rule including the six `:slug` catch-alls; 90 → 171 rules. Verified 15/15 land 200 on the preview build, then 15/15 again in production.
- **The single highest-impression page on the site was a 404.** `/en/blog/free-english-courses-spanish-speakers/` — 493 impressions lifetime, 167 in the last 28 days, ~21% of all site impressions — has been serving a hard 404 since PR #220 retired it on 2026-07-25. The intended 301 never matched.
- **PR #218's legacy recovery had been largely inert since 2026-07-25.** Its 23 rules were verified in production at the time, but on the unslashed form while the indexed form is slashed. `/eng-lesson/practice-ed-verbs-p3/` (217 impr) and `/eng-lesson/pronounce-ed-verbs/` (205) were still dead 11 days later.
- **Submitted live:** 16 URLs to IndexNow (16/16 accepted), GSC sitemap resubmitted, 0 errors.
- **Retrofitted `a-140`–`a-145` into `operating-system/strategy/accomplished.json`** — the whole 2026-07-25 → 07-31 ny-eng run (PRs #218–229) had never been logged. Archive rebuilt, 145 total.
- **Repo hygiene:** GitHub topics advertised `supabase` on a public repo that uses Neon. Replaced with `neon-database` + `cloudflare-workers`.

### Decisions Made

- **Emit both slash forms rather than guess at path-to-regexp.** An optional-trailing-slash pattern (`{/}?`, `/?`) would be terser, but I could not confirm Vercel's supported syntax without a deploy to test it, and a wrong pattern fails silently the same way this bug did. 171 explicit rules is well under Vercel's 1,024 limit and has no matching semantics to get wrong.
- **Verified on a real build, not the placeholder.** The first preview check passed against Vercel's build-in-progress page, which answers 200 to every path — including redirect sources. Re-ran the gate on "an unknown path must 404" before trusting any result.

### Immediate Next Steps

- [ ] **Re-check GSC ~2026-09-02** (4 weeks). The measurable signal is legacy-URL impressions transferring to `/en/courses/` rather than evaporating, and Bing impressions moving off the ~15/day floor they have held since Jul 2025.
- [ ] Cut a GitHub release. Version is drifted three ways: highest tag `v3.0.1`, GitHub "Latest" `v2.1.0` (2026-04-17), `package.json` `2.2.0` — with ~20 PRs merged since.
- [ ] "X vs Y" comparison pages for the master classes — still the open half of the cheat-sheet/entry-point work. *(Now tracked in **Open Items** at the top of this file.)*

### Accomplished (continued — maintenance sweep)

- **PR #232 — the guardrail, built before anything else.** `scripts/seo/redirect-audit.mjs` fetches every declared rule in both slash forms, follows each chain to its landing page, and fails on anything not 200. Also warns on multi-hop chains and on a source returning 200 directly (a live page shadowing a retirement rule), and lists any rule it could not expand so a pattern cannot go silently untested. **Production: 170/170 clean.** Wired as `npm run validate:redirects`.
- **Caught a second trap the same day:** a Vercel deployment in `BUILDING` state answers **200 to every path**, including redirect sources. The first preview verification passed against that placeholder and meant nothing. The audit now proves the origin 404s an unknown path before trusting any result.
- **PR #233 — `validate:performance` had been permanently red, so `validate:all` was red, so the whole pre-deploy gate was gating nothing.** Same failure as PR #226, in the script next to it. It was red for the wrong reason (measured *source* bytes, which Astro re-encodes) *and* hiding a real problem it never looked at: **12.42 MB across 204 shipped assets**, 23 over 100 KB, topped by a **2.19 MB PNG on a live blog post**. Built `scripts/optimize-images.mjs`; 89 images re-encoded in place. Shipped weight **12.42 → 8.58 MB**, assets over 200 KB now **zero**. The PNG → webp at 89 KB (**−96%**). Validator now measures `dist/_astro`. **`validate:all` exits 0.**
- **Closed both silent catches** flagged as debt. `report-structure.mjs` swallowed a corrupt history file and discarded every prior run silently; `validate-canonical-urls.mjs` swallowed an unparseable canonical, leaving the raw value so the page validated as if fine.
- **PR #234 — Sentry noise filtering** (`ignoreErrors`, `denyUrls`); the config had none.
- **Trimmed the CLAUDE.md redirect rule 25 lines → 6**, moving the narrative to `docs/REDIRECT-INCIDENT-2026-08-05.md`. CLAUDE.md is loaded every interaction in this repo; a war story does not need to be.
- **Repo hygiene:** GitHub topics advertised `supabase` on a public repo that uses Neon → `neon-database` + `cloudflare-workers`.

### The strategic finding

**GBP: 337 customer interactions. Organic search: 4 clicks / 28 days.** The Google Business Profile out-earns the entire website by roughly two orders of magnitude, and it sits at 15 reviews. Local queries rank 1.0–3.3 (`clases de ingles cerca de mi` 1.5, `escuela de ingles` 3.3) while course/content pages sit at 30–80. Discovery is working locally and failing editorially — which means the next push is reviews, GBP, and off-page authority, not more posts.

### Technical Debt

- **No automated check that a redirect rule actually redirects.** ~~The href audit walks built pages; it has never fetched a `vercel.json` source.~~ **CLOSED by PR #232.** This bug survived two sessions of SEO work and its own verification step because the verification used the same wrong assumption as the code.
- `GMB-LOG.md` last updated 2026-03-30 — four months stale, and it holds the only record of the highest-performing channel.
- Version drift, three ways: highest tag `v3.0.1`, GitHub "Latest" `v2.1.0` (2026-04-17), `package.json` `2.2.0`, with ~20 PRs merged since. Public repo.
- Vercel Web Analytics returns `404 Web Analytics not found` via API for both `ny-eng` and `cushlabs-os-dashboard`, so on-site behaviour is currently unmeasurable from here. The `/_vercel/insights/script.js` tag does serve 200 in production. Unresolved whether this is a plan limitation or a disabled toggle.

---

## Session: 2026-07-26 (Hub/query alignment, validator greened, /dev/ exposure closed, master-class cheat sheets)

### Accomplished

- **PR #225 — finished the #220 consolidation.** #220 correctly 301'd the 415-impression free-courses cluster into `/en/courses/` and `/es/cursos/`, but the hubs were written around "courses" while the demand is `online english classes/lessons for spanish speakers` (35 impr at pos 38.8 on the head term alone). EN hub had `online` ×2 and `classes` ×1. Reworked title, H1, description, hero, first FAQ, and `ItemList` schema on both hubs; coverage went `online` 2→25, `classes` 1→12. ES hub targets its own separate cluster (`clases de ingles` pos 72.3), not a translation of EN's.
- **PR #226 — greened the SEO validator**, which had been red, meaning `validate:all` was gating nothing. 20 titles over 60 chars (the ` | NY English Teacher` suffix costs 20; `&quot;` entities pushed two pages to 82–83) plus 3 ES past-tenses pages carrying a second `<h1>` in their print-only header where EN correctly uses `<h2>`. Now **204/204, 0 errors**.
- **PR #227 — closed a live exposure.** Eleven internal `/dev/` engineering pages (`deployment-checklist`, `dashboard`, and nine more) served HTTP 200 on the production business site with no `noindex`, no canonical, and nothing in `robots.txt`. Root cause was structural: `MarkdownLayout.astro` and `DocsLayout.astro` emit no robots meta at all. Caught before damage — Inspection API reported them "unknown to Google, crawled: never". Added 3 reusable audit scripts (`index-coverage-audit.mjs` found it, plus `internal-link-audit.mjs` and `link-vs-demand.mjs`).
- **PR #228 — cheat sheets for the two master classes that lacked one.** Verified the premise first: `/en/course/past-tenses/cheat-sheet/` is 17 impr at **position 10.5** unpromoted; `/es/.../frases-iniciales/` is 27 at 11.4. Built EN + ES for Executive Pushback and Drive the Decision, linked from all four hubs. Drive's twelve rewrites render from `drillItems` so the page can't drift from the drill.
- **Submitted live:** GSC sitemap resubmitted; **26 URLs accepted by IndexNow** across Bing/Yandex/DuckDuckGo/Seznam/Naver (2 hubs + 20 lesson pages + 4 cheat sheets).

### Decisions Made

- **Cancelled the approved Guadalajara "gratis" post.** The site is already **position 1.0** for `clases de inglés guadalajara` and it yields 3 impressions / 1 click per 90 days; the existing GDL post returns zero queries. Marked do-not-revive without new volume data — recorded in `docs/PROJECT-CONTEXT.md` §4.
- **Skipped a Verb Patterns cheat sheet.** `diagnosis-table` and `top-traps` already are that asset; a third would recreate the exact cannibalization #220 cleaned up.
- **Left the root `/` 307 alone.** It's conditional on `accept-language`; a temporary redirect is correct for locale-adaptive routing because the destination varies per user. A 308 would cache one language for everyone.
- **Left three `H1 too long` warnings alone** — they're two-sentence editorial headlines ("Feel the story. Don't think about the rules."), a brand-voice call, and warnings don't block the gate.

### Immediate Next Steps

- [ ] **2026-08-20 — GSC re-check** (calendared 06:30–07:00). Watch the hubs moving off pos 38.5 / 57–61 on the `for spanish speakers` cluster, the interview post off 19.6, and whether the four new cheat sheets enter around pos 10 like Past Tenses did.
- [ ] Build "X vs Y" comparison pages for the master classes — the remaining half of the granular-entry-point work. Past Tenses has four; Executive Pushback and Drive the Decision have none. *(Now tracked in **Open Items** at the top of this file.)*
- [ ] Add `ignoreErrors`/`beforeSend` to the Sentry config in `astro.config.mjs` — currently zero noise filtering.

### Technical Debt

- **Sentry has no noise filtering** (`astro.config.mjs` sentry block: no `ignoreErrors`, `beforeSend`, or `denyUrls`). Lower risk than the reference case since `replaysOnErrorSampleRate` isn't set to 1.0, but third-party browser noise still creates alert fatigue.
- Silent `catch {}` in two build/validate scripts (`scripts/report-structure.mjs:149`, `scripts/validate-canonical-urls.mjs:273`) — violates the no-silent-catch rule for pipeline scripts.
- 123 true orphan pages, but only 9 carry real demand (123 impressions total) — small, not yet worth a dedicated pass.

### Open Questions / Blockers

- **GSC returns "No queries" for the cheat-sheet pages** because those queries sit below the privacy threshold. Page-level data is the correct lens for them; query-level reads as zero and will look like failure to a cold-start session.

---

## Session: 2026-07-25 (Organic-traffic diagnosis — legacy 404 recovery, cannibalization fix, voice-agent spend cap)

### Accomplished

- **Diagnosed why organic traffic "isn't working."** Pulled GSC + Bing rather than guessing: 19 clicks / 1,562 impressions in 90 days on Google. Bing history showed the cause — impressions fell from ~290/day (Mar–May 2025) to ~15/day by Jul 2025 and never recovered. The Astro rebuild changed URLs to `/en/` `/es/` and shipped **zero redirects** for the old `/eng-lesson/`, `/toefl/`, and `/blog/` paths. Verified live: they still 404'd 13 months later while accumulating 805 impressions across 23 dead URLs.
- **PR #218** — 23 legacy redirects, each mapped to the closest genuinely-equivalent live page (not a homepage dump, which reads as a soft 404). Verified all 11 tested redirects fire 308 → land 200 in production.
- **PR #218** — new post "Say or Tell" (EN + `es-MX`), replacing the second-largest orphan (`/eng-lesson/when-to-use-say-or-tell`, 240 impr, position ~8). Framed on the real cause: Spanish's single `decir` covers two English verbs, and the Spanish structure matches `tell`. Funnels into Verb Pattern Mastery lessons 2 and 9. Robert supplied a language-agnostic hero; optimized 1396 KB PNG → **41 KB** webp.
- **PR #219** — removed dead social profiles from schema.org `sameAs`. `linkedin.com/company/new-york-english-teacher` and `x.com/nyenglishteach` were both **404s being asserted to Google as verified profiles** on every blog post. Facebook — the only owned account — wasn't listed anywhere. Caught a latent bug: `json-ld.ts` had no `.filter(Boolean)` and would have emitted `["", "", ""]`.
- **PR #220** — consolidated the free-courses cannibalization. `/en/blog/free-english-courses-spanish-speakers/` (413 impr, pos 38.6) and `/en/courses/` (69 impr, pos 61.6) competed for ~31% of all site impressions and Google ranked neither. Post was an orphan (zero internal links). Ported its two unique FAQs into both hubs, retired both posts + orphaned images, 301'd each to its hub.
- **`docs/EXTERNAL-FOOTPRINT.md`** — new source of truth for every external property, with verification dates and a maintenance rule.
- **PR #221** — upgraded the interview post (176 impr across 7 queries, position 19.6, zero clicks). The gap was intent, not depth: 30 phrases but zero complete answers. Added "Putting It Together: 5 Complete Answers" assembled from the phrases already taught (2884 → 3238 words), EN + `es-MX`. Also fixed its orphan problem — one contextual inbound link, same pattern as the courses post.
- **PR #222** — full-site link audit across all 574 built pages found **8 broken targets / 25 links**; all closed, re-scan reports 0. The serious one: **the quiz lead funnel dead-ended.** `/en/quiz/` has three CTAs (including the primary button) into `/en/quiz/question/1`, which after question six navigated to `/en/quiz/results/` — a 404 in production, in both languages. Also fixed an ES course page linking to an English services path, and five category slugs generated from post frontmatter with no matching page.
- **Course catalog audit** — 9 courses, **exact EN/ES parity**, matching page counts both languages, consistent A1→C2 labeling, no orphaned or half-published units. Catalog itself is sound; the defects were all in links pointing out of it.
- **Created the Meta re-grant calendar event** (Wed 2026-10-21, 08:00–08:30 America/Mexico_City, email reminder 24h prior + popup 30 min). It did **not** exist before — it had only been listed as a step. Includes the exact commands and all three page IDs.
- **cushlabs-ai-voice-agent PR #41 (merged + deployed)** — `/api/outbound-call` places billed Twilio PSTN calls guarded only by an in-memory `Map` at 1-per-30s **per IP**, trivially bypassed by IP rotation and reset every deploy. Added a **global 50/day ceiling** that rotation cannot bypass, Redis-backed with in-process fallback. 5 new tests, suite 37/37. Deployed to the VPS and verified healthy on the Redis path.

- **PR #223** — repointed the three EN quiz CTAs off the legacy unscoped flow. Turned out not to be a design decision: the ES page already used the correct `/es/quiz/it-services/question/1` pattern, so ES set the convention and EN was simply stale. Full funnel now walks 200 end-to-end in both languages.
- **PR #224** — homepage free-course showcase, both languages. Two-tier by design: the A1–C2 ladder is a compact strip (commodity offer; those hubs sit at position 56–83), while the four master classes get the visual weight. Unit counts read from course data so the section cannot drift from the catalog. Verified in a real browser at 1440×900 and 390×844 — 20/20 links resolve, no horizontal overflow, a11y semantics + reduced-motion handled.
- **Wrote `docs/HANDOFF.md`** — a full pickup document for a cold-start session: verified facts, the three false conclusions reached this session and why, the strategy the data supports, prioritized next actions, and the reusable href-audit command. *(Retired 2026-08-06: open work moved to **Open Items** at the top of this file, standing context to `docs/PROJECT-CONTEXT.md`.)*

### Decisions Made

- **Consolidate, don't differentiate**, on the courses cluster: on a domain whose bottleneck is authority, two weak pages beat one strong page never. Chose the hub over the higher-impression post because the post was an orphan and the hub is the permanent commercial asset.
- **Redirect legacy URLs to genuinely equivalent pages**, one by one, rather than a blanket homepage redirect — an approximate target gets treated as a soft 404 and recovers nothing.
- **Voice assessment agent: deferred, traffic first.** The text assessment at `/en/assessments/` already gets 63 impressions and zero clicks. A voice version of an unfound product is still unfound. Materially cheaper than first assumed — `cushlabs-ai-voice-agent` already exists with an Executive Coaching agent — but the bottleneck is discovery, not conversion.
- **Rate-limit budget degrades rather than fails closed.** Fail-closed is textbook for a spending gate, but it would 503 a client-facing demo on any Upstash blip. The in-process fallback still bounds spend and is strictly stronger than the per-IP map it replaced.

- **Stop writing neighborhood-level local posts.** The six existing ones rank at position 2.4–4.0 and produced 12 impressions in 90 days — a market-volume ceiling, not an SEO failure. One exception approved: a Spanish city-level post for Guadalajara pointing at the course hub.
- **Lead with the master classes, not the levels.** The differentiator is the combination (free + interactive + audio + Spanish-speaker interference + scenario-based), not the topics themselves — verb patterns and interview phrases are well covered by large ESL sites.

### Immediate Next Steps

- [x] **DONE 2026-08-07 — and the instruction was wrong.** Auto reload was ON ($10 at a $5 threshold); Robert turned it off, so the credit balance is now the ceiling. **There is no "Spending Limit" to fall back on — Vapi does not offer one**, nor a monthly budget, nor any way to lower concurrency below 10 (verified against https://docs.vapi.ai/billing/manage-billing-and-credits). The "if ON, set a Spending Limit with a 50% alert" half of this item described a control that has never existed, which made leaving auto reload ON look survivable. The credit balance is the only aggregate spend ceiling on the platform. Full account and the decision rule: `cushlabs-ai-voice-agent/docs/COST-CONTROLS.md` §1 and §4.
- [ ] Calendar reminder for **2026-10-21** — Meta page data access expires for all three managed pages; one `pnpm fb token:longlived` re-grant refreshes them together.
- [ ] Re-check GSC in ~3–4 weeks: the measurable signal is the course hubs' average position moving from 61.6/57.4 toward 38.6, and impressions consolidating onto one URL.
- [ ] Decide on Instagram — no capability exists today; needs a Business account linked to the CushLabs page, two scopes, and a separate `scripts/ig/` publish flow (two-step container + public image URL).
- [ ] Rewrite `cushlabs-messenger-bot/docs/META_GRAPH_API.md` — still says "Status: Not started" for scripts that shipped months ago.

### Technical Debt

- `/en/blog/business-english-interview-phrases/` sits at position 19.6 with 163+ impressions — bottom of page 2. Upgrading the existing post is higher ROI than any new article.
- The pre-2025 `/eng-lesson/` and `/toefl/` content is **gone** — not in `ny-eng-old` (which holds only `titan-core`). Redirects recover link equity, not content. Republishing those topics means rewriting them.
- `content-marketing/` holds 13 social kits with no shipped/not-shipped ledger, despite full publishing tooling existing.

### Open Questions / Blockers

- **Two stale-docs incidents cost real time this session.** `render.yaml` + `docs/DEPLOYMENT.md` in the voice repo described a Render deploy abandoned in March 2026, which produced a false "Redis is misconfigured in production" conclusion — corrected only by SSHing the box and testing a live Upstash round-trip. Separately, scoping a capability search to `src/` produced a false "the bot can't publish to Facebook" conclusion; the publishing layer lives in `scripts/` and `fb-content/`. **Lesson recorded in both repos: verify against the running system, and search the whole repo before concluding a capability is absent.**

---

## Session: 2026-07-08 (Verb Pattern Mastery — full free course shipped end-to-end)

### Accomplished

- Shipped the complete **Verb Pattern Mastery** course (indigo theme, bilingual EN + es-MX): hub + 3 levels + 10 lessons + 3 exams + 3 reference pages. Targets the #1 fossilized-error class for Spanish speakers (verb complementation: `depend of`, `explain me`, `enjoy to`, `made me to`).
- PR #212 (Level 2 — Patterns): lessons 4–7 (verb+preposition, to-do vs doing, someone+to-do/make/let, someone+preposition) + Patterns exam (20 Q). New data files `lesson-4..7.ts`, `exam-patterns.ts`.
- PR #213 (Level 3 — Mastery, extends beyond source PDFs): lessons 8–10 (meaning-changers stop/remember/try/regret, reporting verbs say-vs-tell + suggest-trap, sounding-natural 3-question diagnosis capstone) + Mastery exam (20 Q). Data `lesson-8..10.ts`, `exam-mastery.ts`.
- PR #214 (bonus refs): The Pattern Diagnosis Table, Gerund or Infinitive?, Top Traps for Spanish Speakers. `verbBonuses` flipped available → hub bonus section live.
- Authored all pedagogical data by hand (correctness-critical); parallelized the templated EN+ES page assembly across subagents (10 lesson pages + 6 bonus/exam pages), each grep-audited for Iberian markers.
- Final build clean: **470 pages**, meta-description gate (120–160) pass, sitemap validation pass.
- SEO: GSC sitemap resubmitted; IndexNow accepted 444 URLs (Bing/Yandex/DuckDuckGo/Seznam/Naver) with Bing IndexNow HTTP 200. Social kit added at `content-marketing/verb-patterns-course-social.md` (X + FB/LinkedIn, EN+ES).
- PR #215 (masterful-SEO hardening): new `CourseLessonSchema.astro` (data-driven BreadcrumbList + LearningResource) wired into all 32 sub-pages EN+ES; BreadcrumbList on both hubs; added Verb Pattern Mastery as the 9th course on `/en/courses/` + `/es/cursos/` (card + ItemList schema + hero/which-one copy, ES warm Mexican Spanish); fixed a pre-existing sitemap hreflang warning (executive-communication-playbook ↔ manual-comunicacion-ejecutiva in blogTranslations + ES post frontmatter). Sitemap now validates with **0 warnings** (444 URLs). Verified all JSON-LD parses + resolves in built HTML (correct localized names, URLs, resource types, es-MX inLanguage).
- Search-engine coverage completed: Google (sitemap), Bing (IndexNow HTTP 200 + direct Webmaster SubmitUrlBatch of 36 course URLs, HTTP 200), Yandex (IndexNow), DuckDuckGo/Seznam/Naver (IndexNow). Confirmed robots.txt references sitemap, 0 noindex on course pages, self-canonical + en-US/es-MX/x-default hreflang.
- PR #217 (pedagogy-review follow-up): added the dropped-preposition verbs `listen to` (escuchar), `look at` (mirar), and the `think in → think about` trap (pensar en) across every surface — Lesson 4 (3 drill + 3 error-correction items in lesson-4.ts, Section-2 trap trio, recap bullet), the Diagnosis Table (3 rows), and Top Traps (15 → 18 cards). EN+ES, build clean, Mexican-Spanish audit clean. Re-pinged the 6 changed URLs to IndexNow. (Skipped the reviewer's taxonomy-reframe and concordance-task ideas by design — the course already implements the Lexical Approach, contrastive analysis, and Pattern Grammar.)
- PR #216 (blog launch): bilingual launch article for the course — EN `/en/blog/master-english-verb-patterns/` + ES `/es/blog/dominar-patrones-verbales-ingles/` (warm Mexican Spanish). Angle: fossilized verb-pattern errors that stick to fluent B1–C1 speakers; emphasizes free/interactive/audio. Each post has Article + BreadcrumbList + FAQPage schema, listen-to-article TTS, internal links to course/lessons/diagnosis-table. Hero (Robert-provided) optimized to 1600×900 WebP, 51KB, placed in both blog image dirs; blogTranslations pair added. Build clean (472 pages, sitemap 0 warnings). Submitted both URLs to GSC + IndexNow + direct Bing (all HTTP 200). Social kit at `content-marketing/master-english-verb-patterns-social.md`.

### Decisions Made

- One hub / 3 progressive levels (not 3 separate CEFR courses); Level 3 written as new B2–C1 material beyond the two source PDFs — per Robert's AskUserQuestion choices.
- Reused `ErrorCorrection` / `SentenceTransformer` / `CourseExam`; built one new component (`PatternDrill`). Parameterized `CourseExam` copy (backward-compatible) so per-course intro/completion strings work.
- Skipped direct Bing Webmaster API submission: IndexNow already delivered to Bing (HTTP 200) and the direct API has only 100 URLs/day quota worth preserving; the 444-URL sitemap exceeded it anyway.
- Realigned local `main` to `origin/main` after each squash-merge (GitHub's fast-forward guard tripped on the pre-existing merge commit); verified `docs/BLOG-SYSTEM-PLAYBOOK.md` survived into origin before any reset.

### Immediate Next Steps

- [ ] Robert: post the social kit (`content-marketing/verb-patterns-course-social.md`) to X + LinkedIn/FB.
- [ ] After ~2 weeks, check GSC impressions/position for the new `verb-patterns` URLs; fold any striking-distance queries back into lesson copy.
- [ ] Consider linking the new course from related blog posts (business-english, register-for-spanish-speakers) for internal-link equity.

### Technical Debt

- None. (`CourseExam` parameterization keeps legacy beginner/intermediate exams on their original hardcoded fallbacks — intentional, no debt.)

### Open Questions / Blockers

- None.

---

## Session: 2026-07-01 (SEO schema hardening + demand-backed content + local-authority kickoff)

### Accomplished

- PR #207: added `offers` block (`price:0 USD`, InStock) to the full Course schema on all 14 course/master-class landing pages (7 EN + 7 ES) that had `isAccessibleForFree` but no offers. Sub-lesson/capstone/unit pages correctly left alone (primary entity is `LearningResource`, Course is only a reference stub).
- PR #208: FAQPage schema on the 6 posts with visible FAQ sections (interview-phrases, free-courses, real-cost — EN+ES) via new `faq` frontmatter field + existing `FAQSchema`; real-cost answers linearized to clean plain text. Local `Service` schema w/ city-level `areaServed` on the 3 geo posts (EN+ES) via new `serviceArea` field + new `LocalServiceSchema.astro`. Fixed a real sitewide ordinal bug in `Date.astro` (forced "th" past day 20 → 21th/22th/31th; now correct).
- PR #209: expanded the thin `/es/blog/dominar-negocios/` into a ~1,700-word ES pillar for "coaching de inglés de negocios" (site's biggest commercial demand: 212 impr/180d, was position 37). EN twin brought to parity + de-crufted. Both gained FAQPage schema. Driven by GSC striking-distance analysis.
- PR #210: fixed NAP consistency — replaced fake `+1-888-888-8888` with real `+52-33-1559-0572` and added GBP address/geo/`sameAs` to Org + ProfessionalService schema. Added `docs/LOCAL-SEO-PLAN.md`.
- PR #211: `Blog`/`ItemList` schema on `/en/blog/` + `/es/blog/` (page-1 only) via `PaginatedBlogLayout`.
- SEO automation after each merge: GSC sitemap + IndexNow, all HTTP 200. All builds clean; JSON-LD verified in `dist`; ES Iberian-marker grep clean.
- Scheduled a Google Calendar reminder (2026-08-05, Guadalajara time) to re-pull the striking-distance report and check if `dominar-negocios` climbs from position 37.

### Decisions Made

- Pillar strategy over new pages: expand the post Google already ranks for a query rather than write a competitor (anti-cannibalization). First test = dominar-negocios.
- Strategic finding: on-page SEO is strong; the real bottleneck is domain authority. Local Guadalajara SEO (GBP + citations + backlinks) is the lever — captured in `docs/LOCAL-SEO-PLAN.md`.
- Declined Review/AggregateRating schema (Google restricts self-serving on-site review markup) and a bulk new-article push (site already has 39 EN / 40 ES posts; volume isn't the gap).
- Kept physical GBP address in site schema despite "online only" content framing — NAP consistency with GBP is the stronger local signal (flagged for Robert to override).

### Immediate Next Steps

- [ ] ~2026-08-05: re-pull striking-distance report; if dominar-negocios climbed, repeat pillar pattern on next high-intent query; if stalled, execute off-page plan.
- [ ] Robert (GBP dashboard): reply to all 15 reviews, set up review solicitation (+2–3/mo), weekly GBP posts — per `docs/LOCAL-SEO-PLAN.md` P2.
- [ ] On request, Claude to draft P5 assets: review-request templates + owner-response drafts for the 15 reviews + outreach emails.

### Technical Debt

- FAQPage rich-result *display* is discretionary (Google curtailed it for low-authority sites) — markup is correct but rendering isn't guaranteed. Low risk, no action.

### Open Questions / Blockers

- Whether the single pillar expansion is enough to move dominar-negocios off page 4 given low domain authority — resolved by the Aug 5 re-check.

---

## Session: 2026-07-01 (cancellation policy — FAQs + dedicated page)

### Accomplished

- PR #202: shipped cancellation & no-show policy. Root cause of the chatbot's non-answer was that the FAQ stated the notice window but never the fee. New dedicated page at `/en/legal/cancellation-policy/` + `/es/legal/cancellation-policy/` (Mexican Professional Spanish), wired through i18n (`TKey`, `routeFor` EN/ES, `getAllTKeys`), `paths.ts`, `translationMaps.ts`, footer legal menu (both langs), and a notice/link on the booking pages. Added FAQPage JSON-LD schema to `/en/faqs/` + `/es/faqs/` (was missing entirely).
- PR #202 (follow-up commit): consolidated cancellation + no-show + reschedule into ONE verbatim block per Robert (RAG-chunk reasoning — any retrieved chunk carries the whole policy). Removed the standalone "What happens if I'm late?" FAQ entries; folded no-show into the combined block. Reschedule treated same as cancellation.
- PR #203: removed the "call directly" contact option (Robert doesn't take direct phone calls) from the policy page + scheduling FAQ (EN+ES); changed policy-page contact email from `privacy@newyorkenglish.com` to `robert@nyenglishteacher.com`.
- SEO automation run after each merge: Google sitemap resubmitted, Bing + IndexNow submitted for the 2 new URLs, IndexNow re-pinged for the 4 changed URLs. All HTTP 200.

### Decisions Made

- Late reschedule charged same as late cancellation: existing copy already lumped "cancellations or rescheduling" under one notice rule; consistent and non-abusable. Confirmed by Robert.
- Appended to single-file `docs/SESSION_LOG.md` (more recently maintained, Jun 13) rather than the older `docs/session-logs/` dir (last touched May 18) — matches global CLAUDE.md standard.
- Kept the verbatim block third-person ("Robert waits…") as Robert specified, even though surrounding page copy is first-person.

### Immediate Next Steps

- [ ] Check `ny-ai-chatbot` repo's knowledge-base source — does it pull from the live site (benefits automatically) or a hand-maintained KB (needs manual update)? The site now answers cancellation; the bot only does if its KB sees it.
- [ ] Decide whether to disable Cloudflare Email Address Obfuscation on the legal route so scrapers/the bot see the plaintext `robert@nyenglishteacher.com` (currently `[email protected]` + `data-cfemail` in raw HTML; humans see it fine in-browser).

### Technical Debt

- Cancellation page mixes voices: verbatim lead block is third-person ("Robert waits"), detailed sections are first-person ("I wait"). Intentional per Robert; align later if it reads oddly.

### Open Questions / Blockers

- None blocking. Two follow-ups above are Robert's call.

---

## Session: 2026-06-13 (neon.ts runtime env fix)

### Accomplished

- PR #193: fixed `src/lib/neon.ts` reading `POSTGRES_URL` via `import.meta.env`, which Vite inlines at build time — a connection string added/rotated after the build would bake in as `undefined` and every query would silently fail. Now reads `process.env` at runtime (import.meta.env as dev fallback), typed via `globalThis` to compile under the `astro/client`-only tsconfig without `@types/node`.
- Found by a cross-repo `import.meta.env` sweep originating in expat-driver-license-prep (same bug class fixed there in PRs #43/#44).

### Decisions Made

- Fixed despite `neon.ts`/`db.ts` being unwired dead code (Supabase→Neon migration leftover, no importers): preemptive — removes the trap before the quiz-submission DB feature is built on top of it. Zero risk to live paths.

### Immediate Next Steps

- [ ] When wiring up the DB-backed quiz-submission feature, confirm `POSTGRES_URL` is set in the host env and reaches `neon.ts` at runtime.

### Technical Debt

- None (this fix reduced it).

### Open Questions / Blockers

- None.

---

## Session: 2026-05-17 (Blog UX + Lightbox)

### Accomplished
- Fixed article card UX: added "Read More →" button with opacity hover transition to clearly signal clickability
- Created BlogImageLightbox.tsx React component for hero image interactivity with full-resolution modal display
- Implemented lightbox close mechanisms: ESC key, click outside image, X button in top-right
- Applied card and lightbox improvements to both EN and ES blog detail pages (`src/pages/en/blog/[slug].astro`, `src/pages/es/blog/[slug].astro`)
- Verified all features working via Playwright testing (5 article cards found, 3 "Read More" elements, hero image interactive)
- Committed changes: `feat(blog): make article cards clickable with clear UX affordance and add hero image lightbox`
- Bumped version: 2.1.0 → 2.2.0 (minor release for new features)

### Decisions Made
- Custom React lightbox component vs. npm package: Custom solution keeps dependencies minimal and avoids dependency bloat for a simple use case
- Opacity transition for "Read More": Maintains card height consistency and avoids layout shift on hover
- Flex layout for cards: Ensures content distribution is consistent and excerpt doesn't overflow when "Read More" appears

### Immediate Next Steps
- [ ] None — feature is complete and live

### Technical Debt
- None

### Open Questions / Blockers
- None

---

## Session: 2026-05-17 (continued — audio pass + blog post)

### Accomplished
- Merged PR #183: completed AudioButton pass across all remaining Past Tenses pages EN+ES (`story-openers`, `top-10-confused-pairs`, `practice-plan` EN; `leccion-5`, `guia-rapida`, `knew-vs-found-out`, `there-was-vs-there-has-been`, `frases-iniciales`, `top-10-pares-confundidos`, `plan-de-practica` ES). 108 AudioButton instances × 2 languages = 216 total buttons across all 14 course pages
- Merged PR #183 — prior commit `d9b7951` (same day) covered EN lesson-5, cheat-sheet, knew-vs-found-out, there-was-vs-there-has-been AudioButton pass
- Merged (earlier, separate commits): free-courses blog post EN+ES (`src/content/blog/en/free-english-courses-spanish-speakers.md`, `src/content/blog/es/cursos-ingles-gratis-hispanohablantes.md`); hero images processed PNG→WebP 1200×675 and placed in both `images/` dirs; `astro.config.mjs` blogTranslations updated; GSC sitemap submitted
- `data-driven` pages (`story-openers`, `top-10-confused-pairs` and ES mirrors): added `audioText` field to pairs data arrays (since `set:html` blocks can't embed React); AudioButton rendered alongside `set:html` paragraph

### Decisions Made
- `print:hidden` wrapping div on AudioButtons (not inline class): keeps markup readable and prevents buttons appearing on print for pages with print stylesheets
- One `audioText: string` field per pair (clean plain-text) alongside `good: string` (HTML-formatted): AudioButton gets clean text, the `set:html` block gets the bold/em formatting — no duplication of the data

### Immediate Next Steps
- [ ] Verify Vercel deploy of PR #183 — spot-check speaker buttons on EN story-openers and ES guia-rapida: https://www.nyenglishteacher.com/en/course/past-tenses/story-openers/
- [ ] Run `node scripts/seo/bing-submit.mjs` and `indexnow-submit.mjs` for the two blog post URLs
- [ ] Re-run Ahrefs full crawl in 3-5 days to verify all 5 issue categories cleared (carried from prior session)

### Technical Debt
- None new

### Open Questions / Blockers
- None

---

## Session: 2026-05-17

### Accomplished
- Merged PR #174: Past Tenses promo + Bonus 1 (cheat sheet EN+ES). Added "Targeted Master Classes" section to `/en/courses/` + `/es/cursos/`, cross-link callouts on intermediate + advanced course landings, ItemList JSON-LD updated
- Merged PR #177: shipped Bonuses 2-5 — `top-10-confused-pairs`, `knew-vs-found-out`, `story-openers`, `there-was-vs-there-has-been` (EN + ES). All flipped to `available: true`, 4 new tkeys registered in `src/lib/i18n.ts`
- Merged PR #181: 6+6 symmetric expansion. NEW Lesson 5 (Used to / Would, the habitual past); old Lesson 5 (Story Flow Map) renumbered to Lesson 6; NEW Bonus 6 (Your 30-Day Practice Plan). Courses index redesigned to 3×2 grid with Past Tenses as 6th card (distinct dark/emerald header). Hero copy updated to "Six free, interactive courses"
- Merged PR #182: fixed misleading CTAs on practice-plan + there-was-vs-there-has-been (EN+ES). "Save the cheat sheet" → "Open the cheat sheet"; "Work 1-on-1 with Robert" → /services/ → "Book a session with Robert" → `/en/book/`
- Submitted all new/changed URLs to Google sitemap, IndexNow (Bing/Yandex/DuckDuckGo/Seznam/Naver), and Bing Webmaster API direct

### Decisions Made
- Lesson 5 = "Used to / Would" (over Past Modals, Third Conditional, or Reported Speech): biggest true gap in a past-tenses-specific master class. Others are modality/irrealis, save for a future master class
- No 301 redirects for lesson-5 → lesson-6 renumber: the `/lesson-5/` URL doesn't go away, it just serves new Used to/Would content. Google re-crawl handles the re-index
- CTA button 2 routed to `/en/book/` over `/services/ongoing-coaching/`: more action-aligned with "Book a session" verb; stronger conversion path from a free-course completer

### Immediate Next Steps
- [ ] Verify production deploy of PR #182 (CTA fix) lands clean on both bonus pages
- [ ] Monitor GSC over next 7 days for re-crawl of `/lesson-5/` (URL content reassigned)

### Technical Debt
- Parallel Claude session running concurrently caused branch-name collisions (3 incidents — one commit ended up on `main` locally, recovered via cherry-pick + reset). Single-session is meaningfully faster

### Open Questions / Blockers
- None

---

## Session: 2026-05-16

### Accomplished
- Merged PR #175: hreflang fixes — removed phantom `executive-communication-playbook` from `astro.config.mjs` blogTranslations, removed broken `translations.en` from `manual-comunicacion-ejecutiva.md`, added 2 missing EN↔ES blog pairs
- Merged PR #176: schema.org fixes on 202 pages — `ContactPoint.contactType` → `"customer support"`, removed invalid `areaServed`, 12 course index + corporate-package `Course.provider` Person→Organization, `BlogPostSchema` publisher logo corrected
- Merged PR #178: lesson-2 titles (EN 69→59, ES 68→57 chars); `validate:seo` added to `validate:all` so title violations now fail the build; `CRITICAL-URLS.txt` expanded 80→222 URLs (all 142 course pages added)
- Merged PR #179: elementary connector data migrated from flat `{example, exampleEs, use, useEs}` to `{example: {english, spanish}}` to match `ConnectorChallenge.tsx` shape
- Merged PR #180: added 2-3 inlinks to all 13 Ahrefs-flagged near-orphan pages — high-stakes service page now cross-links 3 services, assessments page links quiz landing page + course endpoints, 4 ES service pages link related blog posts

### Decisions Made
- `validate:seo` wired into `validate:all` (not just `pre-deploy`): catches title violations in the standard build pipeline, not just a manual gate
- `manual-comunicacion-ejecutiva.md` stays ES-only, no EN counterpart created — removing broken `translations.en` was the correct fix
- Inlinks added as contextual callouts on existing service pages rather than modifying the main nav or services data file

### Immediate Next Steps
- [ ] Re-run Ahrefs full crawl in 3-5 days to verify all 5 issue categories cleared (hreflang, schema, titles, inlinks)
- [ ] Dependabot upgrade session: PRs #156-162 (Tailwind 4, TypeScript 6, PostCSS majors) — read Tailwind 4 migration notes first (`~/.claude/reference/tailwind-4-migration.md`)
- [ ] Submit updated sitemap to GSC: `node scripts/seo/gsc-submit-urls.mjs --sitemap`

### Technical Debt
- `manual-comunicacion-ejecutiva.md` has no EN counterpart — could create an EN version to make it a proper bilingual pair

### Open Questions / Blockers
- Several ES blog inlinks were already present in source but not yet counted by Ahrefs (crawl lag); should self-resolve on next crawl

---

## Session: 2026-05-10

### Accomplished
- Astro 5.5 → 6.3 migration (PR #153) — merged and deployed to production
  - Bumped: astro, @astrojs/mdx 4→5, @astrojs/react →5.0.4, @astrojs/check →0.9.9, @astrojs/netlify 6→7, vite 5→7
  - Removed @astrolib/seo (unused dep, peer-pinned to astro ^5) and @astrojs/tailwind (abandoned, peer-pinned to ^5)
  - Content collections migrated to Content Layer API — `src/content/config.ts` → `src/content.config.ts`, glob loader, `.slug` → `.id`, `entry.render()` → `render(entry)` across 9 files
  - Replaced 4 `Astro.glob()` calls with `import.meta.glob({ eager: true })`
- Bumped GitHub Actions runner Node 20 → 22 (followup commit after CI failed on Astro 6's `>=22.12.0` requirement)
- Closed Dependabot PR #144 (bare astro bump that couldn't land alone)
- Smoke-tested 14 routes locally on Astro 6.3.1 pre-merge; verified production 200s post-deploy

### Decisions Made
- Kept Tailwind 3 via raw PostCSS instead of migrating TW3 → TW4 in the same PR — avoids compounding migration risk (color collisions, `@theme` rewrite). Done since `postcss.config.cjs` was already wired.
- Closed Dependabot's bare astro PR and did the migration on a fresh branch — cleaner than reusing Dependabot's branch when 5+ packages needed coordinated bumps.
- Deferred 18 pre-existing `Connector[]` type mismatches in elementary course unit pages — surfaced by v6's stricter type generation, but `npm run build` doesn't gate on `astro check` and pages render fine. Out of migration scope.

### Immediate Next Steps
- [ ] Blog post #5 — *Present to US Clients on Zoom with Confidence* (next in SEO-MARKETING-PLAN.md queue)
- [ ] Optional: TW3 → TW4 migration as a standalone PR when there's a reason
- [ ] Optional: Fix `Connector[]` type/data mismatch in elementary course units (component interface vs `@data/elementary/unit-*` data shape)

### Technical Debt
- 18 elementary course unit pages fail `astro check` on `Connector[]` shape — passes build, type drift surfaced by v6
- `@astrojs/tailwind` replaced with raw PostCSS; eventual TW4 move still pending

### Open Questions / Blockers
- None

### Process Note
Pre-flight for major version bumps should grep `.github/workflows/` for runner Node version. Missed it pre-merge on Astro 5→6 — caught only when CI failed on Node 20. Local Node 22.17 was fine, but the check is two places, not one.

---

## Session: 2026-05-06

### Accomplished
- Unpublished Emmanuel Ibarra Castillo testimonial (status → draft, EN + ES) — PR #149 merged to main
- Fixed "All Industries" filter button rendering blank on `/en/testimonials/` — PR #150 merged to main (root cause: `bg-primary-600 text-white` with undefined Tailwind color scale produced white text on no background)
- Fixed same undefined `primary-N` Tailwind color bug site-wide — PR #151, 11 files: invisible CTA buttons, broken link colors, broken homepage gradient on `Testimonials-titan.astro`

### Decisions Made
- `bg-primary` / `hover:bg-primary-dark` as replacements for `bg-primary-600` / `hover:bg-primary-700` — only DEFAULT/light/dark are defined in tailwind.config.mjs
- `hover:bg-primary-50` → `hover:bg-gray-50` on outlined ghost buttons — no light tint variant exists, gray is a safe fallback
- Left `src/components/ExpandableTestimonialCard.astro` and `src/components/TestimonialCard.astro` (non-ui/) unfixed — confirmed dead code, not imported anywhere

### Immediate Next Steps
- [ ] Visually verify filter buttons on live site (active = blue fill, white text; inactive = visible gray text)
- [ ] Verify Testimonials-titan.astro CTA gradient renders on the homepage
- [ ] Delete dead-code duplicates: `src/components/ExpandableTestimonialCard.astro` + `src/components/TestimonialCard.astro`
- [ ] Send Julio the updated registro post for native MX review (carry-over from 2026-05-04)

### Technical Debt
- No build-time guard against undefined Tailwind utilities — `astro check` catches TypeScript errors, not CSS class errors; the `primary-N` bug lived undetected across 11 files
- Consider adding a lint step (e.g. `grep -r "primary-[0-9]"`) to CI to catch numeric scale usage before it ships

### Open Questions / Blockers
- None

---

<!-- New entries go above this line -->
