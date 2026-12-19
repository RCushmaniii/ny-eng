import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Icon, Player } from "../studio/Sound";
import { choiceOutcome } from "./exercises";
import type { ListenChooseExercise, Outcome } from "./types";

interface ListeningProps {
  exercise: ListenChooseExercise;
  name: string;
  portrait: string;
  result: Outcome | null;
  track: ReactNode;
  last: boolean;
  canSave: boolean;
  retrying: boolean;
  recovered: boolean;
  recoveryXp: number;
  flagged: boolean;
  flag(): void;
  submit(value: Outcome): void;
  retry(): void;
  next(): void;
}

function VoiceMessage({
  name,
  portrait,
  text,
  onUnavailable,
}: {
  onUnavailable: (v: true) => void;
  name: string;
  portrait: string;
  text: string;
}) {
  return (
    <div className="voice-message">
      <span
        className="speaker-crop"
        aria-hidden="true"
        style={{ backgroundImage: "url(" + portrait + ")" }}
      />
      <div className="message-body">
        <div className="sender">
          <strong>{name}</strong> · Voice message
        </div>
        <Player text={text} onUnavailable={onUnavailable} label={"Play message from " + name} />
      </div>
    </div>
  );
}

function AnswerTiles({
  exercise,
  selected,
  choose,
  result,
  titleId,
}: {
  exercise: ListenChooseExercise;
  selected: number | null;
  choose(index: number): void;
  result: Outcome | null;
  titleId: string;
}) {
  const group = useId();
  return (
    <fieldset className="answer-tiles" aria-labelledby={titleId} disabled={!!result}>
      {exercise.options.map((option, index) => {
        const chosen =
          selected === index && (result?.status !== "unchecked" || !!result.audioUnavailable);
        const marked =
          result &&
          (result.status !== "unchecked" ||
            result.audioUnavailable ||
            result.headline === "Answer revealed");
        const state =
          marked && option.correct ? "right" : chosen ? (marked ? "miss" : "picked") : "";
        return (
          <label key={option.text} className="answer-tile" data-state={state}>
            <input type="radio" name={group} checked={chosen} onChange={() => choose(index)} />
            <span>{option.text}</span>
            {state && state !== "picked" && (
              <Icon name={state === "miss" ? "cross" : "check"} size={22} />
            )}
            {state === "right" && <span className="focus-sr">Correct answer</span>}
            {state === "miss" && <span className="focus-sr">Your answer was incorrect</span>}
          </label>
        );
      })}
    </fieldset>
  );
}

export function ListeningFocus(props: ListeningProps) {
  const { exercise, result, submit, canSave, recoveryXp } = props;
  const [unavailable, setUnavailable] = useState(false);
  const [selected, choose] = useState<number | null>(null);
  const heading = useId();
  const status = useId();
  const proceed = useRef<HTMLButtonElement>(null);
  const right = exercise.options.find((option) => option.correct)!;
  const skipped =
    result?.status === "unchecked" &&
    !result.audioUnavailable &&
    result.headline !== "Answer revealed";
  const revealed = result?.headline === "Answer revealed";
  const good = result?.status === "correct";
  const title = result?.audioUnavailable
    ? "Audio unavailable · Unscored"
    : skipped
      ? "Skipped"
      : revealed
        ? "Answer revealed"
        : good
          ? props.recovered
            ? "Nicely recovered!"
            : "Exactly right!"
          : "Not quite";
  const wrong = result?.status === "incorrect" && !props.flagged;
  const picked = selected === null ? null : exercise.options[selected];
  useEffect(() => {
    if (result) proceed.current?.focus();
  }, [result]);

  return (
    <section className="session listening-focus">
      {props.track}
      <div className="listening-body">
        <h1 id={heading} tabIndex={-1}>
          {exercise.question}
        </h1>
        {exercise.context && <p className="cue">{exercise.context}</p>}
        <VoiceMessage
          name={props.name}
          portrait={props.portrait}
          text={exercise.audio}
          onUnavailable={setUnavailable}
        />
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (selected !== null && !result) {
              const outcome = choiceOutcome(exercise, selected);
              submit(
                unavailable
                  ? { ...outcome, status: "unchecked", selfReview: true, audioUnavailable: true }
                  : outcome,
              );
            }
          }}
        >
          <AnswerTiles
            exercise={exercise}
            selected={selected}
            choose={choose}
            result={result}
            titleId={heading}
          />
          {!result ? (
            <div className="focus-actions">
              <button className="main-cta lesson-check" type="submit" disabled={selected === null}>
                Check
              </button>
              {selected === null && (
                <button
                  type="button"
                  onClick={() =>
                    submit({
                      status: "unchecked",
                      headline: "Answer revealed",
                      answer: right.text,
                      transcript: exercise.audio,
                      explanation: right.why,
                    })
                  }
                >
                  Show answer
                </button>
              )}
              <button
                type="button"
                onClick={props.retrying ? props.next : () => submit({ status: "unchecked" })}
              >
                {props.retrying ? (props.last ? "Finish challenge" : "Continue") : "Skip"}
              </button>
            </div>
          ) : (
            <>
              <div className="focus-actions reviewed">
                <div className="focus-verdict" id={status} role="status">
                  <strong>{title}</strong>
                  {props.flagged && <p>Disputed · Excluded from accuracy and mistakes</p>}
                  {!props.flagged && good && recoveryXp > 0 && (
                    <span className="reward">+{recoveryXp} XP at finish</span>
                  )}
                  {!skipped && <p>{picked?.why ?? right.why}</p>}
                </div>
                {wrong && (
                  <button
                    type="button"
                    ref={proceed}
                    aria-describedby={status}
                    className="main-cta"
                    onClick={props.retry}
                  >
                    <Icon name="repeat" /> Try again
                  </button>
                )}
                <button
                  type="button"
                  ref={wrong ? undefined : proceed}
                  aria-describedby={wrong ? undefined : status}
                  className={wrong ? undefined : "main-cta"}
                  onClick={props.next}
                >
                  {props.last ? "Finish challenge" : "Continue"} <Icon name="arrow" />
                </button>
              </div>
              {props.flagged && (
                <button type="button" className="dispute" onClick={props.flag}>
                  Undo dispute
                </button>
              )}
              {!skipped && (
                <div className="focus-more">
                  <details>
                    <summary>Why?</summary>
                    <p>{exercise.coaching ?? right.why}</p>
                    <blockquote>“{exercise.audio}”</blockquote>
                    {!revealed && !result.audioUnavailable && !props.flagged && (
                      <button type="button" className="dispute" onClick={props.flag}>
                        I disagree with this check
                      </button>
                    )}
                  </details>
                </div>
              )}
            </>
          )}
        </form>
        {!canSave && (
          <p role="alert">Browser storage unavailable. Stay on this page to keep your place.</p>
        )}
      </div>
    </section>
  );
}
