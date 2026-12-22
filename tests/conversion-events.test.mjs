/**
 * Conversion counter (lib/conversion-events.js) through the real Worker route.
 * In-memory database; no network.
 *
 *   npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { parseEvent, dayIn, EVENTS } from "../lib/conversion-events.js";

function fakeD1() {
  const db = new DatabaseSync(":memory:");
  const d1 = {
    raw: db,
    async batch(stmts) {
      const out = [];
      for (const s of stmts) out.push(await s.run());
      return out;
    },
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...a) {
          args = a;
          return stmt;
        },
        async run() {
          db.prepare(sql).run(...args);
          return { success: true };
        },
        async all() {
          return { results: db.prepare(sql).all(...args) };
        },
        async first() {
          return db.prepare(sql).get(...args) ?? null;
        },
      };
      return stmt;
    },
  };
  return d1;
}

const worker = (await import("../cloudflare-worker.js?conv")).default;
const good = {
  e: "cta_click",
  l: "es",
  c: "search",
  p: "/es/servicios/ingles-para-ejecutivos/",
  w: "hero",
};

async function send(env, body, headers = {}) {
  return worker.fetch(
    new Request("https://plain-mode-42c4.example.workers.dev/event", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        Origin: "https://www.nyenglishteacher.com",
        "CF-Connecting-IP": "203.0.113.20",
        "User-Agent": "Mozilla/5.0 Chrome/130",
        ...headers,
      },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    env,
  );
}
const rows = (env) => {
  try {
    return env.DB.raw.prepare("SELECT * FROM conversion_events ORDER BY event").all();
  } catch {
    return [];
  }
};
const env = () => ({ DB: fakeD1(), TIMEZONE: "America/Mexico_City" });

test("a valid event is counted once, and the same event again raises the count instead of adding a row", async () => {
  const e = env();
  assert.equal((await send(e, good)).status, 204);
  await send(e, good);
  const r = rows(e);
  assert.equal(r.length, 1);
  assert.equal(r[0].count, 2);
  assert.deepEqual(
    {
      event: r[0].event,
      lang: r[0].lang,
      channel: r[0].channel,
      path: r[0].path,
      place: r[0].place,
    },
    {
      event: "cta_click",
      lang: "es",
      channel: "search",
      path: "/es/servicios/ingles-para-ejecutivos/",
      place: "hero",
    },
  );
  assert.equal(r[0].day, dayIn("America/Mexico_City"));
});

test("the table has no column that could hold anything about a person", async () => {
  const e = env();
  await send(e, good);
  const cols = e.DB.raw
    .prepare("PRAGMA table_info(conversion_events)")
    .all()
    .map((c) => c.name);
  assert.deepEqual(cols, ["day", "event", "lang", "channel", "path", "place", "count"]);
});

test("anything off the fixed lists is dropped, still with 204 and no error", async () => {
  const e = env();
  const bad = [
    { ...good, e: "purchase" },
    { ...good, l: "fr" },
    { ...good, c: "newsletter" },
    { ...good, w: "sidebar" },
    { ...good, p: "/es/servicios/?email=ana@empresa.com" },
    { ...good, p: "/en/book/" }, // language and path disagree
    { ...good, p: "https://evil.example/es/" },
    { ...good, p: "/es/Ana-Torres/" }, // capitals: not a path this site has
    [good],
    "not json",
    "",
    JSON.stringify({ ...good, note: "x".repeat(500) }), // over the size cap
  ];
  for (const b of bad) assert.equal((await send(e, b)).status, 204);
  assert.equal(rows(e).length, 0);
});

test("extra fields in the body are ignored, never stored", async () => {
  const e = env();
  await send(e, { ...good, name: "Ana Torres", email: "ana@empresa.com" });
  const r = rows(e);
  assert.equal(r.length, 1);
  assert.ok(!JSON.stringify(r).includes("Ana"));
});

test("automated clients are not counted", async () => {
  const e = env();
  for (const ua of ["Googlebot/2.1", "AhrefsBot", "HeadlessChrome", "curl/8.4", ""])
    await send(e, good, { "User-Agent": ua });
  // An empty user agent is not on the bot list; everything else above is.
  assert.equal(
    rows(e).reduce((n, r) => n + r.count, 0),
    1,
  );
});

test("one address cannot inflate the numbers: the 121st event in an hour is dropped", async () => {
  const e = env();
  // Its own address: a refused one is remembered for the rest of the hour.
  for (let i = 0; i < 125; i++) await send(e, good, { "CF-Connecting-IP": "203.0.113.99" });
  assert.equal(rows(e)[0].count, 120);
});

test("with no database bound the route still answers 204 and stores nothing", async () => {
  assert.equal((await send({ TIMEZONE: "America/Mexico_City" }, good)).status, 204);
});

test("place defaults to 'page'; every listed event is accepted", () => {
  assert.equal(
    parseEvent(JSON.stringify({ e: "booking_view", l: "en", c: "direct", p: "/en/book/" })).place,
    "page",
  );
  for (const e of EVENTS)
    assert.ok(parseEvent(JSON.stringify({ e, l: "en", c: "direct", p: "/en/book/" })), e);
});

test("the day is the business's calendar day, not UTC", () => {
  // 03:30 UTC on the 22nd is still the 21st in Mexico City (UTC-6).
  assert.equal(dayIn("America/Mexico_City", new Date("2026-12-22T03:30:00Z")), "2026-12-21");
});

test("only the live site counts: a local build, another site or no origin adds nothing", async () => {
  const e = env();
  for (const Origin of [
    "http://localhost:4321",
    "https://example.com",
    "https://nyenglishteacher.com.example.com",
    "",
  ])
    await send(e, good, { Origin });
  assert.equal(rows(e).length, 0);
  await send(e, good, { Origin: "https://nyenglishteacher.com" });
  assert.equal(rows(e).length, 1);
});

test("the longest page addresses on the site are accepted", () => {
  const p = "/es/blog/por-que-fracasa-la-capacitacion-de-ingles-corporativo-en-mexico/";
  assert.equal(parseEvent(JSON.stringify({ e: "cta_click", l: "es", c: "search", p }))?.path, p);
});

test("the off switch stops counting and leaves the rest of the Worker working", async () => {
  const e = { ...env(), CONVERSION_TRACKING: "off" };
  assert.equal((await send(e, good)).status, 204);
  assert.equal(rows(e).length, 0);
  const health = await worker.fetch(new Request("https://plain-mode-42c4.example.workers.dev/"), e);
  assert.equal(health.status, 200);
});

test("a guide request is its own event; nothing on the site can claim a corporate inquiry", () => {
  const make = (e) =>
    parseEvent(JSON.stringify({ e, l: "en", c: "direct", p: "/en/for-hr-managers/" }));
  assert.ok(make("corporate_guide"));
  assert.equal(make("corporate_inquiry"), null);
});

test("a broken database never surfaces: the answer is still 204", async () => {
  const DB = {
    prepare() {
      throw new Error("D1 down");
    },
    batch() {
      throw new Error("D1 down");
    },
  };
  assert.equal((await send({ DB, TIMEZONE: "America/Mexico_City" }, good)).status, 204);
});

// Last on purpose: reaching the ceiling quiets this module for ten minutes.
test("everyone together is capped for the day, and past the cap the database is left alone", async () => {
  const e = env();
  await send(e, good, { "CF-Connecting-IP": "198.51.100.1" });
  e.DB.raw.prepare("UPDATE conversion_totals SET count = 2999").run();
  await send(e, good, { "CF-Connecting-IP": "198.51.100.2" });
  await send(e, good, { "CF-Connecting-IP": "198.51.100.3" });
  assert.equal(rows(e)[0].count, 2);
  let calls = 0;
  const prepare = e.DB.prepare;
  e.DB.prepare = (sql) => (calls++, prepare(sql));
  for (let i = 4; i < 30; i++) await send(e, good, { "CF-Connecting-IP": `198.51.100.${i}` });
  assert.equal(calls, 0);
});
