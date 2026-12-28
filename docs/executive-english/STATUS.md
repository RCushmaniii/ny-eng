# Executive English: status

**EE-071 and EE-072 · Paused for independent review · December 28, 2026.** The private Ben conversation is on `main` with a simpler scenario, live video and rebuilt coaching. It runs on Robert's computer only. Robert has held real calls and found them awkward; no phone or student has been tested. He paused development on December 27 until independent product and education reviewers have read the coaching baseline (private, not in this repository). Two confirmed coaching faults wait for that decision. Start with [the handover](../SESSION_LOG.md#ben-carter-handover). How to run Ben is in [BEN-PILOT.md](../../apps/learn/BEN-PILOT.md).

**On `main` since Sunday, December 20, 2026: the learning app and these documents only.** The app is still not deployed. Its approved address is `learn.nyenglishteacher.com` (EE-024); the access gate (EE-068) and the hosting terms (EE-069) are open. The public pages and the rejected CEO challenge stayed behind on the branch `feat/executive-english-foundation` and are not part of the website. Sections below that describe those pages describe that branch.

**Scripted journey check, December 20.** It failed at random in the mock-voice steps. The development build mounts each screen twice, and the second pass canceled a session the script had started a few milliseconds after the screen appeared. The script now waits for the screen to settle, and the voice hook clears its own state on teardown. Eight passes in eight runs. Learners were not affected.

**EE-067 · Internal testing only · Saturday, December 19, 2026.** It answers the second learner walkthrough:

- **A wrong answer leads with Try again.** On every activity the main button after a wrong answer is Try again, with Continue beside it. A right answer, a skipped activity and an unscored open reply still lead with Continue.
- **Promise words are quoted back.** When an open reply to Ben says the launch is "guaranteed", "confirmed", "definitely" on or similar, the feedback quotes the learner's own word and explains the risk. It is unscored and narrow on purpose: the word must share a sentence with the launch, and a sentence that takes it back ("I can't guarantee Monday") is left alone. The rule lives in the lesson data (`risks`, `facts` on a respond exercise), not in the screen.
- **One layout.** Every activity now starts at the same height under the progress track. The listening result puts the verdict above its buttons, which start at the left like everywhere else.
- **Start over asks in the page**, not in a browser dialog, and focus lands on "Keep my place".
- **Names match the menu.** "Home" always means the training screen. The not-found and empty-review screens link there.
- **A round with nothing answered** reads "Round ended", says so in one sentence and hides the empty skills list. Performance history reads "Sat, Dec 19 · Challenge 1 · 3 of 5 right the first time".
- **Small screens:** the portrait is dimmed behind feedback so the text is not laid over a face. A double click on "Begin simulation" cannot start the microphone or open the typing box.

Checked: TypeScript, 263 unit tests, eight offline service tests, lint, and a scripted browser pass at 1440 by 900 and 390 by 844 with typed answers. Not checked by anyone: a real microphone, a real phone, Safari, a screen reader, the recordings by ear, the AI assessment against a live model. Still open from the walkthrough: the report's vocabulary (First try, Recovered, Skipped) and the unpublished-pilot `noindex`, which stays until launch.

**EE-066 · Internal testing only.** Listening activities 2, 6, 10, 13 and 15 now share one interaction. Open-response self-checks are optional and unscored. Report answers exclude skips and reveals. See private/sprint/UX-ACCEPTANCE.md for the review checklist. Visual, physical device, live AI and release gates remain open.

**EE-065 · Internal testing only.** The simulator uses unscored self-review for free replies unless a consented, validated OpenAI result arrives. Earlier accounts of local phrase scoring are historical. Reassess disputed activities with a new attempt. Do not retain learner text. See the ignored private/sprint evidence directory for candidate manifests and independent benchmark data. Browser acceptance and live model validation remain open.

**Last updated:** Saturday, December 19, 2026.
**Branch:** `feat/executive-english-foundation` is pushed as a draft pull request that must not be merged: the public pages on it are the rejected 60-second challenge. `fix/executive-english-learner-review` is local. Nothing is deployed.

The plan is in [PLAN.md](./PLAN.md). Every task and its evidence is in [BACKLOG.md](./BACKLOG.md).
This file answers three questions: where are we, what is real, and what happens next.

## Current pilot · New York English Executive Learning Course

**EE-064 · Independent instructional review, December 18, 2026.** A fresh-context reviewer examined activities 08, 12, 14 and 15 without the author's findings. This was a code and content review. No student participated. In 08, a negated statement passed while a natural update using “now” failed. In 14, an unfinished request passed and natural alternatives failed. Both local checks now cover these cases. Activity 15 now asks what can realistically be delivered by the deadline. The reviewer found no grading issue in 12.

**Decision.** Continue private evaluation. TypeScript, the local build, 253 unit tests, eight offline service tests and 556 scripted DOM checks passed. Local rules still have limited semantic coverage. Before release, compare unseen replies with independent teacher judgments and observe the interaction on real devices. No live AI benchmark, independent visual acceptance or three-way blind review was performed.

**EE-063 · December 18, 2026.** [Try the four revised tasks](http://localhost:5182/sample?patterns) without saving progress or [start the full challenge](http://localhost:5182/lesson). [Exercise inventory and instructional standards](EXERCISE-DESIGN.md) covers every objective, interaction estimate and audit decision. The standalone evaluation ZIP and earlier 44-screen walkthrough are historical baselines. They still show the old construction task.

**EE-062 · December 18, 2026.** [Try Dana’s shipment update](http://localhost:5182/sample?shipment) on the local pilot server. Only activity 10 uses the new listening layout. [UX standards and clutter audit](UX-STANDARDS.md) describe the review gate. The 44-screen evaluation archive preserves the earlier layout.

Robert selected Simulator. [Open the course](http://localhost:5180/), [compare the cast voices](http://localhost:5180/lesson), [visit Practice](http://localhost:5180/practice) or inspect the [44-view walkthrough](simulator-walkthrough.html). See the [pilot and roadmap](SIMULATOR.md) for EE-050, EE-052 and EE-054 through EE-061. Ben is the sales character.

The EE-063 build passed TypeScript, 243 Vitest tests, eight offline integration tests and 556 jsdom journey checks including full 0/16 and 16/16 runs. The separate sample passed scripted checks at five viewport settings including recovery, Undo, Enter, alternative input and preserving a saved draft. All 29 Gemini audio requests matched cached assets. The restricted Windows environment blocked spawning esbuild, so this run used Vite with an in-process TypeScript transform and no minification. DOM tests do not verify layout. Browser screenshots, real-device keyboard, screen reader, microphone and learner pacing checks remain open. No live AI calls were made.

## Historical desktop design review, 17 December 2026 (EE-050, EE-055, EE-057, EE-059)

The original comparison used the same final question for all three concepts. The learner UI now uses B exclusively. The following notes and test results refer to that earlier comparison.

| Concept | Best use | Trade-off |
| --- | --- | --- |
| [A · Academy](desktop/academy.webp) | Read the brief and study the phrasing | Gives the conversation less urgency |
| [B · Simulator](desktop/simulator.webp) | Respond to Ben as a colleague | The photo needs a careful crop and contrast check for each new setting |
| [C · Coach](desktop/coach.webp) | See the goals, recover and beat a previous attempt | Visible goals can distract from listening |

[Compare the prompts](desktop/comparison.webp) and [see the feedback and recovery](desktop/feedback.webp).
Try B for the conversation and C for the debrief. The generated portrait depicts a fictional
colleague. Ben's question uses local Windows speech synthesis rendered to an MP3. The coaching
copy is a draft. Recognition returns text, and rules can miss valid paraphrases. The preview
keeps XP and session bests in memory only. It does not update the training record or claim mastery.

The walkthrough found a stalled counter, an alternate rewrite credited with words the learner
never used, and a negated deadline accepted as a commitment. The lesson now counts every first
submission, separates retries, quotes the actual rewrite and checks commitments in context.
The production build and 231 unit tests passed. Chromium checks covered 1024, 1280, 1440 and
1920 widths, audio playback, typed replies, simulated recognition, permission denial and recovery.
Automated accessibility checks found no violations on the six prompt and feedback views at 1440.
Live microphone and screen reader checks of the concepts remain open.

## Direction change, 16 December 2026

Robert reviewed the first build and rejected it. In his words, the product is "supposed to be more
similar to Duolingo": practice **saying** English with voice recognition, **listen** to English, and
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
| "Some of it should practice actual words" and "some of it should be impromptu speaking" | Neither existed | Two new exercise types: **Say each word** and **Answer out loud** |

Every speaking screen now shows **what was actually heard**, word for word ("You said ..."),
before and after it is checked.

### Third review, 17 December 2026: credibility before features

Robert did the rebuilt lesson aloud and sent a product review of ten screenshots. The microphone
and recognition worked. The review's verdict: a working prototype that is not yet worth paying for,
and three faults that would cost a learner's trust. All three were in Robert's own answers:

| What Robert met | Cause | What changed |
| --- | --- | --- |
| He answered "Unfortunately no because it's unknown if we can have it done by then..." and was told **"That it is not certain yet: not heard"**, then **"You did not say no"** | The open-answer check looked for a list of phrases, and the note under it was written in advance and claimed what he had said | Open answers are checked for **ideas** (uncertainty, a time, a reason, a flat no), however they are worded. Each point quotes the learner's own words. A point the check cannot find reads "Not found", with an **"I said this in other words"** control. His answer now gets: uncertainty found ("it's unknown if"), a time not found, "Unfortunately no" quoted as the opening to soften, and two more natural phrasings |
| He built "Whether launch we go on Monday depends on how the tests goes" and the feedback explained "depends on", the part he had right | One prepared explanation per exercise | The built sentence is compared with the answer word by word. He is now told he used "depends on" correctly, that "launch we go" should be "we launch", and that "goes" should be "go", with the reason |
| "Correct" on a spoken sentence, with a pronunciation note under it | Recognition only proves he was understood | It says **"Sentence recognized"**. The note is labeled "Pronunciation tip · not scored" |

Also fixed from the same review: British spelling (the product is American English, enforced by a
test), the word drill listing its five words twice, the microphone check reporting a start time,
"7 speaking exercises" against "5" in the results, the Restart control beside the progress bar,
the administrative opening screen, and results that led with "9 of 16".

**The rule this round adds, enforced in `lesson.test.ts`:** feedback describes what this learner
did. A note written in advance may explain the language; it may never say what the learner said.

What the review asked for and is **not** built, with the reason:

- **A sound-by-sound pronunciation table.** Browser recognition returns text, not sounds. A real
  score needs a paid assessment service that receives the audio. Robert's decision (EE-054).
- **AI coaching on open answers.** The check is rule-based and says so by quoting what it found.
  An AI coach needs a paid service, a server function and a spending ceiling (EE-060).
- **A natural voice, photographs of the characters, Robert's own voice and photo.** The device
  voice still reads the lines (EE-052). The four colleagues have initials, not faces: no
  photograph of Robert is in the repository and generated faces were not used (EE-061).
- **A dashboard with history, levels, team rankings.** The training screen shows only what this
  browser has recorded. Nothing is invented to make it look fuller.

### Challenge 1, "Delivering bad news without losing credibility" (original lesson)

Open http://localhost:5180/ after `npm --prefix apps/learn run dev`. The training screen leads to
the challenge: one Wednesday at a plant in Guadalajara, a Monday launch for a customer in Chicago,
and four colleagues who each want a date (Dana Mitchell, Marco Ruiz, Priya Nair, Ben Carter). A
microphone check, then sixteen exercises, one per screen, about twelve minutes. Seven are answered
out loud:

| Type | Count | What it trains |
| --- | --- | --- |
| Say this sentence | 2 | A given sentence, read aloud. Three tries; missed words are marked in the sentence |
| Say each word | 1 (five words) | schedule, postponed, Wednesday, comfortable, thoroughly. Each has a model to hear, a tip and two tries |
| Answer out loud | 2 | A situation, a question that is shown and spoken, and what a good answer does. Checked for ideas, length and fifteen known Spanish-speaker errors; four stiff phrasings get a more natural version |
| Say it better | 2 | Fix a sentence a Spanish speaker tends to produce, spoken or typed, with a short note in Mexican Spanish |
| Listen, then choose | 5 | Phrasal verbs, hedged commitments, the false friend "eventually". Nothing is shown before it is heard, and the right answer never repeats the audio |
| Type what you hear | 2 | Reduced forms in fast speech ("should've" is not "should of") |
| Choose the right words | 1 | Two prepositions in "follow up with... on...". One decision per gap |
| Build the sentence | 1 | "depends on", with a diagnosis of whatever was built |

A missed exercise comes back once before the end. The results show the first try and the second
try side by side, the strongest skill, the next priority and three lines to use at work. Every
miss goes to **Your mistakes** on the training screen and stays until it is right twice in a row.
Results are kept in the browser only; nothing the learner says is stored.

Not measured: a Mexican accent, a phone, Safari, a screen reader. EE-021 covers those. Robert's
own run on 17 December is the only real voice so far.

## Where we are

Stage S0 (foundation) is built. Stage S1 (validate demand) is **blocked on EE-051**: its public
sample was rejected. Stage S2 (prove the voice path) now has speech recognition working in a real
desktop browser and is waiting on a real-phone test.

**Next step** is Robert's desktop design selection. Test the full lesson aloud after applying the
chosen direction. EE-053 (more lessons) stays blocked.

## What exists, by how real it is

### Functional (works end to end, checked in a browser)

| What | Where |
| --- | --- |
| Product home, English | `/en/executive-english/` |
| Product home, Mexican Spanish | `/es/ingles-ejecutivo/` |
| 60-second CEO challenge, English | `/en/executive-english/ceo-challenge/` |
| 60-second CEO challenge, Mexican Spanish guidance with English practice | `/es/ingles-ejecutivo/reto-direccion/` |
| A pointer strip to the new pages on the courses hub and the free executive course, both languages | `/en/courses/`, `/es/cursos/`, `/en/course/executive/`, `/es/curso/ejecutivo/` |
| Learning app, training screen (progress from this browser's own record) | `apps/learn`, `http://localhost:5180/` |
| Learning app, Challenge 1 | `apps/learn`, `http://localhost:5180/lesson` |
| Learning app, practice on logged mistakes | `apps/learn`, `http://localhost:5180/review` |
| Learning app, recording rig for the device test (first build, no longer linked) | `apps/learn`, `http://localhost:5180/lab/m19` |

The challenge is self-assessed by design: it plays five pre-recorded clips, asks three questions,
times a briefing if the learner wants, and offers a model answer. It never uses the microphone, an
account, storage or an outside service.

### Simulated (labelled as such on screen)

| What | What stands in for it |
| --- | --- |
| The transcript of a recording | A fixed script with one planted number error. No speech recognition runs |
| The CEO's follow-up in the voice test | Keyword rules in `apps/learn/src/features/voice-lab/followUp.ts`. No AI runs |

### Planned (not built)

Accounts, progress saved to a server (today it lives in the browser), the learning database,
payments, AI feedback,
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

Screenshots are in [screenshots/](./screenshots/): 01 to 08 from 16 December 2026 (public pages and the recording rig), 15 to 22 from 17 December 2026 (the training screen and Challenge 1 as they are now).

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

**Third round, 17 December 2026, `apps/learn` only** (one Windows laptop; the root site was not
changed):

| Check | Result |
| --- | --- |
| Type check, ESLint, Prettier, production build | Pass |
| Unit tests | 206 of 206. They include Robert's two real answers, the stored-record rules and the rule that no prepared note may say what the learner did |
| Training screen, challenge, results, practice on mistakes, reset, at 390 px and 1440 px, with stand-in speech engines | 195 of 195. Includes: nothing stored before the first session; the stored record holds no answer text; storage refused leaves the app working; no request leaves the app; no console errors; every control at least 44 px |
| The speaking screens against real Chrome speech recognition, fed synthetic Windows voices | 95 of 95, two voices. The ordinary start path goes “Getting the microphone ready”, then “Speak now”. Robert's launch answer, spoken by each voice and recognized by Chrome, gets “Close. Something is missing.”, his “unknown if” credited, the missing time named, and no “not heard” |

**Not checked, because it cannot be checked here:** any real phone, any screen reader, Safari, the
production microphone header on a live response, the CI job for `apps/learn` (it runs on the first
push), and everything that needs a speech or AI service.

## Baseline audit: where the repository differs from the specification

| Specification assumes | Repository has | Handling |
| --- | --- | --- |
| Astro 5.5 (as the README says) | Astro 6.3 | No impact. README left alone |
| A `learn` address serving the app | No such deployment, and no DNS change is authorized | App runs locally only. Address approved 2026-12-20 (EE-024); creating it is still not authorized |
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
| Is Challenge 1 now good enough to build on? | EE-050 | Everything |
| May open answers be coached by an AI service (paid; the text of the answer leaves the device)? | EE-060 | Feedback beyond the rules |
| May pronunciation be scored by a paid service that receives the audio? | EE-054 | Any claim about pronunciation |
| May the lesson audio be pre-rendered with the paid voice service? | EE-052 | Listening quality |
| Will Robert supply his own coach's notes, voice or photograph? | EE-061 | His presence in the product |
| What is the pilot offer: contents, price, access period, refunds? | EE-015 | Any honest answer to "how do I join" |
| One name or three for the "executive" products? | EE-019 | Final titles and search positioning |
| May recordings be sent to an outside speech service, and which one? | EE-022 | Everything in S2 after the phone test |

## Next tasks, in order

1. **EE-050** Robert does Challenge 1 again in Chrome and checks the feedback on his own
   answers. About twelve minutes.
2. **EE-060, EE-054, EE-052** Robert decides on the three paid services (AI coaching,
   pronunciation scoring, natural voice). Each has a cost and sends something off the device.
3. **EE-051** Rebuild the public sample as a cut of the lesson format, replacing the rejected CEO
   challenge. Speaking on the public site needs the microphone opened for that one path, which is
   a production header change and Robert's decision.
4. **EE-053** Write lessons 2 and 3 to the same rule, only after Challenge 1 is approved.
5. **EE-021** Run the phone test, now including one spoken exercise from Lesson 1, on an Android
   phone and an iPhone.
6. **EE-019** Decide the naming question.
7. **EE-005** Confirm the `apps/learn` CI job is green on the first push.
