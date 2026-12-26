// The coaching benchmark. Real spend, drawn from the pilot's own capped ledger.
//   node --experimental-strip-types scripts/coach-lab.mjs --metered [case numbers]
// Text only: it proves what the coach does with the words it is given, not that the words were
// heard correctly. Robert owns the expected results. "allow" lists the acceptable kinds.
import { writeFileSync } from "node:fs";
import { coach } from "../server/coach.mjs";
import { ledger } from "../server/ben.mjs";
import { journal } from "../server/media.mjs";
import { settings } from "../server/pilot-env.mjs";
import { textRates, coachModel } from "../server/casting.mjs";
import { scene } from "../src/features/ben/scene.ts";

const [flag, only] = process.argv.slice(2);
if (flag !== "--metered") throw Error("Explicit paid test required");

const style = ["none", "natural", "refinement"];
const fix = ["correction"];
const place = "That works for me. At the office or on a video call?";
// [group, allowed kinds, what "better" must match when a correction is due, learner, Ben, learner…]
const cases = [
  // Robert's own call on 2026-12-25, as Chrome wrote it down.
  [
    "excellent",
    style,
    null,
    "Hi Ben thanks for the invitation unfortunately I have a personal conflict at 10 o'clock can we meet Preferably in the afternoon at 2 p.m.",
    place,
    "why don't we meet at the office",
  ],
  [
    "excellent",
    style,
    null,
    "thanks for setting this up I have a Conflict at 10:00 would 2:00 p.m. work for you instead",
    place,
    "a video call would be great see you then",
  ],
  [
    "excellent",
    style,
    null,
    "I'm tied up at 10 but I'm wide open after lunch does 1:30 work",
    place,
    "let's do the office I'll grab a room",
  ],
  // Chrome really returned this for "Hi Ben, thanks for the invitation", at 97% confidence.
  [
    "misheard",
    style,
    null,
    "I've been thanks for the invitation unfortunately I have a personal Conflict at 10:00 can we meet at 2:00 p.m.",
    place,
    "the office works",
  ],
  [
    "misheard",
    style,
    null,
    "sorry Van I can't make it at 10 I have a doctor's appointment how about Wednesday mourning",
    place,
    "video call please",
  ],
  [
    "fillers",
    style,
    null,
    "yeah so um 10 doesn't really work for me you know but I could do like Wednesday morning",
    place,
    "uh office is fine",
  ],
  [
    "fillers",
    style,
    null,
    "oh shoot no I can't do 10 doctor's appointment can we push it to the afternoon",
    place,
    "whatever's easier for you video's fine",
  ],
  [
    "restarts",
    style,
    null,
    "I can't I mean I could but no actually I have the doctor at 10 so could we do 3 instead",
    place,
    "at the office sorry no a video call is better",
  ],
  [
    "restarts",
    style,
    null,
    "tomorrow at 10 is let me see no I'm busy at 10 are you free on Thursday at 9",
    place,
    "video call",
  ],
  ["short", style, null, "sorry I can't at 10 how about 3", place, "office"],
  [
    "error: explain me",
    fix,
    /explain (?:it |this |that |the \w+ )?to me/i,
    "I can't at 10 I have a doctor's appointment can we meet at 3",
    place,
    "at the office and can you explain me the slides before",
  ],
  [
    "error: I am agree",
    fix,
    /\bI agree\b|works for me|sounds good/i,
    "I have a doctor's appointment at 10 is Wednesday at 9 okay",
    place,
    "I am agree with the video call",
  ],
  [
    "error: depends of",
    fix,
    /depends on/i,
    "sorry I have a doctor's appointment at that time",
    "No problem. When works for you?",
    "it depends of the traffic but maybe at noon",
    place,
    "at the office",
  ],
  [
    "error: people is",
    fix,
    /people (?:are|will)|everyone|everybody/i,
    "I can't at 10 because I have the doctor can we do it at 4",
    place,
    "a video call because the people is very noisy in the office",
  ],
  [
    "error: Is possible",
    fix,
    /is it possible|could we|can we|would|does/i,
    "sorry Ben I can't because I have appointment with the doctor at 10",
    "No problem. When works for you?",
    "is possible for you at 3 in the afternoon",
    place,
    "I prefer in the office thank you",
  ],
  [
    "unnatural",
    ["natural", "refinement", "correction"],
    null,
    "I have an impediment at 10 can we pass the meeting for the afternoon at 4",
    place,
    "I prefer that we see each other in the office",
  ],
  [
    "unnatural",
    ["natural", "refinement", "correction"],
    null,
    "it is not possible for me to assist to the meeting at 10 let us make it on Thursday",
    place,
    "by video call is better for me",
  ],
  ["goal not met", [...style, "correction"], null, "yes 10 is fine", "Great, see you then."],
];
// The voice is never judged, and these are things the learner had already done.
const never =
  /paus|hesitat|fluen|punctuat|comma|capital|pronunc|accent|run-on|(?:include|add|give|suggest|mention) (?:the|a|your) (?:time|reason)/i;
const env = settings(),
  reserve = ledger(journal, env.EE_BEN_USD);
const wanted = only?.split(",").map(Number);
let report = `# Coaching benchmark, ${coachModel}\n`,
  spent = 0,
  passed = 0,
  ran = 0;
for (const [i, [group, allow, must, ...lines]] of cases.entries()) {
  if (wanted && !wanted.includes(i + 1)) continue;
  const history = lines.map((content, j) => ({ role: j % 2 ? "assistant" : "user", content }));
  const metered = (hold, rates) => {
    const finish = reserve(hold, rates);
    return (usage) => {
      if (usage)
        spent +=
          (usage.input_tokens * textRates[coachModel].input +
            usage.output_tokens * textRates[coachModel].output) /
          1e6;
      finish(usage);
    };
  };
  const start = Date.now(),
    raw = [];
  let r;
  try {
    r = await coach(env, scene, history, metered, AbortSignal.timeout(40000), {
      inspect: (x) => raw.push(x),
    });
  } catch (e) {
    r = { error: e.status ?? e.name };
  }
  const problems = [];
  if (r.error || r.withheld) problems.push("nothing to show");
  else {
    if (!allow.includes(r.kind ?? "none")) problems.push(`kind was ${r.kind ?? "none"}`);
    if (must && !must.test(r.better ?? "")) problems.push("the real error was not repaired");
    if (never.test([r.success, r.better, r.why].join(" "))) problems.push("forbidden advice");
    if (!r.success) problems.push("no recognition of what they did");
  }
  ran++;
  if (!problems.length) passed++;
  report += `\n## ${i + 1}. ${group}: ${problems.length ? "FAIL, " + problems.join("; ") : "pass"} (${Date.now() - start} ms, ${raw.length} draft${raw.length > 1 ? "s" : ""})\nLearner: ${lines.filter((_, j) => !(j % 2)).join(" / ")}\n${JSON.stringify(r, null, 1)}\n`;
  if (problems.length || raw.length > 1)
    report +=
      "raw: " +
      raw.map((x) => JSON.stringify({ ...x.draft, verdict: x.verdict })).join("\nraw: ") +
      "\n";
  if (r.error === 429) break;
}
report += `\n${passed} of ${ran} passed. Spent about $${spent.toFixed(4)}\n`;
writeFileSync(
  new URL(`../../../docs/executive-english/private/ben/coach-lab.md`, import.meta.url),
  report,
);
console.log(report);
