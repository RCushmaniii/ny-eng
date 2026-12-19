# New York English Executive Learning Course

Private Simulator pilot inside `apps/learn`. This standalone Vite app and optional Node server have separate dependency trees. The parent Astro build and public Vercel project exclude the app. Keep the public microphone policy and deployment guards unchanged. See [pilot scope and roadmap](../../docs/executive-english/SIMULATOR.md).

## Start here

Use Node 22.23 or later and run commands in this directory.

```powershell
npm ci
npm run dev
```

The [landing page](http://localhost:5180/) starts the full challenge or a free conversation. [Meet the cast](http://localhost:5180/lesson) plays the actual Google voices. [Home](http://localhost:5180/dashboard), [Learn](http://localhost:5180/learn), [Practice](http://localhost:5180/practice), [Simulate](http://localhost:5180/simulate) and [Progress](http://localhost:5180/progress) share the same first challenge. Local mode runs without a provider account or a database. Membership is informational only.

Run `npm run typecheck`, `npm test` and `npm run build`. The [dev-only responsive journey](http://localhost:5180/scripts/check.html) runs isolated tests at four widths with in-memory storage, simulated microphone denial and no live AI. It checks objective scoring, self-review, skips, errors, review, both full-score extremes, resume and the training routes. Its toolbar opens individual scenes. The old M19 lab at `/lab/m19` remains an isolated recording test.

Browser storage holds scores, activity IDs and approved categories in `ee.progress.v1` and `ee.challenge.v1`, plus preferences. Only full-challenge checkpoints persist mid-session. Responses and transcripts stay out of browser storage. The browser's own speech service may receive audio. A learner can always type or skip.

## Server assessment · EE-060

Install the isolated server with `pnpm --dir server install --frozen-lockfile`. Run `npm run test:server` for offline tests. Build the client, then use `npm run serve` for a single local process on [localhost:5182](http://localhost:5182/). For custom server settings use `node --experimental-strip-types --env-file=.env.local server/index.mjs`. Preserve existing entries when adding settings from [the template](.env.example). Keep credentials out of VITE_* and out of all tracked files.

The default is local. An explicit `EE_AI_MODE=mock` labels local results as mock. Live requires explicit approval, `EE_AI_MODE=live`, `EE_ALLOW_PAID=yes`, a server-only OpenAI key, positive prices and daily budget, a random session secret of at least 32 characters and user consent. Use a trusted login service to issue an HttpOnly, Secure, SameSite session cookie named `ee_session` or a Bearer token. The format is an opaque ID, Unix expiration in seconds and lowercase hexadecimal HMAC-SHA256 of the first two fields joined by a period, all dot-separated. No account issuer ships in this pilot. Local guest testing is opt-in via EE_ALLOW_GUESTS and a smaller IP quota. Use a persistent private EE_LEDGER path outside the served project for any live run. Keep the configured origin exact.

Objective activities stay local. Open responses and rewrites can call the official OpenAI SDK Responses API via POST /api/assess. The server owns the rubric, validates strict JSON, grounds evidence against the redacted input and rejects inconsistent verdicts. Learner text is separate from instructions and tools are unavailable. No provider request includes microphone audio, account ID or lesson history. Email, URL and long number masking is best effort. Avoid real customer information. Store is false. The five-minute response cache can contain evidence in memory. The SQLite ledger holds keyed digests, timestamps, usage, latency and estimated costs. Matching submissions share pending work. A duplicate after cache expiry falls back locally for that UTC day. Uncertain failures retain their cost reservation. Continue and retry never wait for a response. Only a validated result received before leaving the feedback screen can score a free response. Local mode, mock mode, denied consent and provider failures leave it in unscored self-review. Disputes are separate from mistakes. A fresh scored attempt can resolve a pending item without storing or regrading the original text.

Set EE_ASSESSMENT_MODEL for ordinary responses and EE_CONVERSATION_MODEL for advanced assessment. EE_ADVANCED_SCENE enables the advanced route for Ben only. These are structured single-turn checks. Multi-turn conversation, shared serverless rate limits and account sync remain open.

For an example of 1,200 input and 400 output tokens, the template rates give about $0.00032 per [Luna](https://developers.openai.com/api/docs/models/gpt-6-luna) evaluation or $0.0064 per [Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) evaluation. Recheck rates after a model change. With authorization, benchmark the fixed cases from practice.test.ts plus unseen paraphrases, contradictions, prompt injection and Spanish transfer errors. Compare objective-level agreement with teacher labels, false positives, unsupported quotes, p50/p95 latency, token usage, fallback rate and estimated spend before choosing production models. The offline tests validate contracts and costs using injected responses. No live benchmark has run.

## Google speech · EE-052

The 29 local WAVs are reusable recording assets. Playback, slow mode, seeking and waveforms need no API key. Scripts use the official Google Gen AI SDK with the Gemini Developer API. The offline generator recognizes GEMINI_API_TTS_KEY in the course environment or the parent .env, then the legacy GEMINI_API_KEY. It never copies site credentials to the browser. No Vercel secret is necessary to serve these assets.

- Dana uses Kore, Marco uses Orus, Priya uses Despina, Ben uses Achird and the narrator uses Sulafat. Voice directions live in src/features/studio/catalog.ts. See [Google speech generation](https://ai.google.dev/gemini-api/docs/speech-generation).
- The first ten takes use gemini-3.8-flash-tts. The other takes use the explicit per-line overrides in scripts/recordings.mjs. Those preserve the original model when validating the cache. Google quotas prevented using a single model throughout.
- Run `npm run audio:check` for an offline cache check and waveform regeneration. The generator defaults to dry run. Only a single line ID with --generate can make a paid call. It refuses changed existing assets without --replace. Any further paid generation needs separate approval. A separate Google Cloud adapter accepts --cloud, GOOGLE_ACCESS_TOKEN, EE_CLOUD_PROJECT and EE_CLOUD_MODEL. Only the Developer API path was used.
- Use local redirects and origins for testing. The parent site uses microphone=() and excludes apps/learn. No public deployment is configured.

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
