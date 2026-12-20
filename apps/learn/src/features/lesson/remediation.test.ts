import { expect, it } from "vitest";
import { LESSON_1 } from "./lesson1";
import { gradeReply } from "./evaluate";
import { record, asSession } from "./session";
import { lessonStats } from "./results";
import { recordSession, reviewQueue, parseProgress, EMPTY_PROGRESS } from "../progress/store";
const exercises = LESSON_1.exercises;
for (const e of exercises) {
  if (e.kind !== "respond" && e.kind !== "say-better") continue;
  it(e.id + " does not grade free responses locally", () => {
    for (const text of [
      e.model,
      "I have a question Can you give me some details about the new process",
      "I have a question. Can you give me some details about the new process?",
      "unrelated",
    ]) {
      for (const spoken of [true, false]) {
        const result = gradeReply(e, text, spoken);
        expect(result).toMatchObject({
          open: true,
          status: "unchecked",
          selfReview: true,
          answer: e.model,
        });
        expect(result.said ?? result.given).toBe(text);
        const log = record({}, e, result);
        expect(lessonStats([e], log)).toMatchObject({
          checked: 0,
          unchecked: 0,
          selfReviewed: 1,
          missed: [],
        });
        const after = recordSession(EMPTY_PROGRESS, asSession([e], log, "practice"));
        expect(after.events).toEqual([]);
        expect(after.mistakes).toEqual({});
        expect(JSON.stringify(log)).not.toContain(text);
        expect(after.sessions[0]).toMatchObject({ checked: 0, completed: 1, skills: {} });
      }
    }
  });
}
it("keeps disputes separate across reload, skip and reassessment", () => {
  const e = exercises[8]!;
  for (const status of ["correct", "incorrect"] as const) {
    const log = record({}, e, { status });
    log[e.id]!.flagged = true;
    log[e.id]!.slipIds = ["doubt"];
    expect(lessonStats([e], log)).toMatchObject({
      disputed: 1,
      unchecked: 0,
      checked: 0,
      missed: [],
    });
    const session = asSession([e], log, "lesson");
    expect(session.slips).toEqual([]);
    const p = parseProgress(JSON.stringify(recordSession(EMPTY_PROGRESS, session)));
    expect(p.sessions[0]).toMatchObject({ completed: 1, checked: 0, firstTry: 0, skills: {} });
    expect(p.events).toEqual([]);
    expect(p.disputes).toEqual([e.id]);
    expect(reviewQueue(p)).toEqual([]);
    const skip = recordSession(p, asSession([e], record({}, e, { status: "unchecked" }), "review"));
    expect(skip.disputes).toEqual([e.id]);
    const shown = record({}, e, { status: "incorrect", headline: "Answer revealed" });
    expect(lessonStats([e], shown)).toMatchObject({ checked: 0, missed: [] });
    const reveal = recordSession(skip, asSession([e], shown, "review"));
    expect(reveal.sessions.at(-1)).toMatchObject({ checked: 0, skills: {} });
    expect(reveal.disputes).toEqual([e.id]);
    expect(reveal.events).toEqual([]);
    const timeout = record({}, e, { status: "unchecked", selfReview: true, open: true });
    for (const final of ["correct", "incorrect"] as const) {
      const retry = record(timeout, e, { status: final, open: true });
      const resolved = recordSession(p, asSession([e], retry, "review"));
      expect(resolved.disputes).toEqual([]);
      expect(resolved.sessions.at(-1)).toMatchObject({ checked: 0, practiced: [e.id], skills: {} });
      expect(lessonStats([e], retry)).toMatchObject({
        checked: 0,
        reassessed: 1,
        unchecked: 0,
        selfReviewed: 0,
      });
      expect(reviewQueue(resolved)).toEqual(final === "incorrect" ? [e.id] : []);
    }
    const next = recordSession(
      skip,
      asSession([e], record({}, e, { status: "correct" }), "review"),
    );
    expect(next.disputes).toEqual([]);
    expect(next.mistakes).toEqual({});
    expect(next.sessions[0]?.checked).toEqual(0);
  }
});
it("unmatched speech is not a language failure", () => {
  const e = exercises[0]!;
  if (e.kind !== "say") throw Error();
  expect(gradeReply(e, "noise", true).status).toBe("unchecked");
  expect(gradeReply(e, "noise", false).status).toBe("incorrect");
});

it("replaces a skip with the first real submission", () => {
  const e = exercises[1]!;
  const skip = record({}, e, { status: "unchecked" });
  const retry = record(skip, e, { status: "correct" });
  expect(lessonStats([e], retry)).toMatchObject({ checked: 1, firstTry: 1, unchecked: 0 });
  expect(recordSession(EMPTY_PROGRESS, asSession([e], retry, "lesson")).sessions[0]).toMatchObject({
    checked: 1,
    firstTry: 1,
  });
});
