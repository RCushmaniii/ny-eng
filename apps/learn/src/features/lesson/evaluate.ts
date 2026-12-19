import type { Exercise, Outcome, Point } from "./types";
import { gradeRephrase, gradeSpoken, gradeWord, detect, normalize } from "./grade";

export function solution(e: Exercise): string {
  switch (e.kind) {
    case "respond":
    case "say-better":
      return e.model;
    case "say":
      return e.text;
    case "say-words":
      return e.words.map((w) => w.word).join(", ");
    case "listen-choose":
      return e.options.find((o) => o.correct)?.text ?? "";
    case "listen-type":
      return e.audio;
    case "build":
      return e.answer.join(" ") + ".";
    case "fill":
      return e.parts
        .flatMap((p, i) => [p, e.gaps[i]?.accept[0] ?? ""])
        .join(" ")
        .trim()
        .replace(/ \./g, ".");
  }
}
export function gradeReply(
  e: Extract<Exercise, { kind: "respond" | "say" | "say-better" }>,
  answer: string,
  spoken: boolean,
  guided = false,
): Outcome {
  const mine = spoken ? { said: answer } : { given: answer };
  if (e.kind === "say") {
    const grade = gradeSpoken(e.text, [answer], e.watch);
    const lost = grade.words.filter((m) => !m.ok).map((m) => m.word);
    return {
      ...mine,
      status: grade.pass ? "correct" : spoken ? "unchecked" : "incorrect",
      selfReview: spoken && !grade.pass,
      headline: grade.pass
        ? spoken
          ? "Sentence recognized"
          : "Text matched"
        : "Check the wording",
      answer: e.text,
      points:
        spoken && !grade.pass
          ? []
          : grade.changedNegation
            ? [{ tone: "fix", title: "Check the negative wording. It changes the meaning." }]
            : lost.length
              ? [{ tone: "fix", title: "Check “" + lost.join("”, “") + "”" }]
              : [],
      explanation: e.note,
      noteLabel: "Pronunciation tip · not scored",
    };
  }
  if (!guided || e.kind === "respond") {
    return {
      ...mine,
      status: "unchecked",
      selfReview: true,
      open: true,
      answer: e.model,
      explanation: e.kind === "respond" ? e.note : e.why,
      spanish: e.kind === "say-better" ? e.spanish : undefined,
    };
  }
  {
    const grade = gradeRephrase(answer, e.required, e.banned);
    const points: Point[] = e.required.map((g) => {
      const quote = detect(answer, { any: g.any });
      return quote
        ? { tone: "good", title: "Natural wording", said: quote }
        : { tone: "fix", title: "Try “" + g.any[0] + "”" };
    });
    if (grade.meaningIssue)
      points.splice(0, points.length, { tone: "fix", title: grade.meaningIssue });
    else if (grade.tooShort)
      points.unshift({ tone: "fix", title: "Give a complete request or update." });
    for (const word of grade.usedBanned)
      points.push({
        tone: "fix",
        title: "Reconsider this phrase",
        said: detect(answer, { any: [word] }) ?? undefined,
      });
    return {
      ...mine,
      status: grade.correct ? "correct" : "incorrect",
      points,
      open: false,
      answer: e.model,
      explanation: e.why,
      spanish: e.spanish,
    };
  }
}

export function checkWord(
  word: Extract<Exercise, { kind: "say-words" }>["words"][number],
  answer: string,
  spoken: boolean,
) {
  return spoken
    ? gradeWord(word.word, word.accept ?? [], [answer]).pass
    : normalize(answer) === normalize(word.word);
}

interface Assessment {
  overall: "achieved" | "partial" | "missing";
  objectives: { id: string; status: string; evidence: string; advice: string }[];
  errors: { evidence: string; correction: string; reason: string }[];
  improvements: string[];
  coaching: string;
  review: string[];
  modelResponse: string;
  practice: string;
}
export async function evaluateReply(
  e: Exercise,
  outcome: Outcome,
  signal: AbortSignal,
): Promise<Outcome | null> {
  const answer = outcome.said ?? outcome.given;
  if (!answer || (e.kind !== "respond" && e.kind !== "say-better")) return null;
  const res = await fetch("/api/assess", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ exerciseId: e.id, answer, consent: true }),
    signal,
  });
  if (!res.ok) return null;
  const { assessment, mode } = (await res.json()) as { assessment: Assessment; mode: string };
  if (mode !== "live" || !assessment) return null;
  if (
    !["achieved", "partial", "missing"].includes(assessment.overall) ||
    !assessment.modelResponse?.trim() ||
    assessment.objectives?.length !==
      (e.kind === "respond" ? e.goals.length + e.avoid.length : e.required.length)
  )
    return null;
  const labels =
    e.kind === "respond"
      ? [...e.goals, ...e.avoid].map((g) => g.label)
      : ["Clear meaning", "Natural wording"];
  const points: Point[] = assessment.objectives.map((o, i) => ({
    tone: o.status === "achieved" ? "good" : "fix",
    title: o.status === "achieved" ? (labels[i] ?? "Goal met") : o.advice,
    said: o.evidence || undefined,
  }));
  for (const err of assessment.errors)
    points.push({
      tone: "fix",
      title: "Language correction",
      said: err.evidence,
      better: err.correction,
      detail: err.reason,
    });
  for (const advice of assessment.improvements)
    points.push({ tone: "tip", title: "Style suggestion", detail: advice });
  return {
    status: assessment.overall === "achieved" ? "correct" : "incorrect",
    headline: assessment.overall === "partial" ? "Almost there" : undefined,
    answer: assessment.modelResponse,
    points,
    open: true,
    explanation: assessment.coaching,
    practice: assessment.practice,
    topics: assessment.review,
    spanish: outcome.spanish,
    said: outcome.said,
    given: outcome.given,
  };
}
