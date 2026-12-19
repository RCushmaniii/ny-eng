import { Fragment, useId, useMemo, useState, type FormEvent } from "react";
import { diagnoseBuild, gradeMessage, gradeFill, seededShuffle } from "./grade";
import { Player } from "../studio/Sound";
import type {
  BuildExercise,
  Exercise,
  FillExercise,
  ListenChooseExercise,
  ListenTypeExercise,
  Outcome,
  Point,
} from "./types";
interface ViewProps<T extends Exercise> {
  exercise: T;
  locked: boolean;
  onSubmit(outcome: Outcome): void;
}
export function choiceOutcome(exercise: ListenChooseExercise, chosen: number): Outcome {
  const picked = exercise.options[chosen];
  const right = exercise.options.find((option) => option.correct);
  if (picked === undefined || right === undefined) throw new Error("Invalid listening option");
  return picked.correct
    ? { status: "correct", given: picked.text, explanation: picked.why, transcript: exercise.audio }
    : {
        status: "incorrect",
        answer: right.text,
        points: [{ tone: "fix", title: "Why your choice does not fit", detail: picked.why }],
        explanation: right.why,
        transcript: exercise.audio,
        given: picked.text,
      };
}

export function ListenType({ exercise, locked, onSubmit }: ViewProps<ListenTypeExercise>) {
  const inputId = useId();
  const [unavailable, setUnavailable] = useState(false);
  const [typed, setTyped] = useState("");

  const submit = (event: FormEvent): void => {
    event.preventDefault();
    if (locked || typed.trim() === "") return;
    if (unavailable) {
      onSubmit({
        status: "unchecked",
        selfReview: true,
        audioUnavailable: true,
        given: typed.trim(),
        answer: exercise.audio,
        explanation: exercise.note,
      });
      return;
    }
    const grade = gradeMessage(exercise, typed);

    onSubmit(
      grade.correct
        ? {
            status: "correct",
            given: typed.trim(),
            explanation: grade.typo ? `One small typo, accepted. ${exercise.note}` : exercise.note,
            transcript: exercise.audio,
          }
        : {
            status: "incorrect",
            answer: exercise.audio,
            ...(/\bshould of\b/i.test(typed)
              ? { headline: "Writing tip · should’ve", skill: "grammar" as const }
              : {}),
            explanation: exercise.note,
            given: typed.trim(),
            points: grade.words
              .filter((word) => !word.ok)
              .map((word) => ({
                tone: "fix",
                title: "Check the spelling or placement of “" + word.word + "”",
              })),
          },
    );
  };

  return (
    <form className="exercise" onSubmit={submit}>
      <Player text={exercise.audio} onUnavailable={setUnavailable} />
      <div className="field">
        <label htmlFor={inputId} className={exercise.excerpt ? "message-gap" : "visually-hidden"}>
          {exercise.excerpt
            ? exercise.audio.replace(exercise.excerpt, " ______ ")
            : "Your transcription"}
        </label>
        <textarea
          id={inputId}
          rows={2}
          placeholder={exercise.excerpt ? "Missing words…" : "Your transcription…"}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          readOnly={locked}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
        />
      </div>

      {!locked && (
        <button
          type="submit"
          className="btn btn--primary lesson-check"
          disabled={typed.trim() === ""}
        >
          Check
        </button>
      )}
    </form>
  );
}

/* ---------- Phrase construction ---------- */

export function Build({ exercise, locked, onSubmit }: ViewProps<BuildExercise>) {
  const tiles = useMemo(
    () =>
      seededShuffle(
        [...exercise.answer, ...exercise.distractors.map((trap) => trap.word)].map((text, key) => ({
          text,
          key,
        })),
        exercise.id,
      ),
    [exercise],
  );
  const [chosen, setChosen] = useState<number[]>([]);
  const textOf = (key: number): string => tiles.find((tile) => tile.key === key)?.text ?? "";

  const check = (): void => {
    if (locked || chosen.length === 0) return;
    const words = chosen.map(textOf);
    const diagnosis = diagnoseBuild(
      words,
      [exercise.answer, ...exercise.alsoAccept],
      exercise.target.words,
    );
    if (diagnosis.correct) {
      onSubmit({ status: "correct", given: words.join(" "), explanation: exercise.why });
      return;
    }

    // Name what was right, then each place the sentence differs and why.
    const points: Point[] = [];
    if (diagnosis.targetOk) {
      points.push({
        tone: "good",
        title: `You used “${exercise.target.label}” correctly`,
      });
    }
    for (const difference of diagnosis.differences) {
      const trap = exercise.distractors.find((item) => difference.yours.includes(item.word));
      const sameWords =
        [...difference.yours].sort().join(" ") === [...difference.correct].sort().join(" ");
      const yours = difference.yours.join(" ");
      const correct = difference.correct.join(" ");
      points.push({
        tone: "fix",
        title:
          trap !== undefined
            ? "Wrong word"
            : sameWords
              ? "Word order"
              : yours === ""
                ? "A word is missing"
                : correct === ""
                  ? "An extra word"
                  : "Word order and an extra word",
        ...(yours === "" ? {} : { said: yours }),
        ...(correct === "" ? {} : { better: correct }),
        ...(trap === undefined ? {} : { detail: trap.why }),
      });
    }
    onSubmit({
      status: "incorrect",
      answer: `${diagnosis.closest.join(" ")}.`,
      points,
      given: `${words.join(" ")}.`,
      // The rule is worth repeating only when the pattern itself went wrong.
      ...(diagnosis.targetOk ? {} : { explanation: exercise.why }),
    });
  };

  return (
    <div className="exercise">
      <p className="exercise__context">{exercise.prompt}</p>
      <div className="build-row" aria-label="Your sentence" role="group">
        {chosen.length === 0 && (
          <span className="build-row__empty">Select the phrases in order</span>
        )}
        {chosen.map((key) => (
          <button
            key={key}
            type="button"
            className="tile tile--placed"
            disabled={locked}
            aria-label={`Remove ${textOf(key)}`}
            onClick={() => setChosen(chosen.filter((k) => k !== key))}
          >
            {textOf(key)}
          </button>
        ))}
      </div>
      {!locked && (
        <div className="tile-bank" aria-label="Phrase bank" role="group">
          {tiles.map((tile) => {
            const used = chosen.includes(tile.key);
            return (
              <button
                key={tile.key}
                type="button"
                className={`tile${used ? " tile--used" : ""}`}
                disabled={used}
                onClick={() => setChosen([...chosen, tile.key])}
              >
                {tile.text}
              </button>
            );
          })}
        </div>
      )}
      {!locked && (
        <button
          type="button"
          className="btn btn--primary lesson-check"
          disabled={chosen.length === 0}
          onClick={check}
        >
          Check
        </button>
      )}
    </div>
  );
}

/* ---------- Fill the gaps ---------- */

/** One decision per gap. Commit once, on the last selection. */
export function Fill({ exercise, locked, onSubmit }: ViewProps<FillExercise>) {
  const [chosen, setChosen] = useState<string[]>([]);
  const index = chosen.length;
  const pick = (word: string) => {
    if (locked) return;
    const next = [...chosen, word];
    if (next.length < exercise.gaps.length) {
      setChosen(next);
      return;
    }
    const checks = gradeFill(next, exercise.gaps);
    const points: Point[] = exercise.gaps.map((gap, i) => ({
      tone: checks[i] ? "good" : "fix",
      title: gap.why,
      said: next[i]!,
      ...(checks[i] ? {} : { better: gap.accept[0]! }),
    }));
    onSubmit({
      given: next.join(" · "),
      status: checks.every(Boolean) ? "correct" : "incorrect",
      points,
      explanation: exercise.note,
    });
  };

  return (
    <>
      <p className="pattern-hint">{exercise.prompt}</p>
      <PatternLine exercise={exercise} chosen={chosen} />
      <div
        className="pattern-choices"
        role="group"
        aria-label={"Word " + (index + 1) + " of " + exercise.gaps.length}
      >
        {exercise.choices.map((word) => (
          <button key={word} disabled={locked} type="button" onClick={() => pick(word)}>
            {word}
          </button>
        ))}
      </div>
      {index > 0 && (
        <button
          type="button"
          className="pattern-undo"
          onClick={() => setChosen(chosen.slice(0, -1))}
        >
          Undo
        </button>
      )}
    </>
  );
}

export function PatternLine({
  exercise,
  chosen,
  complete = false,
}: {
  exercise: FillExercise;
  chosen: readonly string[];
  complete?: boolean;
}) {
  return (
    <h1 className="pattern-line" tabIndex={-1} aria-live="polite">
      {exercise.parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < exercise.gaps.length && (
            <>
              {" "}
              <span data-current={!complete && i === chosen.length} className="pattern-slot">
                {chosen[i] || <span className="visually-hidden">blank {i + 1}</span>}
              </span>{" "}
            </>
          )}
        </Fragment>
      ))}
    </h1>
  );
}
