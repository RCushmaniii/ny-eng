/**
 * What a quiz taker is told about their score: labels, results email and the
 * instructions for the AI paragraph. One file, so the web report
 * (src/components/QuizReport.tsx), the email and the AI cannot disagree.
 *
 * The quizzes are SELF-ASSESSMENTS. The score comes from answers the visitor
 * picks, so nothing here may claim to know how they really speak, what other
 * people think of them, or what it costs them. tests/quiz-copy.test.mjs
 * enforces this.
 *
 * The tier keys ("Executive Presence" and so on) are stored in the database.
 * They are internal names and are never shown to a visitor.
 */

export type QuizLang = "en" | "es";

export const SELF_ASSESSMENT_NOTE: Record<QuizLang, string> = {
  en: "Your results reflect the answers you selected. They can help you choose what to practice. They are not a formal evaluation of your spoken English.",
  es: "Tus resultados se basan en las respuestas que seleccionaste. Te pueden ayudar a elegir qué practicar. No son una evaluación formal de tu inglés hablado.",
};

export const TIER_COPY: Record<string, Record<QuizLang, { name: string; text: string }>> = {
  "Executive Presence": {
    en: {
      name: "Strong communication foundation",
      text: "Your answers suggest a strong foundation for professional communication. You can now focus on clarity, precision and responding under pressure.",
    },
    es: {
      name: "Comunicación sólida",
      text: "Tus respuestas indican que tienes una buena base para comunicarte en situaciones profesionales. Ahora puedes concentrarte en tu claridad, tu precisión y tu forma de responder bajo presión.",
    },
  },
  "Passive Proficiency": {
    en: {
      name: "Growing communication confidence",
      text: "You already have useful communication skills. Focused practice can help you express your ideas more clearly and respond with more confidence in demanding situations.",
    },
    es: {
      name: "En camino a una comunicación más segura",
      text: "Ya cuentas con habilidades que puedes aprovechar. La práctica enfocada te puede ayudar a expresar tus ideas con más claridad y a responder con más confianza en situaciones exigentes.",
    },
  },
  "Credibility Gap": {
    en: {
      name: "A clear place to start",
      text: "Your answers suggest that some professional situations in English are still challenging. Start with the skills you need most at work and practice with situations from your own job.",
    },
    es: {
      name: "Un buen punto de partida",
      text: "Tus respuestas sugieren que algunas situaciones profesionales en inglés todavía son un reto. Empieza por las habilidades que más necesitas en tu trabajo y practica con situaciones de tu día a día.",
    },
  },
};

// Three neutral-to-positive colors. The lowest band is blue, not red: a starting
// point is not an error.
const TIER_COLORS: Record<string, { bg: string; text: string; badge: string }> = {
  "Executive Presence": { bg: "#ecfdf5", text: "#065f46", badge: "#0b7559" },
  "Passive Proficiency": { bg: "#fffbeb", text: "#7a4d00", badge: "#7a4d00" },
  "Credibility Gap": { bg: "#eff4ff", text: "#1749d3", badge: "#1749d3" },
};

export function tierColors(tier: string) {
  return TIER_COLORS[tier] || TIER_COLORS["Credibility Gap"];
}

/** Unknown tiers get the starting-point label, never the raw internal name. */
export function tierLabel(tier: string, lang: string): string {
  return (TIER_COPY[tier] || TIER_COPY["Credibility Gap"])[lang === "es" ? "es" : "en"].name;
}

export function buildAssessmentPrompt(body: Record<string, unknown>, quizLabel: string): string {
  const isSpanish = body.language === "es";
  // These two come from the request, so they are capped before they reach the model.
  const short = (value: unknown) =>
    String(value ?? "")
      .replace(/\s+/g, " ")
      .slice(0, 80);
  return `You are writing for Robert Cushman, an English communication coach for professionals in Latin America. Write a 2-paragraph note to someone who just finished a short self-assessment.

What this is: the person chose multiple-choice answers about their own experience. Nobody has heard them speak. This is a self-assessment, not an evaluation of their English.

Quiz: ${quizLabel}
Result label: ${tierLabel(String(body.scoreTier), isSpanish ? "es" : "en")}
First focus area: ${short(body.primaryGapName || body.primaryGap)}
Second focus area: ${short(body.secondaryGapName || body.secondaryGap)}

Rules:
- Say "your answers suggest" and never state as fact how the person speaks or performs.
- Never say or imply what colleagues, clients or managers think of them.
- Never mention lost deals, promotions, money, careers held back or any other cost.
- Never invent statistics, research, past clients or personal details.
- Never promise a result or a timeline.
- Do not repeat the score.
- Be warm, respectful and specific. These are accomplished professionals.
- Paragraph 1: what they can build on and why the first focus area is a good place to start.
- Paragraph 2: one small exercise they can do this week for each focus area.

${
  isSpanish
    ? "Write in Mexican Professional Spanish (es-MX). Address the reader as tú. Never use vosotros or vocabulary from Spain. Use gender-neutral wording for the reader."
    : "Write in American English."
} Keep it under 150 words. Plain text paragraphs only, with no markdown, no greeting, no signature and no em dashes.`;
}

export function buildQuizTakerEmailHtml(body: Record<string, unknown>): string {
  const totalScore = body.totalScore as number;
  const scoreTier = body.scoreTier as string;
  const name = (body.name as string).split(" ")[0];
  const colors = tierColors(scoreTier);
  const primaryGapName = body.primaryGapName as string;
  const secondaryGapName = body.secondaryGapName as string;
  const primaryGapImpact = body.primaryGapImpact as string;
  const secondaryGapImpact = body.secondaryGapImpact as string;
  const language = body.language as string;
  const isSpanish = language === "es";

  const bookingUrl = isSpanish
    ? "https://www.nyenglishteacher.com/es/reservar/"
    : "https://www.nyenglishteacher.com/en/book/";

  const copy = isSpanish
    ? {
        greeting: `Hola, ${name}:`,
        intro: "Gracias por completar la autoevaluación. Este es un resumen de tus resultados:",
        scoreLabel: "Tu puntaje",
        outOf: "de 100",
        note: SELF_ASSESSMENT_NOTE.es,
        areasTitle: "Tus dos áreas prioritarias",
        priority: "Área",
        ctaTitle: "¿Quieres platicar sobre tus resultados?",
        ctaText:
          "Agenda una llamada gratuita de 30 minutos conmigo. Revisamos tus dos áreas prioritarias y por dónde conviene empezar.",
        ctaButton: "Agendar llamada gratuita",
        footer: "Recibes este correo porque completaste una evaluación en nyenglishteacher.com",
        unsubscribe: "Si no deseas recibir más correos, responde a este mensaje.",
      }
    : {
        greeting: `Hi ${name},`,
        intro: "Thanks for completing the self-assessment. Here's a summary of your results:",
        scoreLabel: "Your score",
        outOf: "out of 100",
        note: SELF_ASSESSMENT_NOTE.en,
        areasTitle: "Your two focus areas",
        priority: "Area",
        ctaTitle: "Want to talk through your results?",
        ctaText:
          "Book a free 30-minute call with me. We'll look at your two focus areas and where to start.",
        ctaButton: "Book a free call",
        footer: "You're receiving this because you completed an assessment on nyenglishteacher.com",
        unsubscribe: "If you'd prefer not to receive future emails, simply reply to let us know.",
      };

  return `<!DOCTYPE html>
<html>
<body style="margin: 0; padding: 0; background: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff;">
    <div style="background: #1749d3; padding: 24px 32px; text-align: center;">
      <img src="https://www.nyenglishteacher.com/images/logos/new-york-english-sq-og.jpg" alt="NY English Teacher" width="60" height="60" style="border-radius: 8px; margin-bottom: 8px;" />
      <h1 style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 600;">NY English Teacher</h1>
    </div>
    <div style="padding: 32px; text-align: center; border-bottom: 1px solid #e2e8f0;">
      <p style="margin: 0 0 16px; color: #475569; font-size: 16px;">${copy.greeting}</p>
      <p style="margin: 0 0 24px; color: #64748b; font-size: 14px; line-height: 1.5;">${copy.intro}</p>
      <div style="display: inline-block; background: ${colors.bg}; border-radius: 16px; padding: 24px 40px;">
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: ${colors.text}; margin-bottom: 4px;">${copy.scoreLabel}</div>
        <div style="font-size: 48px; font-weight: 700; color: ${colors.badge}; line-height: 1;">${totalScore}</div>
        <div style="font-size: 14px; color: ${colors.text}; margin-top: 2px;">${copy.outOf}</div>
        <div style="font-size: 16px; font-weight: 600; color: ${colors.text}; margin-top: 8px;">${tierLabel(scoreTier, language)}</div>
      </div>
      <p style="margin: 20px 0 0; color: #475569; font-size: 14px; line-height: 1.5;">${copy.note}</p>
    </div>
    ${
      primaryGapName
        ? `<div style="padding: 24px 32px;">
      <h2 style="font-size: 18px; color: #0f172a; margin: 0 0 16px;">${copy.areasTitle}</h2>
      <div style="background: #f8fafc; border-left: 4px solid ${colors.badge}; padding: 16px; margin-bottom: 12px; border-radius: 0 8px 8px 0;">
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: ${colors.text}; font-weight: 600; margin-bottom: 4px;">${copy.priority} 1</div>
        <div style="font-size: 16px; font-weight: 600; color: #0f172a; margin-bottom: 6px;">${primaryGapName}</div>
        <div style="font-size: 14px; color: #475569; line-height: 1.5;">${primaryGapImpact || ""}</div>
      </div>
      ${
        secondaryGapName
          ? `<div style="background: #f8fafc; border-left: 4px solid #94a3b8; padding: 16px; border-radius: 0 8px 8px 0;">
        <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: #64748b; font-weight: 600; margin-bottom: 4px;">${copy.priority} 2</div>
        <div style="font-size: 16px; font-weight: 600; color: #0f172a; margin-bottom: 6px;">${secondaryGapName}</div>
        <div style="font-size: 14px; color: #475569; line-height: 1.5;">${secondaryGapImpact || ""}</div>
      </div>`
          : ""
      }
    </div>`
        : ""
    }
    <div style="padding: 24px 32px; text-align: center; background: #f8fafc;">
      <h2 style="font-size: 20px; color: #0f172a; margin: 0 0 8px;">${copy.ctaTitle}</h2>
      <p style="color: #475569; font-size: 14px; line-height: 1.5; margin: 0 0 20px;">${copy.ctaText}</p>
      <a href="${bookingUrl}" style="display: inline-block; background: #1749d3; color: #ffffff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 16px;">${copy.ctaButton}</a>
    </div>
    <div style="padding: 20px 32px; text-align: center; border-top: 1px solid #e2e8f0;">
      <p style="margin: 0 0 4px; color: #94a3b8; font-size: 11px;">${copy.footer}</p>
      <p style="margin: 0; color: #94a3b8; font-size: 11px;">${copy.unsubscribe}</p>
    </div>
  </div>
</body>
</html>`;
}
