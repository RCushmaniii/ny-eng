# Ben Carter · live private pilot

Run from apps/learn with Node 22.23 and installed app and server dependencies.

```powershell
npm run ben:build
$env:EE_PORT="5194"
npm run ben:live
```

Open http://127.0.0.1:5194/sample?ben in Chrome or Edge. Natural conversation preselects live Ben video when the verified local profile and speech recognition are available. Start only after reviewing the disclosure. Uncheck video for voice only. Quiet mode skips generated media. With Quiet mode off, OpenAI generates the opening and each response. Choose Natural conversation before starting for automatic listening and submission after a pause. Use headphones. Mute to type or edit. Guided practice retains manual review and sending. See [Phase 2](PHASE-2.md) for measurements and limitations. Browser recognition can process audio externally. Typed input also works. Only use fictional details. End to review coaching or let Ben close. A retry starts a new session. No course progress is recorded.

Secrets stay in the existing ignored repository-root .env.local. The server reads the approved face and camera from the ignored private Ben avatar.json. Optional SIMLI_BEN_FACE_ID must match that verified ID. Keep ben-still.webp alongside the profile before building. Run npm run ben:status to check the pinned generation and npm run ben:usage for provider history excluding static renders. Missing billing stays unknown. The local token guard allows 15 cumulative requests including prior tests. An ephemeral cookie and strict origin and host checks limit this to one local operator. This does not establish customer identity. No public serving. No face uploads. Reviewed or automatically submitted text goes to OpenAI with partial redaction. Generated speech can include details from that text and goes to Simli only with video enabled. No raw mic recordings or transcripts in the usage ledger.

The persistent ben.sqlite reservations cap text and coaching at $0.25 and speech at $4.70. Do not reset the ledger. Charges are conservative token estimates, subject to invoice reconciliation. Eight template token requests of at most five minutes each are allowed for the free experiment. This assumes the account has free capacity remaining. Stop on quota errors. No subscription or recharge.

EE-062/063 apply. The controller holds six turns for up to five minutes. A closed browser can leave a slot until expiry. The old EE_ADVANCED_SCENE flag selects a grader only. The isolated pilot uses a separate live controller and separate coaching. The original lesson remains at /sample.

Offline checks use npm run ben:test, npm run test:server and npm test -- --configLoader native. npm run ben:demo is the old scripted fixture and must use a separate port. scripts/verify-live.mjs --metered uses a local Chromium installation and incurs real usage. Never point it at learners.
