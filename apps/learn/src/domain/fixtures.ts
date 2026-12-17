/**
 * Fictional learner fixtures for the development preview.
 *
 * A fixture is raw history (events, observations, path state). Every number
 * the interface shows is derived from that history by `buildSnapshot`, using
 * the same functions the tests exercise. Nothing here is a real person,
 * company or result.
 */

import {
  addObservation,
  computeXp,
  courseCompletion,
  practiceWeek,
  requiredMissionIds,
  summarizeSkills,
  type AttemptContext,
  type CourseCompletion,
  type LearnerEvent,
  type PracticeWeek,
  type SkillId,
  type SkillObservation,
  type SkillsOverview,
  type WeeklyGoal,
  type XpLedger,
} from "./progress";
import {
  applyCompletedMissions,
  selectToday,
  type ConfirmationState,
  type MissionState,
  type ReviewItem,
  type TodaySelection,
} from "./today";

export type FixtureId = "new" | "returning";

export const FIXTURE_IDS: readonly FixtureId[] = ["new", "returning"];

export interface LearnerProfile {
  name: string;
  firstName: string;
  role: string;
  company: string;
}

export interface LearnerFixture {
  id: FixtureId;
  label: string;
  learner: LearnerProfile;
  /** The fictional "today" of the fixture (ISO date). */
  today: string;
  weeklyGoal: WeeklyGoal;
  requiredMissionIds: string[];
  missions: MissionState[];
  confirmations: ConfirmationState[];
  events: LearnerEvent[];
  observations: SkillObservation[];
  reviews: ReviewItem[];
}

/** The private pilot has four required missions. The full course has twenty. */
export const PILOT_REQUIRED_MISSIONS = 4;

const DANIELA: LearnerProfile = {
  name: "Daniela Rojas",
  firstName: "Daniela",
  role: "Operations manager",
  company: "Manufacturas Ladera Norte, a fictional contract manufacturer in Guadalajara",
};

const M01_TITLE = "Cut a rambling shift report to one key point";
const M02_TITLE = "Explain what changed, who owns it and when you'll update the team";

function pilotPath(statuses: {
  m01: MissionState["status"];
  m02: MissionState["status"];
  m02SavedStep?: number;
}): MissionState[] {
  const m02: MissionState = {
    id: "M02",
    order: 2,
    unit: 1,
    title: M02_TITLE,
    required: true,
    status: statuses.m02,
    totalSteps: 3,
  };
  if (statuses.m02SavedStep !== undefined) m02.savedStep = statuses.m02SavedStep;

  return [
    {
      id: "M01",
      order: 1,
      unit: 1,
      title: M01_TITLE,
      required: true,
      status: statuses.m01,
      totalSteps: 3,
    },
    m02,
    // M03 and M04 are required in the pilot but are not built in this preview.
    { id: "M03", order: 3, unit: 2, required: true, status: "locked", totalSteps: 3 },
    { id: "M04", order: 4, unit: 2, required: true, status: "locked", totalSteps: 3 },
  ];
}

/** Monday 9 March 2026 starts the fixture week. "Today" is Thursday 12 March. */
const MONDAY = "2026-03-09";
const TUESDAY = "2026-03-10";
const THURSDAY = "2026-03-12";

export const FOLLOW_UP_REVIEW_ID = "mistake-follow-up-with";

const NEW_LEARNER: LearnerFixture = {
  id: "new",
  label: "New learner",
  learner: DANIELA,
  today: THURSDAY,
  weeklyGoal: 3,
  requiredMissionIds: requiredMissionIds(PILOT_REQUIRED_MISSIONS),
  missions: pilotPath({ m01: "unlocked", m02: "locked" }),
  confirmations: [],
  events: [],
  observations: [],
  reviews: [],
};

const RETURNING_LEARNER: LearnerFixture = {
  id: "returning",
  label: "Returning learner",
  learner: DANIELA,
  today: THURSDAY,
  weeklyGoal: 3,
  requiredMissionIds: requiredMissionIds(PILOT_REQUIRED_MISSIONS),
  missions: pilotPath({ m01: "completed", m02: "in_progress", m02SavedStep: 2 }),
  confirmations: [],
  events: [
    { kind: "mission_completed", missionId: "M01", day: MONDAY },
    { kind: "review_succeeded", itemId: FOLLOW_UP_REVIEW_ID, day: TUESDAY },
  ],
  observations: [
    {
      id: "obs-vp-1",
      skill: "verb_patterns",
      score: 0,
      observedOn: MONDAY,
      eligible: true,
      note: "You omitted “with” when naming the person you’ll contact.",
    },
    {
      id: "obs-vp-2",
      skill: "verb_patterns",
      score: 2,
      observedOn: TUESDAY,
      eligible: true,
      note: "You used “follow up with” correctly in a next-day check.",
    },
  ],
  reviews: [
    {
      id: FOLLOW_UP_REVIEW_ID,
      skill: "verb_patterns",
      dueOn: THURSDAY,
      missCount: 1,
      original: "I’ll follow up the supplier.",
      prompt: "Who will you contact about the invoice?",
    },
  ],
};

export const FIXTURES: Record<FixtureId, LearnerFixture> = {
  new: NEW_LEARNER,
  returning: RETURNING_LEARNER,
};

export function parseFixtureId(search: string): FixtureId {
  const value = new URLSearchParams(search).get("learner");
  return value === "returning" ? "returning" : "new";
}

/* ------------------------------------------------------------------ */
/* Derived state                                                       */
/* ------------------------------------------------------------------ */

/** What happened in this browser session, on top of the fixture history. */
export interface SessionActivity {
  events: readonly LearnerEvent[];
  observations: readonly SkillObservation[];
  /** Review items answered in this session. They are no longer due today. */
  answeredReviewIds: readonly string[];
}

export const EMPTY_SESSION: SessionActivity = {
  events: [],
  observations: [],
  answeredReviewIds: [],
};

export interface LearnerSnapshot {
  xp: XpLedger;
  practice: PracticeWeek;
  course: CourseCompletion;
  skills: SkillsOverview;
  missions: MissionState[];
  today: TodaySelection;
}

function weakestSkills(skills: SkillsOverview): SkillId[] {
  return skills.skills
    .filter((summary) => summary.percent !== null)
    .sort((a, b) => (a.percent ?? 0) - (b.percent ?? 0))
    .map((summary) => summary.skill);
}

/** Derives everything the Today screen shows from history plus session activity. */
export function buildSnapshot(
  fixture: LearnerFixture,
  session: SessionActivity = EMPTY_SESSION,
): LearnerSnapshot {
  const events = [...fixture.events, ...session.events];
  const observations = [...fixture.observations, ...session.observations];

  const xp = computeXp(events, fixture.requiredMissionIds);
  const practice = practiceWeek(events, fixture.today, fixture.weeklyGoal);
  const course = courseCompletion(events, fixture.requiredMissionIds);
  const skills = summarizeSkills(observations);
  const missions = applyCompletedMissions(fixture.missions, course.completedIds);
  const answered = new Set(session.answeredReviewIds);

  const today = selectToday({
    missions,
    confirmations: fixture.confirmations,
    reviews: fixture.reviews.filter((item) => !answered.has(item.id)),
    today: fixture.today,
    weakestSkills: weakestSkills(skills),
  });

  return { xp, practice, course, skills, missions, today };
}

/* ------------------------------------------------------------------ */
/* Session transitions                                                 */
/* ------------------------------------------------------------------ */

/**
 * A guided mission was completed. It earns course credit and (the first
 * time) XP. It was coached practice, so `addObservation` leaves the skills
 * history exactly as it was.
 */
export function completeGuidedMission(
  session: SessionActivity,
  missionId: string,
  day: string,
): SessionActivity {
  const coached: AttemptContext = { firstIndependentAttempt: true, coached: true };
  return {
    ...session,
    events: [...session.events, { kind: "mission_completed", missionId, day }],
    observations: addObservation(
      session.observations,
      {
        id: `session-${missionId}`,
        skill: "executive_communication",
        score: 2,
        observedOn: day,
      },
      coached,
    ),
  };
}

/**
 * A due review was answered without help on a later day and with a new
 * prompt. That is a fresh delayed check, so it is eligible evidence for its
 * skill whether the answer was right or wrong. Only one answer per item per
 * session is recorded.
 */
export function answerDueReview(
  session: SessionActivity,
  item: ReviewItem,
  correct: boolean,
  day: string,
): SessionActivity {
  if (session.answeredReviewIds.includes(item.id)) return session;
  const unassisted: AttemptContext = { firstIndependentAttempt: true };
  return {
    events: [
      ...session.events,
      { kind: correct ? "review_succeeded" : "review_missed", itemId: item.id, day },
    ],
    observations: addObservation(
      session.observations,
      {
        id: `session-review-${item.id}`,
        skill: item.skill,
        score: correct ? 2 : 0,
        observedOn: day,
        note: correct
          ? "You used the pattern correctly in a delayed check."
          : "You missed the pattern in a delayed check.",
      },
      unassisted,
    ),
    answeredReviewIds: [...session.answeredReviewIds, item.id],
  };
}

/** Accepts any answer that contains "follow up with", ignoring case and outer spaces. */
export function isFollowUpWithAnswer(answer: string): boolean {
  return answer.trim().toLowerCase().replace(/\s+/g, " ").includes("follow up with");
}
