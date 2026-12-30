import { describe, it, expect } from "vitest";
import { checkRewrite } from "./rewrite";
describe("Natural English", () => {
  const check = (answer: string) => checkRewrite("l1-doubt", answer);
  it.each([
    ["I have a question. Would you please explain the new process to me?", "topic before"],
    ["Could you walk me through the new process?", "step-by-step"],
    ["Would you mind explaining how the new process works?", "-ing"],
    ["Could you explain the new process?", "directly"],
    ["I have a question. Could you explain the new process to me?", "Question"],
    [
      "I'm not entirely clear on how the new process works. Could you go over it with me?",
      "review the process",
    ],
    ["Can you take me through the process?", "neutral"],
    ["Would you mind taking me through the new process?", "step-by-step"],
  ])("recognizes %s", (answer, point) => {
    const r = check(answer);
    expect(r?.title).toBe("Correct and professional");
    expect(r?.why).toContain(point);
    expect(r?.focus).toBeUndefined();
  });
  it("teaches genuine errors without inventing a second error", () => {
    const both = check("I have a doubt. Can you explain me the new process?");
    expect(both?.focus).toContain("doubt");
    expect(both?.focus).toContain("explain the new process");
    const order = check("Could you explain me how the new process works?");
    expect(order?.focus).toContain("explain how");
    expect(order?.focus).not.toContain("doubt");
    expect(check("I have a doubt. Can you explain the process?")?.title).toBe("The request works");
  });
  it("defers unusual, irrelevant or contradictory wording", () => {
    for (const s of [
      "Can we review the procedure together?",
      "Question",
      "Could you explain the new process? Don't tell me.",
      "Would you explain how the new process work?",
      "Could you go over it with me?",
    ])
      expect(check(s)).toBeUndefined();
    expect(checkRewrite("l1-actually", "We are working on the new version.")?.title).toBe(
      "Correct and natural",
    );
    expect(
      checkRewrite("l1-actually", "Currently we are working in the new version.")?.focus,
    ).toContain("working on");
  });
});
