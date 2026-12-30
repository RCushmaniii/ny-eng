import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { createPilot } from "./ben.mjs";
import { personalCeiling } from "./media.mjs";
import { delivery, estimate, followUp } from "./scenarios.mjs";
test("one persistent limit includes both ledgers and pending holds", () => {
  const db = new DatabaseSync(":memory:");
  db.exec(
    "create table ben_usage(micros integer);create table pilot_media(micros integer);insert into ben_usage values(14);insert into pilot_media values(10)",
  );
  assert.equal(personalCeiling(db, 100), 124);
  db.exec("insert into pilot_media values(50)");
  assert.equal(personalCeiling(db, 100), 124);
  assert.throws(() => personalCeiling(db, 1000001));
  db.close();
});
test("private lesson checks consent and revisions, deduplicates and blocks extra services", async () => {
  const access = "x".repeat(32);
  let routed = 0,
    reviews = 0;
  const pilot = createPilot(
    {
      EE_BEN_ACCESS: access,
      EE_ALLOW_PAID: "yes",
      OPENAI_API_KEY: "unused",
      EE_BEN_MODE: "live",
      EE_BEN_USD: 1,
      personalAllowance: 100,
    },
    {
      reserve: assert.fail,
      generate: assert.fail,
      route: async () => {
        routed++;
        return { minimum: true };
      },
      coach: async (_, task, turns, reserve, signal, opts) => {
        reviews++;
        return opts.assistance;
      },
    },
  );
  const call = (b) => pilot({ key: "local" }, b);
  const start = { action: "start", mode: "live", lesson: "delivery", access, quiet: true };
  await assert.rejects(call(start), { status: 403 });
  const { id } = await call({ ...start, consent: true });
  await assert.rejects(call({ ...start, consent: true }), { status: 429 });
  await assert.rejects(call({ action: "avatar", id }), { status: 403 });
  const text = "What is the minimum quantity?";
  const ask = { action: "follow", id, text };
  const results = await Promise.all([call(ask), call(ask)]);
  assert.equal(results[0].question, followUp({ minimum: true }));
  assert.equal(routed, 1);
  const user = (text) => ({ source: "typed", text });
  const b = { action: "review", id, turns: [user(text), user("I can check today.")] };
  await assert.rejects(call(b), { status: 400 });
  b.confirmed = true;
  assert.equal(await call(b), "independent");
  await call(b);
  assert.equal(reviews, 1);
  b.turns[0].text = "Can you confirm their needs?";
  await assert.rejects(call(b), { status: 409 });
  b.turns[0].source = "edited";
  assert.equal(await call(b), "assisted");
  await call({ action: "end", id });
  await assert.rejects(call(b), { status: 410 });
});
test("the delivery brief and spoken prompts separate the call from the shipment", () => {
  assert.match(delivery.facts.join(" "), /Today is Wednesday/);
  assert.match(delivery.question, /Wednesday.*Friday/);
  for (const flags of [{}, { minimum: true }, { unsupported: true }]) {
    assert.match(followUp(flags), /Friday/);
    assert.doesNotMatch(followUp(flags), /today/i);
  }
});
test("a director can ask for a slide update without requiring an undisclosed amount", () => {
  assert.match(estimate.facts.join(" "), /Tuesday.*one hour.*Thursday/);
  assert.doesNotMatch(estimate.question, /what number|how much/i);
  assert.deepEqual(estimate.unresolved, ["The amount"]);
});

test("rewrite assessment requires scoped consent, reserves once and rejects invented evidence", async () => {
  const access = "y".repeat(32);
  const text = "Could we review the new process together?";
  let calls = 0,
    settled = 0;
  const pilot = createPilot(
    {
      EE_BEN_ACCESS: access,
      EE_ALLOW_PAID: "yes",
      OPENAI_API_KEY: "unused",
      EE_BEN_MODE: "live",
      EE_BEN_USD: 1,
      personalAllowance: 100,
    },
    {
      reserve: (amount, rates) => {
        assert.ok(amount >= rates.input * 15000 + rates.output * 1400);
        return (usage) => {
          assert.equal(usage.input_tokens, 1000);
          settled++;
        };
      },
      client: {
        responses: {
          create: async (request) => {
            calls++;
            assert.match(request.instructions, /explain me/);
            assert.match(request.instructions, /verb pattern/);
            assert.equal(JSON.parse(request.input[0].content).learnerText, text);
            assert.equal(request.store, false);
            return {
              usage: { input_tokens: 1000, output_tokens: 300 },
              status: "completed",
              output_text: JSON.stringify({
                overall: "achieved",
                objectives: ["0", "1", "register"].map((id) => ({
                  id,
                  status: "achieved",
                  evidence: calls === 1 ? text : "invented",
                  advice: "",
                })),
                errors: [],
                improvements: [],
                modelResponse: "Can we go over this?",
                coaching: "The invitation sounds collaborative.",
                review: [],
                practice: "Ask about a budget.",
              }),
            };
          },
        },
      },
    },
  );
  const body = { action: "rewrite", id: "l1-doubt", access, text, consent: true };
  for (const change of [
    { consent: false },
    { access: "" },
    { id: "l1-can-we-launch" },
    { text: " ".repeat(550) },
  ])
    await assert.rejects(pilot({}, { ...body, ...change }));
  assert.equal(calls, 0);
  assert.ok((await pilot({}, body)).why.includes(text));
  await assert.rejects(pilot({}, body), /Unverified/);
  assert.equal(settled, 2);
});
