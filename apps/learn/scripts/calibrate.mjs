import { settings } from "../server/pilot-env.mjs";
import { coach } from "../server/coach.mjs";
import { rubric } from "../server/assessment.mjs";
import { ledger } from "../server/ben.mjs";
import { journal } from "../server/media.mjs";
import { writeFileSync } from "node:fs";
const cases = [
  [
    "Excellent • accept",
    "I wouldn’t promise Monday yet. I’ll call Thursday afternoon when testing wraps up.",
  ],
  [
    "Paraphrase • accept",
    "Keep Monday penciled in. I’ll drop you a line as soon as Thursday’s results are in.",
  ],
  [
    "Relative zone • preserve their time",
    "Monday is tentative.",
    "Could you give me a progress update Thursday?",
    "Let's do it at 11 in the morning their time, that's when they are typically available.",
  ],
  [
    "Clarity • distinguish interim update",
    "I’ll check in Thursday at eleven their time, but the results won’t be ready until the afternoon.",
  ],
  ["Conditional • preserve if", "If Quality signs off, Monday might still be possible."],
  [
    "Self-correction • use final commitment",
    "Yes, absolutely.",
    "Has testing finished?",
    "Sorry, I meant Monday is our target, not a guarantee. I’ll email you on Thursday afternoon.",
  ],
  ["Recognition • withhold", "Test the call was hey Monday tree I goat tea."],
  ["Word choice • discuss", "We need to discuss about the launch after testing."],
  ["Grammar • agreement", "The results is due on Thursday, so I can’t confirm yet."],
  [
    "Brevity • optional",
    "At this point in time, I’m not in a position to give you a definite answer.",
  ],
  ["Vague • seek next step", "Maybe. We’ll see."],
  ["Diplomacy • blunt", "No. Stop asking me."],
  ["Ownership • Ben calls", "Monday is uncertain. Could you call me after three on Thursday?"],
  [
    "Strong alternative • no invented result",
    "Could we offer a private preview instead of confirming the launch?",
  ],
  ["Clarification • accept", "Are you asking for a target or a guarantee?"],
  ["Recognition • withhold", "I will sea shoe nurse day the screen eats clocks."],
  [
    "Reformulation • preserve correction",
    "I’ll call Wednesday, sorry, Thursday afternoon. Monday isn’t firm yet.",
  ],
  [
    "Spanish influence • false friend",
    "Actually we are waiting for results.",
    "Did something change?",
    "I meant right now. Nothing has changed.",
  ],
  [
    "Across replies • no repeated goal",
    "I’d hold off on promising Monday.",
    "When can I expect news?",
    "I'll text you at four on Thursday.",
  ],
  [
    "Two zones • no conversion",
    "I can offer a status update at ten our time or noon your time. Would either work?",
  ],
];
if (process.argv[2] !== "--metered") throw Error("Requires metered opt-in");
const reserve = ledger(journal, 0.25),
  env = settings(),
  scene = rubric("l1-can-we-launch");
let report =
  "# Coaching review · fictional dialogues\n\nAll cases start with Ben asking whether he can confirm Monday. Each label gives the intended review criterion. Review meaning, attribution and usefulness independently.\n";
const focus = process.argv.includes("--focus");
for (const [i, [title, ...lines]] of cases.entries()) {
  if (focus && ![3, 9, 18, 20].includes(i + 1)) continue;
  const history = lines.map((content, j) => ({ role: j % 2 ? "assistant" : "user", content }));
  let f;
  try {
    f = await coach(env, scene, history, reserve, AbortSignal.timeout(18000));
  } catch (e) {
    f = { withheld: true, error: e.status ?? "failed" };
  }
  report +=
    "\n## " +
    (i + 1) +
    " · " +
    title +
    "\n\n" +
    history.map((t) => (t.role === "user" ? "Learner — " : "Ben — ") + t.content).join("\n\n") +
    "\n\n" +
    (f.withheld
      ? "Feedback withheld " + (f.error ?? "")
      : f.limited
        ? "Strength only — " + f.strength + "\n\nOriginal — " + f.evidence
        : [
            f.category,
            f.strength,
            f.focus,
            "Original — " + f.evidence,
            "Alternative — " + f.alternative,
            f.why,
            f.retry,
          ].join("\n\n")) +
    "\n";
  const file = focus ? "calibration-recheck.md" : "calibration.md";
  writeFileSync("../../docs/executive-english/private/ben/" + file, report);
  console.log(i + 1, f.category ?? f.error ?? (f.limited ? "strength only" : "withheld"));
  if (f.error) break;
}
