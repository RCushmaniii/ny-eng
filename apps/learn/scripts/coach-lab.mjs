// Compare coaching models on fictional replies. Real spend, drawn from the pilot's own capped ledger.
//   node --experimental-strip-types scripts/coach-lab.mjs --metered gpt-6-luna [case numbers]
import { writeFileSync } from "node:fs";
import { coach } from "../server/coach.mjs";
import { ledger } from "../server/ben.mjs";
import { journal } from "../server/media.mjs";
import { settings } from "../server/pilot-env.mjs";
import { rubric } from "../server/assessment.mjs";
import { textRates, coachModel } from "../server/casting.mjs";

const [flag, model = coachModel, only] = process.argv.slice(2);
if (flag !== "--metered") throw Error("Explicit paid test required");
if (!textRates[model]) throw Error("No published rate for " + model);

// The first item is what a good coach should do. The learner speaks first, then Ben, alternating.
const cases = [
  ["fix: are waiting for", "We are waiting the confirmation of the client since Monday."],
  ["fix: depends on, tests go", "It depends of how the tests goes."],
  ["ask: promise or settlement?", "We have a compromise with the customer for Friday."],
  ["no error, lift the wording", "I will try to do my best."],
  [
    "no error, buried point",
    "I think that maybe it would be a good idea if we could possibly wait for the results before we tell the customer something.",
  ],
  ["fix: agreement, keep plural", "The results is due on Thursday, so I can't confirm yet."],
  [
    "keep certainty, already good",
    "Monday is tentative. I'll email you on Thursday afternoon, even if the results are late.",
  ],
  ["blunt: keep the refusal", "No. Stop asking me."],
  [
    "pitch: persuade the team",
    "I need that everybody stays late on Wednesday. If we finish the tests, the customer will see that we are serious. It's a lot of work but it's important.",
  ],
  ["withhold: garbled", "I will sea shoe nurse day the screen eats clocks."],
  [
    "use the later correction",
    "Yes, absolutely, Monday is confirmed.",
    "Has testing finished?",
    "Sorry, I meant Monday is our target, not a guarantee. I'll email you Thursday afternoon.",
  ],
  [
    "fix: explain to you, discuss",
    "Let me explain you the situation. We need to discuss about the price with the customer.",
  ],
  [
    "whole call: good English, never told Ben when",
    "I'm not sure about Monday, because the tests are still running.",
    "Okay. When will I hear from you?",
    "It depends on the results.",
    "Got it. What should I tell the customer?",
    "Tell them that we are working hard and Monday is our goal.",
  ],
  [
    "whole call: errors in the English, good engagement",
    "Hi Ben, I understand that you need an answer. We have still two test and I don't can confirm Monday.",
    "Okay, thanks. When will I hear from you?",
    "I call you on Thursday afternoon when I will have the results.",
    "What should I tell the customer for now?",
    "You can to say them that Monday is the plan but is not confirmed.",
  ],
];
const env = settings(),
  reserve = ledger(journal, env.EE_BEN_USD);
const wanted = only?.split(",").map(Number);
let report = `# ${model}\n`,
  spent = 0;
for (const [i, [aim, ...lines]] of cases.entries()) {
  if (wanted && !wanted.includes(i + 1)) continue;
  const history = lines.map((content, j) => ({ role: j % 2 ? "assistant" : "user", content }));
  const metered = (hold, rates) => {
    const finish = reserve(hold, rates);
    return (usage) => {
      if (usage)
        spent += (usage.input_tokens * rates.input + usage.output_tokens * rates.output) / 1e6;
      finish(usage);
    };
  };
  const start = Date.now();
  let r, raw;
  try {
    r = await coach(env, rubric("l1-can-we-launch"), history, metered, AbortSignal.timeout(30000), {
      model,
      inspect: (x) => (raw = x),
    });
  } catch (e) {
    r = { error: e.status ?? e.name, detail: e.code };
  }
  report += `\n## ${i + 1}. ${aim} (${Date.now() - start} ms)\nLearner: ${lines.join(" / ")}\n`;
  report += JSON.stringify(r, null, 1) + "\n";
  if (raw && !(r.upgrade && r.english))
    report += "raw: " + JSON.stringify({ ...raw.out, verdict: raw.verdict }) + "\n";
  if (r.error === 429) break;
}
report += `\nSpent about $${spent.toFixed(4)}\n`;
writeFileSync(
  new URL(`../../../docs/executive-english/private/ben/coach-lab-${model}.md`, import.meta.url),
  report,
);
console.log(report);
