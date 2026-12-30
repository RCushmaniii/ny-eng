import test from "node:test";
import assert from "node:assert/strict";
import { delivery, estimate, evidence, followUp } from "./scenarios.mjs";
import { evaluate, keepsFacts, verified } from "./coach-core.mjs";
import { scene } from "../src/features/ben/scene.ts";
import {
  speaker,
  ben,
  revise,
  reviewGate,
  mockClient,
  simulatedReview,
  split,
  alternative,
  promise,
  pressure,
} from "../scripts/rehearsal.mjs";

const safe = {
  kind: "none",
  success: "You gave a firm date for the shipment.",
  quote: "",
  why: "",
  better: "",
};
const audit = {
  priority: "strong",
  objective: "unknown",
  fidelity: "met",
  certainty: "met",
  option: "met",
  action: "met",
  grammar: "met",
  naturalness: "met",
  effectiveness: "met",
  successTrue: true,
  realError: false,
  alreadyDone: false,
  sameMeaning: true,
  grounded: true,
  improves: true,
  whyTrue: true,
  evidence: "",
};
const reserve = () => () => {};
test("meeting M18 synthetic regression: a missed objective cannot receive praise or clean", async () => {
  const result = await evaluate(
    scene,
    [speaker("yes 10 is fine"), ben("See you then.")],
    reserve,
    null,
    {
      stage: "complete",
      client: mockClient(
        { ...safe, success: "You answered directly." },
        { ...audit, objective: "missed", priority: "risk" },
      ),
    },
  );
  assert.deepEqual(result, { withheld: true });
});
test("no assessment from incomplete, disputed or damaged inputs", async () => {
  const user = speaker("We can't guarantee 100 Friday.");
  const history = [user, ben(followUp({})), speaker(promise)];
  for (const [task, turns] of [
    [{ ...delivery, constraints: [] }, history],
    [{ ...delivery, question: "" }, history],
    [delivery, [user]],
    [delivery, [user, user, user]],
    [delivery, [user, ben(""), user]],
    [delivery, [user, ben(delivery.question), user]],
    [delivery, [user, ben(followUp({})), { ...user, truncated: true }]],
    ...["can", "can't", "60", "100"].map((x) => [
      delivery,
      [user, ben(followUp({})), { ...speaker(x), disputed: true }],
    ]),
  ]) {
    const result = await evaluate(
      task,
      turns,
      () => assert.fail("reserved before validation"),
      null,
      { stage: "complete" },
    );
    assert(result.clarify);
  }
});
test("equal serialized evidence on both requests including negation, quantities, repair and reversal", async () => {
  const first = "I can't promise 100 Friday. Sorry, I can promise 60 Friday.";
  const turns = [speaker(first), ben(followUp({})), speaker(promise)];
  const sent = [];
  await evaluate(delivery, turns, reserve, null, {
    stage: "complete",
    assistance: "independent",
    client: mockClient(
      {
        ...safe,
        success: "",
        kind: "communication",
        quote: promise,
        better: split,
        why: "Ben would promise too much.",
      },
      {
        ...audit,
        evidence: promise,
        priority: "risk",
        fidelity: "missed",
        objective: "missed",
        sameMeaning: false,
      },
      (r) => sent.push(JSON.parse(r.input)),
    ),
  });
  assert.equal(sent.length, 2);
  for (const input of sent) {
    assert.deepEqual(input.scenario, delivery);
    assert.deepEqual(input.call, [ben(delivery.question), ...turns]);
    assert.equal(input.assistance, "independent");
    assert.equal(input.stage, "complete");
  }
});
test("clarification supersedes stale feedback and preserves original recognition in memory only", async () => {
  const gate = reviewGate();
  let commit;
  const delayed = gate.run(
    async () => promise,
    (x) => (commit = x),
  );
  gate.invalidate();
  const turn = revise({ ...speaker(promise), disputed: true }, split);
  assert.equal(turn.original, promise);
  assert.equal(turn.source, "edited");
  const history = [speaker(alternative), ben(pressure(alternative)), turn];
  const context = evidence(delivery, history, { stage: "complete", assistance: "assisted" });
  assert(!JSON.stringify(context).includes(promise));
  await gate.run(
    () => simulatedReview(delivery, history, "assisted"),
    (x) => (commit = x),
  );
  await delayed;
  assert(commit.clean);
  assert.equal(context.assistance, "assisted");
  assert.equal(
    evidence(estimate, [speaker("A preliminary range")], {
      assistance: "independent",
      stage: "complete",
    }).assistance,
    "independent",
  );
});
test("risk takes precedence including simultaneous grammar error, with explicit recommendation", () => {
  for (const quote of [promise, "We is promising 100 on Friday."]) {
    const change = {
      success: "Well done",
      kind: "communication",
      quote,
      better: split,
      why: "That commitment exceeds available capacity.",
    };
    const v = {
      ...audit,
      priority: "risk",
      grammar: "missed",
      realError: true,
      fidelity: "missed",
      sameMeaning: false,
      evidence: quote,
    };
    const result = verified(change, v, [quote]);
    assert.equal(result.kind, "communication");
    assert(!result.success);
    assert(
      !verified({ ...change, kind: "correction" }, { ...v, sameMeaning: true }, [quote]).better,
    );
  }
});
test("no label conversion, no shifted facts, no unsupported customer agreement", () => {
  const quote = "I am agree";
  const fix = {
    success: "",
    kind: "correction",
    quote,
    better: "I agree",
    why: "Agree is a verb.",
  };
  const v = { ...audit, priority: "grammar", grammar: "missed", realError: true, evidence: quote };
  assert.equal(verified(fix, v, [quote]).kind, "correction");
  assert(verified({ ...fix, kind: "natural" }, v, [quote]).withheld);
  assert(verified(fix, { ...audit, priority: "style", evidence: quote }, [quote]).withheld);
  assert(
    verified({ ...safe, success: "The customer agreed." }, { ...audit, grounded: false }, [quote])
      .withheld,
  );
  assert(verified(safe, { ...audit, objective: "met" }, [quote]).withheld);
  for (const t of [
    "100 Friday and 40 Monday",
    "40 Friday and 60 Monday",
    "60 Friday and 40 Tuesday",
    "I can't send 60 Friday and 40 Monday",
  ])
    assert(!keepsFacts("60 Friday and 40 Monday", t));
});
test("follow-up priority and one question only", () => {
  assert.equal(followUp({ unsupported: true, minimum: true }), followUp({ unsupported: true }));
  assert.match(followUp({ minimum: true }), /meantime/);
  assert.match(followUp({}), /lose the account/);
  assert(
    !evidence(
      delivery,
      [speaker(split), ben(followUp({})), speaker(promise), ben(followUp({})), speaker(split)],
      { stage: "complete" },
    ),
  );
});
test("unrecognized text is unscored and invalid schema cannot become clean", async () => {
  assert((await simulatedReview(estimate, [speaker("Anything")], "independent")).withheld);
  await assert.rejects(
    evaluate(estimate, [speaker("Anything")], reserve, null, {
      stage: "complete",
      client: mockClient({ ...safe, extra: 1 }, audit),
    }),
    /Invalid coach/,
  );
});

test("a rejected grammar point cannot reappear as style or a clean result", async () => {
  const first = {
    ...safe,
    kind: "correction",
    quote: "I am agree",
    better: "I agree",
    why: "Use the verb directly.",
  };
  const replies = [
    first,
    {
      ...audit,
      priority: "grammar",
      grammar: "missed",
      evidence: first.quote,
      realError: true,
      improves: false,
    },
    safe,
    audit,
  ];
  const client = {
    responses: {
      create: async () => ({ status: "completed", output_text: JSON.stringify(replies.shift()) }),
    },
  };
  const result = await evaluate(delivery, [speaker("I am agree")], reserve, null, { client });
  assert.equal(replies.length, 0);
  assert.deepEqual(result, { withheld: true });
});
test("a grammar draft cannot change dates or quantities even with a permissive checker", () => {
  const quote = "We has 60 Friday and 40 Monday.";
  const v = { ...audit, priority: "grammar", grammar: "missed", realError: true, evidence: quote };
  const draft = {
    kind: "correction",
    quote,
    better: "We have 100 Friday and 40 Monday.",
    why: "Use have after we.",
    success: "",
  };
  assert(verified(draft, v, [quote]).withheld);
  assert.equal(
    verified({ ...draft, better: "We have 60 Friday and 40 Monday." }, v, [quote]).kind,
    "correction",
  );
  assert(!keepsFacts("I can send sixty", "I can send forty"));
});
test("a proposed fix cannot quote half a word or ignore the final change of mind", () => {
  const d = {
    kind: "communication",
    quote: "can",
    success: "",
    better: "I will check.",
    why: "Avoid overpromising.",
  };
  assert(
    verified(d, { ...audit, evidence: "can", fidelity: "missed", priority: "risk" }, ["I can't"])
      .withheld,
  );
  assert(
    verified(
      { ...d, quote: promise },
      { ...audit, evidence: promise, fidelity: "missed", priority: "risk" },
      [promise, split],
    ).withheld,
  );
});
test("a risk accusation needs evidence of a missed fact, commitment or objective", () => {
  const quote = "We can guarantee 60 by Friday.";
  const draft = {
    kind: "communication",
    quote,
    success: "",
    why: "That promise exceeds the confirmed quantity.",
    better: "We can discuss a smaller shipment.",
  };
  assert(
    verified(
      draft,
      { ...audit, objective: "met", evidence: quote, priority: "risk" },
      [quote],
      "complete",
    ).withheld,
  );
});
