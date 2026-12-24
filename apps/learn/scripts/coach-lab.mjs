import { coach } from "../server/coach.mjs";
import { ledger } from "../server/ben.mjs";
import { journal } from "../server/media.mjs";
import { settings } from "../server/pilot-env.mjs";
import { rubric } from "../server/assessment.mjs";
if (process.argv[2] !== "--metered") throw Error("Explicit paid test required");
const examples = [
  "I discussed about the problem.",
  "I will explain you the situation.",
  "It depends of the results.",
  "We are waiting the confirmation.",
  "We have a compromise with the customer.",
  "We reached a compromise with the customer after negotiating a shorter trial.",
  "I will try to do my best.",
  "Monday is tentative. I'll email you on Thursday afternoon, even if the results are late.",
  "The results is due on Thursday.",
  "The results is due Thursday. Sorry, the results are due Thursday.",
];
const env = settings(),
  reserve = ledger(journal, env.EE_BEN_USD);
for (const [i, content] of examples.entries()) {
  const start = Date.now();
  try {
    const r = await coach(
      env,
      rubric("l1-can-we-launch"),
      [{ role: "user", content }],
      reserve,
      AbortSignal.timeout(19500),
    );
    console.log(
      i + 1,
      Date.now() - start,
      r.category ?? (r.limited ? "strength" : "withheld"),
      r.focus ?? r.strength ?? "",
      r.alternative ?? "",
    );
  } catch (e) {
    console.log(i + 1, "unavailable", e.status ?? "timeout");
    if (e.status === 429) break;
  }
}
