/**
 * Progress rules for Executive English.
 *
 * The product answers three separate questions and never merges them:
 *   Practice            How consistently am I showing up?   → XP and practice days
 *   Course              How far am I through this path?     → required missions completed
 *   Professional skills What can I do independently?        → eligible observations only
 *
 * Everything here is a pure function over plain data. Days are ISO dates
 * ("2026-03-09") so they compare and sort as strings.
 */

/* ------------------------------------------------------------------ */
/* Learner events                                                      */
/* ------------------------------------------------------------------ */

export type LearnerEvent =
  | { kind: "practice_day"; day: string }
  | { kind: "mission_completed"; missionId: string; day: string }
  | { kind: "milestone_passed"; milestoneId: string; day: string }
  | { kind: "review_succeeded"; itemId: string; day: string }
  | { kind: "review_missed"; itemId: string; day: string }
  | { kind: "side_quest_completed"; questId: string; day: string };

/* ------------------------------------------------------------------ */
/* Practice: XP                                                        */
/* ------------------------------------------------------------------ */

export const XP_RULES = {
  /** First completion of a required mission, including a milestone mission. */
  requiredMission: 20,
  /** Added the first time each milestone is passed. */
  milestonePass: 30,
  /** Per successful due review. */
  dueReview: 5,
  /** Reviews that can earn XP in one day. */
  dueReviewDailyCap: 4,
  /** One new side quest per day. */
  sideQuest: 10,
  sideQuestDailyCap: 1,
} as const;

export type XpAwardKind = "required_mission" | "milestone" | "due_review" | "side_quest";

export interface XpAward {
  /** Unique per award. A second event with the same key earns nothing. */
  sourceKey: string;
  kind: XpAwardKind;
  points: number;
  day: string;
  label: string;
}

export type XpIgnoredReason = "duplicate" | "daily_cap" | "not_required";

export interface XpIgnored {
  sourceKey: string;
  reason: XpIgnoredReason;
  day: string;
}

export interface XpLedger {
  total: number;
  awards: XpAward[];
  ignored: XpIgnored[];
}

/**
 * Turns an event log into XP awards.
 *
 * - 20 XP the first time a required mission is completed. Repeats earn 0.
 * - 30 XP the first time a milestone is passed.
 * - 5 XP per successful due review, at most four awards per day.
 * - 10 XP for one new side quest per day.
 *
 * `requiredMissionIds` limits mission XP to required missions. Events are
 * processed in the order given.
 */
export function computeXp(
  events: readonly LearnerEvent[],
  requiredMissionIds: readonly string[],
): XpLedger {
  const required = new Set(requiredMissionIds);
  const seen = new Set<string>();
  const reviewsPerDay = new Map<string, number>();
  const sideQuestsPerDay = new Map<string, number>();
  const awards: XpAward[] = [];
  const ignored: XpIgnored[] = [];

  const grant = (award: XpAward): void => {
    seen.add(award.sourceKey);
    awards.push(award);
  };

  for (const event of events) {
    switch (event.kind) {
      case "mission_completed": {
        const sourceKey = `mission:${event.missionId}`;
        if (!required.has(event.missionId)) {
          ignored.push({ sourceKey, reason: "not_required", day: event.day });
        } else if (seen.has(sourceKey)) {
          ignored.push({ sourceKey, reason: "duplicate", day: event.day });
        } else {
          grant({
            sourceKey,
            kind: "required_mission",
            points: XP_RULES.requiredMission,
            day: event.day,
            label: `${event.missionId}: first completion of a required mission`,
          });
        }
        break;
      }
      case "milestone_passed": {
        const sourceKey = `milestone:${event.milestoneId}`;
        if (seen.has(sourceKey)) {
          ignored.push({ sourceKey, reason: "duplicate", day: event.day });
        } else {
          grant({
            sourceKey,
            kind: "milestone",
            points: XP_RULES.milestonePass,
            day: event.day,
            label: `${event.milestoneId}: milestone passed for the first time`,
          });
        }
        break;
      }
      case "review_succeeded": {
        // One due instance per item per day.
        const sourceKey = `review:${event.itemId}:${event.day}`;
        const today = reviewsPerDay.get(event.day) ?? 0;
        if (seen.has(sourceKey)) {
          ignored.push({ sourceKey, reason: "duplicate", day: event.day });
        } else if (today >= XP_RULES.dueReviewDailyCap) {
          ignored.push({ sourceKey, reason: "daily_cap", day: event.day });
        } else {
          reviewsPerDay.set(event.day, today + 1);
          grant({
            sourceKey,
            kind: "due_review",
            points: XP_RULES.dueReview,
            day: event.day,
            label: "Due review answered correctly",
          });
        }
        break;
      }
      case "side_quest_completed": {
        const sourceKey = `side_quest:${event.questId}`;
        const today = sideQuestsPerDay.get(event.day) ?? 0;
        if (seen.has(sourceKey)) {
          ignored.push({ sourceKey, reason: "duplicate", day: event.day });
        } else if (today >= XP_RULES.sideQuestDailyCap) {
          ignored.push({ sourceKey, reason: "daily_cap", day: event.day });
        } else {
          sideQuestsPerDay.set(event.day, today + 1);
          grant({
            sourceKey,
            kind: "side_quest",
            points: XP_RULES.sideQuest,
            day: event.day,
            label: `${event.questId}: new side quest`,
          });
        }
        break;
      }
      case "review_missed":
        // A miss earns feedback, never XP.
        break;
    }
  }

  const total = awards.reduce((sum, award) => sum + award.points, 0);
  return { total, awards, ignored };
}

/* ------------------------------------------------------------------ */
/* Practice: days this week                                            */
/* ------------------------------------------------------------------ */

const DAY_MS = 86_400_000;

function parseDay(day: string): number {
  const time = Date.parse(`${day}T00:00:00Z`);
  if (Number.isNaN(time)) throw new Error(`Not an ISO date: ${day}`);
  return time;
}

function formatDay(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

/** Monday-to-Sunday week containing `day`. */
export function weekOf(day: string): { start: string; end: string } {
  const time = parseDay(day);
  const weekday = new Date(time).getUTCDay(); // 0 = Sunday
  const sinceMonday = (weekday + 6) % 7;
  const start = time - sinceMonday * DAY_MS;
  return { start: formatDay(start), end: formatDay(start + 6 * DAY_MS) };
}

export type WeeklyGoal = 3 | 4 | 5;

export interface PracticeWeek {
  weekStart: string;
  weekEnd: string;
  activeDays: number;
  goal: WeeklyGoal;
  goalMet: boolean;
}

/**
 * Counts practice days in the week containing `today`.
 *
 * A day counts when the learner completed a mission, a side quest or the
 * day's scheduled review set. This preview never schedules more than one
 * review item per day, so an answered review item (correct or not) is the
 * completed set.
 */
export function practiceWeek(
  events: readonly LearnerEvent[],
  today: string,
  goal: WeeklyGoal,
): PracticeWeek {
  const { start, end } = weekOf(today);
  const days = new Set<string>();
  for (const event of events) {
    if (event.kind === "milestone_passed") continue; // passed inside a mission, not a separate day
    if (event.day >= start && event.day <= end) days.add(event.day);
  }
  return {
    weekStart: start,
    weekEnd: end,
    activeDays: days.size,
    goal,
    goalMet: days.size >= goal,
  };
}

/* ------------------------------------------------------------------ */
/* Course completion                                                   */
/* ------------------------------------------------------------------ */

export interface CourseCompletion {
  completed: number;
  total: number;
  /** Rounded once for display. */
  percent: number;
  completedIds: string[];
}

/** "M01" … "M20". The private pilot uses 4 required missions, the full course 20. */
export function requiredMissionIds(total: number): string[] {
  return Array.from({ length: total }, (_, index) => `M${String(index + 1).padStart(2, "0")}`);
}

/**
 * Distinct required missions completed ÷ total required missions.
 * Side quests and repeat attempts contribute zero.
 */
export function courseCompletion(
  events: readonly LearnerEvent[],
  required: readonly string[],
): CourseCompletion {
  const requiredSet = new Set(required);
  const done = new Set<string>();
  for (const event of events) {
    if (event.kind === "mission_completed" && requiredSet.has(event.missionId)) {
      done.add(event.missionId);
    }
  }
  const total = requiredSet.size;
  const completedIds = required.filter((id) => done.has(id));
  return {
    completed: completedIds.length,
    total,
    percent: total === 0 ? 0 : Math.round((completedIds.length / total) * 100),
    completedIds,
  };
}

/* ------------------------------------------------------------------ */
/* Professional skills                                                 */
/* ------------------------------------------------------------------ */

export const SKILL_IDS = [
  "vocabulary",
  "listening",
  "grammar",
  "verb_patterns",
  "pronunciation",
  "fluency",
  "executive_communication",
  "negotiation",
] as const;

export type SkillId = (typeof SKILL_IDS)[number];

export const SKILL_LABELS: Record<SkillId, string> = {
  vocabulary: "Professional vocabulary",
  listening: "Listening comprehension",
  grammar: "Grammar accuracy",
  verb_patterns: "Verb patterns and prepositions",
  pronunciation: "Pronunciation",
  fluency: "Speaking fluency",
  executive_communication: "Executive communication",
  negotiation: "Negotiation and persuasion",
};

/** 2 = independent success, 1 = partial success, 0 = missed target. */
export type ObservationScore = 0 | 1 | 2;

export type IneligibleReason =
  | "coached_retry"
  | "hint_used"
  | "model_assisted"
  | "edited_transcript"
  | "unusable_sample"
  | "not_first_attempt"
  | "disputed";

export interface SkillObservation {
  id: string;
  skill: SkillId;
  score: ObservationScore;
  /** ISO date of the assessment. */
  observedOn: string;
  /** Only eligible observations count toward a skills score. */
  eligible: boolean;
  ineligibleReason?: IneligibleReason;
  /** What the learner sees as evidence. */
  note?: string;
}

/** How an attempt was made. Decides whether it may count as evidence. */
export interface AttemptContext {
  /** First attempt on a new task, or a fresh delayed check. */
  firstIndependentAttempt: boolean;
  coached?: boolean;
  hintUsed?: boolean;
  modelAssisted?: boolean;
  transcriptEdited?: boolean;
  unusableSample?: boolean;
}

/** Returns why an attempt cannot count as evidence, or null when it can. */
export function ineligibleReasonFor(context: AttemptContext): IneligibleReason | null {
  if (context.unusableSample) return "unusable_sample";
  if (context.coached) return "coached_retry";
  if (context.modelAssisted) return "model_assisted";
  if (context.hintUsed) return "hint_used";
  if (context.transcriptEdited) return "edited_transcript";
  if (!context.firstIndependentAttempt) return "not_first_attempt";
  return null;
}

/**
 * Adds an observation only when the attempt is eligible evidence.
 * A coached retry, a hinted answer, an edited transcript or an unusable
 * sample returns the history unchanged: it adds no skill observation.
 */
export function addObservation(
  history: readonly SkillObservation[],
  candidate: Omit<SkillObservation, "eligible" | "ineligibleReason">,
  context: AttemptContext,
): SkillObservation[] {
  if (ineligibleReasonFor(context) !== null) return [...history];
  return [...history, { ...candidate, eligible: true }];
}

/** Marks one recorded observation as disputed, which removes it from scoring. */
export function disputeObservation(
  history: readonly SkillObservation[],
  observationId: string,
): SkillObservation[] {
  return history.map((observation) =>
    observation.id === observationId
      ? { ...observation, eligible: false, ineligibleReason: "disputed" as const }
      : observation,
  );
}

export const SKILL_WINDOW = 5;
export const SKILL_MINIMUM = 3;

export interface SkillSummary {
  skill: SkillId;
  label: string;
  status: "collecting" | "scored";
  /** All eligible observations on record. */
  eligibleCount: number;
  /** Observations inside the scoring window (at most five). */
  usedCount: number;
  /** Unrounded 0–100, or null while collecting evidence. */
  percent: number | null;
  /** Rounded for display, or null while collecting evidence. */
  display: number | null;
  lastAssessedOn: string | null;
}

/**
 * Score for one skill: 100 × points earned ÷ (2 × count) over the last five
 * eligible observations. Fewer than three eligible observations → collecting.
 */
export function summarizeSkill(
  skill: SkillId,
  observations: readonly SkillObservation[],
): SkillSummary {
  const eligible = observations
    .filter((observation) => observation.skill === skill && observation.eligible)
    .map((observation, index) => ({ observation, index }))
    .sort(
      (a, b) =>
        a.observation.observedOn.localeCompare(b.observation.observedOn) || a.index - b.index,
    )
    .map(({ observation }) => observation);

  const used = eligible.slice(-SKILL_WINDOW);
  const last = eligible[eligible.length - 1];
  const base = {
    skill,
    label: SKILL_LABELS[skill],
    eligibleCount: eligible.length,
    usedCount: used.length,
    lastAssessedOn: last?.observedOn ?? null,
  };

  if (used.length < SKILL_MINIMUM) {
    return { ...base, status: "collecting", percent: null, display: null };
  }

  const earned = used.reduce<number>((sum, observation) => sum + observation.score, 0);
  const percent = (100 * earned) / (2 * used.length);
  return { ...base, status: "scored", percent, display: Math.round(percent) };
}

export interface SkillsOverview {
  skills: SkillSummary[];
  /** Skills with at least three eligible observations. */
  assessedCount: number;
  status: "collecting" | "scored";
  /**
   * Equally weighted mean of the eight unrounded percentages, rounded once.
   * Null until all eight skills have enough evidence.
   */
  overall: number | null;
}

export function summarizeSkills(observations: readonly SkillObservation[]): SkillsOverview {
  const skills = SKILL_IDS.map((skill) => summarizeSkill(skill, observations));
  const percents: number[] = [];
  for (const summary of skills) {
    if (summary.percent !== null) percents.push(summary.percent);
  }
  const assessedCount = percents.length;
  if (assessedCount < SKILL_IDS.length) {
    return { skills, assessedCount, status: "collecting", overall: null };
  }
  const mean = percents.reduce((sum, value) => sum + value, 0) / percents.length;
  return { skills, assessedCount, status: "scored", overall: Math.round(mean) };
}
