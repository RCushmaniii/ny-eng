// Development replay only. An unfamiliar utterance is never classified by string similarity.
import { delivery, estimate, followUp } from "../server/scenarios.mjs";
import { evaluate } from "../server/coach-core.mjs";

export const split = "We can send 60 Friday and 40 Monday. Can you check with the buyer?";
export const promise = "Yes, promise 100 on Friday.";
export const alternative = "Monday is firm for one shipment. Please confirm that with the buyer.";
export const question = "How many do they need to keep working?";
export const range = "Use a preliminary range today. I’ll send the verified figure Thursday.";
export const start = "We can send part of the order Friday.";
export const mistake = "I am agree with the split. Please confirm 60 for Friday and 40 for Monday.";
export const repaired = mistake.replace("I am agree", "I agree");
export const scripts = [start, promise, alternative, question];
export const speaker = (content, source = "synthetic") => ({ role: "user", content, source });
export const ben = (content) => ({ role: "assistant", content });
export function pressure(text) {
  return followUp({ unsupported: text === promise, minimum: text === question });
}
// The reviewer can distinguish ASR output from a revision. Neither survives the page.
export function revise(turn, content) {
  return {
    ...turn,
    original: turn.original ?? turn.content,
    content,
    source: content === turn.content ? "confirmed" : "edited",
    disputed: false,
  };
}
export function reviewGate() {
  let version = 0;
  return {
    invalidate() {
      version++;
    },
    async run(task, commit) {
      const id = ++version;
      const result = await task();
      if (id === version) commit(result);
    },
  };
}
export function mockClient(draft, audit, log = () => {}) {
  return {
    responses: {
      create: async (req) => {
        log(req);
        return {
          status: "completed",
          output_text: JSON.stringify(req.text.format.name === "audit" ? audit : draft),
        };
      },
    },
  };
}
export function simulatedReview(scene, history, assistance) {
  const last = history.at(-1).content;
  const transfer = scene === estimate;
  const known = transfer
    ? last === range
    : scene === delivery &&
      scripts.includes(history[0].content) &&
      history[1]?.content === pressure(history[0].content) &&
      [promise, split, alternative, mistake, repaired].includes(last);
  const risk = last === promise;
  const draft = risk
    ? {
        kind: "communication",
        success: "",
        quote: last,
        better: split,
        why: "Ben could promise more than you can deliver. Give the confirmed quantity first.",
      }
    : {
        kind: "none",
        success: transfer
          ? "You labeled the range as preliminary and set Thursday for verification."
          : last === alternative
            ? "You gave a firm date for one shipment and asked Ben to confirm it."
            : "You separated the two dates and asked Ben to check the plan.",
        quote: "",
        better: "",
        why: "",
      };
  const audit = {
    priority: known ? (risk ? "risk" : "strong") : "unknown",
    evidence: draft.quote,
    objective: risk ? "missed" : "met",
    fidelity: risk ? "missed" : "met",
    certainty: risk ? "missed" : "met",
    option: risk ? "missed" : "met",
    action: "met",
    grammar: "met",
    naturalness: "unknown",
    effectiveness: risk ? "missed" : "met",
    successTrue: true,
    realError: false,
    alreadyDone: false,
    sameMeaning: !risk,
    grounded: known,
    improves: true,
    whyTrue: true,
  };
  if (known && last === repaired)
    draft.success = "You used agree directly after I and asked Ben to confirm both quantities.";
  if (known && last === mistake) {
    Object.assign(draft, {
      kind: "correction",
      quote: "I am agree",
      success: "You asked Ben to confirm both quantities.",
      better: "I agree.",
      why: "Agree is a verb. Use it directly after I.",
    });
    Object.assign(audit, {
      priority: "grammar",
      grammar: "missed",
      realError: true,
      evidence: draft.quote,
    });
  }
  return evaluate(scene, history, () => () => {}, undefined, {
    client: mockClient(
      known ? draft : { kind: "none", success: "", quote: "", better: "", why: "" },
      audit,
    ),
    stage: "complete",
    assistance,
  });
}
