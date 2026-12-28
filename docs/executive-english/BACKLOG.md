# Executive English: backlog

The single task register. One row per task, stable IDs, never renumbered. The plan is in
[PLAN.md](./PLAN.md); today's position and the next step are in [STATUS.md](./STATUS.md).

**Rules**

- A task is `done` only when every acceptance criterion is met and the evidence column says how
  it was checked. "Built" is not "done".
- A mock, a test double or a desktop simulation can never close a real-device or live-service
  criterion. Those stay `open`.
- Near tasks are detailed. Distant work stays at milestone level until its stage begins.
- Statuses: `done` · `in progress` · `open` (ready) · `blocked` (names what it waits on) ·
  `milestone` (not broken down yet).
- Priority: P0 must happen for the stage to mean anything · P1 should · P2 can wait.
- "Source" points into the private specification (see PLAN.md): `A` = assignment,
  `P` = product definition, `§n` = technical specification section.

---

## S0 · Foundation

| ID | P | Task | Status | Depends on | Acceptance criteria | Source | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EE-001 | P0 | Planning system: PLAN, BACKLOG, STATUS, linked from the session log | done | none | Three linked files; no second task list anywhere; a new session can find the next step from STATUS alone | A §2 | PLAN, BACKLOG and STATUS exist and link to each other; AGENTS.md points a new session at STATUS (2026-12-16) |
| EE-002 | P0 | Baseline audit of the repository against the specification | done | none | Material differences recorded in STATUS | A §1 | Five differences recorded in STATUS, "Baseline audit" (2026-12-16) |
| EE-003 | P0 | `apps/learn` scaffold with its own build root | done | none | `npm run build` passes in `apps/learn`; root `npm run build` passes unchanged; neither imports from the other; root TypeScript, ESLint and Tailwind do not scan `apps/` | A §3, §2 | `apps/learn`: type check, 135 tests and build pass; root `npm run build` passes with all gates; root tsconfig, ESLint and Tailwind cover `src` only; the app sets an empty PostCSS config so the root Tailwind config cannot leak in (2026-12-16) |
| EE-004 | P1 | Shared theme values with a drift check | done | EE-003 | One source file on the site, one copy in the app, a test that fails when they differ | §2 | `src/styles/executive-english-theme.css` is the source; `apps/learn/src/styles/theme.test.ts` compares the two and was seen to fail on a deliberate mismatch (2026-12-16) |
| EE-005 | P1 | CI for `apps/learn` (types, tests, build), path-filtered, with `concurrency` and `timeout-minutes` | in progress | EE-003 | Runs only when `apps/learn/**` changes; green on the first pushed commit | §9 | `.github/workflows/learn.yml` written with path filter, `concurrency` and `timeout-minutes`. Not run: nothing has been pushed, and the lockfile was made on Windows |
| EE-006 | P2 | Dependabot coverage and lint rules for `apps/learn` | open | EE-003 | App dependencies appear in the scheduled dependency pass; ESLint runs in the app | §7 | none |

## S1 · Validate demand

| ID | P | Task | Status | Depends on | Acceptance criteria | Source | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EE-010 | P0 | Public product home, English and Mexican Spanish | blocked: EE-051 | none | Paired routes; required headline and subhead; primary action is the CEO challenge; real case preview; real instructor facts; honest pilot invitation through an existing contact channel; no prices, purchase controls or invented proof; AA contrast; works at 320, 390, 768, 1440 px | A §3, §2 | Built and checked locally, then held: Robert rejected the sample these pages lead to (2026-12-16). Copy that describes the challenge must change with EE-051 |
| EE-011 | P0 | Working CEO challenge, both languages (part of AT12) | rejected 2026-12-16 | none | Quarterly update with optional audio and transcript; three comprehension checks; optional 60-second timer and an untimed path; follow-up chosen by approach; model answer; self-review; retry; anonymous; no microphone, account, outside AI, saved score or course credit; core content readable without JavaScript; both languages completed end to end in a browser | A §3, P sample lesson | Robert: not language practice, teaches finance, answers findable by word-matching. Replaced by EE-051. The 80 passing checks proved it worked, not that it was the right thing |
| EE-012 | P1 | Discovery: internal links in, share cards, structured data limited to visible facts | done | EE-010 | Each new page has at least two internal links pointing at it; localized 1200×630 share image; BreadcrumbList only (no Offer, no Course rating) | §2 search | Each new page has four pages linking in; four 1200×630 share images; BreadcrumbList on all four and FAQPage on the two homes, no Offer or Course (2026-12-16, local build) |
| EE-013 | P0 | Robert reads the four public pages, then publishes | withdrawn | EE-010, EE-011 | Robert has read EN and ES; pages are live; Google, Bing and IndexNow notified per the repo's publishing rule | A §1 | Do not publish the four pages as built. Superseded by EE-050 and EE-051 |
| EE-050 | P0 | Lesson 1 in the Duolingo style: listening, speaking with recognition, comprehension | rebuilt a third time 2026-12-17, awaiting Robert | EE-003 | A microphone check, then sixteen exercises of seven types, one per screen; speaking opens with a given sentence, then single words, then impromptu questions; “Speak now” only after the browser reports audio capture; every speaking screen shows what was heard; nothing shown before it is heard; right answers are paraphrases; missed items return; works without speech recognition; no finance | Robert, 2026-12-16 and 2026-12-17 | 181 unit tests; 123 of 123 browser checks with a stand-in microphone that takes 0.7 s to open; 81 of 81 with real Chrome speech recognition fed two synthetic voices. Robert's first try (2026-12-17) failed: he reached the old recording rig from the navigation, and the lesson's button invited speech before the microphone was open. Both fixed; he has not yet tried the rebuild. Third round, 2026-12-17: 206 unit tests, 195 of 195 browser checks; details in EE-055 to EE-059 |
| EE-051 | P0 | Rebuild the public sample from the lesson format | blocked: EE-050, and the microphone decision for the public site | EE-050 | No finance case; listening and comprehension at least; speaking only if Robert opens the microphone for that path | Robert, 2026-12-16 | pending |
| EE-052 | P0 | Natural-voice audio for lesson lines, rendered once to static files | blocked: Robert's approval (paid voice service) | EE-050 | Each line is a static file; two speakers have different voices; `speak` in `speech.ts` is the only code that changes | Robert, 2026-12-16 | Device voice on this laptop is "Microsoft David" in Chrome and Edge, which is robotic |
| EE-053 | P1 | Lessons 2 and 3 to the same rule | blocked: EE-050 | EE-050 | Each passes `lesson.test.ts` unchanged; each speaking target is first run through real recognition with a correct and an incorrect sample | Robert, 2026-12-16 | pending |
| EE-054 | P1 | Decide whether to score pronunciation sound by sound | open: Robert's decision | EE-050 | Either a pronunciation-assessment service is approved (provider, spending ceiling, consent wording, since it receives the audio) and one word drill is scored by it, or the product states that speaking is checked for being understood, not for accent | Robert, 2026-12-17 | Measured 2026-12-17: browser recognition returned “postponed” for “postpone-ed” and “comfortable” for “come-for-table”, so it cannot catch an added syllable |
| EE-055 | P0 | Feedback describes what this learner did, in their own words | done 2026-12-17, awaiting Robert | EE-050 | An open answer is checked for ideas, not phrases; each point quotes the learner; a point the check did not find reads "Not found" with an "I said this in other words" control; a built sentence gets a diagnosis of where it differs; no prepared note says what the learner said or did | Review of 2026-12-17 | `grade.test.ts`: Robert's launch answer finds "it's unknown if", reports only the missing time, quotes "Unfortunately no" as advice; his built sentence credits "depends on" and names "launch we go" and "goes". `lesson.test.ts` fails on a note that claims what the learner did. Browser run 195 of 195 |
| EE-056 | P0 | Never present recognition as a pronunciation score; American English everywhere | done 2026-12-17 | EE-050 | A recognized sentence says "Sentence recognized", never "Correct"; pronunciation notes are labeled "not scored"; the word drill lists its five words once; no British spelling in learner-facing text | Review of 2026-12-17 | Browser run; `lesson.test.ts` "is written in American English"; real Chrome recognition run, see STATUS |
| EE-057 | P1 | One situation, recurring people, an opening screen that sells the challenge | done 2026-12-17, content awaits Robert as coach | EE-050 | A title that names the skill; a setting and a question; four named colleagues with roles; a place in the day on every exercise; the gap-fill type for quick grammar decisions; Exit with a confirmation in place of Restart | Review of 2026-12-17 | `lesson.test.ts` "is one situation"; screenshots 15 to 22 |
| EE-058 | P1 | Results that lead with achievement | done 2026-12-17 | EE-050 | Right the first time and after the second try, side by side; mistakes corrected; practice points; strongest skill; next priority; three lines to use at work, each playable; one next action | Review of 2026-12-17 | `results.test.ts`; browser run |
| EE-059 | P1 | Progress kept in the browser: practice days, days in a row, practice points, personal best, a mistakes log with practice | done 2026-12-17 on a desktop browser; a phone is EE-021 | EE-031 | Nothing invented before the first session; a mistake stays until right twice in a row; 20 points for the first completion, 5 for each mistake put right, at most four a day; nothing the learner said is stored; storage refused leaves the app working; reset with a confirmation | Review of 2026-12-17 | `store.test.ts` (18 tests); browser run checks the stored record holds no answer text |
| EE-060 | P1 | AI coaching on open answers | server implemented, live benchmark and approval open | EE-055 | A provider, a monthly spending ceiling and consent wording are approved; the text of an answer (never audio) goes to a small server function that holds the key and is rate limited; the rule-based check stays as the fallback | Review of 2026-12-17 | [Private pilot](SIMULATOR.md), server/assessment.test.mjs |
| EE-061 | P2 | The coach in the product: Robert's own notes, voice and photograph | open: needs Robert's material | EE-057 | Coach's notes in Robert's words; optionally his recorded voice on them; a real photograph. No invented endorsements and no generated faces | Review of 2026-12-17 | none. The notes are labeled "Coach's note" and are AI-drafted today |
| EE-062 | P1 | Focused listening interaction and design standard | Dana pilot ready for visual review | EE-050, EE-055, EE-057 | Verify six states, keyboard operation, comfortable touch spacing and one action per state before a broader rollout | Review of 2026-12-18 | [UX standards](UX-STANDARDS.md), activity 10 and /sample?shipment |
| EE-063 | P1 | Reduce routine exercise effort and audit Challenge 1 | implemented, learner timing validation open | EE-050, EE-055, EE-062 | One selection for depend on, three clicks across both grammar exercises, optional free rewrite, short dictation and 16 stable IDs | Review of 2026-12-18 | [Exercise standards and inventory](EXERCISE-DESIGN.md), /sample?patterns, lesson.test.ts and scripts/journey.mjs |
| EE-064 | P1 | Independent product review of the revised exercises | in progress | EE-063 | Compare meaning with scoring on unseen responses, check instructions against the rubric and separate pilot evidence from release acceptance | Review of 2026-12-18 | [Review procedure](../PRODUCT-REVIEW.md), lesson.test.ts and [pilot evidence](STATUS.md) |
| EE-065 | P1 | Contrast, semantic scoring, disputes and independent acceptance | Internal testing only | EE-064 | Verify browser rendering and live benchmark before student testing | Remediation sprint | STATUS.md |
| EE-066 | P1 | Learner walkthrough corrections | Internal testing only | EE-065 | Confirm preferences, restart safety, listening states, self-review and honest progress | Learner review | STATUS.md and scripts/journey.mjs |
| EE-067 | P1 | Second learner walkthrough: wrong-answer actions, promise words, one layout | Internal testing only | EE-066 | Robert reviews it on the local server before the branch is pushed | Learner review | STATUS.md, 263 unit tests, eight service tests, browser checks at 1440 and 390 wide |
| EE-014 | P1 | Count sample starts and completions by language | open | EE-013 | Cookieless events for start, briefing reached and finish, split EN/ES; no personal data; unidentified traffic labelled unknown | §2 search 6 | none |
| EE-015 | P0 | Pilot offer approved: contents, price, access period, refund handling | blocked: Robert's decision | none | Written approval of each field; kept in the private brief, not in this repository | §1, §8 | none |
| EE-016 | P0 | Record validation evidence | open | EE-013, EE-015 | Counts (not only percentages) for payments, completions, unprompted returns, gains on an unseen case, repeat purchases, coach minutes per buyer. **Payment threshold: UNVERIFIED until a payment is recorded** | P appendix, §1 | none: no evidence exists |
| EE-017 | P2 | Workplace photography with consent, wide and portrait crops | blocked: needs a shoot or a licence | none | Owner, licence, consent, alt text and dimensions tracked per asset; replaces the typographic hero | §2 creative | none |
| EE-018 | P2 | Teams page and help page, both languages | open | EE-015 | `/en/executive-english/teams/` ↔ `/es/ingles-ejecutivo/equipos/` with a fictional group report and the privacy boundary; help page answers access, recording, payment, invoice, dispute and deletion questions | §2 pages | none |
| EE-019 | P1 | Resolve the three "executive" names on this site | blocked: Robert's decision | none | A decision on product naming versus the coaching service "Executive English" and the course "Communicate Like a Leader"; titles and cross-links updated to match | PLAN R1 | Interim handling in place: distinct titles and cross-links |

## S2 · Prove the voice path (M19)

| ID | P | Task | Status | Depends on | Acceptance criteria | Source | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EE-020 | P0 | Local M19 test route with in-memory recorder | done | EE-003 | Explicit start; stop; playback; discard; retry; permission denial; typed fallback; mono 16 kHz 16-bit WAV; 75-second and 2.5 MB caps; microphone released on stop, discard, error and leaving; nothing uploaded; transcript and follow-up are labelled test doubles | A §3, §5 | Desktop Chromium with a simulated microphone: 28 of 28 capture checks and 5 of 5 refusal checks, including release on stop, discard, leaving the screen and a hidden page. Real devices are EE-021 |
| EE-021 | P0 | Run the real-phone protocol (Android, iPhone, laptop) | open | EE-020 | Every row of the results table in [M19-PHONE-TEST.md](./M19-PHONE-TEST.md) filled from real devices | A §2.2, §5 | none: cannot be measured on a desktop |
| EE-022 | P0 | Speech recognition behind an adapter | blocked: provider approval, spending ceiling, consent wording | EE-021 | A real corrected transcript from a 60-second phone recording; server re-checks duration, format and size; audio discarded after processing | §5 | none |
| EE-023 | P0 | Adaptive follow-up and feedback behind an adapter (AT06) | blocked: provider approval, scoring examples from the coach | EE-022 | Schema-validated output; flags the unsupported margin claim; accepts the percentage-point comparison; one relevant follow-up; written fallback when generation fails | §5, AT06 | Rule-based test double only (EE-020) |
| EE-024 | P1 | Decide the deployment shape by measurement | decided 2026-12-20: Robert approved `learn.nyenglishteacher.com` as a separate deployment. The `/learn/` comparison will not be built. Nothing is created yet | EE-021 | Separate address versus `/learn/` with scoped headers, compared on the same M19 journey: completion, p95 time to useful feedback, cost per successful session, upkeep | §2 | none |
| EE-025 | P0 | Deletion, latency and cost per usable response | blocked: EE-022 | EE-022 | Measured, with sample counts and device conditions | A §2.2, §9 | none |
| EE-026 | P0 | Effective microphone policy on both origins (AT14) | blocked: needs a staging deployment | EE-024 | Public site still sends `microphone=()`; learning origin allows it for itself only; allow, decline, revoke, interruption and retry exercised on devices | §7, AT14 | Proposed headers written, unverified |
| EE-068 | P0 | Access gate on the pilot address | open: Robert decided 2026-12-20 to gate before going live; which gate is still his to choose | EE-024 | Only invited email addresses reach the app on its public address; a forwarded link opens a sign-in prompt and never the lesson; checked from a browser with no session. `noindex` keeps the app out of search and stops nobody who has the link, and the lesson content ships inside the page's script | Review of 2026-12-19 | none |
| EE-069 | P0 | Hosting terms before a learner pays | open: needs Robert's decision | — | The plan hosting the learning app permits commercial use, confirmed against the provider's current terms; the same question answered for the main site, which already sells coaching | Vercel Terms of Service, section 4, read 2026-12-19: the free plan is for personal or non-commercial use | none |
| EE-071 | P1 | Practice steps before the Ben conversation | built 2026-12-23, internal only | — | Robert completes both steps and the call with a real microphone | — | none |
| EE-072 | P0 | Coaching that corrects reliably and teaches influence | built 2026-12-25, internal only; paused 2026-12-27 for independent review, two code faults open | EE-071 | 30 fixed examples run four times: 80% of real problems corrected, no wrong correction, and Robert approves the persuasive versions | — | about US$1 of AI use |

## S3 · Private MVP

| ID | P | Task | Status | Depends on | Acceptance criteria | Source | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EE-030 | P1 | Today preview, development only, two fictional learners | superseded 2026-12-17 by EE-059 | EE-003 | New learner with the M01 recommendation and a working short practice; returning learner with a resume action and a review item; three measures kept separate; no dead navigation | A §3 | Clicked through in a browser on 2026-12-16: M01 sample takes the new learner from 0 XP and 0 of 4 to 20 XP and 1 of 4 with skills still "Collecting evidence"; due review locks after one attempt; resume opens at step 2 of 3; unknown paths show a not-found screen; 12 of 12 layout checks at four widths. Removed on 2026-12-17: it showed two invented learners, and the training screen now shows the real record |
| EE-031 | P1 | Progress calculations as tested pure functions (calculation part of AT01, AT02) | done | EE-003 | XP rules, completion and skill scoring implemented once and unit-tested against the AT01 and AT02 numbers | §6 | 135 unit tests in `apps/learn`, including 185 XP and 35% becoming 205 XP and 40% (AT01). AT02 as literally written is arithmetically impossible with three observations; the tests cover its two halves separately and STATUS notes it |
| EE-032 | — | Sign-in and manual pilot grants | milestone | S2 evidence | — | §7 | — |
| EE-033 | — | Learning database, migrations and the attempts API (AT04, AT11, AT18) | milestone | EE-032 | — | §4 | — |
| EE-034 | — | Curriculum for Units 1–2: M01–M04, 20 targets, two side quests, one three-clip case, manifest validation | milestone | S2 evidence | — | §3 | — |
| EE-035 | — | Review, mistakes, XP and cross-device resume (AT01, AT02, AT10 end to end) | milestone | EE-033 | — | §6 | — |
| EE-036 | — | First milestone and the 48-hour delayed check (AT03) | milestone | EE-035 | — | §6 | — |
| EE-037 | — | Assistive-technology review on devices (AT13) | milestone | EE-034 | — | §2, AT13 | — |

## S4 · Paid launch (milestones)

| ID | Task | Release tests |
| --- | --- | --- |
| EE-040 | Full Business Manager curriculum: 10 units, 20 missions, 8 quests, 12 clips, 100 targets, 4 milestones | AT03, AT11, AT19 |
| EE-041 | Payments, fulfilment and reconciliation | AT09, AT15 |
| EE-042 | Teams, rankings and privacy boundaries | AT07, AT08, AT20 |
| EE-043 | Support and administration console, content release and rollback | AT11, AT15, AT19 |
| EE-044 | Privacy notices, retention, deletion, export, backup and restore | AT16 |
| EE-045 | Cost controls, budgets and reliability | AT05, AT17 |
| EE-046 | Full release test pass | AT01–AT20 |

## S5 · Expand

| ID | Task |
| --- | --- |
| EE-070 | Next role or recurring practice, chosen by recorded demand, with a named content owner. (Listed as EE-050 until 2026-12-17, when the duplicate ID was found; EE-050 is Lesson 1) |

---

## Release tests AT01–AT20 → tasks

No release test is closed. "Partly" means the named part is covered by an automated check today;
the full test still needs the real system.

| Test | Subject | Tasks | State |
| --- | --- | --- | --- |
| AT01 | XP and completion arithmetic; assisted retry leaves skills unchanged | EE-031, EE-035 | Partly: calculation unit-tested |
| AT02 | Skill score, dispute, "Collecting evidence" | EE-031, EE-035 | Partly: calculation unit-tested |
| AT03 | Milestone pass rule and the 48-hour confirmation | EE-036 | Open |
| AT04 | Simultaneous completion from two devices, replay | EE-033 | Open |
| AT05 | Microphone denied, silence, edited transcript, interrupted response | EE-020, EE-021, EE-045 | Partly: denial, silence and edit handled locally with test doubles; live parts open |
| AT06 | M19 margin claim versus percentage-point comparison | EE-023 | Partly: rule-based double only |
| AT07 | Ranking cap, ties, opt-out, weekly boundary | EE-042 | Open |
| AT08 | Cross-team isolation and small cohorts | EE-042 | Open |
| AT09 | Payment event order, delay, refund | EE-041 | Open |
| AT10 | Day-14 recall and rescheduling | EE-035 | Open |
| AT11 | Course update during a saved attempt, rollback | EE-033, EE-043 | Open |
| AT12 | Public routes without JavaScript, alternates, share previews, sitemap | EE-011, EE-012, EE-018 | Partly: four pages checked locally; teams and help pages not built |
| AT13 | Keyboard, VoiceOver, TalkBack, NVDA, zoom, rotation | EE-037 | Partly: keyboard and zoom in a desktop browser only |
| AT14 | Microphone policy on both origins | EE-026 | Open |
| AT15 | Purchase with missing grant, invoice correction, delayed refund | EE-041, EE-043 | Open |
| AT16 | Restore a backup that predates an erasure | EE-044 | Open |
| AT17 | Budget exhausted, delayed AI, empty assessment pool | EE-045 | Open |
| AT18 | Promote a four-mission learner to the full course | EE-033 | Open |
| AT19 | Interrupted publication and revert | EE-043 | Open |
| AT20 | Small-company report without individual disclosure | EE-042 | Open |
