/**
 * Today selection: what the learner is offered first.
 *
 * Order for the primary action:
 *   1. an unfinished mission (resume it)
 *   2. an eligible level confirmation
 *   3. the next unlocked mission
 *
 * Alongside it, up to three due review items, repeated misses first, then
 * the weakest relevant skill, then the oldest due date.
 */

import type { SkillId } from "./progress";

export type MissionStatus = "locked" | "unlocked" | "in_progress" | "completed";

export interface MissionState {
  id: string;
  /** Position in the path, starting at 1. */
  order: number;
  unit: number;
  /** Missing for missions that are not part of this preview. */
  title?: string;
  required: boolean;
  status: MissionStatus;
  totalSteps: number;
  /** The step the learner will resume at (1-based) when in progress. */
  savedStep?: number;
}

export interface ConfirmationState {
  id: string;
  label: string;
  /** True once 48 hours have passed since the first pass and a new case is available. */
  eligible: boolean;
}

export interface ReviewItem {
  id: string;
  skill: SkillId;
  /** ISO date the item is due. */
  dueOn: string;
  /** How many times the learner has missed this target. */
  missCount: number;
  /** What the learner originally wrote or said. */
  original: string;
  prompt: string;
}

export type PrimaryAction =
  | { kind: "resume_mission"; mission: MissionState }
  | { kind: "confirmation"; confirmation: ConfirmationState }
  | { kind: "start_mission"; mission: MissionState }
  | { kind: "none" };

export interface TodaySelection {
  primary: PrimaryAction;
  dueReviews: ReviewItem[];
}

export interface TodayInput {
  missions: readonly MissionState[];
  confirmations: readonly ConfirmationState[];
  reviews: readonly ReviewItem[];
  /** ISO date. */
  today: string;
  /** Weakest first. Skills not listed rank after those that are. */
  weakestSkills?: readonly SkillId[];
}

export const MAX_DUE_REVIEWS = 3;

function byOrder(a: MissionState, b: MissionState): number {
  return a.order - b.order;
}

export function selectPrimaryAction(
  missions: readonly MissionState[],
  confirmations: readonly ConfirmationState[],
): PrimaryAction {
  const ordered = [...missions].sort(byOrder);

  const unfinished = ordered.find((mission) => mission.status === "in_progress");
  if (unfinished) return { kind: "resume_mission", mission: unfinished };

  const confirmation = confirmations.find((candidate) => candidate.eligible);
  if (confirmation) return { kind: "confirmation", confirmation };

  const next = ordered.find((mission) => mission.status === "unlocked");
  if (next) return { kind: "start_mission", mission: next };

  return { kind: "none" };
}

export function selectDueReviews(
  reviews: readonly ReviewItem[],
  today: string,
  weakestSkills: readonly SkillId[] = [],
): ReviewItem[] {
  const skillRank = (skill: SkillId): number => {
    const index = weakestSkills.indexOf(skill);
    return index === -1 ? weakestSkills.length : index;
  };

  return reviews
    .filter((item) => item.dueOn <= today)
    .map((item, index) => ({ item, index }))
    .sort(
      (a, b) =>
        b.item.missCount - a.item.missCount ||
        skillRank(a.item.skill) - skillRank(b.item.skill) ||
        a.item.dueOn.localeCompare(b.item.dueOn) ||
        a.index - b.index,
    )
    .slice(0, MAX_DUE_REVIEWS)
    .map(({ item }) => item);
}

export function selectToday(input: TodayInput): TodaySelection {
  return {
    primary: selectPrimaryAction(input.missions, input.confirmations),
    dueReviews: selectDueReviews(input.reviews, input.today, input.weakestSkills),
  };
}

/**
 * Applies completed missions to the path: completed missions are marked, and
 * the first mission after an unbroken run of completed ones is unlocked.
 */
export function applyCompletedMissions(
  missions: readonly MissionState[],
  completedIds: readonly string[],
): MissionState[] {
  const completed = new Set(completedIds);
  const ordered = [...missions].sort(byOrder);
  let previousCompleted = true;

  return ordered.map((mission) => {
    if (completed.has(mission.id) || mission.status === "completed") {
      previousCompleted = true;
      const { savedStep: _savedStep, ...rest } = mission;
      return { ...rest, status: "completed" as const };
    }
    const unlockedNow = mission.status === "locked" && previousCompleted;
    previousCompleted = false;
    return unlockedNow ? { ...mission, status: "unlocked" as const } : mission;
  });
}
