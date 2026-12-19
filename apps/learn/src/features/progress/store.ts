/**
 * What this device remembers about a learner: practice days, XP, results and a personal log of
 * mistakes. These records stay on this device, separate from optional server coaching.
 *
 * It stores results and error patterns only. It never stores a recording, and never the text of
 * a spoken answer.
 *
 * The rules are pure functions over plain data; only `load`, `save` and `reset` touch storage.
 */

import {
  computeXp,
  practiceWeek,
  type LearnerEvent,
  type PracticeWeek,
} from "../../domain/progress";

export const STORAGE_KEY = "ee.progress.v1";
export const WEEKLY_GOAL = 3;

export interface MistakeEntry {
  /** `ex:<exercise id>` for a missed exercise, `slip:<id>` for an error found in an open answer. */
  key: string;
  /** What went wrong, in a few words. */
  label: string;
  /** The right form. */
  fix: string;
  /** Present when the mistake can be practiced again as an exercise. */
  exerciseId?: string;
  topics?: string[];
  flagged?: boolean;
  misses: number;
  /** Times it was right on the first try since the last miss. */
  streak: number;
  lastMissed: string;
  lastRecall?: string;
}

export interface SessionRecord {
  lessonId: string;
  kind: "lesson" | "review" | "practice";
  day: string;
  /** Exercises that could be judged. */
  checked: number;
  firstTry: number;
  /** Right on the first try, or put right when the exercise came back. */
  afterReview: number;
  skills?: Record<string, { right: number; total: number }>;
  completed?: number;
  answered?: number;
  practiced?: string[];
}

export interface Progress {
  version: 1;
  events: LearnerEvent[];
  sessions: SessionRecord[];
  mistakes: Record<string, MistakeEntry>;
  disputes?: string[];
}

export const EMPTY_PROGRESS: Progress = { version: 1, events: [], sessions: [], mistakes: {} };

type Status = "correct" | "incorrect" | "unchecked";

export interface SessionInput {
  lessonId: string;
  kind: "lesson" | "review" | "practice";
  day: string;
  items: ReadonlyArray<{
    exerciseId: string;
    label: string;
    fix: string;
    assisted?: boolean;
    skill?: string;
    topics?: string[];
    flagged?: boolean;
    selfReview?: boolean;
    first: Status;
    final: Status;
  }>;
  /** Known errors found in the open answers of this session. */
  slips: ReadonlyArray<{ id: string; said: string; better: string }>;
  /** Whether the session had any open answer, so a clean one can count for a logged error. */
  hadOpenAnswers: boolean;
}

/** Adds a finished session to the record. Returns a new object; the input is not changed. */
export function recordSession(progress: Progress, input: SessionInput): Progress {
  const mistakes: Record<string, MistakeEntry> = { ...progress.mistakes };
  const disputes = new Set(progress.disputes);
  const events: LearnerEvent[] = [...progress.events];

  const miss = (key: string, label: string, fix: string, exerciseId?: string): void => {
    const previous = mistakes[key];
    mistakes[key] = {
      key,
      label,
      fix,
      ...(exerciseId === undefined ? {} : { exerciseId }),
      misses: (previous?.misses ?? 0) + 1,
      streak: 0,
      lastMissed: input.day,
    };
  };
  const win = (key: string): void => {
    const previous = mistakes[key];
    if (previous && input.day > (previous.lastRecall ?? previous.lastMissed))
      mistakes[key] = {
        ...previous,
        streak: (previous.lastRecall ? previous.streak : 0) + 1,
        lastRecall: input.day,
      };
  };

  for (const item of input.items) {
    const key = `ex:${item.exerciseId}`;
    if (item.flagged) {
      disputes.add(item.exerciseId);
      continue;
    }
    if (item.assisted) continue;
    // An assessed retry after self-review is practice, never first-try or mastery evidence.
    if (item.first === "unchecked") {
      if (item.selfReview && item.final !== "unchecked") {
        disputes.delete(item.exerciseId);
        if (item.final === "incorrect") miss(key, item.label, item.fix, item.exerciseId);
      }
      continue;
    }
    disputes.delete(item.exerciseId);
    if (item.first === "incorrect") {
      miss(key, item.label, item.fix, item.exerciseId);
      const entry = mistakes[key];
      if (entry) {
        entry.topics = item.topics;
      }
    } else if (item.first === "correct") win(key);

    if (item.first === "incorrect" && item.final === "correct") {
      events.push({ kind: "review_succeeded", itemId: key, day: input.day });
    } else if (
      (input.kind === "review" || (input.kind === "practice" && progress.mistakes[key])) &&
      !item.assisted
    ) {
      events.push({
        kind: item.first === "correct" ? "review_succeeded" : "review_missed",
        itemId: key,
        day: input.day,
      });
    }
  }

  for (const slip of input.slips) miss(`slip:${slip.id}`, `“${slip.said}”`, slip.better);

  const practiced = input.items
    .filter(
      (item) =>
        !item.flagged &&
        !item.assisted &&
        (item.first !== "unchecked" || (item.selfReview && item.final !== "unchecked")),
    )
    .map((item) => item.exerciseId);
  if (input.kind === "lesson" && practiced.length === input.items.length && practiced.length > 0) {
    events.push({ kind: "mission_completed", missionId: input.lessonId, day: input.day });
  }

  if (practiced.length && input.items.some((i) => i.skill)) {
    events.push({ kind: "practice_day", day: input.day });
    const distinct = new Set([
      ...progress.sessions
        .filter((row) => row.day === input.day)
        .flatMap((row) => row.practiced ?? []),
      ...practiced,
    ]);
    if (distinct.size >= 3)
      events.push({
        kind: "side_quest_completed",
        questId: "three-activities-" + input.day,
        day: input.day,
      });
  }
  const checked = input.items.filter(
    (item) => !item.flagged && !item.assisted && item.first !== "unchecked",
  );
  const skills: Record<string, { total: number; right: number }> = {};
  for (const item of checked) {
    if (!item.skill) continue;
    const row = (skills[item.skill] ??= { total: 0, right: 0 });
    row.total++;
    if (item.first === "correct") row.right++;
  }
  return {
    version: 1,
    events,
    mistakes,
    disputes: [...disputes],
    sessions: [
      ...progress.sessions,
      {
        lessonId: input.lessonId,
        kind: input.kind,
        day: input.day,
        ...(input.items.some((i) => i.skill)
          ? {
              skills,
              completed: input.items.length,
              answered: input.items.filter(
                (item) => !item.assisted && (item.first !== "unchecked" || item.selfReview),
              ).length,
              practiced,
            }
          : {}),
        checked: checked.length,
        firstTry: checked.filter((item) => item.first === "correct").length,
        afterReview: checked.filter((item) => item.final === "correct").length,
      },
    ],
  };
}

export type MistakeStatus = "practice" | "improving" | "mastered";

/** Two first-try recalls on separate later days retire this item. This does not certify a skill. */
export function mistakeStatus(entry: MistakeEntry): MistakeStatus {
  if (entry.lastRecall && entry.streak >= 2) return "mastered";
  return entry.streak >= 1 ? "improving" : "practice";
}

/** Every logged mistake, the most repeated first, mastered ones last. */
export function listMistakes(progress: Progress): MistakeEntry[] {
  const rank: Record<MistakeStatus, number> = { practice: 0, improving: 1, mastered: 2 };
  return Object.values(progress.mistakes)
    .filter((m) => !m.flagged && !progress.disputes?.includes(m.exerciseId ?? ""))
    .sort(
      (a, b) =>
        rank[mistakeStatus(a)] - rank[mistakeStatus(b)] ||
        b.misses - a.misses ||
        a.key.localeCompare(b.key),
    );
}

/** Exercise ids worth practicing again: logged, not yet mastered. */
export function reviewQueue(progress: Progress): string[] {
  return listMistakes(progress)
    .filter((entry) => entry.exerciseId !== undefined && mistakeStatus(entry) !== "mastered")
    .map((entry) => entry.exerciseId ?? "");
}

const DAY_MS = 86_400_000;

/** Days in a row with practice, counting back from today, or from yesterday if today is empty. */
export function dayStreak(
  events: readonly LearnerEvent[],
  today: string,
  weekdays = false,
): number {
  const days = new Set(events.map((event) => event.day));
  let cursor = Date.parse(`${today}T00:00:00Z`);
  if (Number.isNaN(cursor)) return 0;
  const iso = (time: number): string => new Date(time).toISOString().slice(0, 10);
  const rest = () => weekdays && [0, 6].includes(new Date(cursor).getUTCDay());
  if (!rest() && !days.has(iso(cursor))) cursor -= DAY_MS;
  let count = 0;
  while (rest() || days.has(iso(cursor))) {
    if (!rest()) count += 1;
    cursor -= DAY_MS;
  }
  return count;
}

export interface ProgressSummary {
  xp: number;
  week: PracticeWeek;
  streak: number;
  /** Full-lesson sessions only, oldest first. */
  lessons: SessionRecord[];
  /** Best first-try share over full lessons, 0 to 1. Null before the first one. */
  best: number | null;
}

export function summarize(
  progress: Progress,
  today: string,
  lessonIds: readonly string[],
): ProgressSummary {
  const lessons = progress.sessions.filter(
    (session) => session.kind === "lesson" && session.checked > 0,
  );
  const shares = lessons
    .filter((s) => !s.completed || s.checked === s.completed)
    .map((session) => session.firstTry / session.checked);
  return {
    xp: computeXp(progress.events, lessonIds).total,
    week: practiceWeek(progress.events, today, WEEKLY_GOAL),
    streak: dayStreak(progress.events, today),
    lessons,
    best: shares.length === 0 ? null : Math.max(...shares),
  };
}

/* ------------------------------------------------------------------ */
/* Storage                                                             */
/* ------------------------------------------------------------------ */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Reads saved progress. Anything unreadable or out of shape starts again from empty. */
export function parseProgress(raw: string | null): Progress {
  if (raw === null) return EMPTY_PROGRESS;
  try {
    const data: unknown = JSON.parse(raw);
    if (!isRecord(data) || data.version !== 1) return EMPTY_PROGRESS;
    const { events, sessions, mistakes } = data;
    if (!Array.isArray(events) || !Array.isArray(sessions) || !isRecord(mistakes)) {
      return EMPTY_PROGRESS;
    }
    const dayOk = (value: unknown): boolean => typeof value === "string" && ISO_DAY.test(value);
    const eventsOk = events.every(
      (event) => isRecord(event) && typeof event.kind === "string" && dayOk(event.day),
    );
    const sessionsOk = sessions.every(
      (session) =>
        isRecord(session) &&
        dayOk(session.day) &&
        typeof session.checked === "number" &&
        typeof session.firstTry === "number" &&
        typeof session.afterReview === "number",
    );
    const mistakesOk = Object.values(mistakes).every(
      (entry) =>
        isRecord(entry) &&
        typeof entry.key === "string" &&
        typeof entry.label === "string" &&
        typeof entry.fix === "string" &&
        typeof entry.misses === "number" &&
        typeof entry.streak === "number",
    );
    if (!eventsOk || !sessionsOk || !mistakesOk) return EMPTY_PROGRESS;
    const pending = new Set<string>(
      Array.isArray(data.disputes) ? data.disputes.filter((id) => typeof id === "string") : [],
    );
    for (const [key, row] of Object.entries(mistakes)) {
      if (isRecord(row) && row.flagged && typeof row.exerciseId === "string") {
        pending.add(row.exerciseId);
        delete mistakes[key];
      }
    }
    if (pending.size || data.disputes) data.disputes = [...pending];
    return data as unknown as Progress;
  } catch {
    return EMPTY_PROGRESS;
  }
}

/** Today's date where the learner is, as an ISO day. */
export function localDay(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function load(): Progress {
  try {
    return parseProgress(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    // Storage can be blocked (private browsing, embedded views). The lesson still works.
    return EMPTY_PROGRESS;
  }
}

/** Returns false when the browser refused to store it. */
export function save(progress: Progress): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function reset(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing was stored, so there is nothing to remove.
  }
}
