import { gradeResponse, normalize } from "../lesson/grade";
import { LESSON_1 } from "../lesson/lesson1";

const item = LESSON_1.exercises.find((exercise) => exercise.id === "l1-can-we-launch");
if (item?.kind !== "respond") throw new Error("Missing launch conversation");
export const task = item;
export const position = LESSON_1.exercises.indexOf(task) + 1;
export const total = LESSON_1.exercises.length;
export const model = task.model;

export function assess(answer: string) {
  const grade = gradeResponse(answer, task.goals, task.avoid, task.minWords, task.bonus);
  const hedge = grade.goals.find((g) => g.id === "uncertain")?.quote;
  const time = grade.goals.find((g) => g.id === "when")?.quote;
  const resultsOnly =
    /\b(?:test results|results|tests) (?:will |should )?(?:arrive|come in|be in|be ready) (?:on |by )?(?:tomorrow|thursday)\b/.test(
      normalize(answer),
    );
  const blunt = grade.avoid[0]?.quote;
  // A polite opening needs positive evidence. Silence or an unrelated answer earns nothing.
  const opening = normalize(answer).split(" ").slice(0, 28).join(" ");
  const soft =
    !blunt &&
    hedge &&
    !grade.tooShort &&
    /\b(?:hold off|let us|wait|depends|possible|might|may|would|can not|not sure|not yet|too soon|too early|cannot|not confirmed|not certain|do not know|pending|until|need to|could|not ready|should|maybe)\b/.test(
      opening,
    );
  const checks = [
    {
      ok: !!hedge,
      quote: hedge,
      label: "Monday is tentative",
      hint: "Keep Monday tentative. Try “It depends on the tests.”",
    },
    {
      ok: !!time,
      quote: time,
      label: "Clear follow-up time",
      hint: resultsOnly
        ? "You gave the timing for results. Add “I’ll get back to you then.”"
        : "Say when you’ll follow up. Try “I’ll call you Thursday afternoon.”",
    },
    {
      ok: !!soft,
      quote: blunt || (soft ? hedge : undefined),
      label: "Diplomatic opening",
      hint: "Open gently. Try “I’d hold off on that.”",
    },
  ];
  const count = checks.filter((c) => c.ok).length;
  return { ...grade, checks, count, success: count === checks.length && !grade.slips.length };
}
