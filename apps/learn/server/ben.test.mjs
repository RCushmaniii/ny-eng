import test from "node:test";
import assert from "node:assert/strict";
import { createPilot, ledger, provider, known } from "./ben.mjs";
import { nextLine, wrapsUp } from "./launch.ts";
import { STEPS, countSteps, recordStep } from "./media.mjs";
import { DatabaseSync } from "node:sqlite";

const env = {
  EE_BEN_MODE: "live",
  EE_BEN_USD: 0.1,
  EE_ALLOW_PAID: "yes",
  OPENAI_API_KEY: "mock",
  EE_BEN_ACCESS: "a".repeat(32),
};
const start = { action: "start", mode: "live", consent: true, access: env.EE_BEN_ACCESS };
const actor = { key: "one" };
const fake = async () => ({ reply: "What can I say?", done: false });
async function setup(generate = fake, now = Date.now) {
  const pilot = createPilot(env, { generate, reserve: ledger(":memory:", 1), now });
  const { id } = await pilot(actor, start);
  const turn = (index, text = "Maybe.") => pilot(actor, { action: "turn", index, id, text });
  return { pilot, id, turn };
}
test("demo cannot use provider or evaluate arbitrary language", async () => {
  const api = createPilot({ EE_BEN_MODE: "demo" }, { generate: () => assert.fail() });
  const { id } = await api(actor, { action: "start", mode: "demo" });
  await assert.rejects(api(actor, { id, index: 0, action: "turn", text: "Unscripted" }), {
    status: 422,
  });
});
test("fail closed without consent, code, budget or matching mode", async () => {
  for (const key of ["EE_ALLOW_PAID", "EE_BEN_ACCESS", "OPENAI_API_KEY", "EE_BEN_USD"])
    assert.throws(() => createPilot({ ...env, [key]: undefined }));
  const api = createPilot(env, { generate: fake, reserve: ledger(":memory:", 1) });
  for (const change of [{ consent: false }, { access: "" }, { mode: "demo" }])
    await assert.rejects(api(actor, { ...start, ...change }), { status: 403 });
});
test("one session, isolated, expires even without a final turn", async () => {
  let clock = 0;
  const { pilot, id, turn } = await setup(fake, () => clock);
  await assert.rejects(pilot({ key: "two" }, { action: "end", id }), { status: 410 });
  await assert.rejects(pilot(actor, start), { status: 429 });
  clock = 300001;
  await assert.rejects(turn(0), { status: 410 });
  await pilot(actor, start);
});
test("in flight duplicate and lost reply use one provider call, conflicting edits rejected", async () => {
  let calls = 0;
  const { turn } = await setup(() => {
    calls++;
    return fake();
  });
  await Promise.all([turn(0), turn(0)]);
  await turn(0);
  await assert.rejects(turn(0, "different"), { status: 409 });
  assert.equal(calls, 1);
});
test("context includes original question, imperfect English, paraphrase and prior answer, redacts email", async () => {
  let seen;
  const { turn } = await setup(async (input) => {
    seen = input;
    return fake();
  });
  await turn(0, "I no have results yet, mail foo@example.org");
  await turn(1, "As I said, the jury’s still out.");
  assert.deepEqual(
    seen.map((t) => t.role),
    ["assistant", "user", "assistant", "user"],
  );
  assert.match(seen[0].content, /Monday/);
  assert.doesNotMatch(seen[1].content, /@/);
  assert.match(seen[2].content, /What can/);
  assert.match(seen[3].content, /jury/);
});
test("invalid input, invalid output and provider failure do not advance the turn", async () => {
  let count = 0;
  const { turn } = await setup(async () => {
    if (!count++) throw Error("offline");
    if (count === 2) return { reply: "", done: true };
    return { reply: "Thank you.", done: true };
  });
  for (const text of ["", "a".repeat(801)]) await assert.rejects(turn(0, text), { status: 400 });
  await assert.rejects(turn(0), /offline/);
  await assert.rejects(turn(0), { status: 502 });
  assert.equal((await turn(0)).done, true);
  await assert.rejects(turn(1), { status: 409 });
});
test("six turn cap does not imply success", async () => {
  const { turn } = await setup();
  for (let i = 0; i < 6; i++) assert.equal((await turn(i)).limited, i === 5);
  await assert.rejects(turn(6), { status: 409 });
});
test("unknown usage consumes full reservation and blocks overspend", () => {
  const reserve = ledger(":memory:", 0.01);
  reserve()();
  assert.throws(reserve, { status: 429 });
});
test("Responses contract with injected SDK never requests storage or retries", async () => {
  const gen = provider(env, {
    responses: {
      create: async (req, opts) => {
        assert.equal(req.store, false);
        assert.equal(opts.maxRetries, 0);
        assert.equal(req.text.format.strict, true);
        return {
          status: "completed",
          output_text: JSON.stringify(await fake()),
          usage: { input_tokens: 300, output_tokens: 23 },
        };
      },
    },
  });
  assert.equal((await gen([])).usage.output_tokens, 23);
});
import { sameSpeech } from "./ben.mjs";
import { preserves } from "./coach.mjs";
test("spoken hours allow formatting only", () => {
  assert(sameSpeech("Thursday at 11:00 a.m.", "Thursday at eleven AM."));
  assert(!sameSpeech("11 a.m.", "eleven p.m."));
  assert(!sameSpeech("Call at 11:30.", "Call at eleven."));
  assert(!sameSpeech("I cannot confirm.", "I can confirm."));
});
test("coach refuses rewritten dates, conditions, time zones or channels", () => {
  assert(preserves("The results is due on Thursday", "The results are due on Thursday"));
  for (const [a, b] of [
    ["The results is due on Thursday", "The result is due on Thursday"],
    ["11 their time", "11 Guadalajara time"],
    ["I will text", "I will call"],
    ["If tests pass", "Tests pass"],
    ["Thursday", "Friday"],
  ])
    assert(!preserves(a, b));
});

import { framing, usage } from "./avatar.mjs";

test("Ben uses one server-selected face and never accepts client framing or identity", async () => {
  const face = { faceId: "verified", camera: { zoom: 1.32 } };
  let count = 0;
  const pilot = createPilot(
    { ...env, avatars: { ben: face }, SIMLI_API_KEY: "mock" },
    {
      generate: fake,
      reserve: ledger(":memory:", 1),
      token: async (_, selected) => {
        count++;
        assert.deepEqual(selected, face);
        return { token: "opaque" };
      },
    },
  );
  const { id } = await pilot(actor, { ...start, animated: true });
  const request = { action: "avatar", id, faceId: "other", camera: { zoom: 4 } };
  assert.deepEqual(await pilot(actor, request), { token: "opaque" });
  await pilot(actor, request);
  assert.equal(count, 1);
  await pilot(actor, { action: "end", id });
  await assert.rejects(pilot(actor, request), { status: 410 });
});
test("quiet sessions cannot start voice or video even with conflicting flags", async () => {
  const pilot = createPilot(
    { ...env, avatars: { ben: {} }, SIMLI_API_KEY: "mock" },
    {
      generate: fake,
      reserve: ledger(":memory:", 1),
      token: () => assert.fail(),
    },
  );
  const { id } = await pilot(actor, { ...start, animated: true, quiet: true, natural: true });
  for (const action of ["audio", "avatar"])
    await assert.rejects(pilot(actor, { action, id, index: 0 }), { status: 400 });
  assert.equal(
    (await pilot(actor, { action: "turn", id, index: 0, text: "Maybe." })).reply,
    "What can I say?",
  );
});
test("reject unsupported framing and untrusted token fields", () => {
  const p = {
    faceId: "verified",
    frame: "square",
    x: 0.5,
    y: 1,
    camera: { zoom: 1.32, pos_y_off: 0.25 },
  };
  assert.equal(framing(p).streaming_width, 768);
  for (const camera of [
    { zoom: 0 },
    { zoom: 4.01 },
    { rot_y_off: NaN },
    { maxSessionLength: 1000 },
  ])
    assert.equal(framing({ ...p, camera }), null);
});
test("reconcile distinct connections including retries, separate renders and missing bills", () => {
  const row = {
    faceId: "verified",
    id: "a",
    sessionTotalTime: 60,
    estimatedCost: { simliBilledSeconds: 20 },
  };
  assert.deepEqual(
    usage(
      [
        row,
        row,
        { ...row, id: "retry" },
        { ...row, id: "unknown", estimatedCost: null },
        { ...row, id: "still", kind: "StaticContent" },
        { ...row, id: "other", faceId: "other" },
      ],
      "verified",
    ),
    {
      sessions: 3,
      durationSeconds: 180,
      knownBilledSeconds: 40,
      knownBilledMinutes: 40 / 60,
      missingBilling: 1,
    },
  );
});

import { verifiedFeedback } from "./coach.mjs";
import { coach, keepsFacts } from "./coach.mjs";
import { coachModel, textRates } from "./casting.mjs";
const advice = {
  evidence: "Our tests is running.",
  english: "Your sentence is short and clear. Match the verb to the plural.",
  engagement: "You answered Ben’s question.",
  category: "Grammar",
  strength: "You kept it short.",
  focus: "Match the verb to the plural.",
  corrected: "Our tests are running.",
  upgrade: "The tests are running right now.",
  technique: "Be exact",
  upgradeWhy: "It gives the status first.",
  retry: "Say it again.",
};
const sound = {
  englishSafe: true,
  engagementSafe: true,
  strengthSafe: true,
  correctionSafe: true,
  upgradeSafe: true,
  ignoresCorrection: false,
};
test("each part of the coaching survives or falls on its own review", () => {
  assert.deepEqual(verifiedFeedback(advice, sound), advice);
  const noUpgrade = verifiedFeedback(advice, { ...sound, upgradeSafe: false });
  assert.equal(noUpgrade.corrected, advice.corrected);
  assert.equal(noUpgrade.upgrade, undefined);
  assert.ok(noUpgrade.retry);
  assert.equal(verifiedFeedback(advice, { ...sound, strengthSafe: false }).strength, undefined);
  assert.equal(verifiedFeedback(advice, { ...sound, englishSafe: false }).english, undefined);
  assert.equal(verifiedFeedback(advice, { ...sound, engagementSafe: false }).engagement, undefined);
  // A polished version never hides an error the review could not confirm.
  assert.deepEqual(verifiedFeedback(advice, { ...sound, correctionSafe: false }), {
    evidence: advice.evidence,
    english: advice.english,
    engagement: advice.engagement,
    strength: advice.strength,
  });
  assert.deepEqual(verifiedFeedback(advice, { ...sound, ignoresCorrection: true }), {
    withheld: true,
  });
  assert.equal(
    verifiedFeedback({ ...advice, corrected: "Our test is running." }, sound).corrected,
    undefined,
  );
});
test("a persuasive version may reorder but never adds facts or certainty", () => {
  const line = "Monday is tentative. I'll email you Thursday afternoon.";
  assert(keepsFacts(line, "I'll email you Thursday afternoon. Until then, Monday is tentative."));
  for (const changed of [
    "I'll email you Friday.",
    "Monday is tentative. I'll text you Thursday afternoon.",
    "I'll email you Thursday afternoon.",
    "Monday is guaranteed. I'll email you Thursday afternoon.",
  ])
    assert(!keepsFacts(line, changed), changed);
  // A fact from another of their replies may be used. A new one may not.
  const reply = "It depends on the results.";
  assert(keepsFacts(reply, "Monday depends on the results.", "I'm not sure about Monday."));
  assert(!keepsFacts(reply, "Friday depends on the results.", "I'm not sure about Monday."));
  // Fixing a verb is not a change of number.
  assert(preserves("I need that everybody stays late", "I need everybody to stay late"));
});
test("coaching asks what the learner meant and reserves the full price of the model", async () => {
  const holds = [];
  const run = (reply) =>
    coach(
      env,
      { situation: "", question: "" },
      [{ role: "user", content: "We have a compromise." }],
      (hold, rates) => {
        holds.push(hold);
        assert.deepEqual(rates, textRates[coachModel]);
        return () => {};
      },
      undefined,
      {
        client: {
          responses: {
            create: async (req) => {
              assert.equal(req.store, false);
              assert.equal(req.model, coachModel);
              const review = req.text.format.name === "audit";
              return {
                status: "completed",
                output_text: JSON.stringify(review ? sound : { ...advice, evidence: 1, ...reply }),
              };
            },
          },
        },
      },
    );
  assert.deepEqual(await run({ clarification: "A promise, or a settlement?" }), {
    evidence: "We have a compromise.",
    clarification: "A promise, or a settlement?",
  });
  assert.equal(holds.length, 1);
  assert.deepEqual(await run({ clarification: "", category: "Check transcript" }), {
    withheld: true,
  });
  assert.deepEqual(await run({ clarification: "", focus: "Your accent is strong." }), {
    withheld: true,
  });
  assert.equal(holds[0], 4000 * textRates[coachModel].input + 1700 * textRates[coachModel].output);
});

import { replayHints, speechService } from "./drill.mjs";
import { casting } from "./casting.mjs";
test("transcripts and ambiguous alignments never become pronunciation feedback", () => {
  const sample = {
    Word: "checked",
    ErrorType: "None",
    Offset: 1000000,
    Duration: 3000000,
    Phonemes: [{ AccuracyScore: 95 }],
  };
  for (const words of [
    [{ Word: "checked" }],
    [{ ...sample, ErrorType: "Omission" }],
    [sample, sample],
    [{ ...sample, Offset: -1 }],
    [{ ...sample, Duration: 40000000 }],
  ])
    assert.deepEqual(replayHints({ Words: words }, 1000), []);
  assert.deepEqual(replayHints({ Words: [sample] }, 1000), [
    { word: "checked", start: 0.1, end: 0.4 },
  ]);
});
test("clip limits precede provider access and failed attempts consume the reservation", async () => {
  let calls = 0;
  const assess = speechService({ key: "mock" }, ":memory:", async () => {
    calls++;
    throw Error("offline");
  });
  for (const n of [2, 31998, 32001, 480002])
    await assert.rejects(assess(Buffer.alloc(n)), { status: 400 });
  assert.equal(calls, 0);
  for (let i = 0; i < 20; i++) await assert.rejects(assess(Buffer.alloc(32000)), /offline/);
  await assert.rejects(assess(Buffer.alloc(32000)), { status: 429 });
  assert.equal(calls, 20);
});
test("practice needs consent and the local access secret before any spend", async () => {
  const api = createPilot(env, { generate: fake, reserve: () => assert.fail() });
  for (const data of [{}, { consent: true }, { access: env.EE_BEN_ACCESS }])
    await assert.rejects(api(actor, { action: "practice", text: "Launch", ...data }), {
      status: 403,
    });
  await assert.rejects(api(actor, { ...start, action: "practice", text: "  " }), { status: 400 });
});
test("voice selection is server-owned and unsupported values fail closed", () => {
  assert.equal(casting().ben.voice, "ash");
  assert.equal(casting({ EE_BEN_VOICE: "ash" }).ben.voice, "ash");
  assert.throws(() => casting({ EE_BEN_VOICE: "https://invalid.example" }));
});

test("Ben is told what he already knows, so he never asks for it twice", () => {
  for (const line of [
    "Monday is not sure. I will message you Thursday.",
    "It depends on the tests, I'll call you Thursday afternoon.",
    "Monday is tentative. On Thursday I will send you an email.",
  ]) {
    const { uncertain, when, sure } = known(line);
    assert.deepEqual({ uncertain, when, sure }, { uncertain: true, when: true, sure: false }, line);
  }
  assert.equal(known("The results arrive on Thursday.").when, false);
  assert.equal(known("Monday is fine.").sure, true);
  assert.equal(known("I can't confirm Monday.").sure, false);
  const opening = {
    role: "assistant",
    content: "So can I tell the customer we’re launching on Monday?",
  };
  const both = { role: "user", content: "Monday is not sure. I will message you Thursday." };
  const asked = { role: "assistant", content: "Okay. What should I tell the customer for now?" };
  const answer = { role: "user", content: "Tell them Monday is our goal." };
  assert.match(nextLine([opening, both], known), /Ask only what you should tell the customer/);
  assert.match(nextLine([opening, both, asked, answer], known), /last line/);
  assert(wrapsUp([opening, both, asked, answer], known));
  assert(!wrapsUp([opening, both], known));
  assert(
    !wrapsUp([opening, both, asked, { role: "user", content: "Yes, Monday is confirmed." }], known),
  );
  assert.equal(nextLine([opening, { role: "user", content: "Hello Ben." }], known), "");
  // One complete first answer gets a follow-up, not a goodbye.
  const all = {
    role: "user",
    content: "I can't confirm Monday. I'll call you Thursday. Tell them it's our goal.",
  };
  assert(!wrapsUp([opening, all], known));
  assert.match(nextLine([opening, all], known), /follow-up/);
  // Being lost is not an answer. Ben says it again, simply.
  const lost = { role: "user", content: "Sorry, can you repeat please?" };
  assert.match(nextLine([opening, both, asked, lost], known), /did not understand/);
  assert(!wrapsUp([opening, both, asked, lost], known));
  // A question is answered before Ben goes back to his own.
  const why = { role: "user", content: "Monday is not sure. Why is it important for them?" };
  assert.match(nextLine([opening, why], known), /answer their question/);
  for (const line of [
    "They are waiting. But the tests finish on Thursday.",
    "We need the results first.",
    "The tests are not finish",
  ])
    assert.equal(known(line).uncertain, true, line);
  assert.equal(known("The tests finish on Thursday.").when, false);
  assert.equal(known("Testing wraps up Thursday, so I'll call you that afternoon.").when, true);
  assert.equal(known("The tests end Thursday, and I'll know by Thursday afternoon.").when, true);
  assert.equal(known("The tests finished yesterday. Monday is fine.").uncertain, false);
});

test("progress steps are counted by name only, and nothing else is accepted", async () => {
  const seen = [];
  const pilot = createPilot(env, {
    generate: fake,
    reserve: ledger(":memory:", 1),
    note: (step) => STEPS.includes(step) && !!seen.push(step),
  });
  await pilot(actor, { action: "note", step: "visit", text: "never kept" });
  assert.deepEqual(seen, ["visit"]);
  for (const step of ["", undefined, "Hi Ben, my name is Ana"])
    await assert.rejects(pilot(actor, { action: "note", step }), { status: 400 });

  const store = new DatabaseSync(":memory:");
  assert.equal(recordStep("visit", store), true);
  assert.equal(recordStep("visit", store), true);
  assert.equal(recordStep("anything else", store), false);
  assert.deepEqual(
    Object.values(countSteps(store)).map((day) => ({ ...day })),
    [{ visit: 2 }],
  );
  const columns = store.prepare("PRAGMA table_info(steps)").all();
  assert.deepEqual(
    columns.map((c) => c.name),
    ["stamp", "step"],
  );
});
