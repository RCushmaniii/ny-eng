import { SLIPS } from "./grade";
import { LESSON_1 } from "./lesson1";
import type { Exercise, Outcome } from "./types";
import { solution } from "./evaluate";
import type { Entry } from "./results";
import { localDay, type SessionInput } from "../progress/store";

export const DRAFT = "ee.challenge.v1";
export type Log = Record<string, Entry>;
export function record(log: Log, e: Exercise, result: Outcome): Log {
  const previous = log[e.id];
  // A skip contains no attempt or model exposure. A retry starts the first real answer.
  const old =
    previous?.first === "unchecked" &&
    !previous.selfReview &&
    !previous.assisted &&
    !previous.flagged
      ? undefined
      : previous;
  return {
    ...log,
    [e.id]: {
      skill: old?.skill ?? result.skill ?? e.skill,
      assisted: old?.assisted ?? result.headline === "Answer revealed",
      first: old?.first ?? result.firstStatus ?? result.status,
      last:
        old?.last === "correct" || (result.status === "unchecked" && old)
          ? old.last
          : result.status,
      attempts: (old?.attempts ?? 0) + 1,
      topics: result.topics ?? old?.topics,
      flagged: old?.flagged,
      selfReview: old ? old.selfReview : result.selfReview,
      slipIds: Array.from(
        new Set([...(old?.slipIds ?? []), ...(result.slips ?? []).map((s) => s.id)]),
      ),
    },
  };
}
export function asSession(
  exercises: readonly Exercise[],
  log: Log,
  mode: SessionInput["kind"],
): SessionInput {
  const items = exercises.flatMap((e) => {
    const row = log[e.id];
    return row
      ? [
          {
            exerciseId: e.id,
            assisted: row.assisted,
            skill: row.skill ?? e.skill,
            label:
              row.skill === "grammar" && e.kind === "listen-type"
                ? "Writing · should have"
                : e.focus,
            fix: solution(e),
            first: row.first,
            final: row.last,
            topics: row.topics,
            flagged: row.flagged,
            selfReview: row.selfReview,
          },
        ]
      : [];
  });
  const slips = new Set(
    Object.values(log)
      .filter((row) => !row.flagged && !row.assisted && row.first !== "unchecked")
      .flatMap((row) => row.slipIds ?? []),
  );
  return {
    lessonId: LESSON_1.id,
    day: localDay(),
    kind: mode,
    items,
    slips: SLIPS.filter(([id]) => slips.has(id)).map(([id, , better]) => ({
      id,
      said: id.replaceAll("-", " "),
      better,
    })),
    hadOpenAnswers: exercises.some(
      (e) =>
        e.kind === "respond" &&
        log[e.id] &&
        !log[e.id]?.flagged &&
        !log[e.id]?.assisted &&
        log[e.id]?.first !== "unchecked",
    ),
  };
}
export function readDraft(): Log {
  try {
    const data = JSON.parse(localStorage.getItem(DRAFT) ?? "{}") as Log;
    if (!data || Array.isArray(data)) return {};
    const log: Log = {};
    for (const e of LESSON_1.exercises) {
      const row = data[e.id];
      if (
        !row ||
        ![row.first, row.last].every((v) => ["correct", "incorrect", "unchecked"].includes(v)) ||
        !Number.isSafeInteger(row.attempts) ||
        row.attempts < 1 ||
        [row.slipIds, row.topics].some(
          (a) => a !== undefined && (!Array.isArray(a) || a.some((v) => typeof v !== "string")),
        )
      )
        break;
      log[e.id] = row;
    }
    return log;
  } catch {
    return {};
  }
}
export function saveDraft(log?: Log) {
  try {
    if (log) localStorage.setItem(DRAFT, JSON.stringify(log));
    else localStorage.removeItem(DRAFT);
    return true;
  } catch {
    return false;
  }
}
