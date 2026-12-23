/**
 * Universal Quiz Scoring Engine
 *
 * Config-driven scoring system that works for all quiz types.
 * Calculates scores, determines tiers, and identifies gaps.
 *
 * Scoring Philosophy:
 * - 6 questions × 10 points max = 60 points total
 * - Normalized to 0-100 scale
 * - Category scores calculated independently
 * - Gap analysis identifies top 2 weakest areas
 */

// =============================================================================
// SCORING CONSTANTS
// =============================================================================

/** Maximum points per question */
export const POINTS_PER_QUESTION = 10;

/** Total number of questions in a quiz */
export const TOTAL_QUESTIONS = 6;

/** Maximum possible raw score */
export const MAX_POSSIBLE_SCORE = POINTS_PER_QUESTION * TOTAL_QUESTIONS;

/** Score threshold for "Passive Proficiency" tier */
export const PASSIVE_PROFICIENCY_THRESHOLD = 70;

/** Score threshold for "Survival Mode" tier */
export const SURVIVAL_MODE_THRESHOLD = 40;

import type {
  QuizAnswers,
  QuizCategory,
  ScoreBreakdown,
  ScoreTier,
  CategoryScores,
  GapAnalysis,
  GapDefinition,
  LanguageConfig,
} from "./types";

// =============================================================================
// UNIVERSAL SCORING FUNCTION
// =============================================================================

/** Quiz category -> key in the stored category scores */
const CATEGORY_KEYS: [QuizCategory, keyof CategoryScores][] = [
  ["clarity", "clarity"],
  ["confidence", "confidence"],
  ["real-time", "realTime"],
  ["negotiation", "negotiation"],
  ["cultural", "cultural"],
];

/**
 * Calculate quiz score from user answers and quiz configuration
 *
 * @param answers - User's answers (e.g., { q1: 2, q2: 0, q3: 1, ... })
 * @param config - Language-specific quiz configuration
 * @returns Complete score breakdown with gaps and tier
 */
export function calculateQuizScore(answers: QuizAnswers, config: LanguageConfig): ScoreBreakdown {
  let rawScore = 0;

  // Track points by category
  const categoryPoints: Record<QuizCategory, { earned: number; max: number }> = {
    clarity: { earned: 0, max: 0 },
    confidence: { earned: 0, max: 0 },
    "real-time": { earned: 0, max: 0 },
    negotiation: { earned: 0, max: 0 },
    cultural: { earned: 0, max: 0 },
  };

  // Calculate raw score and category breakdowns
  Object.entries(answers).forEach(([questionId, answerIndex]) => {
    const questionNum = parseInt(questionId.replace("q", ""));
    const question = config.questions.find((q) => q.id === questionNum);

    if (!question) {
      console.warn(`Question ${questionNum} not found in config`);
      return;
    }

    const answer = question.answers[answerIndex];
    if (!answer) {
      console.warn(`Answer index ${answerIndex} not found for question ${questionNum}`);
      return;
    }

    const points = answer.score;
    rawScore += points;

    // Track by category
    const category = question.category;
    categoryPoints[category].earned += points;
    categoryPoints[category].max += POINTS_PER_QUESTION;
  });

  // Normalize to 0-100
  const totalScore = Math.round((rawScore / MAX_POSSIBLE_SCORE) * 100);

  // A category gets a score only when the quiz asks about it. High-Stakes has no
  // negotiation question; until 2026-12-23 that counted as 0, so every report
  // named "Persuasion & Defense" as the weakest area whatever the answers were.
  const categoryScores: CategoryScores = {};
  for (const [category, key] of CATEGORY_KEYS) {
    const { earned, max } = categoryPoints[category];
    if (max > 0) categoryScores[key] = Math.round((earned / max) * 100);
  }

  // Determine score tier
  const scoreTier = getScoreTier(totalScore);

  // Analyze gaps
  const gaps = analyzeGaps(categoryScores, config.gapDefinitions);

  return {
    totalScore,
    rawScore,
    maxPossible: MAX_POSSIBLE_SCORE,
    scoreTier,
    categoryScores,
    primaryGap: gaps.primary,
    secondaryGap: gaps.secondary,
  };
}

// =============================================================================
// SCORE TIERS
// =============================================================================

/**
 * Determine score tier based on total score
 *
 * @param score - Total score (0-100)
 * @returns Score tier classification
 */
export function getScoreTier(score: number): ScoreTier {
  if (score >= PASSIVE_PROFICIENCY_THRESHOLD) return "Executive Presence";
  if (score >= SURVIVAL_MODE_THRESHOLD) return "Passive Proficiency";
  return "Credibility Gap";
}

// =============================================================================
// GAP ANALYSIS
// =============================================================================

/**
 * Analyze category scores to identify top 2 weakest areas
 *
 * @param categoryScores - Scores for each category (0-100)
 * @param gapDefinitions - Gap definitions from quiz config
 * @returns Primary and secondary gap analysis
 */
function analyzeGaps(
  categoryScores: CategoryScores,
  gapDefinitions: Record<QuizCategory, GapDefinition>,
): { primary: GapAnalysis; secondary: GapAnalysis } {
  const categoryArray = CATEGORY_KEYS.flatMap(([category, key]) => {
    const score = categoryScores[key];
    return score === undefined ? [] : [{ category, score }];
  });

  // Sort by score (lowest first = biggest gaps)
  categoryArray.sort((a, b) => a.score - b.score);

  const primaryCategory = categoryArray[0].category;
  const secondaryCategory = categoryArray[1].category;

  return {
    primary: createGapAnalysis(primaryCategory, categoryArray[0].score, gapDefinitions),
    secondary: createGapAnalysis(secondaryCategory, categoryArray[1].score, gapDefinitions),
  };
}

/**
 * Create gap analysis for a specific category
 *
 * @param category - Category identifier
 * @param score - Score in this category (0-100)
 * @param gapDefinitions - Gap definitions from quiz config
 * @returns Complete gap analysis
 */
function createGapAnalysis(
  category: QuizCategory,
  score: number,
  gapDefinitions: Record<QuizCategory, GapDefinition>,
): GapAnalysis {
  const definition = gapDefinitions[category];

  return {
    category,
    categoryName: definition.name,
    score,
    impact: definition.lowScoreImpact,
    recommendation: definition.recommendation,
    urgency: definition.urgency,
  };
}
