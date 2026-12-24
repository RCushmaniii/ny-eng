/**
 * Vercel Serverless Function: Quiz Submit
 *
 * Handles quiz submissions:
 * - Stores results in Neon PostgreSQL (using client-calculated scores)
 * - Sends branded admin notification email
 * - Sends branded quiz taker email with score + CTA
 * - Generates AI personalized assessment via Claude Haiku
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { neon } from "@neondatabase/serverless";
import { Resend } from "resend";
import Anthropic from "@anthropic-ai/sdk";
import { enforceRateLimit, RATE_LIMITS } from "../_lib/rate-limit.js";
import {
  buildAssessmentPrompt,
  buildQuizTakerEmailHtml,
  tierLabel,
  tierColors,
} from "../_lib/quiz-copy.js";
import { cleanText, normalizeEmail, toQuizEmailFields } from "../_lib/sanitize.js";

// Initialize Neon SQL client
const sql = neon(process.env.POSTGRES_URL || "");

// Initialize Resend for email notifications
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Initialize Anthropic for AI assessment
const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

// Allowed origins for CORS
const allowedOrigins = [
  "https://www.nyenglishteacher.com",
  "https://ny-eng.vercel.app",
  "http://localhost:4321",
  "http://localhost:4322",
  "http://localhost:3000",
];

// Quiz type display names
const QUIZ_TYPE_LABELS: Record<string, string> = {
  executives: "Executive Communication",
  "it-services": "IT & Tech Communication",
  "professional-services": "Professional Services Communication",
  "high-stakes": "High-Stakes Presentation",
};

// ============================================================================
// EMAIL TEMPLATES
// ============================================================================

function buildAdminEmailHtml(body: Record<string, unknown>): string {
  const totalScore = body.totalScore as number;
  const scoreTier = body.scoreTier as string;
  const quizType = body.quizType as string;
  const colors = tierColors(scoreTier);
  const quizLabel = QUIZ_TYPE_LABELS[quizType] || quizType;
  const categoryScores = body.categoryScores as Record<string, number> | null;

  let categoryRows = "";
  if (categoryScores && typeof categoryScores === "object") {
    const labels: Record<string, string> = {
      clarity: "Clarity",
      confidence: "Confidence",
      realTime: "Real-Time Fluency",
      negotiation: "Negotiation",
      cultural: "Cultural Fluency",
    };
    categoryRows = Object.entries(categoryScores)
      .map(
        ([key, value]) => `
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; color: #475569;">${labels[key] || key}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0; text-align: center; font-weight: 600;">${value}/100</td>
        </tr>`,
      )
      .join("");
  }

  return `<!DOCTYPE html>
<html>
<body style="margin: 0; padding: 0; background: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff;">
    <div style="background: #2563eb; padding: 24px 32px;">
      <h1 style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 600;">New Quiz Lead</h1>
      <p style="margin: 4px 0 0; color: #bfdbfe; font-size: 14px;">NY English Teacher &mdash; ${quizLabel}</p>
    </div>
    <div style="padding: 24px 32px; text-align: center; border-bottom: 1px solid #e2e8f0;">
      <div style="display: inline-block; background: ${colors.bg}; border-radius: 12px; padding: 16px 32px;">
        <div style="font-size: 36px; font-weight: 700; color: ${colors.badge};">${totalScore}/100</div>
        <div style="font-size: 14px; font-weight: 600; color: ${colors.text}; margin-top: 4px;">${tierLabel(scoreTier, "en")}</div>
      </div>
    </div>
    <div style="padding: 24px 32px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px; width: 120px;">Name</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #0f172a;">${body.name}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Email</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #0f172a;">
            <a href="mailto:${body.email}" style="color: #2563eb;">${body.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Company</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${body.company || "&mdash;"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Phone</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${body.phone || "&mdash;"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Quiz</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${quizLabel}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">Language</td>
          <td style="padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${body.language === "es" ? "Spanish" : "English"}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; color: #64748b; font-size: 13px;">First focus area</td>
          <td style="padding: 10px 12px; color: #0f172a;">${body.primaryGapName || body.primaryGap || "&mdash;"}</td>
        </tr>
      </table>
    </div>
    ${
      categoryRows
        ? `<div style="padding: 0 32px 24px;">
      <h3 style="font-size: 14px; color: #64748b; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.5px;">Category Breakdown</h3>
      <table style="width: 100%; border-collapse: collapse;">${categoryRows}</table>
    </div>`
        : ""
    }
    <div style="padding: 16px 32px; background: #f8fafc; text-align: center;">
      <p style="margin: 0; color: #94a3b8; font-size: 12px;">NY English Teacher &mdash; Quiz Lead Notification</p>
    </div>
  </div>
</body>
</html>`;
}

// ============================================================================
// AI ASSESSMENT
// ============================================================================

async function generateAiAssessment(body: Record<string, unknown>): Promise<string | null> {
  if (!anthropic) return null;

  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-4-5-20251001";
  const quizLabel = QUIZ_TYPE_LABELS[body.quizType as string] || (body.quizType as string);

  const prompt = buildAssessmentPrompt(body, quizLabel);

  try {
    const response = await anthropic.messages.create({
      model,
      max_tokens: 400,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    return textBlock ? textBlock.text : null;
  } catch (err) {
    console.error("AI assessment error:", err);
    return null;
  }
}

// ============================================================================
// MAIN HANDLER
// ============================================================================

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  // Determine allowed origin
  const origin = req.headers.origin as string;
  const allowedOrigin = allowedOrigins.includes(origin)
    ? origin
    : "https://www.nyenglishteacher.com";

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  // Only allow POST
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  // Rate limit before any paid work. Every request past this point can spend
  // money: one Anthropic generation and two Resend emails.
  if (await enforceRateLimit(req, res, RATE_LIMITS.quizSubmit)) return;

  try {
    const body = req.body;

    // Validate required fields
    if (!body.name || !body.email || !body.answers || !body.language || !body.quizType) {
      res.status(400).json({
        success: false,
        error: "Missing required fields: name, email, answers, language, quizType",
      });
      return;
    }

    // The address decides who this site sends mail to, and the name goes into
    // a subject line. Until 2026-11-12 neither was checked, so a request could
    // name any recipient (or several) and carry its own markup into the email
    // — see api/_lib/sanitize.ts. Normalise both before anything reads them.
    const email = normalizeEmail(body.email);
    const name = cleanText(body.name, 120);
    if (!email || !name || typeof body.answers !== "object") {
      res.status(400).json({
        success: false,
        error: "Please provide a valid name and email address.",
      });
      return;
    }
    body.email = email;
    body.name = name;
    body.language = body.language === "es" ? "es" : "en";
    body.quizType = cleanText(body.quizType, 60);

    // Use client-provided scores (the client scoring engine is the source of truth)
    // Backwards-compatible: accept totalScore OR score from older client builds
    const totalScore = Number(body.totalScore ?? body.score ?? NaN);
    if (isNaN(totalScore)) {
      res.status(400).json({
        success: false,
        error: "Missing score data: totalScore is required",
      });
      return;
    }
    const rawScore = Number(body.rawScore || totalScore);
    // Derive scoreTier from score if client didn't send it (backwards compat)
    const scoreTier = body.scoreTier
      ? String(body.scoreTier)
      : totalScore >= 70
        ? "Executive Presence"
        : totalScore >= 40
          ? "Passive Proficiency"
          : "Credibility Gap";
    const categoryScores = body.categoryScores || {};
    const primaryGap = String(body.primaryGap || "");
    const secondaryGap = String(body.secondaryGap || "");

    // Build answers array for storage
    const answersArray = Object.entries(body.answers).map(([qId, answerIndex]) => ({
      question_number: parseInt(qId.replace("q", "")),
      answer_index: answerIndex,
    }));

    // ------------------------------------------------------------------
    // Idempotency guard — DO NOT reorder the INSERT and the AI call below.
    //
    // 2026-08-25: one lead submitted the executives quiz three times in
    // ~3.3s intervals. The submit button had no in-flight lock, and this
    // handler used to generate the AI assessment (up to 8s) BEFORE the
    // INSERT — so the button looked dead long enough to invite re-clicks,
    // and each re-click arrived while the first request was still inside
    // the Claude call with no row written yet. Result: 3 DB rows,
    // 3 admin emails, 3 emails to the lead, 3 billed Haiku generations.
    //
    // The fix is two-part and both parts matter:
    //   1. The client now locks the submit button (results.astro, en + es).
    //   2. The INSERT happens FIRST, so a re-click ~100ms later sees the
    //      row and short-circuits here. The AI assessment is generated
    //      afterwards and written back with an UPDATE.
    // Moving AI generation back above the INSERT reopens the whole window.
    const existing = await sql`
      SELECT id, ai_assessment
      FROM quiz_submissions
      WHERE email = ${body.email}
        AND quiz_type = ${body.quizType}
        AND created_at > NOW() - INTERVAL '10 minutes'
      ORDER BY created_at ASC
      LIMIT 1
    `;

    if (existing.length > 0) {
      // Return the original submission. No second row, no second pair of
      // emails, no second AI generation.
      res.status(200).json({
        success: true,
        submission_id: existing[0].id,
        score: totalScore,
        score_tier: scoreTier,
        ai_assessment: existing[0].ai_assessment,
        duplicate: true,
      });
      return;
    }

    // Insert into Neon PostgreSQL (ai_assessment filled in below)
    const rows = await sql`
      INSERT INTO quiz_submissions (
        name, email, company, phone,
        quiz_type, quiz_version, language,
        raw_score, total_score, score_tier,
        category_scores, primary_gap, secondary_gap,
        answers, completion_time_ms, device_type, browser, referrer,
        utm_source, utm_medium, utm_campaign, utm_content, utm_term
      ) VALUES (
        ${body.name}, ${body.email}, ${body.company || null}, ${body.phone || null},
        ${body.quizType}, ${"v1.0"}, ${body.language},
        ${rawScore}, ${totalScore}, ${scoreTier},
        ${JSON.stringify(categoryScores)}, ${primaryGap}, ${secondaryGap},
        ${JSON.stringify(answersArray)}, ${body.completionTime || null}, ${body.deviceType || null}, ${body.browser || null}, ${body.referrer || null},
        ${body.utmSource || null}, ${body.utmMedium || null}, ${body.utmCampaign || null}, ${body.utmContent || null}, ${body.utmTerm || null}
      ) RETURNING id
    `;

    const submissionId = rows[0].id;

    // Generate AI assessment (with timeout so it doesn't block too long),
    // then write it back to the row we just created.
    let aiAssessment: string | null = null;
    try {
      aiAssessment = await Promise.race([
        generateAiAssessment(body),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 8000)),
      ]);
    } catch {
      console.error("AI assessment timed out or failed");
    }

    if (aiAssessment) {
      try {
        await sql`
          UPDATE quiz_submissions
          SET ai_assessment = ${aiAssessment}
          WHERE id = ${submissionId}
        `;
      } catch (err) {
        // A missing assessment must never fail the submission — the lead
        // is already captured and the report renders without it.
        console.error("AI assessment write-back error:", err);
      }
    }

    // Send emails (don't block the response)
    if (resend) {
      const emailPromises: Promise<unknown>[] = [];
      // The templates render from this escaped copy and never from `body`.
      // Subjects are plain text, so they use the cleaned (not escaped) name.
      const emailFields = toQuizEmailFields(body, { email, totalScore, scoreTier });

      // Admin notification email
      if (process.env.NOTIFICATION_EMAIL) {
        emailPromises.push(
          resend.emails
            .send({
              from: process.env.RESEND_FROM_EMAIL || "NY English Quiz <onboarding@resend.dev>",
              to: process.env.NOTIFICATION_EMAIL,
              subject: `New Quiz Lead: ${name} \u2014 ${totalScore}/100, ${tierLabel(scoreTier, "en")}`,
              html: buildAdminEmailHtml(emailFields),
            })
            .catch((err: Error) => console.error("Admin email error:", err)),
        );
      }

      // Quiz taker email
      {
        const isSpanish = body.language === "es";
        emailPromises.push(
          resend.emails
            .send({
              from: process.env.RESEND_FROM_EMAIL || "NY English Teacher <onboarding@resend.dev>",
              to: email,
              subject: isSpanish
                ? `${name}, tu Puntaje de Comunicaci\u00F3n: ${totalScore}/100`
                : `${name}, Your Communication Score: ${totalScore}/100`,
              html: buildQuizTakerEmailHtml(emailFields),
            })
            .catch((err: Error) => console.error("Quiz taker email error:", err)),
        );
      }

      // Fire and forget
      Promise.all(emailPromises).catch(() => {});
    }

    res.status(200).json({
      success: true,
      submission_id: submissionId,
      score: totalScore,
      score_tier: scoreTier,
      ai_assessment: aiAssessment,
    });
  } catch (error) {
    console.error("Function error:", error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Internal server error",
    });
  }
}
