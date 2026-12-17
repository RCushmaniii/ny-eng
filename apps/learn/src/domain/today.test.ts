import { describe, expect, it } from "vitest";
import {
  answerDueReview,
  buildSnapshot,
  completeGuidedMission,
  EMPTY_SESSION,
  FIXTURES,
  FOLLOW_UP_REVIEW_ID,
  isFollowUpWithAnswer,
  parseFixtureId,
} from "./fixtures";
import {
  applyCompletedMissions,
  selectDueReviews,
  selectPrimaryAction,
  type MissionState,
  type ReviewItem,
} from "./today";

function mission(id: string, order: number, status: MissionState["status"]): MissionState {
  return { id, order, unit: 1, required: true, status, totalSteps: 3 };
}

function review(id: string, overrides: Partial<ReviewItem> = {}): ReviewItem {
  return {
    id,
    skill: "verb_patterns",
    dueOn: "2026-03-10",
    missCount: 0,
    original: "original",
    prompt: "prompt",
    ...overrides,
  };
}

describe("selectPrimaryAction", () => {
  const confirmation = { id: "level-1", label: "Level 1 confirmation", eligible: true };

  it("puts an unfinished mission first, even when a confirmation is eligible", () => {
    const action = selectPrimaryAction(
      [
        mission("M01", 1, "completed"),
        mission("M02", 2, "in_progress"),
        mission("M03", 3, "unlocked"),
      ],
      [confirmation],
    );
    expect(action).toMatchObject({ kind: "resume_mission", mission: { id: "M02" } });
  });

  it("offers an eligible confirmation before the next unlocked mission", () => {
    const action = selectPrimaryAction(
      [mission("M01", 1, "completed"), mission("M02", 2, "unlocked")],
      [confirmation],
    );
    expect(action).toMatchObject({ kind: "confirmation", confirmation: { id: "level-1" } });
  });

  it("skips a confirmation that is not yet eligible", () => {
    const action = selectPrimaryAction(
      [mission("M01", 1, "completed"), mission("M02", 2, "unlocked")],
      [{ ...confirmation, eligible: false }],
    );
    expect(action).toMatchObject({ kind: "start_mission", mission: { id: "M02" } });
  });

  it("picks the earliest unlocked mission regardless of array order", () => {
    const action = selectPrimaryAction(
      [
        mission("M03", 3, "unlocked"),
        mission("M02", 2, "unlocked"),
        mission("M01", 1, "completed"),
      ],
      [],
    );
    expect(action).toMatchObject({ kind: "start_mission", mission: { id: "M02" } });
  });

  it("returns none when everything is completed or locked", () => {
    expect(selectPrimaryAction([mission("M01", 1, "completed")], [])).toEqual({ kind: "none" });
  });
});

describe("selectDueReviews", () => {
  it("returns only items due today or earlier, at most three", () => {
    const due = selectDueReviews(
      [
        review("a"),
        review("b"),
        review("c"),
        review("d"),
        review("future", { dueOn: "2026-03-13" }),
      ],
      "2026-03-12",
    );
    expect(due.map((item) => item.id)).toEqual(["a", "b", "c"]);
  });

  it("prioritizes repeated misses, then the weakest skill, then the oldest due date", () => {
    const due = selectDueReviews(
      [
        review("oldest", { dueOn: "2026-03-01", skill: "vocabulary" }),
        review("weak-skill", { dueOn: "2026-03-11", skill: "pronunciation" }),
        review("missed-twice", { dueOn: "2026-03-12", missCount: 2, skill: "vocabulary" }),
        review("older", { dueOn: "2026-03-05", skill: "vocabulary" }),
      ],
      "2026-03-12",
      ["pronunciation", "verb_patterns"],
    );
    expect(due.map((item) => item.id)).toEqual(["missed-twice", "weak-skill", "oldest"]);
  });
});

describe("applyCompletedMissions", () => {
  it("marks completed missions and unlocks the next one", () => {
    const path = applyCompletedMissions(
      [mission("M01", 1, "unlocked"), mission("M02", 2, "locked"), mission("M03", 3, "locked")],
      ["M01"],
    );
    expect(path.map((entry) => entry.status)).toEqual(["completed", "unlocked", "locked"]);
  });

  it("clears the saved step of a mission that is now completed", () => {
    const path = applyCompletedMissions(
      [{ ...mission("M02", 2, "in_progress"), savedStep: 2 }, mission("M03", 3, "locked")],
      ["M02"],
    );
    expect(path[0]).not.toHaveProperty("savedStep");
    expect(path[1]?.status).toBe("unlocked");
  });
});

describe("new learner fixture", () => {
  const fixture = FIXTURES.new;
  const snapshot = buildSnapshot(fixture);

  it("starts at zero on all three measures", () => {
    expect(snapshot.xp.total).toBe(0);
    expect(snapshot.practice).toMatchObject({ activeDays: 0, goal: 3, goalMet: false });
    expect(snapshot.course).toMatchObject({ completed: 0, total: 4, percent: 0 });
    expect(snapshot.skills.overall).toBeNull();
    expect(snapshot.skills.assessedCount).toBe(0);
    expect(snapshot.skills.skills.every((summary) => summary.status === "collecting")).toBe(true);
  });

  it("recommends starting M01 and has nothing due for review", () => {
    expect(snapshot.today.primary).toMatchObject({
      kind: "start_mission",
      mission: { id: "M01", unit: 1 },
    });
    expect(snapshot.today.dueReviews).toEqual([]);
  });

  it("finishing the M01 sample moves practice and course but not skills", () => {
    const session = completeGuidedMission(EMPTY_SESSION, "M01", fixture.today);
    const after = buildSnapshot(fixture, session);
    expect(after.xp.total).toBe(20);
    expect(after.practice.activeDays).toBe(1);
    expect(after.course).toMatchObject({ completed: 1, total: 4, percent: 25 });
    expect(session.observations).toEqual([]);
    expect(after.skills).toEqual(snapshot.skills);
    expect(after.today.primary).toMatchObject({ kind: "start_mission", mission: { id: "M02" } });
  });

  it("finishing the sample twice earns the XP once", () => {
    const once = completeGuidedMission(EMPTY_SESSION, "M01", fixture.today);
    const twice = completeGuidedMission(once, "M01", fixture.today);
    const after = buildSnapshot(fixture, twice);
    expect(after.xp.total).toBe(20);
    expect(after.course.completed).toBe(1);
  });
});

describe("returning learner fixture", () => {
  const fixture = FIXTURES.returning;
  const snapshot = buildSnapshot(fixture);
  const dueItem = snapshot.today.dueReviews[0];

  it("derives 25 XP, 1 of 4 missions and 2 of 3 practice days from its history", () => {
    expect(snapshot.xp.total).toBe(25);
    expect(snapshot.xp.awards.map((award) => award.points)).toEqual([20, 5]);
    expect(snapshot.course).toMatchObject({ completed: 1, total: 4, percent: 25 });
    expect(snapshot.practice).toMatchObject({ activeDays: 2, goal: 3, goalMet: false });
  });

  it("is still collecting evidence for verb patterns at 2 of 3", () => {
    const verbPatterns = snapshot.skills.skills.find(
      (summary) => summary.skill === "verb_patterns",
    );
    expect(verbPatterns).toMatchObject({ status: "collecting", eligibleCount: 2, display: null });
    expect(snapshot.skills.overall).toBeNull();
  });

  it("offers to resume M02 at step 2 of 3 and has one review due", () => {
    expect(snapshot.today.primary).toMatchObject({
      kind: "resume_mission",
      mission: { id: "M02", savedStep: 2, totalSteps: 3 },
    });
    expect(snapshot.today.dueReviews).toHaveLength(1);
    expect(dueItem?.id).toBe(FOLLOW_UP_REVIEW_ID);
  });

  it("completing M02 makes 45 XP, 2 of 4 and three practice days, skills unchanged", () => {
    const session = completeGuidedMission(EMPTY_SESSION, "M02", fixture.today);
    const after = buildSnapshot(fixture, session);
    expect(after.xp.total).toBe(45);
    expect(after.course).toMatchObject({ completed: 2, total: 4, percent: 50 });
    expect(after.practice).toMatchObject({ activeDays: 3, goalMet: true });
    expect(after.skills).toEqual(snapshot.skills);
    expect(after.today.primary).toMatchObject({ kind: "start_mission", mission: { id: "M03" } });
  });

  it("a correct due review earns 5 XP once and is the third verb-pattern observation", () => {
    if (!dueItem) throw new Error("fixture has no due review");
    const once = answerDueReview(EMPTY_SESSION, dueItem, true, fixture.today);
    const twice = answerDueReview(once, dueItem, true, fixture.today);
    expect(twice).toBe(once);

    const after = buildSnapshot(fixture, once);
    expect(after.xp.total).toBe(30);
    expect(after.course.completed).toBe(1);
    expect(after.today.dueReviews).toEqual([]);

    const verbPatterns = after.skills.skills.find((summary) => summary.skill === "verb_patterns");
    // Observations 0, 2 and 2: 4 of 6 points.
    expect(verbPatterns).toMatchObject({ status: "scored", eligibleCount: 3, display: 67 });
    // One skill of eight is not enough for an overall score.
    expect(after.skills.overall).toBeNull();
  });

  it("a missed due review earns no XP but still counts as evidence", () => {
    if (!dueItem) throw new Error("fixture has no due review");
    const session = answerDueReview(EMPTY_SESSION, dueItem, false, fixture.today);
    const after = buildSnapshot(fixture, session);
    expect(after.xp.total).toBe(25);
    const verbPatterns = after.skills.skills.find((summary) => summary.skill === "verb_patterns");
    // Observations 0, 2 and 0: 2 of 6 points.
    expect(verbPatterns).toMatchObject({ status: "scored", display: 33 });
  });

  it("M02 and the review together make 50 XP", () => {
    if (!dueItem) throw new Error("fixture has no due review");
    const session = answerDueReview(
      completeGuidedMission(EMPTY_SESSION, "M02", fixture.today),
      dueItem,
      true,
      fixture.today,
    );
    expect(buildSnapshot(fixture, session).xp.total).toBe(50);
  });
});

describe("fixture helpers", () => {
  it("reads the learner from the query string and defaults to new", () => {
    expect(parseFixtureId("")).toBe("new");
    expect(parseFixtureId("?learner=new")).toBe("new");
    expect(parseFixtureId("?learner=returning")).toBe("returning");
    expect(parseFixtureId("?learner=someone-else")).toBe("new");
  });

  it("accepts any answer containing “follow up with”", () => {
    expect(isFollowUpWithAnswer("I'll follow up with the supplier on the invoice.")).toBe(true);
    expect(isFollowUpWithAnswer("   I WILL FOLLOW UP WITH FINANCE   ")).toBe(true);
    expect(isFollowUpWithAnswer("I'll follow up the supplier.")).toBe(false);
    expect(isFollowUpWithAnswer("")).toBe(false);
  });
});
