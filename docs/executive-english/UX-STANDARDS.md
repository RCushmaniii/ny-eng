# Simulator UX standards

**EE-062 · Make the English challenging and the application effortless.**

Use the [EE-063 instructional design standards and complete activity inventory](EXERCISE-DESIGN.md) when choosing what learners practice and how many decisions to ask for.

A manager has five minutes between meetings. Can they identify the question, hear a colleague, respond, learn one useful thing and leave with their progress intact? Use this test for each activity. Keep the Simulator’s original photographic environments, voice cast, type and mint accents. Borrow familiar learning interactions without copying another product’s visual assets or brand.

## Principles for every activity

| Principle | Design test |
| --- | --- |
| Clarity | Can a first-time learner identify the next action without a tutorial? |
| Focus | One communication task occupies the screen. |
| Simplicity | Remove any label or control that does not help with this decision. |
| Breathing room | Leave space between targets. Let text wrap without clipping. |
| Hierarchy | The actual question or spoken target is the main heading. |
| Momentum | Keep the task in place during feedback. Advance completion on resolution. |
| Predictability | Actions change with the task state. Keep the primary action in a consistent location. |
| Forgiveness | Any answer can lead forward. Skips, assistance and corrections preserve the scoring contract. |
| Responsiveness | A selection responds immediately. Do not wait for a network check. |
| Empowerment | Let learners replay, slow down, reveal, continue or retry. Offer detail on demand. |
| Human connection | Use a recognizable speaker, real dialogue and a place. Show time and title only when relevant. |
| Accessibility | Use native semantics, visible focus, non-color cues, meaningful speech labels, reduced motion and optional audio. |
| Delight | Acknowledge progress briefly. Only show XP supported by the ledger. Respect quiet mode. |

## State contract

| State | Primary action | Other affordances |
| --- | --- | --- |
| Initial | Play the message. Check stays disabled. | Skip and contextual help |
| Playing | Listen or stop | Seek and adjust speed. Answers stay available. |
| Selected | Check | Change selection, replay or skip |
| Correct | Continue | Optional reasoning |
| Incorrect | Continue | Try again, reasoning and self-review flag |
| Revealed | Continue | Explanation and transcript |
| Skipped | Continue | No accuracy penalty |
| Last result | Finish challenge | Optional review after completion |

Keep the question, speaker and choices in place. Use one immediate correction. Put the explanation of the learner’s choice and transcript behind a disclosure. Never require playback to finish. Preserve a transcript fallback when playback fails. A recovery can earn the existing review award, subject to deduplication and daily limits. Only completed sessions write rewards. A sample must leave the learner record untouched.

## Reusable implementation

The first adopter is Dana’s shipment update in Challenge 1, activity 10. [Open the isolated sample](http://localhost:5182/sample?shipment) with the local pilot server running. The normal lesson and review queue use the same component. Wait for design review before applying the layout to more activities.

- Use `ListeningFocus`, `VoiceMessage`, `AnswerTiles`, the shared `Player` and the existing `choiceOutcome` decision in `apps/learn/src/features/lesson` and `features/studio`. Session owns persistence and navigation. Keep variants opt-in.
- Use `listening-focus.css` tokens for question size (26–32 px), desktop choice type (17.6 px), tile minimum height (64–68 px), padding (24 px), gap (14–15 px), corner radius (16 px) and 180 ms transitions. Allow 24 px before choices and 28–30 px before actions. Phone minimum height is 60 px, with 12 px gaps and natural height for wrapped labels. Reserve space for the feedback icon before selection.
- Keep a native radio group with the question as accessible name. A label covers the entire tile. Use Tab to enter, arrows to change, Space to select and a visible outline for keyboard focus. Move focus to the forward button with its result description after checking. Keep a textual verdict alongside icons.
- Use a bank of plausible, parallel answer choices. Test the listening distinction by swapping the date and certainty independently. Review each distractor with the audio hidden. Avoid a uniquely long or nuanced correct option, duplicated audio phrases or a need for industry knowledge.

## Clutter audit and review gate

| Removed or moved | What remains |
| --- | --- |
| Generic instruction heading, shipment label, clock and timestamp | One question asked in ordinary English |
| Repeated job title, detached name and large portrait | Cropped portrait and name beside the voice message |
| Duplicate global navigation, multiple exits | Thin completion track, one exit and accessibility settings |
| Visible radio circles and narrow stacked rows | Full-width tiles with selected, correct and missed states |
| Simultaneous actions | Disabled or active Check followed by Continue. Reveal lives under Need help. |
| Separate result page, repeated answer, always-open rationale | In-place feedback, marks on the original choices and optional Why disclosure |

Compare initial, playing, selected, correct, incorrect and expanded states at 1440×900, 1280×720, 768×1024 and 412×915. Check a narrow 320 px screen as well. Test larger text, keyboard, sound off, reduced motion, audio failure, reveal, skip, recovery and the final result. Confirm the same progress semantics with every answer wrong. DOM checks cover state transitions. Actual rendering, voice quality, screen reader announcements and the five-minute user test require separate observation before wider rollout.

