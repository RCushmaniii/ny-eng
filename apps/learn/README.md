# Executive English: learning app preview

A local, development-only preview of the Executive English learning app (first course: Business Manager). It is a separate Vite + React + TypeScript project with its own `package.json` and lockfile. It does not share a build with the public site in the repository root, and it is not deployed anywhere.

Everything shown is fictional: the learner, the company, the figures and the results. There is no account, no payment and no saved data.

## What works, what is simulated, what is not built

| Area | Status |
| --- | --- |
| Today screen with two fixtures (new learner, returning learner) | Functional, in memory only |
| M01 sample practice (three steps) and M02 resume (two steps) | Functional |
| Due review item from "My mistakes" | Functional |
| Practice, Course and Professional skills kept as three separate measures | Functional, derived by tested pure functions |
| Microphone capture, 16 kHz mono 16-bit WAV encoding, playback, discard, retry | Functional in desktop Chromium with a simulated microphone. Not yet verified on real phones |
| Limits: stop at 75 seconds, reject under 1 second, silence and over 2.5 MB | Functional |
| Typed answer in place of a recording | Functional |
| Transcript shown after a recording | **Simulated.** A fixed script, not what you said. No speech recognition runs |
| CEO follow-up question | **Simulated.** Chosen by keyword rules in `src/features/voice-lab/followUp.ts`. No AI runs |
| Scoring of speech, pronunciation or fluency | Not built |
| Accounts, saved progress, sync between devices | Not built |
| Missions other than the M01 sample and the M02 resume | Not built |
| Upload or storage of audio | Not built, on purpose. Audio stays in the tab's memory and is gone when you leave the page |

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

- http://localhost:5180/ (Lesson 1, the only screen the preview links to)

Two screens from the first build are still routed and no longer linked: http://localhost:5180/today (add `?learner=returning` for the returning-learner fixture) and http://localhost:5180/lab/m19 (the recording rig for the device test, which shows a simulated transcript).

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
    domain/                   progress rules, Today selection, fixtures (pure, tested)
    features/today/           Today screen, guided practice, due review
    features/voice-lab/       recorder hook, WAV helpers, test doubles, M19 screen
    styles/                   theme.css (shared colour values), app.css
```

`src/styles/theme.css` repeats the colour values of `src/styles/executive-english-theme.css` in the repository root. `src/styles/theme.test.ts` fails when the two differ.
