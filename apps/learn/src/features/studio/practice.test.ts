import { describe, expect, it } from "vitest";
import { assess, model, task } from "./practice";
import { detect, gradeResponse } from "../lesson/grade";
import { LESSON_1 } from "../lesson/lesson1";

describe("Ben's follow-up", () => {
  it.each([
    "Let's wait until Thursday afternoon before confirming anything.",
    "I'd rather wait for the results. We'll have them Thursday afternoon.",
    "Monday is possible. I'll confirm Thursday afternoon.",
    "I wouldn't give them the green light just yet. Testing wraps up Thursday afternoon, and I'll call you then.",
    "I can't rule Monday out, but let's wait until Thursday afternoon to commit.",
    "We can't promise Monday. I'll call you tomorrow afternoon.",
    "It depends on testing. I'll let you know by Thursday afternoon.",
    "We won’t know until Thursday afternoon, so I’d hold off.",
    model,
    task.model,
  ])("accepts a cautious commitment: %s", (answer) => {
    const result = assess(answer);
    expect(result.success).toBe(true);
    for (const goal of result.goals) expect(answer).toContain(goal.quote);
  });
  it.each([
    "We still don’t know.",
    "You can tell them Monday. I’ll know Thursday afternoon.",
    "Absolutely. Monday is confirmed.",
    "We definitely won't know by Thursday afternoon.",
    "Thursday afternoon. Monday. Testing. Not certain.",
    "Maybe Monday, but I can't confirm by Thursday afternoon.",
    "I’ll know Thursday afternoon. Monday is confirmed.",
    "I can't say for certain. The meeting was Thursday afternoon.",
    "Wait until Thursday morning before confirming anything to the customer.",
  ])("withholds full credit: %s", (answer) => expect(assess(answer).success).toBe(false));
  it("distinguishes uncertainty from a negated deadline", () => {
    expect(assess("We still don't know.").count).toBe(1);
    expect(assess("We definitely won't know by Thursday afternoon.").count).toBe(0);
    expect(assess("Absolutely. Monday is confirmed.").count).toBe(0);
  });
  it("distinguishes a blunt opening from a missing deadline", () => {
    expect(assess("No, but I should know Thursday afternoon.").checks.map((c) => c.ok)).toEqual([
      true,
      true,
      false,
    ]);
    expect(
      assess(
        "Unfortunately no because it's unknown if we can have it done by then. Once I have more confidence in the completion date I will inform you.",
      ).count,
    ).toBe(1);
  });
  it("accepts the diplomacy in Robert's hallway reply and separates results from follow-up", () => {
    const reply =
      "Hi Ben I want to let you know that the test results will arrive Thursday afternoon I would hold off on launching on Monday Let's see what the results produce when the tests arrive and we'll decide together if we need to Delay The launch or not.";
    expect(assess(reply).checks.map((c) => c.ok)).toEqual([true, false, true]);
    expect(assess(reply + " I'll get back to you then.").success).toBe(true);
  });
});

describe("Dana's report and Marco's process", () => {
  it.each([
    "The parts came on time, but we still don't know what happened.",
    "The parts came yesterday. We definitely won't have it ready by tomorrow.",
  ])("does not infer a delay or promise from keywords: %s", (text) => {
    const dana = LESSON_1.exercises.find((e) => e.id === "l1-where-are-we");
    if (dana?.kind !== "respond") throw Error();
    expect(
      gradeResponse(text, dana.goals, dana.avoid, dana.minWords).goals.map((g) => g.ok),
    ).toEqual([false, false]);
  });
  it("quotes the actual alternative", () => {
    const marco = LESSON_1.exercises.find((e) => e.id === "l1-doubt");
    if (marco?.kind !== "say-better") throw Error();
    expect(marco.required.map((group) => detect(marco.model, { any: group.any }))).toEqual([
      "question",
      "walk me through",
    ]);
  });
});
