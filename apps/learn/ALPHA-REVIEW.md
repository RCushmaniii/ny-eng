# Executive English · Review guide

EE-062, EE-063 and EE-072. Scope is the two-challenge personal alpha. See [the lesson design review](../../docs/executive-english/EXERCISE-DESIGN.md).

## Review without keys

Use Node 22. From apps/learn run npm ci and install the server dependencies with pnpm 9 install --frozen-lockfile inside server. Return to apps/learn. Run npm test, npm run test:server, npm run ben:test and npm run personal:build.

For the isolated browser walkthrough run the following in separate shells from apps/learn. Set PLAYWRIGHT_PATH to a local installation of Playwright and CHROME_PATH to the browser executable if necessary.

```sh
npx vite preview --outDir dist-personal --host 127.0.0.1 --port 5296 --strictPort
```

```sh
EE_REVIEW_ONLY=yes node scripts/check-alpha.mjs
```

PowerShell users can set $env:EE_REVIEW_ONLY="yes" before running the Node command. The browser test intercepts API requests and supplies synthetic speech, coaching and progress. It writes screenshots to the ignored docs/executive-english/private/ux-alpha directory. The static preview alone cannot run a live lesson. The approved Ben assets are private. A clean checkout uses a labeled placeholder.

## Navigation and drill coverage

Append #drills, #speaking-drills, #speaking or #progress to /sample?pressure. Speaking drills use speech recognition and existing audio. Their transcripts are ephemeral. Recognition checks wording only. Finishing a set records a count in session storage even if the learner practices without a microphone. A count is no evidence of mastery.

| Set | English decision | Format | Target per item | Actions |
| --- | --- | --- | --- | --- |
| Read aloud | Produce the sentence | Listen and repeat | 15–25 s | Play, speak, compare |
| Word practice | Produce one target word | Listen and repeat | 8–12 s | Play, speak, compare |
| Substitution | Replace the specified part | Spoken cue drill | 15–25 s | Listen, substitute, compare |
| Transformations | Change the structure | Spoken cue drill | 15–30 s | Listen, transform, compare |
| Listening | Interpret an update | Audio and choice | 10–20 s | Listen, select, review |
| Dictation | Recover reduced speech | Transcription | 15–30 s | Listen, type, compare |
| Grammar | Pair a verb and preposition | Gap selection | 8–15 s | Choose, undo or continue |
| Natural English | Repair a misleading expression | Free rewrite | 20–40 s | Write, compare, revise |

## Review priorities

- Follow the /sample?pressure route from src/App.tsx through src/features/pressure. Check the visible dates against server/scenarios.mjs. Compare the exact question with the evidence sent through server/pressure.mjs and server/coach-core.mjs.
- Check that a learner may choose one feasible option, ask a question, or repair a commitment. A proposed action does not demonstrate agreement. Require evidence before showing improvement. Editing a transcript invalidates the affected judgment.
- Inspect the unscored branch. Its practice tip is general instruction. It offers no personalized judgment. The cause of the reported live withholding is unknown. Reproduce with synthetic evidence under separately authorized live testing before claiming a fix.
- Examine the consent, session ownership, spending reservations and media limits in server/index.mjs, ben.mjs and media.mjs. The local server trusts a loopback browser cookie and a persistent SQLite ledger. It has no hosted identity gate.
- The first call offers optional Simli video with fallback. Retry uses voice and portrait. Dana uses voice and portrait. Coaching narration depends on a local English voice. Real capture, timing, interruption, voice, avatar behavior, and assessment accuracy require independent live review.

This source is suitable for engineering review. The marketing deployment excludes apps/learn. A hosted rollout requires EE-068, persistent server state, protected credentials and separate authorization for any additional spend. Never expose the local pilot server through a public tunnel.
