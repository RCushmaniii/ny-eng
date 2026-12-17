# Executive English: status

**Last updated:** Thursday 17 December 2026, 10:30 Guadalajara.
**Branch:** `feat/executive-english-foundation`, local only. Nothing is pushed, merged or deployed.

The plan is in [PLAN.md](./PLAN.md). Every task and its evidence is in [BACKLOG.md](./BACKLOG.md).
This file answers three questions: where are we, what is real, and what happens next.

## Direction change, 16 December 2026 (read this first)

Robert reviewed the first build and rejected it. In his words, the product is "supposed to be more
similar to Duolingo": practise **saying** English with voice recognition, **listen** to English, and
prove **comprehension**. It does not teach finance or calculations, and its questions must be hard
for an intermediate-advanced speaker: if the audio says "customer complaints doubled", the right
answer is "client dissatisfaction", never "customer complaints".

What that means for everything below:

- **The 60-second CEO challenge is rejected as built.** Its case is a quarterly-results briefing
  with a percentage-point check, and its questions can be answered by matching words. The four
  public pages stay on the branch, unpublished, until the challenge is rebuilt from the lesson
  format (EE-051). Do not publish them (EE-013 is withdrawn).
- **The model for all content is now Lesson 1** in `apps/learn/src/features/lesson/`, and the rule
  is written at the top of `types.ts`: an exercise tests English, not the job. A capable manager
  with weak English must be able to fail it; a strong English speaker who knows nothing about the
  business topic must be able to pass it.
- **`lesson.test.ts` enforces it.** The build fails if a right answer repeats two neighbouring
  words of the audio, if more than half of its content words come from the audio, or if a finance
  term appears in the lesson.
- The brief's finance capstone (M19) and its percentage-point feedback are not to be built as
  written. The brief's eight-minute session (listen, repair a phrase, say a line, respond) is the
  part that matches.

### Second review, 17 December 2026: speaking rebuilt

Robert tried the preview and reported four things. Each had a cause in the build:

| What Robert met | Cause | What changed |
| --- | --- | --- |
| "Answer the question, and then there's no question there" and "a transcript example... why not show what the person said" | He had opened **Voice test** in the navigation: the first build's recording rig, which shows a finance case and a simulated transcript | Nothing links to that screen or to Today any more. The lesson is the front door (`/`). `render.test.ts` fails if the header links to either |
| "It didn't start recording right away... it missed the majority of my words" | The button said "Listening" the instant it was tapped. Chrome fires its `start` event 1 ms after `start()`, before the microphone is open | The button now says "Getting the microphone ready" until Chrome reports `audiostart`, and only then "Speak now". A microphone check before the first exercise takes the permission question and reports how long the microphone took |
| "Give the person what to say... I would start with that first" | Speaking was two sentences among thirteen exercises, the first one fourth | The first exercise is a sentence to read aloud. `lesson.test.ts` enforces the order: given sentence, then words, then impromptu |
| "Some of it should practise actual words" and "some of it should be impromptu speaking" | Neither existed | Two new exercise types: **Say each word** and **Answer out loud** |

Every speaking screen now shows **what was actually heard**, word for word ("You said ..."),
before and after it is checked.

### Lesson 1, "It's going to be late" (rebuilt, awaiting Robert's second try)

Open http://localhost:5180/ after `npm --prefix apps/learn run dev`. A microphone check, then
sixteen exercises, one per screen, about twelve minutes. Seven are spoken:

| Type | Count | What it trains |
| --- | --- | --- |
| Say this sentence | 2 | A given sentence, read aloud. Past-tense endings and a two-clause update. Three tries; missed words are marked in the sentence |
| Say each word | 1 (five words) | schedule, postponed, Wednesday, comfortable, thoroughly. Each has a model to hear, a tip, two tries, and its own result |
| Answer out loud | 2 | A situation, a question that is shown and spoken, and what to include. The learner composes the answer. Checked for length, the required parts and fifteen known Spanish-speaker errors ("depends of", "explain me", "I have a doubt") |
| Say it better | 2 | Fix a sentence a Spanish speaker tends to produce, spoken or typed, with a short note in Mexican Spanish |
| Listen, then choose | 5 | Phrasal verbs, hedged commitments, the false friend "eventually". Nothing is shown before it is heard, and the right answer never repeats the audio |
| Type what you hear | 2 | Reduced forms in fast speech ("should've" is not "should of") |
| Build the sentence | 2 | Verb patterns from word tiles with trap tiles |

**Speech recognition is the browser's own** (the Web Speech API): free, no account, no service of
ours. In Chrome and Edge the audio goes to the browser vendor's speech service; the app receives
only text and stores nothing. Firefox has none, so each speaking exercise can also be typed or
skipped, and a skipped one is reported as "practised, not checked", never as right or wrong.

**What this recognition cannot do, measured 2026-12-17.** It answers "was this understood?", not
"was this pronounced well?". Google's recogniser repairs many mispronunciations before returning
them. With synthetic voices as the microphone:

| Said | Chrome returned | Caught? |
| --- | --- | --- |
| "eschedule" (vowel added before the s) | "a schedule", "the schedule" | Yes: the extra word fails the check |
| "wed-ness-day" | "what nesting" (one voice), "Wednesday" (the other) | One of two |
| "postpone-ed" | "postponed" (one voice), nothing (the other) | No |
| "come-for-table" | "comfortable" | No |
| "launch" said correctly | "launch" (one voice), nothing (the other) | Unreliable, so it was removed from the drill |

So the word drill is honest practice with a model and a floor ("a listener would understand
you"), and the screen says it cannot score an accent. Scoring pronunciation sound by sound needs a
pronunciation-assessment service, which is paid and receives the audio: that is Robert's decision
(EE-054).

**Listening audio is the device's own voice** for now, which in automated Chrome and Edge on this
laptop was the robotic "Microsoft David". Pre-rendering the lines once with a natural voice needs
Robert's approval because the voice service is paid (EE-052).

**Measured with real Chrome speech recognition**, synthetic Windows voices as the microphone:

- 2026-12-17: Chrome's ordinary `start()` path goes "getting ready" then "Speak now" in that
  order; `audiostart` arrives 0.1 to 0.2 seconds after the tap with a test microphone. A real
  microphone, a Bluetooth headset above all, can take much longer, which is why the screen waits
  for the event and not for a timer.
- 2026-12-17: all 81 checks of the lesson's speaking screens pass across two voices: the microphone
  check, a sentence spoken four seconds after the tap, a word understood, a word rejected, an
  impromptu answer accepted, a two-word answer rejected, an answer with two 2.5-second thinking
  pauses heard whole (it was cut at the first pause until the silence limit for free answers was
  raised to 3.5 seconds), and an answer with Spanish-speaker errors flagged.
- Google returned nothing at all in one of about forty recognitions run through the lesson, and
  heard the same file on three re-runs. The screen then says nothing was heard, and the try is not
  counted.
- 2026-12-16: "shipped the" cannot be checked from a transcript, so that sentence was replaced, and
  watched words are judged on the recogniser's first guess only.

Not measured: a real person's voice, a Mexican accent, a real microphone's start time, a phone,
Safari. EE-021 covers those.

## Where we are

Stage S0 (foundation) is built. Stage S1 (validate demand) is **blocked on EE-051**: its public
sample was rejected. Stage S2 (prove the voice path) now has speech recognition working in a real
desktop browser and is waiting on a real-phone test.

**Next step, and it is Robert's:** do the rebuilt Lesson 1 aloud in Chrome (about twelve minutes)
and say whether the three kinds of speaking are right. Everything after that depends on it.

## What exists, by how real it is

### Functional (works end to end, checked in a browser)

| What | Where |
| --- | --- |
| Product home, English | `/en/executive-english/` |
| Product home, Mexican Spanish | `/es/ingles-ejecutivo/` |
| 60-second CEO challenge, English | `/en/executive-english/ceo-challenge/` |
| 60-second CEO challenge, Mexican Spanish guidance with English practice | `/es/ingles-ejecutivo/reto-direccion/` |
| A pointer strip to the new pages on the courses hub and the free executive course, both languages | `/en/courses/`, `/es/cursos/`, `/en/course/executive/`, `/es/curso/ejecutivo/` |
| Learning app, Lesson 1 | `apps/learn`, `http://localhost:5180/` |
| Learning app, Today screen with a new-learner and a returning-learner fixture (first build, no longer linked) | `apps/learn`, `http://localhost:5180/today` |
| Learning app, recording rig for the device test (first build, no longer linked) | `apps/learn`, `http://localhost:5180/lab/m19` |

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

Then open http://localhost:5180/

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
| Is Lesson 1 the product? | EE-050 | Everything |
| May the lesson audio be pre-rendered with the paid voice service? | EE-052 | Listening quality |
| What is the pilot offer: contents, price, access period, refunds? | EE-015 | Any honest answer to "how do I join" |
| One name or three for the "executive" products? | EE-019 | Final titles and search positioning |
| May recordings be sent to an outside speech service, and which one? | EE-022 | Everything in S2 after the phone test |

## Next tasks, in order

1. **EE-050** Robert does Lesson 1 aloud in Chrome and says whether this is the product. About
   eight minutes.
2. **EE-052** Robert approves or refuses pre-rendering the lesson's thirteen lines with a natural
   voice. Until then listening uses the device voice.
3. **EE-051** Rebuild the public sample as a cut of the lesson format, replacing the rejected CEO
   challenge. Speaking on the public site needs the microphone opened for that one path, which is
   a production header change and Robert's decision.
4. **EE-053** Write lessons 2 and 3 to the same rule, once lesson 1 is approved.
5. **EE-021** Run the phone test, now including one spoken exercise from Lesson 1, on an Android
   phone and an iPhone.
6. **EE-019** Decide the naming question.
7. **EE-005** Confirm the `apps/learn` CI job is green on the first push.
