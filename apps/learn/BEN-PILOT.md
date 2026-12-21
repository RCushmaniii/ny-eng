# Ben Carter · private conversation checkpoint

Run inside apps/learn with Node 22 and the existing app and server dependencies installed.

```powershell
npm run ben:build
$env:EE_PORT="5193"
npm run ben:demo
```

Open http://127.0.0.1:5193/sample?ben or follow Try this conversation from the pilot home. Original exercise returns to /sample. Normal builds exclude this screen. The server binds only to loopback.

**Demo** uses exact sample lines only. Try a guarantee, retract it and offer a Thursday call. Then try the tentative launch plus update in one reply. Neither path tests understanding. Original question uses Ben’s recording. Device playback uses an available local US voice on request. Speech recognition may send audio to the browser vendor. Use fictional content. No assessment or progress writes.

**Development handoff** follows EE-062 and EE-063. Keep the lesson as source of truth. EE_ADVANCED_SCENE selects a grading model for one response. The Ben provider instead keeps the exchange in memory for up to five minutes, six turns and eight attempts. Review the transcript before sending. End or navigate away to release the session. Closing a browser may leave a slot until expiry. Do not use this single-process pilot as customer authentication.

**Live verification remains gated.** After explicit budget approval, use a restricted OpenAI project key from https://platform.openai.com/api-keys in an ignored apps/learn/.env.ben.local file. Set OPENAI_API_KEY, EE_PORT=5194, EE_ALLOW_PAID=yes, EE_BEN_USD=0.25 and EE_BEN_ACCESS to a unique random 32+ character local code. Never enter the provider key in the browser. Start with the following command only after authorization.

```powershell
node --env-file=.env.ben.local --experimental-strip-types server/index.mjs --ben-live
```

Use http://127.0.0.1:5194/sample?ben and the pilot code. Live sends redacted text history and the role brief to OpenAI with store disabled. Redaction is partial. Avoid personal or confidential information. No photos or raw audio go to the app server. ben.sqlite contains times, token counts, estimated microdollars and state only. Unknown charges reserve one cent each. This cumulative local estimate is not a provider billing guarantee. Reconcile against project usage. Stop the server after testing.

**Verification** runs with npm run ben:test, npm run test:server and npm test -- --configLoader native. With Playwright and Chromium available, run node scripts/ben-check.mjs against the demo on port 5193. PLAYWRIGHT_PATH and CHROME_PATH may point to local installations. Allow the one-minute request window to reset between runs. Browser coverage uses synthetic recognition and intercepted AI responses. Screenshots stay in ignored private documentation.

**Live acceptance** requires paired trials of a clear commitment versus vague timing, a guarantee versus a retraction, two paraphrases, imperfect English, a request for clarification, an earlier-turn reference and an unrelated request. Check that Ben neither invents results nor tutors, responds to corrections, asks only for missing information and ends when appropriate. Record latency and cost separately from semantic failures. Reject invented promises and penalizing equivalent language. Next test hesitant speech with real users, then evidence-based coaching. Keep animation and course mastery disconnected.
