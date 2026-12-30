import type { Advice } from "../ben/Coaching";
export type Skill =
  | "fidelity"
  | "certainty"
  | "option"
  | "action"
  | "grammar"
  | "effectiveness"
  | "objective"
  | "naturalness";
export type Marks = Partial<Record<Skill, "met" | "missed" | "unknown" | "inapplicable">>;
export type Review = Advice & {
  priority?: "risk" | "option" | "action" | "grammar" | "style";
  assessment?: Marks;
};
export type Turn = {
  text: string;
  original: string;
  source: "typed" | "recognition" | "edited" | "confirmed";
};
export type Attempt = { turns: Turn[]; review: Review; guided: boolean; question: string };
export function openingTarget(a: Attempt) {
  const q = a.review.quote;
  return (
    !!q && a.turns.length === 2 && !!a.turns[0]?.text.includes(q) && !a.turns[1]?.text.includes(q)
  );
}
export const focus = {
  risk: "Be precise about what’s confirmed.",
  option: "Offer one option you can deliver.",
  action: "Propose a clear next step.",
  grammar: "Make the sentence work in English.",
  style: "Make your point more directly.",
};
export function target(r: Review) {
  return r.priority
    ? focus[r.priority]
    : r.clean
      ? "You’re ready for the next challenge"
      : "Practice without a score";
}
export const skills: [Skill, string][] = [
  ["fidelity", "Managing expectations"],
  ["certainty", "Communicating certainty"],
  ["action", "Proposing a next step"],
  ["grammar", "Professional grammar"],
];
export function changes(a: Review, b: Review) {
  const x = a.assessment,
    y = b.assessment;
  const check = { title: "Practice without a score", gain: false };
  if (!x || !y || a.withheld || b.withheld) return check;
  const critical: Skill[] = ["fidelity", "certainty", "option", "action"];
  if (
    critical.some((k) => x[k] === "met" && y[k] === "missed") ||
    (b.priority === "risk" && a.priority !== "risk")
  )
    return { title: "Let’s revisit your commitment", gain: false };
  const keys: Skill[] =
    a.priority === "risk"
      ? ["fidelity", "certainty"]
      : a.priority === "option"
        ? ["option"]
        : a.priority === "action"
          ? ["action"]
          : [];
  const gain = keys.some((k) => x[k] === "missed" && y[k] === "met");
  if (
    gain &&
    critical.every((k) => y[k] === "met") &&
    y.objective === "met" &&
    b.priority !== "risk"
  )
    return { title: "Look how you improved", gain: true };
  if (gain) return { title: "You’re getting closer", gain: false };
  if (a.clean && b.clean) return { title: "Another effective approach", gain: false };
  if (b.clean) return { title: "Your revised answer", gain: false };
  return { title: "Let’s work on one more thing", gain: false };
}
export type History = {
  first?: Marks;
  retry?: Marks;
  transfer?: Marks;
  transferRetry?: Marks;
  point?: Review["priority"];
  edited?: boolean;
  typed?: boolean;
  revised?: boolean;
};
export function summary(h: History, k: Skill) {
  if (h.transferRetry?.[k] === "met" && h.transfer?.[k] !== "met")
    return "Shown with guidance in the new situation";
  if (h.transferRetry?.[k] === "missed") return "Keep practicing";
  if (h.transfer?.[k] === "met")
    return h.edited
      ? "Shown with editing"
      : h.typed
        ? "Shown in a written response"
        : "Shown in the new situation";
  if (h.transfer?.[k] === "missed") return "Keep practicing";
  if (h.retry?.[k] === "met")
    return !h.revised && h.first?.[k] === "missed" && k !== "grammar"
      ? "Improved in guided practice"
      : "Shown in guided practice";
  if (h.retry?.[k] === "missed") return "Keep practicing";
  if (h.first?.[k] === "met") return "Shown in the first challenge";
  if (h.first?.[k] === "missed") return "Keep practicing";
  return "Not assessed";
}
// Only known skill labels, never the words that were spoken or typed.
const key = "ee.pressure.v1";
export function save(h: History) {
  try {
    sessionStorage.setItem(key, JSON.stringify(h));
  } catch {
    /* Storage can be disabled. */
  }
}
export function recent(): History | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(key) ?? "null");
    return v &&
      [v.first, v.retry, v.transfer, v.transferRetry].some((m) =>
        skills.some(([k]) => m?.[k] === "met" || m?.[k] === "missed"),
      )
      ? v
      : null;
  } catch {
    return null;
  }
}
export function forget() {
  try {
    sessionStorage.removeItem(key);
  } catch {
    /* session only */
  }
}
