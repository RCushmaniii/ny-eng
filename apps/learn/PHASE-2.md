# Ben Carter · Phase 2 evaluation

This is an internal experiment. See [launch and privacy notes](BEN-PILOT.md) and [architecture 2.1](ARCHITECTURE-2.1.md). Git checkpoint 75e04e3 contains the live Guided baseline. On a clean checkout of that commit, install the locked app and server dependencies and rebuild the pilot. Preserve the existing ignored usage ledger when comparing versions. Do not reset budgets.

**Historical record of 2026-12-21.** Coaching, its model and the spending split changed on 2026-12-24. See BEN-PILOT.md.

## What changed

Guided practice remains the default. Browser recognition or typing → reviewed text → GPT-6 Luna Responses → Realtime 2.1 mini, Cedar, PCM16 mono 24 kHz → full transcript validation → browser or 16 kHz Simli client 3.2.0. The prior evaluator session had four model calls averaging 1.27 s and five audio generations averaging 2.00 s including the opening. Paired turn preparation averaged 3.28 s excluding playback and microphone.

Natural conversation uses echo-cancelled capture, browser speech recognition and an adaptive silence window. Complete messages normally wait 1.45 s and fragments or hesitation markers 2.8 s. A learner can mute and edit before automatic submission. Recognition overlaps playback to allow interruption. Similar wording is filtered during playback to reduce echo. Headphones are strongly recommended. This is not a guarantee against echo or accidental submission. Use fictional details.

An authenticated local POST streams newline-delimited audio and captions. Server-owned Realtime generates the answer directly from the dialogue on a reusable WebSocket. Ben's spoken transcript becomes the assistant history. The browser queues PCM chunks for a single output path. Optional video uses the SDK with resampled chunks. Luna separately checks whether the exchange is finished and evaluates coaching after closure. No SDK key in the browser. Compared with synthesizing each partial model phrase, one response preserves prosody and avoids a billable request per phrase.

One live native audio input probe with an existing fictional recording took 2.236 s to first audio. Two subsequent text-input calls on that socket took 0.876 and 0.803 s. They differed in content and connection warmth, so these are feasibility observations only. Native learner audio upload was not enabled. Incremental forwarding of unverified partial transcript fragments risks changing a conditional commitment. Keep the pause window until tested with learners.

Operational measurements contain stage names and durations only. Browser audio analysis detects signal in a stream, not sound at a physical speaker. A user leaving during a reply can lose measurements. The Phase 1 warning cannot be attributed retrospectively. Its generation calls succeeded, but numeric time and spoken time previously failed exact comparison. Guided validation now accepts formatting equivalents and still rejects changed hours and meridiems. A streamed response has no second transcript to compare. It can still misstate facts. A failed stream can be retried manually.

## Browser measurements and release decision

Chromium with fictional inputs, live OpenAI and optional live Simli. Timings end at the first browser audio signal. Guided measured from manual submission. Natural measured from injected recognition events including automatic pause. These are different start points. No physical microphone or speaker timing was captured.

| Path | Observed ms | Median ms |
|---|---|---:|
| Guided with video | 3952, 3676, 3880, 3344 | 3778 |
| Natural with video | 3411, 3636, 3505, 2864 | 3458 |
| Natural voice only | 3289, 3002 | 3146 |

All six natural replies submitted without another click. An unfinished phrase survived 1.8 seconds and an injected interruption stopped playback. A late interruption can leave unheard words in history. Early interruption during generation still needs work. Browser recognition, room echo, Bluetooth and actual learner timing need supervised validation. No statistically reliable p95, recovery time or success rate yet. Median misses the 1.5 second target. Keep Guided as default and compare on the same headset before reducing the pause window.

Of 20 fictional cases, 3 returned rewrites, 9 returned strengths only and 8 withheld feedback. A rewrite changed a plural subject. A new guard blocks that change and a four-case follow-up gave one accurate agreement repair and three strength-only responses. The relative-time case still missed the best coaching opportunity. Do not accept for student use until full coaching is both trustworthy and useful. See the local private ben folder under docs/executive-english for calibration.md, calibration-recheck.md and costs.md.

## One-character feasibility

The approved narrow illustrated Ben at src/features/studio/portraits/ben.webp is 376 × 1016. The face is legible, slightly angled and smiling. Its width fails [Trinity-2 input requirements](https://docs.simli.com/api-reference/trinity-2). The four-person 1536 × 1024 cast sheet cannot supply a clean 512-wide single person at original scale. The 1672 × 941 photographic scene meets dimensions but differs from the approved design and rights are unresolved.

Obtain the original high-resolution isolated artwork first. Use one frontal neutral-mouth portrait in JPEG, PNG or WebP under 5 MB, both dimensions at least 512 px, head at least 15% of image height. Avoid enlarging the narrow crop as a substitute for original detail. Check provider reframing, torso, hands and background before authorizing generation. Reject identity drift, lip artifacts or unstable eyes. Compare the same opening and spontaneous sentences against voice-only practice. A photo-based workflow cannot guarantee stylized fidelity.

[Simli terms](https://www.simli.com/legal/terms-of-service) permit customer-application integration subject to rights, consent and disclosure. This does not establish ownership of either source. [Privacy terms](https://www.simli.com/legal/privacy-policy) describe model improvement by default. Opt out before any upload and confirm applicability. Deleting an avatar alone does not reverse completed training. Real-time media is not retained after the session per policy. Avatar data persists until deletion, then removal within 30 days, with up to another 60 days for backups. Cancellation alone is insufficient. No purchase, upload, or account change in this phase.

Hobby lists one custom character per month at $10 recurring, 1,000 minutes and two simultaneous sessions. No separate setup fee was identified. Confirm commercial eligibility before launch. Use Daniel only as a labeled technical stand-in. The video option uses initials outside the stream to avoid switching faces. A rights-cleared Ben portrait can replace those initials once a matching avatar is approved.
