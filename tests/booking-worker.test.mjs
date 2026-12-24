/**
 * NY English booking Worker (plain-mode-42c4) against an in-memory Google
 * Calendar. Nothing here touches the real calendar.
 *
 *   npm test          (Node's built-in runner — no extra dependencies)
 *
 * Added 2026-10-05 with the WhatsApp booking path: cushlabs-whatsapp calls
 * /book over a service binding (hostname "booking"), email becomes optional for
 * that caller only, and /book re-checks the slot live.
 *
 * Fixed clock: Monday 5 Oct 2026, 9:00 AM Mexico City (15:00 UTC).
 */
import { test, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";

const NOW = new Date("2026-10-05T15:00:00Z");

function fakeD1() {
  const db = new DatabaseSync(":memory:");
  return {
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
}

let busy;
let inserted;
let stored; // events the fake calendar holds, by id
let loseReply; // true: the next event is created but the answer never arrives
let unreadable; // 404 or 410: Google will not show any event, though it may still refuse the id
let missCollisions; // true: Google accepts a second event with an id already in use
let realFetch;
let worker;
let n = 0;

beforeEach(async () => {
  mock.timers.enable({ apis: ["Date"], now: NOW });
  busy = [];
  inserted = [];
  stored = new Map();
  loseReply = false;
  unreadable = 0;
  missCollisions = false;
  realFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input);
    const reply = (body) => new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
    if (url.startsWith("https://oauth2.googleapis.com/token")) return reply({ access_token: "t", expires_in: 3600 });
    if (url.includes("/freeBusy")) return reply({ calendars: { "personal@test": { busy }, "work@test": { busy: [] } } });
    if (/\/events\/[^/?]+$/.test(url)) {
      if (unreadable) return new Response("{}", { status: unreadable });
      const found = stored.get(url.split("/").pop());
      return found ? reply(found) : new Response("{}", { status: 404 });
    }
    if (url.includes("/events")) {
      const ev = JSON.parse(String(init.body));
      // Google refuses a second event with the same id, cancelled or not.
      if (ev.id && !/^[a-v0-9]{5,1024}$/.test(ev.id)) return new Response("{}", { status: 400 });
      if (ev.id && stored.has(ev.id) && !missCollisions) return new Response("{}", { status: 409 });
      inserted.push(ev);
      busy.push({
        start: new Date(`${ev.start.dateTime}-06:00`).toISOString(),
        end: new Date(`${ev.end.dateTime}-06:00`).toISOString(),
      });
      const made = {
        id: ev.id || `evt-${inserted.length}`,
        status: "confirmed",
        created: new Date().toISOString(),
        hangoutLink: "https://meet.google.com/x",
        start: { dateTime: `${ev.start.dateTime}-06:00` },
      };
      stored.set(made.id, made);
      if (loseReply) {
        loseReply = false;
        throw new Error("connection lost after Google created the event");
      }
      return reply(made);
    }
    throw new Error(`unexpected fetch in test: ${url}`);
  };
  // Fresh module per test: token and slot caches live in module scope.
  worker = (await import(`../cloudflare-worker.js?t=${n++}`)).default;
});

afterEach(() => {
  globalThis.fetch = realFetch;
  mock.timers.reset();
});

const env = () => ({
  DB: fakeD1(),
  GOOGLE_CLIENT_ID: "id",
  GOOGLE_CLIENT_SECRET: "s",
  GOOGLE_REFRESH_TOKEN: "r",
  GOOGLE_CALENDAR_ID: "work@test",
  PERSONAL_CALENDAR_ID: "personal@test",
  TIMEZONE: "America/Mexico_City",
});

async function book(e, body, { internal = false } = {}) {
  const host = internal ? "https://booking" : "https://plain-mode-42c4.example.workers.dev";
  const res = await worker.fetch(
    new Request(`${host}/book?lang=es`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.9" },
      body: JSON.stringify({ name: "Ana López", date: "2026-10-06", time: "10:00", ...body }),
    }),
    e,
  );
  return { status: res.status, data: await res.json() };
}

test("WhatsApp booking without an email: event has no attendee, says WhatsApp, keeps the phone", async () => {
  const e = env();
  const { status, data } = await book(e, { phone: "5213312345678", whatsappOptIn: true }, { internal: true });
  assert.equal(status, 200, JSON.stringify(data));
  assert.deepEqual(inserted[0].attendees, []);
  assert.match(inserted[0].description, /Reservado por WhatsApp/);
  assert.match(inserted[0].description, /Teléfono: 5213312345678/);
  assert.doesNotMatch(inserted[0].description, /Email:/);
  const row = await e.DB.prepare("SELECT email, phone, wa_opt_in FROM bookings").first();
  assert.deepEqual({ ...row }, { email: "", phone: "5213312345678", wa_opt_in: 1 });
});

test("WhatsApp booking with an email still sends the Google invite", async () => {
  await book(env(), { email: "ana@example.com", phone: "5213312345678" }, { internal: true });
  assert.deepEqual(inserted[0].attendees, [{ email: "ana@example.com" }]);
});

test("the public web form still requires an email", async () => {
  const { status } = await book(env(), { phone: "5213312345678" });
  assert.equal(status, 500); // createBooking throws missing_fields, as before
  assert.equal(inserted.length, 0);
});

test("a slot someone else took is refused with slot_taken and nothing is created", async () => {
  busy.push({ start: "2026-10-06T16:00:00.000Z", end: "2026-10-06T16:30:00.000Z" }); // 10:00 CDMX
  const { status, data } = await book(env(), { email: "ana@example.com" });
  assert.equal(status, 409);
  assert.equal(data.code, "slot_taken");
  assert.equal(inserted.length, 0);
});

test("two bookings for the same slot: the second is refused", async () => {
  const e = env();
  assert.equal((await book(e, { phone: "5213300000001" }, { internal: true })).status, 200);
  assert.equal((await book(e, { phone: "5213300000002" }, { internal: true })).status, 409);
  assert.equal(inserted.length, 1);
});

test("WhatsApp bookings are rate-limited per phone, not as one shared caller", async () => {
  const e = env();
  const times = ["09:00", "10:00", "11:00", "12:00", "13:00", "16:00"];
  const statuses = [];
  for (const time of times) statuses.push((await book(e, { phone: "5213311111111", time }, { internal: true })).status);
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]); // RATE_LIMIT_MAX default 5
  // A different person is not blocked by the first one's limit.
  assert.equal((await book(e, { phone: "5213322222222", time: "17:00" }, { internal: true })).status, 200);
});

/* ---------- retrying a web booking (2026-12-21) ---------- */
const REF = "0123456789abcdef0123456789abcdef";
const web = { email: "ana@example.com", ref: REF };
const count = async (e) => (await e.DB.prepare("SELECT COUNT(*) AS n FROM bookings").first()).n;

test("same reference sent twice: one appointment, and the second answer is the first booking", async () => {
  const e = env();
  const a = await book(e, web);
  const b = await book(e, web);
  assert.deepEqual([a.status, b.status], [200, 200]);
  assert.equal(inserted.length, 1);
  assert.equal(b.data.existing, true);
  assert.equal(b.data.eventId, a.data.eventId);
  assert.deepEqual([b.data.date, b.data.time], ["2026-10-06", "10:00"]);
  assert.equal(await count(e), 1);
});

test("two requests at the same moment with one reference create one appointment and one reminder", async () => {
  const e = env();
  const both = await Promise.all([book(e, web), book(e, web)]);
  assert.deepEqual(both.map((r) => r.status), [200, 200]);
  assert.equal(inserted.length, 1);
  assert.equal(await count(e), 1);
});

test("booked but the reply was lost: the retry confirms it and writes the missing reminder record", async () => {
  const e = env();
  await book(e, { email: "other@example.com", time: "12:00" }); // the table exists, as in production
  loseReply = true;
  assert.equal((await book(e, web)).status, 500);
  mock.timers.tick(90000);
  const { status, data } = await book(e, web);
  assert.equal(status, 200);
  assert.equal(data.existing, true);
  assert.equal(inserted.length, 2);
  assert.equal(await count(e), 2);
});

test("reply lost, then the visitor picks another time: they are shown the booking they have", async () => {
  const e = env();
  loseReply = true;
  await book(e, web);
  const { data } = await book(e, { ...web, time: "11:00" });
  assert.equal(data.existing, true);
  assert.equal(data.time, "10:00");
  assert.equal(inserted.length, 1);
});

test("a different visitor on a taken time is still refused, reference or not", async () => {
  const e = env();
  await book(e, web);
  const { status, data } = await book(e, { email: "b@example.com", ref: "f".repeat(32) });
  assert.equal(status, 409);
  assert.equal(data.code, "slot_taken");
});

test("a cancelled appointment does not block booking again with the same reference", async () => {
  const e = env();
  const { data } = await book(e, web);
  stored.get(data.eventId).status = "cancelled";
  busy = [];
  const again = await book(e, web);
  assert.equal(again.status, 200);
  assert.equal(again.data.existing, undefined);
  assert.equal(inserted.length, 2);
});

// A refused id with no readable event does not show that the visitor cancelled.
for (const status of [404, 410]) {
  test(`Google refuses the reference but answers ${status} for its event: nothing more is booked`, async () => {
    const e = env();
    loseReply = true;
    await book(e, web);
    unreadable = status;
    const { status: code, data } = await book(e, { ...web, time: "11:00" });
    assert.equal(code, 503);
    assert.equal(data.code, "booking_uncertain");
    assert.equal(inserted.length, 1);
    // Once Google shows the event again, the visitor is given that appointment.
    unreadable = 0;
    const later = await book(e, { ...web, time: "11:00" });
    assert.equal(later.data.existing, true);
    assert.equal(later.data.time, "10:00");
    assert.equal(inserted.length, 1);
  });
}

test("cancelled, booked again, reply lost: the next attempt finds the second booking", async () => {
  const e = env();
  const first = await book(e, web);
  stored.get(first.data.eventId).status = "cancelled";
  busy = [];
  loseReply = true;
  assert.equal((await book(e, web)).status, 500);
  const { data } = await book(e, { ...web, time: "11:00" });
  assert.equal(data.existing, true);
  assert.equal(data.time, "10:00");
  assert.equal(inserted.length, 2);
});

test("two requests at the same moment after a cancellation create one new appointment", async () => {
  const e = env();
  const first = await book(e, web);
  stored.get(first.data.eventId).status = "cancelled";
  busy = [];
  const both = await Promise.all([book(e, web), book(e, web)]);
  assert.deepEqual(both.map((r) => r.status), [200, 200]);
  assert.equal(inserted.length, 2);
});

test("a later retry does not depend on Google noticing the repeated id", async () => {
  const e = env();
  missCollisions = true;
  loseReply = true;
  await book(e, web);
  const { data } = await book(e, { ...web, time: "11:00" });
  assert.equal(data.existing, true);
  assert.equal(inserted.length, 1);
});

test("a malformed or missing reference is ignored and the booking goes through", async () => {
  for (const ref of [undefined, "", "abc", "../../x", 5]) {
    const { status } = await book(env(), { email: "ana@example.com", ref });
    assert.equal(status, 200);
    assert.equal(inserted.at(-1).id, undefined);
    busy = [];
  }
});
