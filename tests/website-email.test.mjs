/**
 * The website's emails and contact form, run through the real handlers.
 *
 *   npm test
 *
 * Every outside service is reached through fetch, so the tests replace fetch
 * and nothing leaves this machine. Added 2026-12-30, when quiz emails were not
 * awaited and a message Resend refused was recorded as delivered.
 */
import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { register } from "tsx/esm/api";

Object.assign(process.env, {
  POSTGRES_URL: "postgresql://user:password@db.example.test/main",
  RESEND_API_KEY: "test-only",
  RESEND_FROM_EMAIL: "NY English Teacher <noreply@example.test>",
  NOTIFICATION_EMAIL: "robert@example.test",
  SENTRY_DSN: "https://publickey@sentry.example.test/42",
  VERCEL_ENV: "production",
});
delete process.env.ANTHROPIC_API_KEY;

let state;
beforeEach(() => {
  state = {
    emails: [],
    alerts: [],
    queries: [],
    resend: "ok",
    emailDelay: 0,
    dbDown: false,
    existing: [],
    sentToday: 0,
  };
});

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

/** Answers a query in the shape the Neon driver expects. */
function database({ query, params }) {
  state.queries.push({ query, params });
  if (state.dbDown) return json({ message: "database is down" }, 500);
  let rows = [];
  if (/rate_limit_hits/.test(query)) rows = [{ allowed: "t" }];
  else if (/SELECT id, notified_at/.test(query)) rows = state.existing;
  else if (/AS sent/.test(query)) rows = [{ sent: String(state.sentToday) }];
  else if (/INSERT INTO/.test(query)) rows = [{ id: "row-1" }];
  const names = Object.keys(rows[0] ?? {});
  const types = { allowed: 16, sent: 23 };
  return json({
    command: "SELECT",
    rowCount: rows.length,
    rowAsArray: true,
    fields: names.map((name) => ({ name, dataTypeID: types[name] ?? 25 })),
    rows: rows.map((r) => names.map((n) => r[n])),
  });
}

globalThis.fetch = async (input, options = {}) => {
  const url = String(input?.url ?? input);
  if (url.includes("sentry.example.test")) {
    state.alerts.push({ url, event: JSON.parse(options.body.split("\n")[2]) });
    return json({});
  }
  if (url.includes("api.resend.com")) {
    await new Promise((r) => setTimeout(r, state.emailDelay));
    state.emails.push(JSON.parse(options.body));
    if (state.resend === "quota") {
      return json(
        { statusCode: 429, name: "daily_quota_exceeded", message: "Limit for ana@empresa.com.mx" },
        429,
      );
    }
    if (state.resend === "offline") throw new TypeError("fetch failed");
    return json({ id: "email-1" });
  }
  if (url.includes("example.test")) return database(JSON.parse(options.body));
  throw new Error(`Unexpected request to ${url}`);
};

const unregister = register();
const { default: contact } = await import("../api/contact/submit.ts");
const { default: quiz } = await import("../api/quiz/submit.ts");
const { default: guide } = await import("../api/corporate-guide/download.ts");
await unregister();

/** Runs a handler. `emailsAtResponse` is what had been sent when it answered. */
async function call(handler, body, headers = { accept: "application/json" }, method = "POST") {
  const out = { status: 200, headers: {} };
  const answer = (value) => {
    out.body = value;
    out.emailsAtResponse = state.emails.length;
    return res;
  };
  const res = {
    setHeader: (k, v) => ((out.headers[k] = v), res),
    status: (s) => ((out.status = s), res),
    json: answer,
    send: answer,
    end: () => answer(),
    redirect: (s, location) => {
      out.status = s;
      out.location = location;
      return answer();
    },
  };
  await handler({ method, headers, body }, res);
  return out;
}

const message = {
  name: "Ana López",
  email: "ana@empresa.com.mx",
  phone: "+52 33 0000 0000",
  message: "Hola Robert,\n\nQuiero información <b>corporativa</b>.",
  language: "es",
  _gotcha: "",
};
const quizBody = {
  name: "Ana",
  email: "ana@empresa.com.mx",
  answers: { q1: 2 },
  language: "es",
  quizType: "executives",
  totalScore: 72,
};
const ran = (pattern) => state.queries.filter((q) => pattern.test(q.query));

test("contact: saves the message, emails Robert and lets him reply to the visitor", async () => {
  const out = await call(contact, message);
  assert.equal(out.status, 200);
  assert.equal(ran(/INSERT INTO contact_messages/).length, 1);
  assert.equal(ran(/SET notified_at/).length, 1);
  assert.equal(state.emails.length, 1);
  const [email] = state.emails;
  assert.equal(email.to, "robert@example.test");
  assert.equal(email.reply_to, "ana@empresa.com.mx");
  assert.match(email.html, /Hola Robert,\n\nQuiero/);
  assert.match(email.html, /&lt;b&gt;corporativa/);
  assert.equal(state.alerts.length, 0);
});

test("contact: a refused email still succeeds for the visitor and alerts Robert", async () => {
  state.resend = "quota";
  const out = await call(contact, message);
  assert.equal(out.status, 200);
  assert.equal(ran(/SET notified_at/).length, 0);
  assert.equal(state.alerts.length, 1);
  const { url, event } = state.alerts[0];
  assert.equal(url, "https://sentry.example.test/api/42/envelope/");
  assert.match(event.extra.reason, /daily_quota_exceeded/);
  assert.equal(event.extra.record_id, "row-1");
  assert.doesNotMatch(JSON.stringify(event), /empresa|Ana|corporativa/);
});

test("contact: with the database down the email still goes out", async () => {
  state.dbDown = true;
  const out = await call(contact, message);
  assert.equal(out.status, 200);
  assert.equal(state.emails.length, 1);
});

test("contact: the visitor is told only when the message was neither saved nor sent", async () => {
  state.dbDown = true;
  state.resend = "offline";
  const out = await call(contact, message);
  assert.equal(out.status, 502);
  assert.equal(out.body.success, false);
});

test("contact: a second press does not send twice, but does retry a failed email", async () => {
  state.existing = [{ id: "row-1", notified_at: "2026-12-30 10:00:00+00" }];
  await call(contact, message);
  assert.equal(state.emails.length, 0);

  state.existing = [{ id: "row-1", notified_at: null }];
  await call(contact, message);
  assert.equal(state.emails.length, 1);
  assert.equal(ran(/INSERT INTO contact_messages/).length, 0);
});

test("contact: past the daily limit messages are saved, not emailed, and Robert is alerted", async () => {
  state.sentToday = 40;
  const out = await call(contact, message);
  assert.equal(out.status, 200);
  assert.equal(ran(/INSERT INTO contact_messages/).length, 1);
  assert.equal(state.emails.length, 0);
  assert.equal(state.alerts.length, 1);
});

test("contact: bots are ignored, link spam is flagged, bad input is refused", async () => {
  assert.equal((await call(contact, { ...message, _gotcha: "x" })).status, 200);
  assert.equal(ran(/contact_messages/).length, 0);

  await call(contact, { ...message, message: "http://a.co http://b.co http://c.co buy now" });
  assert.match(state.emails[0].subject, /^\[Possible spam\]/);

  for (const bad of [
    { ...message, email: "a@b.com, c@d.com" },
    { ...message, message: "short" },
    { ...message, name: "" },
    undefined,
  ]) {
    assert.equal((await call(contact, bad)).status, 400);
  }
  assert.equal((await call(contact, null, {}, "GET")).status, 405);
});

test("contact: works without JavaScript", async () => {
  const out = await call(contact, message, { accept: "text/html" });
  assert.equal(out.status, 303);
  assert.equal(out.location, "/es/thank-you/");
});

test("quiz: both emails are finished before the visitor gets an answer", async () => {
  state.emailDelay = 50;
  const out = await call(quiz, quizBody);
  assert.equal(out.status, 200);
  assert.equal(out.emailsAtResponse, 2);
  assert.deepEqual(state.emails.map((e) => e.to).sort(), [
    "ana@empresa.com.mx",
    "robert@example.test",
  ]);
});

test("quiz: refused emails raise alerts and do not fail the quiz", async () => {
  state.resend = "quota";
  const out = await call(quiz, quizBody);
  assert.equal(out.status, 200);
  assert.equal(state.alerts.length, 2);
});

test("guide: delivered_at is recorded only when Resend accepted the email", async () => {
  const lead = {
    name: "Ana López",
    email: "ana@empresa.com.mx",
    company: "Empresa",
    language: "en",
  };
  await call(guide, lead);
  assert.equal(state.emails.length, 2);
  assert.equal(ran(/SET delivered_at/).length, 1);

  state.queries = [];
  state.resend = "quota";
  const out = await call(guide, lead);
  assert.equal(out.status, 200);
  assert.equal(ran(/SET delivered_at/).length, 0);
  assert.equal(state.alerts.length, 2);
});

test("alerts are sent from production only", async () => {
  state.resend = "quota";
  process.env.VERCEL_ENV = "preview";
  try {
    await call(contact, message);
  } finally {
    process.env.VERCEL_ENV = "production";
  }
  assert.equal(state.alerts.length, 0);
});
