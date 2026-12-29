import test from "node:test";
import assert from "node:assert/strict";
import { createPilot, ledger, provider } from "./ben.mjs";
import { known, nextLine, wrapsUp } from "./meeting.ts";
import { scene } from "../src/features/ben/scene.ts";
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
  assert.equal(seen[0].content, scene.question);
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
test("spoken hours allow formatting only", () => {
  assert(sameSpeech("Thursday at 11:00 a.m.", "Thursday at eleven AM."));
  assert(!sameSpeech("11 a.m.", "eleven p.m."));
  assert(!sameSpeech("Call at 11:30.", "Call at eleven."));
  assert(!sameSpeech("I cannot confirm.", "I can confirm."));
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

import { bare, coach, keepsFacts, verified } from "./coach.mjs";
import { coachModel, textRates } from "./casting.mjs";
const line =
  "Hi Ben thanks for the invitation I have a personal Conflict at 10:00 can we meet Preferably in the afternoon at 2:00 p.m.";
const advice = {
  success: "You explained why 10 does not work and offered 2 p.m.",
  kind: "refinement",
  quote: "can we meet Preferably in the afternoon at 2:00 p.m.",
  better: "Would 2 p.m. work for you instead?",
  why: "It makes it easy for Ben to say yes.",
};
const sound = {
  successTrue: true,
  realError: false,
  alreadyDone: false,
  sameMeaning: true,
  improves: true,
  whyTrue: true,
  grounded: true,
  evidence: advice.quote,
  priority: "style",
  objective: "unknown",
  fidelity: "met",
  certainty: "met",
  option: "met",
  action: "met",
  grammar: "met",
  naturalness: "met",
  effectiveness: "met",
};
const strong = { ...sound, evidence: "", priority: "strong" };
test("the learner is never judged on what speech recognition added", () => {
  // Chrome returned these capitals for one unbroken recording.
  assert.equal(
    bare("I have a personal Conflict at 10:00. Can we meet, Preferably at 2 p.m.?"),
    "i have a personal conflict at 10:00 can we meet preferably at 2 pm",
  );

  const same = { ...advice, better: "Can we meet, preferably in the afternoon, at 2 p.m.?" };
  assert.equal(verified(same, sound, [line]).better, undefined);
  for (const why of [
    "You paused before the time.",
    "Add a comma here.",
    "This avoids hesitation.",
    "Your accent is strong.",
    "This was a run-on.",
  ])
    assert.equal(verified({ ...advice, why }, sound, [line]).better, undefined, why);
  const { quote } = verified(advice, sound, [line]);
  assert.equal(quote, "can we meet Preferably in the afternoon at 2:00 p.m.");
});
test("a point needs the learner's own words and every check, and style is never a mistake", () => {
  assert.equal(verified(advice, sound, [line]).better, advice.better);
  assert.equal(verified({ ...advice, quote: "can we reunite" }, sound, [line]).better, undefined);
  for (const change of [
    { alreadyDone: true },
    { sameMeaning: false },
    { improves: false },
    { whyTrue: false },
  ]) {
    const result = verified(advice, { ...sound, ...change }, [line]);
    assert.equal(result.better, undefined);
    assert.equal(result.withheld, true);
    // A dropped point is not proof that there was nothing to correct.
    assert.equal(result.clean, undefined);
  }
  const claimed = { ...advice, kind: "correction" };
  assert.equal(verified(claimed, sound, [line]).withheld, true);
  assert.equal(
    verified(claimed, { ...sound, realError: true, grammar: "missed", priority: "grammar" }, [line])
      .kind,
    "correction",
  );
  assert.equal(
    verified({ ...advice, better: "Would предложed 2 work?" }, sound, [line]).better,
    undefined,
  );
  const none = verified({ ...advice, kind: "none", quote: "", better: "", why: "" }, strong, [
    line,
  ]);
  assert.equal(none.clean, true);
  assert.equal(none.success, advice.success);
  assert.deepEqual(
    verified(advice, { ...sound, successTrue: false, improves: false }, [""]).better,
    undefined,
  );
});
test("a better version never adds or loses a day, a time or certainty", () => {
  const before = "I'll email you Thursday at 2, maybe";
  assert(keepsFacts(before, "I might email you Thursday at two"));
  for (const changed of [
    "I'll email you Friday at 2",
    "I'll text you Thursday at 2",
    "I'll email you Thursday",
    "I'll definitely email you Thursday at 2",
  ])
    assert(!keepsFacts(before, changed), changed);
});
test("coaching tries once more after a rejected point, and accepts that nothing is wrong", async () => {
  const run = async (drafts, verdicts) => {
    const holds = [];
    let asked;
    const result = await coach(
      env,
      scene,
      [{ role: "user", content: line }],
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
              asked ??= req.input;
              const from = req.text.format.name === "audit" ? verdicts : drafts;
              return { status: "completed", output_text: JSON.stringify(from.shift()) };
            },
          },
        },
      },
    );
    return { result, holds, asked };
  };
  const none = { ...advice, kind: "none", quote: "", better: "", why: "" };
  const clean = await run([none], [strong]);
  assert.equal(clean.holds.length, 2);
  assert.equal(clean.result.clean, true);
  // The coach sees the complete evidence verbatim.
  assert.match(clean.asked, /personal Conflict at 10:00 can we meet Preferably/);
  const retried = await run([advice, none], [{ ...sound, improves: false }, strong]);
  assert.equal(retried.holds.length, 4);
  assert.equal(retried.result.clean, true);
  assert.equal(
    retried.holds[0],
    4000 * textRates[coachModel].input + 1200 * textRates[coachModel].output,
  );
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

test("Ben understands imperfect refusals and new times", () => {
  for (const [line, cannot, when] of [
    ["I can't meet tomorrow at 10 because I have a doctor's appointment", true, false],
    // Speech recognition gives no punctuation.
    [
      "I can't meet tomorrow at 10 because I have a doctor's appointment can we meet at 11",
      true,
      true,
    ],
    ["sorry I have doctor until 11", true, false],
    ["My appointment finishes at 11", true, false],
    ["I am busy at 10 but Wednesday works for me", true, true],
    ["I can not at ten, I have an appointment. Is possible at 3 in the afternoon?", true, true],
    ["I can't on Wednesday", true, false],
    ["how about 3", false, true],
    ["Can we meet at 10:30?", false, true],
    ["I could do Wednesday at 10", false, true],
    ["I'm free after 12", false, true],
    ["at two o'clock is better for me", false, true],
    // Ten o'clock was his idea, and the length of the meeting is not a time.
    ["Yes 10 is fine", false, false],
    ["I can meet you tomorrow at 10", false, false],
    ["we need 30 minutes", false, false],
  ]) {
    const got = known(line);
    assert.deepEqual([got.cannot, got.when], [cannot, when], line);
  }
  assert.equal(known("Yes, 10 is fine.").sure, true);
  // A bare time is an answer only when Ben has just asked for one.
  assert.equal(known("Wednesday at 3").when, false);
  assert.equal(known("Wednesday at 3", true).when, true);
});
test("Ben asks for one missing thing, never twice, and does not hang up too soon", () => {
  const ben = (content) => ({ role: "assistant", content });
  const me = (content) => ({ role: "user", content });
  const opening = ben(scene.question);
  const no = me("Sorry, I can't. I have a doctor's appointment.");
  const ask = ben("No problem. When works for you?");
  const time = me("Wednesday at 3");
  const place = ben("That works. At the office or on a video call?");
  const office = me("At the office, please.");
  assert.match(nextLine([opening, no]), /Ask only when they can meet/);
  assert.match(nextLine([opening, no, ask, time]), /office or on a video call/);
  assert(!wrapsUp([opening, no, ask, time]));
  assert.match(nextLine([opening, no, ask, time, place, office]), /last line/);
  assert(wrapsUp([opening, no, ask, time, place, office]));
  // One complete first answer still gets a reply before the goodbye.
  const all = me("I can't at 10, I have a doctor's appointment. Can we meet at 3?");
  assert(!wrapsUp([opening, all]));
  assert(wrapsUp([opening, all, place, office]));
  assert.match(nextLine([opening, me("Yes, 10 is fine.")]), /sure they are free/);
  // Too late for the presentation is not a new time.
  const late = me("Can we meet next Monday?");
  assert.match(nextLine([opening, no, ask, late]), /after the presentation/);
  assert(!wrapsUp([opening, no, ask, late, ben("When before Friday?"), me("Hmm, let me see.")]));
  // Being lost is not an answer. Ben says it again, simply.
  const lost = me("Sorry, can you repeat please?");
  assert.match(nextLine([opening, all, place, lost]), /did not understand/);
  assert(!wrapsUp([opening, all, place, lost]));
  assert.match(nextLine([opening, lost]), /meet tomorrow at 10/);
  // Nor is a question back to him.
  const what = me("What is office?");
  assert.match(
    nextLine([opening, all, place, what]),
    /answer their question.*office or on a video/,
  );
  assert(!wrapsUp([opening, all, place, what]));
  // Robert's own answer, which Ben once took for a question.
  for (const line of ["why don't we meet at the office", "Is the office okay?", "how about video"])
    assert(wrapsUp([opening, all, place, me(line)]), line);
  assert.equal(nextLine([opening, me("Hello Ben.")]), "");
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
