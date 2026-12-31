/**
 * The one way this site sends email.
 *
 * Why this exists (2026-12-30): the Resend client does not throw when Resend
 * refuses a message. It resolves with { data: null, error }. The handlers only
 * had .catch(), so a revoked key or a used-up daily quota produced no log line,
 * and the guide download recorded the refused email as delivered. Resend does
 * not retry a refused message either, so nobody would have known.
 *
 * sendEmail() never throws. It returns true only when Resend accepted the
 * message, and reports anything else to Sentry, which emails Robert.
 *
 * Callers MUST await it before responding: Vercel can stop a function as soon
 * as the response is sent, which cuts off an email still in flight.
 */

import { randomUUID } from "node:crypto";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const SEND_TIMEOUT_MS = 10_000;
const REPORT_TIMEOUT_MS = 3_000;

export interface EmailMessage {
  /** Which email this is, for the alert. Never put visitor data here. */
  kind: string;
  /** Database id of the lead or message, so a failed email can be followed up. */
  recordId?: string;
  from: string;
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

function withTimeout<T>(work: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`No answer after ${ms / 1000} seconds`)), ms);
  });
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer));
}

/** Error text can quote the recipient, and visitor addresses do not belong in Sentry. */
function withoutAddresses(text: string): string {
  return text.replace(/[^\s@<>"'`]+@[^\s@<>"'`]+/g, "[address]").slice(0, 300);
}

/**
 * Report a delivery problem to Sentry. Production only.
 *
 * It goes to Sentry and not by email because the email service is what failed.
 * The date is part of the fingerprint: Sentry emails about NEW issues, so one
 * endless issue would alert once and then stay silent through a later outage.
 */
export async function reportEmailProblem(
  kind: string,
  reason: string,
  recordId?: string,
): Promise<void> {
  const safeReason = withoutAddresses(reason);
  console.error(`Email not sent (${kind}, record ${recordId ?? "none"}): ${safeReason}`);

  const dsn = process.env.SENTRY_DSN;
  if (!dsn || process.env.VERCEL_ENV !== "production") return;

  try {
    const { protocol, host, pathname, username } = new URL(dsn);
    const eventId = randomUUID().replace(/-/g, "");
    const now = new Date().toISOString();
    const event = {
      event_id: eventId,
      timestamp: now,
      platform: "node",
      level: "fatal",
      environment: "production",
      logger: "website-email",
      message: { formatted: `Website email not sent: ${kind}` },
      fingerprint: ["website-email-not-sent", kind, now.slice(0, 10)],
      tags: { email_kind: kind },
      extra: { reason: safeReason, record_id: recordId ?? null },
    };
    const envelope = [{ event_id: eventId, sent_at: now }, { type: "event" }, event]
      .map((part) => JSON.stringify(part))
      .join("\n");

    const response = await fetch(`${protocol}//${host}/api${pathname}/envelope/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-sentry-envelope",
        "X-Sentry-Auth": `Sentry sentry_version=7, sentry_client=ny-eng-email/1.0, sentry_key=${username}`,
      },
      body: envelope,
      signal: AbortSignal.timeout(REPORT_TIMEOUT_MS),
    });
    if (!response.ok) console.error(`Sentry refused the email alert: ${response.status}`);
  } catch (err) {
    console.error("Could not report the email problem to Sentry:", err);
  }
}

/** Returns true only when Resend accepted the message. Never throws. */
export async function sendEmail(message: EmailMessage): Promise<boolean> {
  const { kind, recordId, ...email } = message;
  let reason: string;

  try {
    if (!resend) {
      reason = "RESEND_API_KEY is not set";
    } else {
      const { data, error } = await withTimeout(resend.emails.send(email), SEND_TIMEOUT_MS);
      if (data?.id && !error) return true;
      reason = error ? `${error.name}: ${error.message}` : "Resend returned no message id";
    }
  } catch (err) {
    reason = err instanceof Error ? err.message : String(err);
  }

  await reportEmailProblem(kind, reason, recordId);
  return false;
}
