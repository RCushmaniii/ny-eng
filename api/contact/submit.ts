/**
 * Vercel Serverless Function: Contact Form
 *
 * Replaced Formspree on 2026-12-30 (its free plan emails 50 messages a month).
 *
 * Order matters: the message is saved to Neon first and emailed second. The
 * visitor sees an error only when BOTH fail, because only then is the message
 * lost. A saved message whose email failed raises a Sentry alert, and its row
 * keeps notified_at NULL.
 *
 * The page script posts JSON. Without JavaScript the browser posts the form
 * itself, and that visitor is redirected to the thank-you page.
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { neon } from "@neondatabase/serverless";
import { enforceRateLimit, RATE_LIMITS } from "../_lib/rate-limit.js";
import { cleanMultiline, cleanText, escapeHtml, normalizeEmail } from "../_lib/sanitize.js";
import { reportEmailProblem, sendEmail } from "../_lib/send-email.js";

const sql = neon(process.env.POSTGRES_URL || "");

/**
 * Resend's free plan allows 100 emails a day, shared with the quiz and guide
 * emails. Past this many contact emails in 24 hours, messages are still saved
 * and one alert is raised, but a spam run cannot use up everyone's allowance.
 */
const MAX_CONTACT_EMAILS_PER_DAY = 40;

/** Real inquiries rarely carry several links; link spam does. Flagged, never dropped. */
const SPAM_LINK_COUNT = 3;

interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
  language: "en" | "es";
  suspectedSpam: boolean;
}

function buildEmailHtml(m: ContactMessage): string {
  const row = (label: string, value: string) =>
    `<p style="margin: 0 0 12px;"><strong>${label}:</strong> ${value}</p>`;
  const email = escapeHtml(m.email);
  return `<!DOCTYPE html>
<html>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.5;">
  <h2 style="margin: 0 0 16px;">New message from the website</h2>
  ${row("Name", escapeHtml(m.name))}
  ${row("Email", `<a href="mailto:${email}">${email}</a>`)}
  ${m.phone ? row("Phone", escapeHtml(m.phone)) : ""}
  ${row("Page", m.language === "es" ? "Spanish" : "English")}
  <p style="margin: 0 0 4px;"><strong>Message:</strong></p>
  <p style="margin: 0 0 16px; white-space: pre-wrap;">${escapeHtml(m.message)}</p>
  <p style="margin: 0; color: #64748b; font-size: 13px;">Reply to this email to answer ${escapeHtml(m.name)}.</p>
</body>
</html>`;
}

async function notify(m: ContactMessage, id?: string): Promise<boolean> {
  const to = process.env.NOTIFICATION_EMAIL;
  if (!to) {
    await reportEmailProblem("contact message to Robert", "NOTIFICATION_EMAIL is not set", id);
    return false;
  }
  return sendEmail({
    kind: "contact message to Robert",
    recordId: id,
    from: process.env.RESEND_FROM_EMAIL || "NY English Teacher <noreply@nyenglishteacher.com>",
    to,
    replyTo: m.email,
    subject: `${m.suspectedSpam ? "[Possible spam] " : ""}New website message from ${m.name}`,
    html: buildEmailHtml(m),
  });
}

/** Save, then email. Returns true when the message is safe in at least one place. */
async function deliver(m: ContactMessage): Promise<boolean> {
  let id: string;
  let emailAllowed: boolean;

  try {
    // Someone who presses Send twice gets one row and one email. If the first
    // email failed, the second press tries it again.
    const [existing] = await sql`
      SELECT id, notified_at FROM contact_messages
      WHERE email = ${m.email} AND message = ${m.message}
        AND created_at > NOW() - INTERVAL '10 minutes'
      ORDER BY created_at ASC LIMIT 1
    `;
    if (existing?.notified_at) return true;

    if (existing) {
      id = existing.id;
    } else {
      const [created] = await sql`
        INSERT INTO contact_messages (name, email, phone, message, language, suspected_spam)
        VALUES (${m.name}, ${m.email}, ${m.phone || null}, ${m.message}, ${m.language}, ${m.suspectedSpam})
        RETURNING id
      `;
      id = created.id;
    }
  } catch (err) {
    console.error("Contact message could not be saved:", err);
    return notify(m);
  }

  try {
    const [today] = await sql`
      SELECT count(*)::int AS sent FROM contact_messages
      WHERE notified_at > NOW() - INTERVAL '24 hours'
    `;
    emailAllowed = today.sent < MAX_CONTACT_EMAILS_PER_DAY;
  } catch {
    emailAllowed = true;
  }

  if (!emailAllowed) {
    await reportEmailProblem(
      "contact form daily limit",
      `More than ${MAX_CONTACT_EMAILS_PER_DAY} contact emails in 24 hours. Messages are saved in contact_messages.`,
      id,
    );
    return true;
  }

  if (await notify(m, id)) {
    try {
      await sql`UPDATE contact_messages SET notified_at = NOW() WHERE id = ${id}`;
    } catch (err) {
      console.error("Contact message notified_at update failed:", err);
    }
  }
  return true;
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ success: false, error: "Method not allowed" });
    return;
  }

  if (await enforceRateLimit(req, res, RATE_LIMITS.contactSubmit)) return;

  const body: Record<string, unknown> =
    req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};
  const language = body.language === "es" ? "es" : "en";
  const wantsJson = String(req.headers.accept || "").includes("application/json");

  const succeed = () => {
    if (wantsJson) res.status(200).json({ success: true });
    else res.redirect(303, `/${language}/thank-you/`);
  };
  const fail = (status: number, en: string, es: string) => {
    const text = language === "es" ? es : en;
    if (wantsJson) res.status(status).json({ success: false, error: text });
    else res.status(status).setHeader("Content-Type", "text/plain; charset=utf-8").send(text);
  };

  // Honeypot: people never see this field, so only a bot fills it in.
  if (body._gotcha) return succeed();

  const name = cleanText(body.name, 120);
  const email = normalizeEmail(body.email);
  const message = cleanMultiline(body.message, 10_000);
  if (name.length < 2 || !email || message.length < 10) {
    return fail(
      400,
      "Please go back and check your name, email and message.",
      "Regresa y revisa tu nombre, correo y mensaje.",
    );
  }

  const links = message.match(/https?:\/\/|www\./gi)?.length ?? 0;
  const delivered = await deliver({
    name,
    email,
    phone: cleanText(body.phone, 40),
    message,
    language,
    suspectedSpam: links >= SPAM_LINK_COUNT,
  });

  if (delivered) return succeed();
  return fail(
    502,
    "Your message could not be sent. Please go back and try again.",
    "No pudimos enviar tu mensaje. Regresa e inténtalo de nuevo.",
  );
}
