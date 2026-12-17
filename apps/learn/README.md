# Executive English: learning app preview

A local, development-only preview of the Executive English learning app (first course: Business Manager). It is a separate Vite + React + TypeScript project with its own `package.json` and lockfile. It does not share a build with the public site in the repository root, and it is not deployed anywhere.

The situation, the company and the people in the challenge are fictional. There is no account and no payment. Results are kept in this browser only (`localStorage`, key `ee.progress.v1`): scores, practice days and which exercises were missed. What a learner says or types is never stored and never leaves the page, apart from the browser's own speech recognition.

## What works, what is simulated, what is not built

| Area | Status |
| --- | --- |
| Training screen: the challenge to do next, practice days this week, days in a row, practice points, the learner's own mistakes | Functional. Every number comes from this browser's record; a first visit shows zeros |
| Challenge 1, "Delivering bad news without losing credibility": a microphone check, then sixteen exercises of eight kinds, one working day with four recurring colleagues | Functional |
| Listening | Functional with the device's own voice (`speechSynthesis`). A natural voice is task EE-052 |
| Speaking: a given sentence, single words, questions answered without a script | Functional in Chrome and Edge through the browser's speech recognition. It checks that the learner was **understood**. It does not score pronunciation (EE-054) |
| Feedback on an open answer | Functional, rule-based: it finds ideas (uncertainty, a time, a reason) however they are worded, quotes the learner's own words, and lets the learner overrule a point it did not find. No AI runs (EE-060) |
| Practice my mistakes: every missed exercise returns until it is right twice in a row | Functional |
| Results: right the first time, after the second try, mistakes corrected, strongest skill, next priority, three lines to use at work | Functional |
| Accounts, progress on a server, sync between devices | Not built |
| Challenges after the first | Not built |
| Recording rig for the phone test (`/lab/m19`): capture, 16 kHz mono WAV, playback, limits | Functional in desktop Chromium with a simulated microphone, not linked from anywhere. Its transcript and follow-up are **simulated** and say so |
| Upload or storage of audio | Not built, on purpose |

Two rules the test suite enforces, because both were broken once and Robert caught them:

- **Feedback describes what this learner did.** A note written in advance may explain the language. It may never say what the learner said or did (`lesson.test.ts`, "never lets a prepared note say what the learner did"). Robert's own two answers from 17 December 2026 are test cases in `grade.test.ts`.
- **A recognition pass is never called "Correct".** The screen says "Sentence recognized" and labels the pronunciation note "not scored".

## Run it

All commands run from `apps/learn`. Use Node 22 or later.

Install dependencies (first time only):

```powershell
npm install
```

Start the preview on this computer:

```powershell
npm run dev
```

Then open:

- http://localhost:5180/ (the training screen)
- http://localhost:5180/lesson (Challenge 1)
- http://localhost:5180/review (practice on logged mistakes; empty until a challenge has been done)

One screen from the first build is still routed and no longer linked: http://localhost:5180/lab/m19, the recording rig for the device test, which shows a simulated transcript.

Other commands:

```powershell
npm test
```

```powershell
npm run typecheck
```

```powershell
npm run build
```

```powershell
npm run preview
```

`npm run preview` serves the production build at http://localhost:5181/.

## Test on a phone

Phone browsers only allow the microphone on a secure (HTTPS) address. `localhost` counts as secure on the computer itself, but a phone on the same Wi-Fi reaches the computer by IP address, which does not.

```powershell
npm run dev:phone
```

This starts Vite with `--mode phone --host`. In that mode `vite.config.ts` adds `@vitejs/plugin-basic-ssl`, so the server answers over HTTPS on the local network. Vite prints a `Network:` address such as `https://192.168.x.x:5180/`. Open that address on the phone.

Caveats:

- The certificate is self-signed. The phone shows a warning the first time, and you must choose to continue before the page loads. Do this only on a network you trust.
- The phone and the computer must be on the same network, and the computer's firewall must allow incoming connections on port 5180.
- Plain `npm run dev` does not work for a phone: the page loads, but the browser hides the microphone and the test reports "This page is not on a secure connection".

### Phone test protocol and results

The step-by-step protocol, the pass conditions and the results tables live in one place:
[docs/executive-english/M19-PHONE-TEST.md](../../docs/executive-english/M19-PHONE-TEST.md).
After each recording, press **Copy results** on the voice test page and paste the row there.

No row has been measured on a real phone yet. A desktop Chromium run with a simulated microphone
exercised the code paths on 2026-12-16 (recorded in
[docs/executive-english/STATUS.md](../../docs/executive-english/STATUS.md)); that does not count
as a device result.

Still open and not measurable in this preview: speech recognition latency, follow-up latency, and
any server-side check of the audio. Those need integrations that do not exist yet.

## Proposed deployment headers (unverified)

`vercel.json` in this folder is a **proposal**. No Vercel project is connected to this folder and nothing has been deployed, so none of it has been tested against a live response. It contains:

- a rewrite of every path to `/index.html`, so `/lab/m19` loads directly;
- `Permissions-Policy: microphone=(self), camera=(), geolocation=()`;
- `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`;
- a `Content-Security-Policy-Report-Only` header. It is report-only on purpose: the policy has to be checked against a real staging deployment (audio worklet, `blob:` playback, fonts) before it is enforced.

Treat every header as unverified until a staging deployment exists and its responses have been checked.

## Layout

```
apps/learn/
  index.html
  vite.config.ts
  vercel.json                 proposed, not deployed
  public/
    fonts/                    Fraunces 600, Noto Sans 400/600/700
    pcm-capture.worklet.js    audio worklet that copies microphone samples
  src/
    main.tsx, App.tsx, router.tsx
    components/               header, live region, not-found view
    domain/                   practice points and weekly-goal rules (pure, tested)
    features/home/            training screen
    features/lesson/          Challenge 1: content, exercise screens, grading, results
    features/progress/        the record kept in this browser, and the mistakes log
    features/voice-lab/       recorder hook, WAV helpers, test doubles, M19 screen
    styles/                   theme.css (shared colour values), app.css
```

`src/styles/theme.css` repeats the colour values of `src/styles/executive-english-theme.css` in the repository root. `src/styles/theme.test.ts` fails when the two differ.
