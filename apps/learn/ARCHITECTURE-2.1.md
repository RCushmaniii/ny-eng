# Executive English · conversation addendum 2.1

Private experiment only, branch feat/ben-conversation-pilot. Extends [technical specification 2.0](https://chatgpt.com/space/page_b6e396343e008191931980f7718f1720), [product direction](https://chatgpt.com/space/page_6b21804c1eac81918b0155cfd0fab552) and [cast guidance](https://chatgpt.com/space/page_5e69b5646e208191a7d24e1cc5b05acb). EE-062/063 apply. EE-068/069 remain release gates.

The owner's directive selects Ben before Dana and OpenAI for this experiment over the earlier Anthropic recommendation. Keep the existing launch, Thursday results and Monday uncertainty. The earlier advanced scene flag switches single-answer assessment models. Do not use it for role-play or treat a conversational ending as course mastery.

## Boundaries

- React owns explicit capture, correction, consent, playback and interruption. Existing Node controller owns ephemeral history, session limits, deduplication and spend. Keep secrets and trusted prompts server-side. No student recordings or words in the usage ledger.
- server/launch.ts combines the established role and exercise rubric with independent character behavior and completion rules. Only Ben is active. Use the original portrait locally. No asset upload or cloning.
- First verify unrestricted text using GPT-6 Luna Responses with structured reply and completion fields. The previous GPT-4.1 mini and legacy speech endpoints have [scheduled shutdowns](https://developers.openai.com/api/docs/deprecations). Recheck model access, price and measured usage before expanding.
- Next evaluate [Realtime 2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) with reviewed text input and generated speech over a server-owned WebSocket. Compare transcript fidelity to approved wording. Native speech-to-speech can reduce handoffs but adds capture, transcript reconciliation and interruption risks. Test it only if turn latency or naturalness warrants a switch.
- Feed only generated voice to a [Simli](https://docs.simli.com/api-reference/javascript) template using a server-issued token. Convert to 16 kHz mono PCM16, use one playback source, clear buffers on interruption and retain independent audio on disconnect. Never route student mic audio to the renderer.
- After completion, separately evaluate corrected exchanges against the lesson goals. Require verbatim learner evidence, one improvement, an alternative and reason, dispute and retry. No delivery scores from text. Keep results outside progress. Voice, renderer and coach remain unverified future stages.

## Evidence gate

Use ten fictional live trials covering alternatives, conditions, contradictions, recall and unexpected details. Independently review meaning and factual fidelity. A scripted path cannot pass. Track failures and cost including retries per attempted and completed session. For voice trials time speech end, final recognition, learner confirmation, model response, first audio and avatar playback separately. Include review time in end-to-end results. Aim for under two seconds and nine successful sessions out of ten. No deployment or paid subscription.
