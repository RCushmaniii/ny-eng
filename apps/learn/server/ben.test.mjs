import test from "node:test";
import assert from "node:assert/strict";
import { createPilot, ledger, provider } from "./ben.mjs";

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
