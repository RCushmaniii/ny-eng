import { test, expect } from "vitest";
import { changes, summary, type Review } from "./evidence";
test("a comparison needs verified improvement on the coached skill without a new risk", () => {
  const first: Review = { priority: "risk", assessment: { fidelity: "missed", action: "met" } };
  const second: Review = {
    clean: true,
    assessment: {
      objective: "met",
      option: "met",
      certainty: "met",
      fidelity: "met",
      action: "met",
    },
  };
  expect(changes(first, second).gain).toBe(true);
  expect(changes(first, { ...second, withheld: true }).gain).toBe(false);
  expect(changes(first, { assessment: { fidelity: "met" } }).title).toContain("closer");
  expect(changes(first, { assessment: { fidelity: "met", action: "missed" } }).gain).toBe(false);
  expect(changes(first, first).gain).toBe(false);
  expect(summary({ first: second.assessment, retry: { action: "missed" } }, "action")).toBe(
    "Keep practicing",
  );
  expect(summary({ transfer: second.assessment, edited: true }, "action")).toBe(
    "Shown with editing",
  );
});
test("guided transfer stays separate from edited and independent work", () => {
  expect(
    summary({ transfer: { action: "missed" }, transferRetry: { action: "met" } }, "action"),
  ).toContain("guidance");
  expect(summary({ transferRetry: { action: "met" } }, "action")).toContain("guidance");
  expect(summary({ transfer: { action: "met" } }, "action")).toBe("Shown in the new situation");
});
