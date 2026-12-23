import { useState, useEffect } from "react";
import { Calendar, TrendingUp, AlertCircle, Download } from "lucide-react"; // Use lucide-react inside a .tsx file
import { getQuizConfig } from "@data/quiz/configs";
import { calculateQuizScore } from "@data/quiz/scoring";
import type { QuizType, ScoreBreakdown } from "@data/quiz/types";
import "@styles/report.css";

// --- Helper Types & Functions ---

interface LeadData {
  name: string;
  company?: string;
  quizType?: QuizType;
}

interface Answers {
  [key: string]: number;
}

interface EliteInfo {
  title: string;
  items: string[];
}

interface CtaInfo {
  title: string;
  subtext: string;
  buttonText: string;
  footerText: string;
}

interface TierInfo {
  tier: string;
  description: string;
  color: string;
}

// --- Main Component ---

// The score bands are green, gold and red. As text on pale blue they need the darker step.
const TIER_TEXT: Record<string, string> = {
  "#119b76": "#0b7559",
  "#f5a623": "#7a4d00",
  "#c93724": "#9c2716",
};

type Lang = "en" | "es";

const pageLang = (): Lang =>
  typeof window !== "undefined" && window.location.pathname.startsWith("/es/") ? "es" : "en";

const COPY = {
  en: {
    locale: "en-US",
    guest: "Valued Client",
    loading: "Loading Report...",
    title: "Your Communication Confidence Report",
    pdfTitle: "Communication Confidence Report",
    assessment: "Assessment:",
    preparedFor: "Prepared for:",
    generated: "Report Generated:",
    outOf: "out of 100",
    personalized: "Your Personalized Assessment",
    areas: "Your Top Improvement Areas",
    priority: "Priority",
    impact: "Impact:",
    fix: "Fix:",
    bookUrl: "/en/book/",
    tiers: {
      "Executive Presence": {
        name: "Executive Presence",
        text: "You demonstrate strong communication skills in high-stakes situations. Small refinements could help you command even greater influence.",
      },
      "Passive Proficiency": {
        name: "Passive Proficiency",
        text: "You understand almost everything, but you struggle to be heard. Great ideas are landing softer than they should. The good news? This is fixable.",
      },
      "Credibility Gap": {
        name: "Credibility Gap",
        text: "Communication challenges are holding you back more than you realize. Colleagues interpret hesitation as lack of expertise—even when your skills are world-class.",
      },
    },
  },
  es: {
    locale: "es-MX",
    guest: "Invitado",
    loading: "Cargando informe...",
    title: "Tu Informe de Confianza en la Comunicación",
    pdfTitle: "Informe de Confianza en la Comunicación",
    assessment: "Evaluación:",
    preparedFor: "Preparado para:",
    generated: "Fecha del informe:",
    outOf: "de 100",
    personalized: "Tu evaluación personalizada",
    areas: "Tus principales áreas de mejora",
    priority: "Prioridad",
    impact: "Impacto:",
    fix: "Qué hacer:",
    bookUrl: "/es/reservar/",
    tiers: {
      "Executive Presence": {
        name: "Presencia Ejecutiva",
        text: "Te comunicas con solidez en situaciones de alto impacto. Con pequeños ajustes puedes tener todavía más influencia.",
      },
      "Passive Proficiency": {
        name: "Dominio Pasivo",
        text: "Entiendes casi todo, pero te cuesta hacerte escuchar. Tus buenas ideas llegan con menos fuerza de la que deberían. ¿La buena noticia? Esto tiene solución.",
      },
      "Credibility Gap": {
        name: "Brecha de Credibilidad",
        text: "Las dificultades al comunicarte te frenan más de lo que crees. Tus colegas interpretan la duda como falta de experiencia, aunque tu nivel profesional sea excelente.",
      },
    },
  },
} as const;

export default function QuizReport() {
  // --- State ---
  const [isLoading, setIsLoading] = useState(true);
  const [leadData, setLeadData] = useState<LeadData | null>(null);
  const [generatedDate, setGeneratedDate] = useState("");
  const [quizTitle, setQuizTitle] = useState("");
  const [scoreData, setScoreData] = useState<ScoreBreakdown | null>(null);
  const [tierInfo, setTierInfo] = useState<TierInfo | null>(null);
  const [impactInfo, setImpactInfo] = useState<{
    sectionTitle: string;
    title: string;
    text: string;
  } | null>(null);
  const [eliteInfo, setEliteInfo] = useState<EliteInfo | null>(null);
  const [ctaInfo, setCtaInfo] = useState<CtaInfo | null>(null);
  const [aiAssessment, setAiAssessment] = useState<string | null>(null);

  // --- Effect to load data from sessionStorage on mount ---
  useEffect(() => {
    const lang = pageLang();
    const copy = COPY[lang];
    const assessmentsUrl = `/${lang}/assessments/`;
    const answersJson = sessionStorage.getItem("quizAnswers");
    const leadDataJson = sessionStorage.getItem("leadData");

    if (!answersJson) {
      // Fallback redirect if no data
      window.location.href = assessmentsUrl;
      return;
    }

    // Safely parse JSON with error handling to prevent crashes
    let answers: Answers;
    let lead: LeadData;

    try {
      answers = JSON.parse(answersJson);
    } catch (e) {
      console.error("Failed to parse quiz answers:", e);
      // Clear corrupted data and redirect
      sessionStorage.removeItem("quizAnswers");
      window.location.href = assessmentsUrl;
      return;
    }

    try {
      lead = leadDataJson
        ? JSON.parse(leadDataJson)
        : { name: copy.guest };
    } catch (e) {
      console.error("Failed to parse lead data:", e);
      // Use fallback for lead data, don't block the report
      lead = { name: copy.guest };
    }

    // Determine quiz type (fallback to 'it-services' for legacy)
    const quizType = lead.quizType || "it-services";

    // Get proper config
    const config = getQuizConfig(quizType as QuizType, lang);

    // Calculate Score properly using the engine
    const scoreBreakdown = calculateQuizScore(answers, config);

    // Format date
    const date = new Date().toLocaleDateString(copy.locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Store quiz type and config title for display
    lead.quizType = quizType;

    // Determine Tier Info
    const colors = {
      "Executive Presence": "#119b76",
      "Passive Proficiency": "#f5a623",
      "Credibility Gap": "#c93724",
    };
    const currentTierInfo: TierInfo = {
      tier: copy.tiers[scoreBreakdown.scoreTier].name,
      description: copy.tiers[scoreBreakdown.scoreTier].text,
      color: colors[scoreBreakdown.scoreTier],
    };

    // Determine Impact Info based on config + score
    const impact = { sectionTitle: "The Real Cost", title: "", text: "" };
    const { totalScore, scoreTier } = scoreBreakdown;

    if (config.results) {
      if (config.results.impactTitle) {
        impact.sectionTitle = config.results.impactTitle;
      }
      if (config.results.tiers[scoreTier]) {
        const tierResult = config.results.tiers[scoreTier];
        impact.title = tierResult.title;
        impact.text = tierResult.description;
      }
    }

    // Fallback if title is still empty (legacy or not in config)
    if (!impact.title) {
      // Fallback to legacy hardcoded defaults
      if (totalScore < 40) {
        impact.title =
          "Deals are falling through due to communication breakdowns.";
        impact.text =
          "Your team's hesitation and unclear communication are directly costing you contracts. Clients sense the uncertainty and choose competitors who sound more confident—even if they're less qualified.";
      } else if (totalScore < 70) {
        impact.title = "You're leaving money on the table in negotiations.";
        impact.text =
          "Your team can close deals, but they're conceding too quickly on price and scope. The inability to defend value in real-time is costing you 15-20% on every contract.";
      } else {
        impact.title = "You're close—but small gaps are limiting your ceiling.";
        impact.text =
          "Your team communicates well, but elite firms command 30-40% higher rates by mastering the subtle art of executive presence and strategic positioning.";
      }
    }

    // Determine Elite Comparison Info
    let currentEliteInfo: EliteInfo = {
      title: "What Elite Firms Do Differently",
      items: [
        "They answer client questions confidently in real-time, never deferring to email",
        "They defend pricing and push back on unfavorable terms without hesitation",
        "Junior team members can lead client meetings independently",
        "They build rapport through natural small talk and relationship-building",
        "They explain complex solutions clearly, making clients feel confident in their expertise",
      ],
    };

    if (config.results && config.results.eliteComparison) {
      currentEliteInfo = config.results.eliteComparison;
    }

    // Determine CTA Info
    let currentCtaInfo: CtaInfo = {
      title: "Let's See If This Applies to Your Team",
      subtext:
        "This assessment reveals patterns. A 30-minute conversation reveals solutions.",
      buttonText: "Book your free 30-minute call",
      footerText:
        "No pitch. No pressure. Just a conversation about what's possible for your team.",
    };

    if (config.results && config.results.cta) {
      currentCtaInfo = config.results.cta;
    }

    // Load AI assessment from sessionStorage (set by results page after API response)
    let assessment: string | null = null;
    try {
      assessment = sessionStorage.getItem("aiAssessment");
    } catch { /* Silent fail */ }

    // --- Set State ---
    setLeadData(lead);
    setGeneratedDate(date);
    setQuizTitle(config.title);
    setScoreData(scoreBreakdown);
    setTierInfo(currentTierInfo);
    setImpactInfo(impact);
    setEliteInfo(currentEliteInfo);
    setCtaInfo(currentCtaInfo);
    if (assessment) setAiAssessment(assessment);
    setIsLoading(false);
  }, []);

  // --- Render ---
  if (
    isLoading ||
    !scoreData ||
    !leadData ||
    !tierInfo ||
    !impactInfo ||
    !eliteInfo ||
    !ctaInfo
  ) {
    return (
      <div className="report-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p className="loading-text">{COPY[pageLang()].loading}</p>
        </div>
      </div>
    );
  }

  // Extract values for display
  const { totalScore, primaryGap, secondaryGap } = scoreData;
  const copy = COPY[pageLang()];

  return (
    <div className="report-container">
      <div className="report-wrapper">
        {/* Header Section */}
        <header className="report-header">
          <div className="header-grid">
            <div className="header-content">
              <h1 className="report-title">
                {copy.title}
              </h1>
              {quizTitle && (
                <div className="quiz-type-info">
                  <strong>{copy.assessment}</strong> {quizTitle}
                </div>
              )}
              <div className="recipient-info">
                <strong>{copy.preparedFor}</strong> {leadData.name}
                {leadData.company ? ` | ${leadData.company}` : ""}
              </div>
              <div className="report-meta">
                <strong>{copy.generated}</strong> {generatedDate}
              </div>
            </div>
            <div className="header-right">
              <div className="header-logo">
                <img
                  src="/images/logos/new-york-english-sq-og.jpg"
                  alt="New York English Teacher"
                />
              </div>
              {/* Print to PDF Button */}
              <button
                className="download-pdf-button no-print"
                onClick={() => {
                  const originalTitle = document.title;
                  const monthYear = new Date().toLocaleDateString(copy.locale, { month: "long", year: "numeric" });
                  document.title = `${copy.pdfTitle} - ${monthYear}`;
                  window.print();
                  // Restore title after print dialog closes
                  setTimeout(() => { document.title = originalTitle; }, 1000);
                }}
                type="button"
              >
                <Download size={18} />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Result Section */}
        <section className="hero-section">
          <div className="score-display">
            <div className="score-circle">
              <div className="score-number">{totalScore}</div>
              <div className="score-label">{copy.outOf}</div>
            </div>
            <div className="score-content">
              <div
                className="score-tier"
                style={{ color: TIER_TEXT[tierInfo.color] ?? tierInfo.color, margin: 0 }}
              >
                {tierInfo.tier}
              </div>
              <p className="score-description">{tierInfo.description}</p>
            </div>
          </div>
        </section>

        {/* AI Personalized Assessment Section */}
        {aiAssessment && (
          <section className="ai-assessment-section">
            <h2 className="section-heading">{copy.personalized}</h2>
            <div className="ai-assessment-content">
              {aiAssessment.split("\n\n").map((paragraph, i) => (
                <p key={i} className="ai-assessment-paragraph">{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {/* Insights Cards Section */}
        <section className="insights-section">
          <h2 className="section-heading">{copy.areas}</h2>
          <div className="insights-grid">
            {/* Primary Gap */}
            <div
              className="insight-card"
              style={{ borderLeftColor: tierInfo.color }}
            >
              <div className="insight-card-q">
                {copy.priority} #1: {primaryGap.categoryName}
              </div>
              <div className="insight-card-text">
                <strong>{copy.impact}</strong> {primaryGap.impact}
                <br />
                <br />
                <strong>{copy.fix}</strong> {primaryGap.recommendation}
              </div>
            </div>
            {/* Secondary Gap */}
            <div
              className="insight-card"
              style={{ borderLeftColor: tierInfo.color }}
            >
              <div className="insight-card-q">
                {copy.priority} #2: {secondaryGap.categoryName}
              </div>
              <div className="insight-card-text">
                <strong>{copy.impact}</strong> {secondaryGap.impact}
                <br />
                <br />
                <strong>{copy.fix}</strong> {secondaryGap.recommendation}
              </div>
            </div>
          </div>
        </section>

        {/* Business Impact Section */}
        <section className="impact-section">
          <div className="impact-header">
            <AlertCircle className="impact-icon" size={40} />
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              {impactInfo.sectionTitle}
            </h2>
          </div>
          <div className="impact-content">
            <p className="impact-content-title">{impactInfo.title}</p>
            <p className="impact-content-text">{impactInfo.text}</p>
          </div>
        </section>

        {/* Elite Comparison Section */}
        <section className="elite-section">
          <div className="elite-header">
            <TrendingUp className="elite-icon" size={40} />
            <h2 className="section-heading" style={{ marginBottom: 0 }}>
              {eliteInfo.title}
            </h2>
          </div>
          <div className="elite-grid">
            <ul className="elite-list">
              {eliteInfo.items.map((item, index) => (
                <li key={index} className="elite-list-item">
                  <span>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-container">
            <h2 className="cta-heading">{ctaInfo.title}</h2>
            <p className="cta-subtext">{ctaInfo.subtext}</p>
            <a
              href={copy.bookUrl}
              className="cta-button"
            >
              <Calendar className="cta-button-icon" size={24} />
              <span className="cta-button-text-desktop">
                {ctaInfo.buttonText}
              </span>
              <span className="cta-button-text-mobile">
                {ctaInfo.buttonText}
              </span>
            </a>
            <p className="cta-note">{ctaInfo.footerText}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
