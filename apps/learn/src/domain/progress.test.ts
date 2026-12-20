import { describe, expect, it } from "vitest";
import {
  addObservation,
  computeXp,
  courseCompletion,
  disputeObservation,
  ineligibleReasonFor,
  practiceWeek,
  requiredMissionIds,
  SKILL_IDS,
  summarizeSkill,
  summarizeSkills,
  weekOf,
  type LearnerEvent,
  type ObservationScore,
  type SkillId,
  type SkillObservation,
} from "./progress";

const FULL_COURSE = requiredMissionIds(20);

function missions(count: number, startDay = 1): LearnerEvent[] {
  return Array.from({ length: count }, (_, index) => ({
    kind: "mission_completed" as const,
    missionId: `M${String(index + 1).padStart(2, "0")}`,
    day: `2026-03-${String(startDay + index).padStart(2, "0")}`,
  }));
}

function observations(
  skill: SkillId,
  scores: readonly ObservationScore[],
  options: { prefix?: string; startDay?: number } = {},
): SkillObservation[] {
  const { prefix = skill, startDay = 1 } = options;
  return scores.map((score, index) => ({
    id: `${prefix}-${index + 1}`,
    skill,
    score,
    observedOn: `2026-03-${String(startDay + index).padStart(2, "0")}`,
    eligible: true,
  }));
}

describe("requiredMissionIds", () => {
  it("numbers missions M01 to M20", () => {
    expect(FULL_COURSE).toHaveLength(20);
    expect(FULL_COURSE[0]).toBe("M01");
    expect(FULL_COURSE[19]).toBe("M20");
  });
});

describe("computeXp", () => {
  it("awards 20 XP for the first completion of a required mission and 0 for a repeat", () => {
    const ledger = computeXp(
      [
        { kind: "mission_completed", missionId: "M01", day: "2026-03-02" },
        { kind: "mission_completed", missionId: "M01", day: "2026-03-03" },
      ],
      FULL_COURSE,
    );
    expect(ledger.total).toBe(20);
    expect(ledger.awards).toHaveLength(1);
    expect(ledger.ignored).toEqual([
      { sourceKey: "mission:M01", reason: "duplicate", day: "2026-03-03" },
    ]);
  });

  it("gives no mission XP for something that is not a required mission", () => {
    const ledger = computeXp(
      [{ kind: "mission_completed", missionId: "SIDE-01", day: "2026-03-02" }],
      FULL_COURSE,
    );
    expect(ledger.total).toBe(0);
    expect(ledger.ignored[0]?.reason).toBe("not_required");
  });

  it("adds 30 XP the first time a milestone is passed, once", () => {
    const ledger = computeXp(
      [
        { kind: "milestone_passed", milestoneId: "MS1", day: "2026-03-05" },
        { kind: "milestone_passed", milestoneId: "MS1", day: "2026-03-09" },
      ],
      FULL_COURSE,
    );
    expect(ledger.total).toBe(30);
  });

  it("caps due-review XP at four awards per day", () => {
    const sameDay: LearnerEvent[] = Array.from({ length: 6 }, (_, index) => ({
      kind: "review_succeeded" as const,
      itemId: `item-${index}`,
      day: "2026-03-04",
    }));
    const nextDay: LearnerEvent = {
      kind: "review_succeeded",
      itemId: "item-0",
      day: "2026-03-05",
    };
    const ledger = computeXp([...sameDay, nextDay], FULL_COURSE);
    expect(ledger.total).toBe(4 * 5 + 5);
    expect(ledger.ignored.filter((entry) => entry.reason === "daily_cap")).toHaveLength(2);
  });

  it("ignores a duplicate review award for the same item on the same day", () => {
    const ledger = computeXp(
      [
        { kind: "review_succeeded", itemId: "item-1", day: "2026-03-04" },
        { kind: "review_succeeded", itemId: "item-1", day: "2026-03-04" },
      ],
      FULL_COURSE,
    );
    expect(ledger.total).toBe(5);
  });

  it("awards nothing for a missed review", () => {
    const ledger = computeXp(
      [{ kind: "review_missed", itemId: "item-1", day: "2026-03-04" }],
      FULL_COURSE,
    );
    expect(ledger.total).toBe(0);
    expect(ledger.awards).toHaveLength(0);
  });

  it("awards 10 XP for one new side quest per day", () => {
    const ledger = computeXp(
      [
        { kind: "side_quest_completed", questId: "Q1", day: "2026-03-04" },
        { kind: "side_quest_completed", questId: "Q2", day: "2026-03-04" },
        { kind: "side_quest_completed", questId: "Q1", day: "2026-03-05" },
        { kind: "side_quest_completed", questId: "Q2", day: "2026-03-05" },
      ],
      FULL_COURSE,
    );
    // Q1 on day one, Q2 on day two. Q2 on day one hits the cap, Q1 on day two is a repeat.
    expect(ledger.total).toBe(20);
    expect(ledger.awards.map((award) => award.sourceKey)).toEqual([
      "side_quest:Q1",
      "side_quest:Q2",
    ]);
  });

  it("gives every award a unique source key", () => {
    const ledger = computeXp(
      [
        ...missions(3),
        { kind: "milestone_passed", milestoneId: "MS1", day: "2026-03-03" },
        { kind: "review_succeeded", itemId: "a", day: "2026-03-03" },
        { kind: "side_quest_completed", questId: "Q1", day: "2026-03-03" },
      ],
      FULL_COURSE,
    );
    const keys = ledger.awards.map((award) => award.sourceKey);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("courseCompletion", () => {
  it("counts distinct required missions over the total", () => {
    const completion = courseCompletion(
      [
        ...missions(2),
        { kind: "mission_completed", missionId: "M01", day: "2026-03-20" },
        { kind: "side_quest_completed", questId: "Q1", day: "2026-03-20" },
        { kind: "mission_completed", missionId: "SIDE-01", day: "2026-03-20" },
      ],
      requiredMissionIds(4),
    );
    expect(completion.completed).toBe(2);
    expect(completion.total).toBe(4);
    expect(completion.percent).toBe(50);
    expect(completion.completedIds).toEqual(["M01", "M02"]);
  });

  it("reports 0% for an empty history", () => {
    expect(courseCompletion([], requiredMissionIds(4)).percent).toBe(0);
  });
});

describe("AT01: practice and course move, skills do not", () => {
  const before: LearnerEvent[] = [
    ...missions(7),
    { kind: "milestone_passed", milestoneId: "MS1", day: "2026-03-04" },
    { kind: "review_succeeded", itemId: "r1", day: "2026-03-05" },
    { kind: "review_succeeded", itemId: "r2", day: "2026-03-05" },
    { kind: "review_succeeded", itemId: "r3", day: "2026-03-06" },
  ];

  it("seven missions, one milestone and three reviews make 185 XP and 35% of 20", () => {
    expect(computeXp(before, FULL_COURSE).total).toBe(185);
    const completion = courseCompletion(before, FULL_COURSE);
    expect(completion.completed).toBe(7);
    expect(completion.percent).toBe(35);
  });

  it("completing an eighth mission after help makes 205 XP and 40%", () => {
    const after: LearnerEvent[] = [
      ...before,
      { kind: "mission_completed", missionId: "M08", day: "2026-03-08" },
    ];
    expect(computeXp(after, FULL_COURSE).total).toBe(205);
    expect(courseCompletion(after, FULL_COURSE).percent).toBe(40);
  });

  it("an assisted retry adds no skill observation", () => {
    const history = observations("executive_communication", [2, 1, 1]);
    const scoreBefore = summarizeSkill("executive_communication", history);

    const afterRetry = addObservation(
      history,
      {
        id: "m08-retry",
        skill: "executive_communication",
        score: 2,
        observedOn: "2026-03-08",
      },
      { firstIndependentAttempt: false, coached: true },
    );

    expect(afterRetry).toHaveLength(history.length);
    expect(summarizeSkill("executive_communication", afterRetry)).toEqual(scoreBefore);
  });
});

describe("attempt eligibility", () => {
  it("accepts a first independent attempt", () => {
    expect(ineligibleReasonFor({ firstIndependentAttempt: true })).toBeNull();
  });

  it("names the reason an attempt cannot count", () => {
    expect(ineligibleReasonFor({ firstIndependentAttempt: true, coached: true })).toBe(
      "coached_retry",
    );
    expect(ineligibleReasonFor({ firstIndependentAttempt: true, hintUsed: true })).toBe(
      "hint_used",
    );
    expect(ineligibleReasonFor({ firstIndependentAttempt: true, transcriptEdited: true })).toBe(
      "edited_transcript",
    );
    expect(ineligibleReasonFor({ firstIndependentAttempt: true, unusableSample: true })).toBe(
      "unusable_sample",
    );
    expect(ineligibleReasonFor({ firstIndependentAttempt: true, modelAssisted: true })).toBe(
      "model_assisted",
    );
    expect(ineligibleReasonFor({ firstIndependentAttempt: false })).toBe("not_first_attempt");
  });

  it("records an eligible attempt as an observation", () => {
    const history = addObservation(
      [],
      { id: "o1", skill: "listening", score: 1, observedOn: "2026-03-02" },
      { firstIndependentAttempt: true },
    );
    expect(history).toEqual([
      { id: "o1", skill: "listening", score: 1, observedOn: "2026-03-02", eligible: true },
    ]);
  });
});

describe("summarizeSkill", () => {
  it("shows collecting evidence below three eligible observations", () => {
    const summary = summarizeSkill("verb_patterns", observations("verb_patterns", [2, 2]));
    expect(summary.status).toBe("collecting");
    expect(summary.percent).toBeNull();
    expect(summary.display).toBeNull();
    expect(summary.eligibleCount).toBe(2);
  });

  it("scores 100 × sum ÷ (2 × count) once there are three", () => {
    const summary = summarizeSkill("verb_patterns", observations("verb_patterns", [0, 2, 2]));
    expect(summary.status).toBe("scored");
    expect(summary.percent).toBeCloseTo(66.6667, 3);
    expect(summary.display).toBe(67);
    expect(summary.lastAssessedOn).toBe("2026-03-03");
  });

  it("uses only the last five eligible observations", () => {
    const summary = summarizeSkill("grammar", observations("grammar", [0, 0, 2, 2, 2, 2, 2]));
    expect(summary.eligibleCount).toBe(7);
    expect(summary.usedCount).toBe(5);
    expect(summary.display).toBe(100);
  });

  it("orders by assessment date, not by array position", () => {
    const shuffled: SkillObservation[] = [
      { id: "late", skill: "fluency", score: 2, observedOn: "2026-03-20", eligible: true },
      { id: "old-1", skill: "fluency", score: 0, observedOn: "2026-03-01", eligible: true },
      { id: "old-2", skill: "fluency", score: 0, observedOn: "2026-03-02", eligible: true },
      { id: "mid-1", skill: "fluency", score: 2, observedOn: "2026-03-10", eligible: true },
      { id: "mid-2", skill: "fluency", score: 2, observedOn: "2026-03-11", eligible: true },
      { id: "mid-3", skill: "fluency", score: 2, observedOn: "2026-03-12", eligible: true },
      { id: "mid-4", skill: "fluency", score: 2, observedOn: "2026-03-13", eligible: true },
    ];
    // The window is 03-10 … 03-20 (five observations, all 2). Both zeros fall outside it.
    const summary = summarizeSkill("fluency", shuffled);
    expect(summary.display).toBe(100);
    expect(summary.lastAssessedOn).toBe("2026-03-20");
  });

  it("ignores ineligible observations and other skills", () => {
    const history: SkillObservation[] = [
      ...observations("listening", [2, 2, 2]),
      {
        id: "coached",
        skill: "listening",
        score: 0,
        observedOn: "2026-03-09",
        eligible: false,
        ineligibleReason: "coached_retry",
      },
      ...observations("grammar", [0, 0, 0]),
    ];
    expect(summarizeSkill("listening", history).display).toBe(100);
  });
});

describe("AT02: overall skills score", () => {
  // Five eligible observations per skill. Points out of 10 give the percentage directly.
  const NINETY: ObservationScore[] = [2, 2, 2, 2, 1];
  const EIGHTY: ObservationScore[] = [2, 2, 2, 1, 1];
  const SEVENTY: ObservationScore[] = [2, 2, 1, 1, 1];
  const SIXTY: ObservationScore[] = [2, 1, 1, 1, 1];

  const history: SkillObservation[] = [
    ...observations("vocabulary", NINETY),
    ...observations("listening", EIGHTY),
    ...observations("grammar", EIGHTY),
    ...observations("verb_patterns", SIXTY),
    ...observations("pronunciation", SEVENTY),
    ...observations("fluency", EIGHTY),
    ...observations("executive_communication", SEVENTY),
    ...observations("negotiation", SEVENTY),
  ];

  it("scores 90, 80, 80, 60, 70, 80, 70 and 70, and shows 75 overall", () => {
    const overview = summarizeSkills(history);
    expect(overview.skills.map((summary) => summary.display)).toEqual([
      90, 80, 80, 60, 70, 80, 70, 70,
    ]);
    expect(overview.assessedCount).toBe(8);
    expect(overview.status).toBe("scored");
    expect(overview.overall).toBe(75);
  });

  it("recomputes from eligible history when an observation is disputed", () => {
    // verb_patterns drops from five eligible observations to four: 2 + 1 + 1 + 1 = 5 of 8.
    const disputed = disputeObservation(history, "verb_patterns-5");
    const overview = summarizeSkills(disputed);
    const verbPatterns = overview.skills.find((summary) => summary.skill === "verb_patterns");
    expect(verbPatterns?.eligibleCount).toBe(4);
    expect(verbPatterns?.percent).toBe(62.5);
    expect(overview.status).toBe("scored");
    // (90 + 80 + 80 + 62.5 + 70 + 80 + 70 + 70) ÷ 8 = 75.3125, rounded once.
    expect(overview.overall).toBe(75);
  });

  it("hides the overall score when a dispute leaves one skill with two eligible samples", () => {
    // A skill needs exactly three eligible observations for one dispute to leave two.
    // Here verb_patterns has three that count plus two earlier coached retries that never did.
    const thin: SkillObservation[] = [
      ...history.filter((observation) => observation.skill !== "verb_patterns"),
      {
        id: "vp-coached-1",
        skill: "verb_patterns",
        score: 2,
        observedOn: "2026-02-20",
        eligible: false,
        ineligibleReason: "coached_retry",
      },
      {
        id: "vp-coached-2",
        skill: "verb_patterns",
        score: 2,
        observedOn: "2026-02-21",
        eligible: false,
        ineligibleReason: "coached_retry",
      },
      ...observations("verb_patterns", [2, 1, 1]),
    ];

    const before = summarizeSkills(thin);
    expect(before.status).toBe("scored");
    expect(before.overall).not.toBeNull();

    const after = summarizeSkills(disputeObservation(thin, "verb_patterns-3"));
    const verbPatterns = after.skills.find((summary) => summary.skill === "verb_patterns");
    expect(verbPatterns?.eligibleCount).toBe(2);
    expect(verbPatterns?.status).toBe("collecting");
    expect(verbPatterns?.display).toBeNull();
    expect(after.assessedCount).toBe(7);
    expect(after.status).toBe("collecting");
    expect(after.overall).toBeNull();
  });

  it("averages unrounded percentages and rounds once", () => {
    // Four skills at 62.5 (5 of 8, displayed as 63) and four at 100.
    // Unrounded mean: 81.25 → 81. Averaging the displayed values would give 81.5 → 82.
    const mixed: SkillObservation[] = SKILL_IDS.flatMap((skill, index) =>
      observations(skill, index < 4 ? [2, 1, 1, 1] : [2, 2, 2]),
    );
    const overview = summarizeSkills(mixed);
    expect(overview.skills.map((summary) => summary.display)).toEqual([
      63, 63, 63, 63, 100, 100, 100, 100,
    ]);
    expect(overview.overall).toBe(81);
  });

  it("stays hidden while any skill is still collecting evidence", () => {
    const overview = summarizeSkills(observations("vocabulary", [2, 2, 2]));
    expect(overview.assessedCount).toBe(1);
    expect(overview.overall).toBeNull();
  });
});

describe("practiceWeek", () => {
  it("finds the Monday-to-Sunday week", () => {
    expect(weekOf("2026-03-12")).toEqual({ start: "2026-03-09", end: "2026-03-15" });
    expect(weekOf("2026-03-09")).toEqual({ start: "2026-03-09", end: "2026-03-15" });
    expect(weekOf("2026-03-15")).toEqual({ start: "2026-03-09", end: "2026-03-15" });
  });

  it("counts distinct practice days inside the week only", () => {
    const week = practiceWeek(
      [
        { kind: "mission_completed", missionId: "M01", day: "2026-03-08" }, // previous week
        { kind: "mission_completed", missionId: "M02", day: "2026-03-09" },
        { kind: "review_succeeded", itemId: "a", day: "2026-03-09" },
        { kind: "review_missed", itemId: "b", day: "2026-03-10" },
        { kind: "milestone_passed", milestoneId: "MS1", day: "2026-03-11" },
      ],
      "2026-03-12",
      3,
    );
    expect(week.activeDays).toBe(2);
    expect(week.goalMet).toBe(false);
  });

  it("meets the goal at three days", () => {
    const week = practiceWeek(missions(3, 9), "2026-03-12", 3);
    expect(week.activeDays).toBe(3);
    expect(week.goalMet).toBe(true);
  });
});
