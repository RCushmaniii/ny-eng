import { describe, expect, it } from "vitest";
import {
  chooseFollowUp,
  claimsSevenPercentMargin,
  FOLLOW_UP_QUESTIONS,
  isTranscriptEdited,
  MODEL_ANSWERS,
  SIMULATED_TRANSCRIPT,
  SIMULATED_TRANSCRIPT_ERROR,
  SUPPORTED_COMPARISON,
  UNSUPPORTED_CLAIM_FEEDBACK,
} from "./followUp";

describe("chooseFollowUp: unsupported margin claim (AT06)", () => {
  it.each([
    "Our margins fell seven percent.",
    "Margins fell by 7%.",
    "The margin is down 7 percent, so we need to act.",
    "Margin dropped seven per cent this quarter.",
  ])("flags %j", (text) => {
    const followUp = chooseFollowUp(text);
    expect(followUp.branch).toBe("unsupported_claim");
    expect(followUp.flag?.kind).toBe("unsupported_claim");
    expect(followUp.flag?.feedback).toBe(UNSUPPORTED_CLAIM_FEEDBACK);
    expect(followUp.flag?.feedback).toContain("They don’t tell us the change in margin.");
    expect(followUp.flag?.suggestion).toBe(SUPPORTED_COMPARISON);
    expect(followUp.question).toBe("Now say it again in your own words.");
  });

  it("accepts the seven percentage point comparison and moves on to a follow-up", () => {
    const followUp = chooseFollowUp(
      "Operating costs grew seven percentage points faster than sales. " +
        "I recommend we review overtime and expedited freight before committing more money.",
    );
    expect(followUp.flag).toBeUndefined();
    expect(followUp.branch).toBe("review");
    expect(followUp.question).toBe(FOLLOW_UP_QUESTIONS.review);
  });

  it("accepts the comparison even when the word margin appears", () => {
    const followUp = chooseFollowUp(
      "Costs grew 7 percentage points faster than sales, which puts pressure on margin.",
    );
    expect(followUp.flag).toBeUndefined();
    expect(followUp.branch).toBe("review");
  });

  it("does not mistake 17% or twenty-seven percent for seven percent", () => {
    expect(claimsSevenPercentMargin("Margin fell 17% last year.")).toBe(false);
    expect(claimsSevenPercentMargin("Margin fell twenty-seven percent.")).toBe(false);
    expect(claimsSevenPercentMargin("Margin fell 0.7%.")).toBe(false);
  });

  it("needs both the margin and the seven percent", () => {
    expect(claimsSevenPercentMargin("Costs are up seven percent.")).toBe(false);
    expect(claimsSevenPercentMargin("Our margin is under pressure.")).toBe(false);
  });

  it("checks the margin claim before any other branch", () => {
    const followUp = chooseFollowUp(
      "Margins fell 7% because of the carrier, so I need additional budget.",
    );
    expect(followUp.branch).toBe("unsupported_claim");
  });
});

describe("chooseFollowUp: funding branch", () => {
  it.each([
    "I need additional budget for a second shift.",
    "We should invest in a new freight contract.",
    "Please increase our budget for overtime.",
    "I'd like more budget to fix this.",
    "I'm asking you to fund an external audit.",
    "I need additional resources this quarter.",
  ])("asks why to spend more for %j", (text) => {
    const followUp = chooseFollowUp(text);
    expect(followUp.branch).toBe("funding");
    expect(followUp.question).toBe(
      "We’ve already increased your budget twice. Why spend more before we know the cause?",
    );
    expect(followUp.flag).toBeUndefined();
  });

  it("does not treat “investigate” or “current budget” as a request for money", () => {
    expect(chooseFollowUp("I'll investigate with Finance.").branch).toBe("review");
    expect(chooseFollowUp("I recommend a review within our current budget.").branch).toBe("review");
  });

  it("wins over the cause branch when both appear", () => {
    expect(chooseFollowUp("The carrier is the problem and I need more budget.").branch).toBe(
      "funding",
    );
  });
});

describe("chooseFollowUp: cause branch", () => {
  it.each([
    "The carrier keeps missing pickups.",
    "Our supplier raised prices.",
    "Overtime caused the increase.",
    "Overtime is responsible for this.",
    "Costs rose because of expedited freight.",
    "The night shift is responsible.",
  ])("asks for the figures behind %j", (text) => {
    const followUp = chooseFollowUp(text);
    expect(followUp.branch).toBe("cause");
    expect(followUp.question).toBe("Which figures tell you that is the cause?");
  });
});

describe("chooseFollowUp: review branch (default)", () => {
  it("asks what Friday changes when the learner proposes a review", () => {
    const followUp = chooseFollowUp(
      "I'd review overtime and expedited freight first and report back Friday.",
    );
    expect(followUp.branch).toBe("review");
    expect(followUp.question).toBe(
      "What decision will I be able to make on Friday that I can’t make today?",
    );
  });

  it("falls back to the review question for empty or unrelated text", () => {
    expect(chooseFollowUp("").branch).toBe("review");
    expect(chooseFollowUp("Good morning.").branch).toBe("review");
  });
});

describe("test-double content", () => {
  it("has a model answer for every CEO question", () => {
    expect(Object.keys(MODEL_ANSWERS).sort()).toEqual(Object.keys(FOLLOW_UP_QUESTIONS).sort());
  });

  it("keeps the model answers inside what the figures support", () => {
    for (const answer of Object.values(MODEL_ANSWERS)) {
      expect(chooseFollowUp(answer).flag).toBeUndefined();
    }
  });

  it("plants exactly one recognition error in the simulated transcript", () => {
    expect(SIMULATED_TRANSCRIPT).toContain(`rose ${SIMULATED_TRANSCRIPT_ERROR.heard} percent`);
    expect(SIMULATED_TRANSCRIPT).not.toContain(SIMULATED_TRANSCRIPT_ERROR.said);
    expect(chooseFollowUp(SIMULATED_TRANSCRIPT).branch).toBe("review");
  });

  it("detects an edited transcript but ignores whitespace-only changes", () => {
    expect(isTranscriptEdited(SIMULATED_TRANSCRIPT, `  ${SIMULATED_TRANSCRIPT}\n`)).toBe(false);
    expect(
      isTranscriptEdited(SIMULATED_TRANSCRIPT, SIMULATED_TRANSCRIPT.replace("ninety", "nineteen")),
    ).toBe(true);
  });
});
