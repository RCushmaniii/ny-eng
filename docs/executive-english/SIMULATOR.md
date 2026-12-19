# New York English Executive Learning Course

## Private Simulator pilot

Robert selected the cinematic Simulator. The Academy and Coach screenshots remain historical design references. Ben Carter is the sales colleague. The public coaching site, its routing and its booking system are separate. See [local setup](../../apps/learn/README.md) and the [offline walkthrough](simulator-walkthrough.html). The walkthrough contains snapshots of app markup and CSS captured with controlled test inputs. It can be resized. It is a visual review aid, without a working microphone or real student results.

### Pilot scope

- **EE-050, EE-055 and EE-056** cover one 16-activity workday. The 3 PM draft question is activity 15. Ben is 16. Every first submission advances completion, including partial responses, reveals and skips. First-attempt accuracy excludes skips. Review is optional. A submitted activity is a checkpoint. Resume opens the next activity, so unfinished drafts and audio are private and ephemeral.
- **EE-052** uses 29 Google recordings with local audio playback, measured waveforms, seeking, normal speed and 0.75× speed. The team screen lets Robert compare four voices. The director is a fictional Tapatía in her late 40s. The other three colleagues retain their portraits. The player can offer a transcript when a file fails.
- **EE-054** remains open. Browser recognition supplies text. Word matching is never a pronunciation score. Typing is available and microphone failure is recoverable.
- **EE-057 and EE-058** use one workplace narrative with separate test samples and production parts. Reporting, legal approval, shipping and the customer portal tie back to the Monday launch. The report separates completion, first attempts, recoveries and skips.
- **EE-059** uses the existing browser record for daily practice, personal bests, skills, previous sessions and mistakes. A first full round earns 20 XP. A corrected mistake or successful review earns 5 XP per item once per day, up to four. Three distinct answered activities unlock 10 XP once daily. A full round for points requires submitting all 16 without skipping or revealing first. Optional weekday streaks ignore weekends. Points do not measure proficiency. Same-day corrections earn recognition. A missed exercise leaves the queue after first-try recall on two separate later dates. This measures recall of an item. Demonstrated skill mastery requires evidence in different situations.
- **EE-060** has a local server implementation with paid evaluation off. The preferred models are provisional pending a consented benchmark. The private pilot keeps structured local fallback available during outages.
- **EE-061** still requires Robert's editorial sign-off. Existing coaching examples are drafts. The narrator is synthetic and never represents Robert's own voice.

## Product roadmap

| Destination | Works in this pilot | Next evidence or feature |
| --- | --- | --- |
| Home | Resume, daily goals, streak settings, recommendation | Test adjustable minutes and custom schedules after observing actual session lengths |
| Learn | Challenge briefing, phrases, playable takeaways | Coach-reviewed learning path and language notes |
| Practice | Speaking, listening, word models, rapid fire, grammar, business vocabulary and mistake review | Saved phrases, difficult words, scheduled retrieval and targeted error drills |
| Simulate | Two workplace conversations and a standalone preview | Prepare for a Meeting, then consented AI conversations with context and follow-up questions |
| Progress | Latest skill breakdown, recoveries, XP, recall, history and best full round | Independent observations across situations, accessible achievement history and validated skill estimates |

**Prepare for a Meeting** should ask for the workplace situation, time available and practice goal. Start with anonymized situations. AI should suggest a brief rehearsal with one next action. Never require calendar access, employer names or confidential meeting documents. Evaluate relevance and completion before introducing another paid flow.

The [Duolingo Practice Hub](https://blog.duolingo.com/guide-to-duolingo-practice-hub/) informed direct access to focused practice. Its [streak experiments](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals/) informed the optional weekday setting. These findings need local testing with business professionals. Test a mix of roughly seven short tasks per three extended interactions. Watch for voluntary returns, ability to resume, unassisted recall later, confusion after feedback and time to the next answer. Avoid lives, forced repeats, public rankings and pressure to preserve streaks.

## Checks still needed before release

Verify the rendered current experience in Chrome on a desktop and on a physical Pixel 7, including keyboard-only navigation, contrast, real microphone permission, audio timing and screen-reader announcements. The test frame at `/scripts/check.html` is available in the Vite dev server. It has its own temporary storage, denies microphone input and disables paid assessment. It exercises layout at four widths. The earlier concept screenshots do not verify this redesign.

Review all Google takes in context. Dana and Marco each have recordings on two models with slightly different delivery. Confirm whether to keep the mix. Validate live assessment latency, accuracy, disagreement handling and costs before enabling external use. Never publish the rejected CEO exercise.

