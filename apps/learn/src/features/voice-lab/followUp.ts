/**
 * TEST DOUBLE for the CEO follow-up.
 *
 * The real product will choose a follow-up from what the learner actually
 * said. Until an approved integration exists, this module picks one of four
 * fixed branches from keyword rules. No speech recognition and no AI run
 * here, and nothing leaves the browser.
 */

export type FollowUpBranch = "unsupported_claim" | "funding" | "cause" | "review";

export interface FollowUpFlag {
  kind: "unsupported_claim";
  /** What the learner sees. */
  feedback: string;
  /** A wording the figures do support. */
  suggestion: string;
}

export interface FollowUp {
  branch: FollowUpBranch;
  /** The next thing the learner is asked. */
  question: string;
  /** Present only when the text makes a claim the case figures cannot support. */
  flag?: FollowUpFlag;
}

export const SUPPORTED_COMPARISON =
  "Operating costs grew seven percentage points faster than sales.";

export const UNSUPPORTED_CLAIM_FEEDBACK =
  "The figures compare growth rates. They don’t tell us the change in margin. " +
  `Try: “${SUPPORTED_COMPARISON}”`;

export const FOLLOW_UP_QUESTIONS: Record<Exclude<FollowUpBranch, "unsupported_claim">, string> = {
  funding: "We’ve already increased your budget twice. Why spend more before we know the cause?",
  cause: "Which figures tell you that is the cause?",
  review: "What decision will I be able to make on Friday that I can’t make today?",
};

/** Model answers written for this preview, one per CEO question. */
export const MODEL_ANSWERS: Record<Exclude<FollowUpBranch, "unsupported_claim">, string> = {
  funding:
    "You’re right. We shouldn’t spend more before we know the cause, so I’m not asking for budget today. " +
    "Finance can break down overtime and expedited freight by Friday, and I’ll bring you a recommendation based on that.",
  cause:
    "None of them yet. The figures show costs growing seven percentage points faster than sales and complaints doubling, " +
    "but they don’t show why. The overtime and expedited-freight breakdown from Finance on Friday will.",
  review:
    "On Friday you’ll be able to decide where to act first: overtime, expedited freight or neither. " +
    "Today we only know that costs grew faster than sales. The breakdown from Finance will show which cost is driving it.",
};

const MENTIONS_MARGIN = /\bmargins?\b/i;
/**
 * "7%", "7 percent", "seven per cent" … but not "17%", "twenty-seven percent"
 * or "seven percentage points".
 */
const SEVEN_PERCENT = /(?:^|[^\w.,-])(?:7|seven)\s*(?:%|per\s?cent(?!age))/i;

const ASKS_FOR_MONEY =
  /\bfund(?:s|ing|ed)?\b|\bmore budget\b|\badditional (?:budget|resources|money)\b|\bincrease (?:the|my|our) budget\b|\binvest(?:s|ed|ing|ment|ments)?\b/i;

const ASSIGNS_A_CAUSE =
  /\bcarriers?\b|\bsuppliers?\b|\bovertime (?:caused|is responsible|is the cause)\b|\bbecause of\b|\bis responsible\b/i;

/** True when the text states a seven percent change in margin. */
export function claimsSevenPercentMargin(text: string): boolean {
  return MENTIONS_MARGIN.test(text) && SEVEN_PERCENT.test(text);
}

/**
 * Picks the follow-up for a confirmed transcript or a typed answer.
 *
 * Order matters:
 *   1. a seven percent margin claim → flag it and ask for a retry
 *   2. a request for money          → funding question
 *   3. a stated cause               → evidence question
 *   4. anything else (a review)     → decision question
 */
export function chooseFollowUp(text: string): FollowUp {
  if (claimsSevenPercentMargin(text)) {
    return {
      branch: "unsupported_claim",
      question: "Now say it again in your own words.",
      flag: {
        kind: "unsupported_claim",
        feedback: UNSUPPORTED_CLAIM_FEEDBACK,
        suggestion: SUPPORTED_COMPARISON,
      },
    };
  }
  if (ASKS_FOR_MONEY.test(text))
    return { branch: "funding", question: FOLLOW_UP_QUESTIONS.funding };
  if (ASSIGNS_A_CAUSE.test(text)) return { branch: "cause", question: FOLLOW_UP_QUESTIONS.cause };
  return { branch: "review", question: FOLLOW_UP_QUESTIONS.review };
}

/**
 * The scripted transcript shown after a recording. It is not what the
 * learner said. It contains one planted recognition error ("ninety" for
 * "nineteen") so the correction step can be exercised.
 */
export const SIMULATED_TRANSCRIPT =
  "I recommend a review within our current budget. Sales rose twelve percent, " +
  "operating costs rose ninety percent and complaints doubled. " +
  "I’ll work with Finance and report back Friday.";

export const SIMULATED_TRANSCRIPT_ERROR = { heard: "ninety", said: "nineteen" } as const;

/** Compares transcripts ignoring outer and repeated whitespace. */
export function isTranscriptEdited(original: string, current: string): boolean {
  const normalize = (value: string): string => value.trim().replace(/\s+/g, " ");
  return normalize(original) !== normalize(current);
}
