// How far people get with Ben: counts per day, nothing about who they were or what they said.
import { STEPS, countSteps } from "./media.mjs";
const days = countSteps();
if (!Object.keys(days).length) console.log("No visits counted yet.");
for (const [day, counts] of Object.entries(days)) {
  console.log("\n" + day);
  for (const step of STEPS) if (counts[step]) console.log("  " + step.padEnd(18) + counts[step]);
}
