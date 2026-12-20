# Executive English: plan

**What this file is:** the product outcome, scope, milestones, dependencies, release criteria,
risks and deferred work. Tasks live in [BACKLOG.md](./BACKLOG.md). Where things stand today, and
what to do next, lives in [STATUS.md](./STATUS.md). Start every session in STATUS.md.

**Source documents:** the product definition and technical specification v2.0 (16 December 2026)
are private. A working copy sits at `docs/executive-english/private/HANDOFF.md`, which is
git-ignored and must never be committed: it holds commercial, assessment and operating detail.
This repository is public, so these three files carry no prices, answer keys or client facts.
Section numbers below ("spec §5") refer to that document.

---

## 1. Outcome

**Executive English by NY English Teacher** is a practice product for working adults who already
use English (B2–C1, mostly Spanish speakers) and need to handle harder conversations: a clear
update, a recommendation they can defend, an answer when a senior leader pushes back.

The first course is **Business Manager**: ten units, twenty required missions, set in a fictional
Guadalajara contract manufacturer and its logistics partner. A learner listens, attempts, compares,
retries and returns. Progress is shown as three separate measures that are never merged:

| Measure | Question it answers | What moves it |
| --- | --- | --- |
| Practice (XP, active days) | How consistently am I showing up? | First completions, due reviews, side quests, milestones |
| Course progress | How far am I through this path? | Required missions completed or credited by placement |
| Professional skills | What can I do independently? | First unassisted attempts on new tasks and delayed checks only |

**The release decision that governs everything:** prove that a professional can complete a
speaking task on a phone, recover from an interruption and do better on an unfamiliar case two
days later. Build that first. Sell the full course only when a learner can also pay, recover
access, get help and leave with control of their data.

## 2. Names and locations

| Item | Value |
| --- | --- |
| Product | Executive English (parent brand: NY English Teacher) |
| First course | Business Manager |
| Public pages (this site) | `/en/executive-english/` ↔ `/es/ingles-ejecutivo/` |
| Free sample | `/en/executive-english/ceo-challenge/` ↔ `/es/ingles-ejecutivo/reto-direccion/` |
| Learning app | `apps/learn` (package `@nyet/executive-english`), own build root |
| App address | `learn.nyenglishteacher.com`, approved by Robert on 2026-12-20. Not created: no DNS record or deployment exists, and creating either needs his separate go-ahead |
| Planning | `docs/executive-english/` |

## 3. Stages

Work advances in this order. A stage is entered only on the evidence named in the stage before it.

| Stage | What exists | Evidence needed to move on |
| --- | --- | --- |
| **S0 Foundation** | Planning system, isolated app scaffold, shared theme | Root build and app build both pass and do not affect each other |
| **S1 Validate demand** | Free scripted CEO challenge on the public site, and a coach-led pilot delivered by hand | Recorded payments, coach minutes per buyer, completion, unprompted return, improvement on an unseen case, repeat purchase. The private brief sets the payment threshold. **Status: UNVERIFIED, no evidence recorded yet** |
| **S2 Prove the voice path (M19)** | One mission's speaking turn working on a real phone | Microphone behaviour, a corrected transcript, an adaptive follow-up, failure recovery, deletion, latency and cost per usable response, all measured on real devices |
| **S3 Private MVP** | Units 1–2 (M01–M04), 20 vocabulary targets, two side quests, one three-clip case, review, mistakes, XP, cross-device resume, first milestone and a delayed check after 48 hours or more | An invited learner finishes unaided on a phone, resumes on a computer, recovers a failed voice attempt and repeats the skill after 48 hours |
| **S4 Paid launch** | Full Business Manager course, payments, support, administration, privacy, cost controls | Release tests AT01–AT20 pass; delivery cost is measured; support can fix a missing purchase without a developer |
| **S5 Expand** | Other roles, recurring practice | Repeat usage, second purchases, support capacity and a named owner for the next module |

Three things stay distinct at every stage and must never be presented as one another:

1. **The public sample**: scripted, anonymous, no microphone, no account, no saved score.
2. **The engineering test**: the M19 voice lab in `apps/learn`, with labelled test doubles.
3. **The learner course**: the real, signed-in product. Not built yet.

## 4. Current scope (authorized 16 December 2026)

In scope now, **local only**:

- The planning system (this folder).
- Public product home and the working CEO challenge, in English and Mexican Spanish.
- `apps/learn`: a development preview of Today with two fictional learners, and the M19 voice
  test route with in-memory recording and labelled test doubles.
- Verification: builds, types, content and bilingual gates, browser checks at 320, 390, 768 and
  1440 px.

Not authorized without Robert's explicit yes: pushing or deploying, contacting leads, creating
any account or service, DNS changes, any spending, live payments, and sending a recording or
transcript to any outside provider.

## 5. Release criteria

- **Public pages:** readable without JavaScript in both languages; correct canonical and
  `en-US` / `es-MX` alternates; no microphone request; no private data; no invented testimonials,
  prices, progress or scarcity; an honest pilot invitation in place of purchase controls.
- **Voice path:** a mock or a desktop simulation can never close a real-device or live-service
  test. Those rows stay open until measured on hardware.
- **Paid launch:** all of AT01–AT20 (mapped to tasks in BACKLOG.md), plus the quality targets in
  spec §9.

## 6. Dependencies and decisions still open

| Decision | Owner | Needed before |
| --- | --- | --- |
| Publish the public pages to production | Robert | S1 can collect any evidence |
| Pilot offer: contents, price, access period, refund handling | Robert | Inviting anyone to pay |
| Spending ceiling for speech and AI | Robert | S2 live integrations |
| Recording consent wording, retention, deletion, outside processing | Robert, with qualified counsel | Collecting any learner recording |
| Separate address (`learn.`) versus `/learn/` on this site with scoped headers | Engineering, by measurement (spec §2) | S3 |
| Scoring examples and escalation rules | Robert, as the coach | S2 follow-up scoring |
| Workplace photography with consent | Robert | Replacing the typographic hero |

## 7. Risks

| # | Risk | Handling |
| --- | --- | --- |
| R1 | **Name collision.** This site already has a coaching service called "Executive English" (`/en/services/executive-english/`) and a free course, "Communicate Like a Leader" (`/en/course/executive/`). Three "executive" destinations can confuse visitors and compete in search. | New page titles say what the product is (a practice program for business managers) and each page links to the other two with a one-line distinction. Decision on a clearer product name is Robert's. Tracked as EE-019. |
| R2 | **Building ahead of demand.** The private brief itself says to validate before custom development. Robert's teaching calendar is full and growth work competes with other priorities. | Only the validation tool (the free challenge) and two small engineering previews are built now. Everything after S2 waits for recorded evidence. |
| R3 | **Microphone policy.** This site sends `microphone=()` on every path, so a recorder here would fail before the browser asks. | Voice lives in `apps/learn` with its own headers. Effective headers must be verified on a real deployment (AT14). |
| R4 | **Unsupported judgments.** A transcript cannot establish pronunciation; speed and accent are not ability. | Scores come only from evidence the task actually tests; anything else is shown as unassessed. |
| R5 | **Privacy.** Voice and transcripts are personal data under Mexican law. | Nothing leaves the browser until consent wording, retention and processors are approved. |
| R6 | **Cost per learner unknown.** Speech and coaching costs are assumptions until the first cohort. | Measure in S2, cap by account and month before selling seats. |
| R7 | **Unreviewed teaching content.** Sample copy and cases were drafted by AI against the brief. | Robert reads the public pages before they are published (EE-013). |

## 8. Deferred on purpose

Sign-in, the learning database, payments, teams and leaderboards, the support and admin console,
placement, the full curriculum and audio stories, subscriptions, enterprise sign-on, a native app,
and the eight later specializations. Each has a milestone row in BACKLOG.md and no detail yet.
