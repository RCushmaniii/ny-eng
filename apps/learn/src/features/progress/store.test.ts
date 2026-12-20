import { describe, expect, it } from "vitest";
import {
  dayStreak,
  EMPTY_PROGRESS,
  listMistakes,
  localDay,
  mistakeStatus,
  parseProgress,
  recordSession,
  reviewQueue,
  summarize,
  type Progress,
  type SessionInput,
} from "./store";

const LESSON = "status-updates-1";

type Status = "correct" | "incorrect" | "unchecked";

function item(exerciseId: string, first: Status, final: Status = first) {
  return {
    exerciseId,
    label: `Focus of ${exerciseId}`,
    fix: `Answer to ${exerciseId}`,
    first,
    final,
  };
}

function lesson(day: string, items: SessionInput["items"], more: Partial<SessionInput> = {}) {
  return {
    lessonId: LESSON,
    kind: "lesson",
    day,
    items,
    slips: [],
    hadOpenAnswers: true,
    ...more,
  } as const;
}

function review(day: string, items: SessionInput["items"]): SessionInput {
  return { lessonId: LESSON, kind: "review", day, items, slips: [], hadOpenAnswers: false };
}

describe("recordSession", () => {
  it("records a lesson: one session, one practice day, 20 XP for the first finish plus 5 for the recovery", () => {
    const once = recordSession(
      EMPTY_PROGRESS,
      lesson("2026-12-17", [item("a", "correct"), item("b", "incorrect", "correct")]),
    );
    expect(once.sessions).toEqual([
      {
        lessonId: LESSON,
        kind: "lesson",
        day: "2026-12-17",
        checked: 2,
        firstTry: 1,
        afterReview: 2,
      },
    ]);
    expect(summarize(once, "2026-12-17", [LESSON])).toMatchObject({ xp: 25, streak: 1 });

    const twice = recordSession(once, lesson("2026-12-17", [item("a", "correct")]));
    expect(summarize(twice, "2026-12-17", [LESSON]).xp).toBe(25);
    expect(twice.sessions).toHaveLength(2);
  });

  it("does not change the progress it was given", () => {
    const before: Progress = { version: 1, events: [], sessions: [], mistakes: {} };
    recordSession(before, lesson("2026-12-17", [item("a", "incorrect")]));
    expect(before).toEqual({ version: 1, events: [], sessions: [], mistakes: {} });
  });

  it("leaves a skipped speaking exercise out of every count", () => {
    const progress = recordSession(
      EMPTY_PROGRESS,
      lesson("2026-12-17", [item("a", "correct"), item("spoken", "unchecked")]),
    );
    expect(progress.sessions[0]).toMatchObject({ checked: 1, firstTry: 1, afterReview: 1 });
    expect(progress.mistakes).toEqual({});
  });
});

describe("the mistakes log", () => {
  const missedTwice = [
    lesson("2026-12-15", [item("depends-on", "incorrect"), item("actually", "incorrect")]),
    lesson("2026-12-16", [item("depends-on", "incorrect"), item("actually", "correct")]),
  ].reduce(recordSession, EMPTY_PROGRESS);

  it("counts misses, and keeps the right answer with each one", () => {
    expect(missedTwice.mistakes["ex:depends-on"]).toEqual({
      key: "ex:depends-on",
      label: "Focus of depends-on",
      fix: "Answer to depends-on",
      exerciseId: "depends-on",
      misses: 2,
      streak: 0,
      lastMissed: "2026-12-16",
    });
  });

  it("moves a mistake from needs practice to improving to mastered", () => {
    const status = (progress: Progress, key: string) => {
      const entry = progress.mistakes[key];
      if (entry === undefined) throw new Error(`${key} is not logged`);
      return mistakeStatus(entry);
    };
    expect(status(missedTwice, "ex:depends-on")).toBe("practice");
    expect(status(missedTwice, "ex:actually")).toBe("improving");

    const mastered = recordSession(
      missedTwice,
      review("2026-12-17", [item("actually", "correct")]),
    );
    expect(status(mastered, "ex:actually")).toBe("mastered");

    // One more miss, and it is back to needing practice.
    const relapsed = recordSession(mastered, review("2026-12-18", [item("actually", "incorrect")]));
    expect(status(relapsed, "ex:actually")).toBe("practice");
    expect(relapsed.mistakes["ex:actually"]?.misses).toBe(2);
  });

  it("requires first-try success on two distinct later days", () => {
    const retry = (p: Progress, day: string) =>
      recordSession(p, review(day, [item("depends-on", "correct")]));
    const same = retry(retry(missedTwice, "2026-12-16"), "2026-12-16");
    expect(same.mistakes["ex:depends-on"]?.streak).toBe(0);
    const one = retry(retry(same, "2026-12-17"), "2026-12-17");
    expect(reviewQueue(one)).toContain("depends-on");
    expect(reviewQueue(retry(one, "2026-12-18"))).not.toContain("depends-on");
  });
  it("lists the most repeated open mistake first, and queues only what is not mastered", () => {
    expect(listMistakes(missedTwice).map((entry) => entry.key)).toEqual([
      "ex:depends-on",
      "ex:actually",
    ]);
    expect(reviewQueue(missedTwice)).toEqual(["depends-on", "actually"]);
    const mastered = recordSession(
      missedTwice,
      review("2026-12-17", [item("actually", "correct")]),
    );
    expect(reviewQueue(mastered)).toEqual(["depends-on"]);
  });

  it("never logs an exercise that was right the first time", () => {
    const clean = recordSession(EMPTY_PROGRESS, lesson("2026-12-17", [item("a", "correct")]));
    expect(listMistakes(clean)).toEqual([]);
    expect(reviewQueue(clean)).toEqual([]);
  });

  it("logs a pattern without treating unrelated answers as independent recall", () => {
    const slip = { id: "depend-of", said: "depends of", better: "depends on" };
    const made = recordSession(EMPTY_PROGRESS, lesson("2026-12-16", [], { slips: [slip] }));
    expect(made.mistakes["slip:depend-of"]).toMatchObject({
      label: "“depends of”",
      fix: "depends on",
      misses: 1,
      streak: 0,
    });
    // It is not an exercise, so it is listed but cannot be queued for practice.
    expect(reviewQueue(made)).toEqual([]);

    const clean = recordSession(made, lesson("2026-12-17", []));
    expect(clean.mistakes["slip:depend-of"]?.streak).toBe(0);
    // A session with no open answer says nothing about it.
    const silent = recordSession(made, lesson("2026-12-17", [], { hadOpenAnswers: false }));
    expect(silent.mistakes["slip:depend-of"]?.streak).toBe(0);
  });
});

describe("practice points for mistakes", () => {
  it("awards 5 XP for each mistake put right in practice, at most four a day", () => {
    const start = recordSession(
      EMPTY_PROGRESS,
      lesson(
        "2026-12-16",
        ["a", "b", "c", "d", "e"].map((id) => item(id, "incorrect")),
      ),
    );
    const practiced = recordSession(
      start,
      review(
        "2026-12-17",
        ["a", "b", "c", "d", "e"].map((id) => item(id, "correct")),
      ),
    );
    expect(summarize(practiced, "2026-12-17", [LESSON]).xp).toBe(20 + 4 * 5);
  });

  it("awards nothing for a mistake missed again", () => {
    const start = recordSession(EMPTY_PROGRESS, lesson("2026-12-16", [item("a", "incorrect")]));
    const again = recordSession(start, review("2026-12-17", [item("a", "incorrect")]));
    expect(summarize(again, "2026-12-17", [LESSON]).xp).toBe(20);
  });
});

describe("summarize", () => {
  it("has nothing to show before the first session", () => {
    expect(summarize(EMPTY_PROGRESS, "2026-12-17", [LESSON])).toMatchObject({
      xp: 0,
      streak: 0,
      best: null,
      lessons: [],
      week: { activeDays: 0, goal: 3, goalMet: false },
    });
  });

  it("counts practice days in the week, and the best first-try result over full lessons", () => {
    const progress = [
      lesson("2026-12-14", [item("a", "incorrect"), item("b", "correct")]),
      lesson("2026-12-16", [item("a", "correct"), item("b", "correct")]),
      review("2026-12-17", [item("a", "incorrect")]),
    ].reduce(recordSession, EMPTY_PROGRESS);
    const summary = summarize(progress, "2026-12-17", [LESSON]);
    expect(summary.week).toMatchObject({ activeDays: 3, goalMet: true });
    expect(summary.best).toBe(1);
    expect(summary.lessons).toHaveLength(2);
  });
});

describe("dayStreak", () => {
  const on = (...days: string[]) =>
    days.map((day) => ({ kind: "mission_completed", missionId: LESSON, day }) as const);

  it("protects weekends for a weekday schedule", () => {
    expect(dayStreak(on("2026-12-11", "2026-12-14"), "2026-12-14", true)).toBe(2);
    expect(dayStreak(on("2026-12-11"), "2026-12-13", true)).toBe(1);
    expect(dayStreak(on("2026-12-11"), "2026-12-15", true)).toBe(0);
  });
  it("counts consecutive days ending today", () => {
    expect(dayStreak(on("2026-12-15", "2026-12-16", "2026-12-17"), "2026-12-17")).toBe(3);
  });

  it("is still alive when today has no practice yet, and broken after a missed day", () => {
    expect(dayStreak(on("2026-12-15", "2026-12-16"), "2026-12-17")).toBe(2);
    expect(dayStreak(on("2026-12-14", "2026-12-15"), "2026-12-17")).toBe(0);
  });

  it("counts a day once however many sessions it had, across a month boundary", () => {
    expect(dayStreak(on("2026-11-30", "2026-12-01", "2026-12-01"), "2026-12-01")).toBe(2);
  });
});

describe("parseProgress", () => {
  it("round-trips what it saved", () => {
    const progress = recordSession(
      EMPTY_PROGRESS,
      lesson("2026-12-17", [item("a", "incorrect", "correct")]),
    );
    expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
  });

  it("starts from empty when storage holds nothing, rubbish or another shape", () => {
    for (const raw of [
      null,
      "",
      "not json",
      "[]",
      "{}",
      '{"version":2,"events":[],"sessions":[],"mistakes":{}}',
      '{"version":1,"events":"x","sessions":[],"mistakes":{}}',
      '{"version":1,"events":[{"kind":"mission_completed","day":"yesterday"}],"sessions":[],"mistakes":{}}',
      '{"version":1,"events":[],"sessions":[{"day":"2026-12-17"}],"mistakes":{}}',
      '{"version":1,"events":[],"sessions":[],"mistakes":{"a":{"key":"a"}}}',
    ]) {
      expect(parseProgress(raw), String(raw)).toEqual(EMPTY_PROGRESS);
    }
  });
});

describe("localDay", () => {
  it("uses the learner's own calendar day, not the UTC one", () => {
    // 11 p.m. on the 17th in Guadalajara is already the 18th in UTC.
    expect(localDay(new Date(2026, 11, 17, 23, 0))).toBe("2026-12-17");
    expect(localDay(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
  });
});
