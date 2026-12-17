/**
 * What this device remembers about a learner: practice days, XP, results and a personal log of
 * mistakes. Kept in the browser's local storage. No account, no server, nothing leaves the device.
 *
 * It stores results and error patterns only. It never stores a recording, and never the text of
 * a spoken answer beyond the few words of a known error ("depends of").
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
  misses: number;
  /** Times it was right on the first try since the last miss. */
  streak: number;
  lastMissed: string;
}

export interface SessionRecord {
  lessonId: string;
  kind: "lesson" | "review";
  day: string;
  /** Exercises that could be judged. */
  checked: number;
  firstTry: number;
  /** Right on the first try, or put right when the exercise came back. */
  afterReview: number;
}

export interface Progress {
  version: 1;
  events: LearnerEvent[];
  sessions: SessionRecord[];
  mistakes: Record<string, MistakeEntry>;
}

export const EMPTY_PROGRESS: Progress = { version: 1, events: [], sessions: [], mistakes: {} };

type Status = "correct" | "incorrect" | "unchecked";

export interface SessionInput {
  lessonId: string;
  kind: "lesson" | "review";
  day: string;
  items: ReadonlyArray<{
    exerciseId: string;
    label: string;
    fix: string;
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
    if (previous !== undefined) mistakes[key] = { ...previous, streak: previous.streak + 1 };
  };

  for (const item of input.items) {
    const key = `ex:${item.exerciseId}`;
    if (item.first === "incorrect") miss(key, item.label, item.fix, item.exerciseId);
    else if (item.first === "correct") win(key);

    if (input.kind === "review" && item.first !== "unchecked") {
      events.push({
        kind: item.first === "correct" ? "review_succeeded" : "review_missed",
        itemId: key,
        day: input.day,
      });
    }
  }

  const found = new Set(input.slips.map((slip) => `slip:${slip.id}`));
  for (const slip of input.slips) miss(`slip:${slip.id}`, `“${slip.said}”`, slip.better);
  if (input.hadOpenAnswers) {
    for (const key of Object.keys(mistakes)) {
      if (key.startsWith("slip:") && !found.has(key)) win(key);
    }
  }

  if (input.kind === "lesson") {
    events.push({ kind: "mission_completed", missionId: input.lessonId, day: input.day });
  }

  const checked = input.items.filter((item) => item.first !== "unchecked");
  return {
    version: 1,
    events,
    mistakes,
    sessions: [
      ...progress.sessions,
      {
        lessonId: input.lessonId,
        kind: input.kind,
        day: input.day,
        checked: checked.length,
        firstTry: checked.filter((item) => item.first === "correct").length,
        afterReview: checked.filter((item) => item.final === "correct").length,
      },
    ],
  };
}

export type MistakeStatus = "practice" | "improving" | "mastered";

/** Right once since the last miss is improving. Right twice in a row is mastered. */
export function mistakeStatus(entry: MistakeEntry): MistakeStatus {
  if (entry.streak >= 2) return "mastered";
  return entry.streak === 1 ? "improving" : "practice";
}

/** Every logged mistake, the most repeated first, mastered ones last. */
export function listMistakes(progress: Progress): MistakeEntry[] {
  const rank: Record<MistakeStatus, number> = { practice: 0, improving: 1, mastered: 2 };
  return Object.values(progress.mistakes).sort(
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
export function dayStreak(events: readonly LearnerEvent[], today: string): number {
  const days = new Set(events.map((event) => event.day));
  let cursor = Date.parse(`${today}T00:00:00Z`);
  if (Number.isNaN(cursor)) return 0;
  const iso = (time: number): string => new Date(time).toISOString().slice(0, 10);
  if (!days.has(iso(cursor))) cursor -= DAY_MS;
  let count = 0;
  while (days.has(iso(cursor))) {
    count += 1;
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
  const shares = lessons.map((session) => session.firstTry / session.checked);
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
