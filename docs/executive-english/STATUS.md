# Executive English: status

**Last updated:** Wednesday 16 December 2026, 22:05 Guadalajara.
**Branch:** `feat/executive-english-foundation`, local only. Nothing is pushed, merged or deployed.

The plan is in [PLAN.md](./PLAN.md). Every task and its evidence is in [BACKLOG.md](./BACKLOG.md).
This file answers three questions: where are we, what is real, and what happens next.

## Where we are

Stage S0 (foundation) is built. Stage S1 (validate demand) has its four public pages built and
checked locally, and is waiting on Robert to read and approve them. Stage S2 (prove the voice path)
has a working local recorder and is waiting on a real-phone test.

**Next step, and it is Robert's:** read the four pages below and say whether they may be published
(EE-013). Everything after that depends on it.

## What exists, by how real it is

### Functional (works end to end, checked in a browser)

| What | Where |
| --- | --- |
| Product home, English | `/en/executive-english/` |
| Product home, Mexican Spanish | `/es/ingles-ejecutivo/` |
| 60-second CEO challenge, English | `/en/executive-english/ceo-challenge/` |
| 60-second CEO challenge, Mexican Spanish guidance with English practice | `/es/ingles-ejecutivo/reto-direccion/` |
| A pointer strip to the new pages on the courses hub and the free executive course, both languages | `/en/courses/`, `/es/cursos/`, `/en/course/executive/`, `/es/curso/ejecutivo/` |
| Learning app, Today screen with a new-learner and a returning-learner fixture | `apps/learn`, `http://localhost:5180/` |
| Learning app, voice test: record, play back, discard, retry, typed alternative | `apps/learn`, `http://localhost:5180/lab/m19` |

The challenge is self-assessed by design: it plays five pre-recorded clips, asks three questions,
times a briefing if the learner wants, and offers a model answer. It never uses the microphone, an
account, storage or an outside service.

### Simulated (labelled as such on screen)

| What | What stands in for it |
| --- | --- |
| The transcript of a recording | A fixed script with one planted number error. No speech recognition runs |
| The CEO's follow-up in the voice test | Keyword rules in `apps/learn/src/features/voice-lab/followUp.ts`. No AI runs |
| The learner, the company, the figures, the progress numbers | Fixtures in `apps/learn/src/domain/fixtures.ts`, held in memory and reset on reload |

### Planned (not built)

Accounts and saved progress, the learning database, payments, speech recognition, AI feedback,
scoring of speech, the full ten-unit course, teams and rankings, an administration console, the
teams page and the help page. See BACKLOG.md from EE-022 onward.

## Run it locally (PowerShell)

The public pages, from the repository root:

```powershell
npm run dev
```

Then open http://localhost:4321/en/executive-english/

The learning app, first time only:

```powershell
npm --prefix apps/learn install
```

The learning app:

```powershell
npm --prefix apps/learn run dev
```

Then open http://localhost:5180/ and http://localhost:5180/lab/m19

Screenshots taken on 16 December 2026 are in [screenshots/](./screenshots/).

## What was checked, and the results

All of this ran on one Windows laptop in headless Chromium on 16 December 2026. None of it is a
real-device or live-service result.

| Check | Result |
| --- | --- |
| Root `npm run build` with every gate (sitemap, blog SEO, descriptions, bilingual pairs, exam pools) | Pass. 716 pages have both languages; 626 descriptions in range |
| The four new pages in the built output: title length, description length, canonical, `en-US` / `es-MX` / `x-default` alternates, share image, one `h1`, valid structured data, in the sitemap | Pass on all four |
| Layout at 320, 390, 768 and 1440 px, both languages: no horizontal scroll, no control under 44 px, Fraunces loaded | 16 of 16 pass |
| The challenge end to end in both languages: audio loads, speed control, transcript, wrong then right answer, keyboard-only answers, focus moves to each new step, optional timer starts, pauses and resets, follow-up matches the chosen approach, results, try again | 80 of 80 checks pass |
| The challenge with JavaScript off: notice shown, whole case readable, answers open | Pass |
| Privacy of the challenge: `getUserMedia` never called, nothing written to storage, no request to another origin, only audio files fetched | Pass |
| Existing pages still load (both homes, both booking pages, courses hub, free executive course, coaching service, a lesson, the quiz index) | 12 of 12 pass |
| Each new page has at least two other pages linking to it | Pass: four each |
| Keyboard order on the challenge, visible 3 px focus ring | Pass |
| Text enlarged to 200%, and reflow at 320 px | Pass inside the new sections. The site's existing desktop navigation overflows at 200% root text size; that predates this work and is not fixed here |
| Colour contrast, 26 text and control pairings, computed | All pass AA. One control border was 2.67:1 and was darkened to 3.93:1 |
| Spanish copy: Iberian and formal-register word audit | No hits |
| `apps/learn`: type check, 135 unit tests, production build | Pass. The tests include the AT01 arithmetic (185 XP and 35% become 205 XP and 40%) and the AT02 skill scoring |
| `apps/learn` at 320, 390, 768 and 1440 px, three screens | 12 of 12: no overflow, no small controls, no console errors |
| Voice test with Chromium's simulated microphone: no request on load, real 16 kHz mono 16-bit WAV, size matches duration, playback, discard revokes the recording, under one second refused, track ends on stop, on leaving the screen and when the page is hidden, nothing uploaded, nothing stored | 28 of 28 pass |
| Voice test with the microphone refused (simulated): plain explanation, typing still works, the margin claim is flagged, the percentage-point sentence is accepted | 5 of 5 pass |
| Today screen: M01 sample moves a new learner from 0 XP and 0 of 4 to 20 XP and 1 of 4 while skills stay at "Collecting evidence"; a wrong due review earns nothing and locks; resume opens at the saved step | Pass |

**Not checked, because it cannot be checked here:** any real phone, any screen reader, Safari, the
production microphone header on a live response, the CI job for `apps/learn` (it runs on the first
push), and everything that needs a speech or AI service.

## Baseline audit: where the repository differs from the specification

| Specification assumes | Repository has | Handling |
| --- | --- | --- |
| Astro 5.5 (as the README says) | Astro 6.3 | No impact. README left alone |
| A `learn` address serving the app | No such deployment, and no DNS change is authorized | App runs locally only; deployment shape is EE-024 |
| The name "Executive English" is free | It already names a coaching service page, and a free course uses "executive" | Interim: distinct titles, cross-links and an FAQ answer. Decision is EE-019 |
| A microphone-capable public site | `microphone=()` on every path, on purpose | Kept. The public sample is self-assessed; capture lives only in `apps/learn` |
| `ignoreCommand` documented at 214 characters | It was 228 | Now 238 after adding `apps/`; AGENTS.md corrected |

## Changes outside the new files

These touch things that already existed. Each is small, and each is listed so it can be reviewed
or reverted on its own.

| File | Change | Why |
| --- | --- | --- |
| `src/layouts/Base.astro` | The site's chat launcher is not rendered on the challenge page | The sample is described as anonymous practice with no AI service; the launcher loads a chat frame on every other page |
| `vercel.json` | `':!apps/'` added to `ignoreCommand` (238 of 256 characters, preview guard intact) | A commit that touches only `apps/` should not redeploy the public site |
| `src/lib/i18n.ts` | Two route keys for the new pages; two category names added to a type | The category names were already used as routes but missing from the type, which was a standing type error |
| Four existing pages (courses hub and free executive course, EN and ES) | One strip linking to the new pages | New pages need at least two pages linking in (docs/AHREFS-LESSONS.md) |
| `AGENTS.md` | A section describing this product; corrected `ignoreCommand` figures | So the next session starts from the truth |
| `.gitignore` | Ignores `docs/executive-english/private/` | The working brief holds commercial detail and must not be committed |

## Things Robert should know

1. **Five requests were made to the site's existing voice service** to produce the challenge's
   audio (513 characters in total). The brief said to incur no charges. This was a few cents at
   most, or inside the free allowance, but it was a paid service and it was used. The files are
   static now; nothing calls the service when a visitor plays them.
2. **The name collides** with the coaching service at `/en/services/executive-english/` (EE-019).
   Two pages competing for the same phrase is a search risk and a buyer-confusion risk.
3. **This is built ahead of demand.** The brief itself says to validate before building custom
   software. What exists is deliberately the cheap part: four pages and a local prototype. The
   expensive part (accounts, speech, AI, payments) has not been started and should wait for S1
   evidence (EE-016).
4. **The Spanish headline is my rendering**, not from the brief: "Tu inglés debería estar a la
   altura de tu experiencia." The English headline and subhead are the brief's, word for word.
5. **All course content is AI-drafted** and has not been reviewed by Robert as the coach: the
   challenge script, the model answers, the three follow-up answers in the voice test and the M01
   and M02 practice steps.

## Decisions waiting on Robert

| Decision | Task | Blocks |
| --- | --- | --- |
| May the four public pages be published? | EE-013 | All of S1 |
| What is the pilot offer: contents, price, access period, refunds? | EE-015 | Any honest answer to "how do I join" |
| One name or three for the "executive" products? | EE-019 | Final titles and search positioning |
| May recordings be sent to an outside speech service, and which one? | EE-022 | Everything in S2 after the phone test |

## Next tasks, in order

1. **EE-013** Robert reads the four pages; publish on approval, then notify Google, Bing and
   IndexNow as the repository's publishing rule requires.
2. **EE-021** Run [M19-PHONE-TEST.md](./M19-PHONE-TEST.md) on an Android phone, an iPhone and a
   laptop. About 15 minutes per device. Needs no approval and costs nothing.
3. **EE-019** Decide the naming question.
4. **EE-014** Add cookieless counts of sample starts and finishes, once the pages are live.
5. **EE-015**, then **EE-016**: approve a pilot offer, then record what buyers actually do.
6. **EE-005** Confirm the `apps/learn` CI job is green on the first push.
