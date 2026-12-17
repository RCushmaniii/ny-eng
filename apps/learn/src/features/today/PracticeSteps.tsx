/**
 * Building blocks for the guided practice on Today: a step heading that
 * takes focus, a one-correct-answer choice, a two-blank verb pattern repair
 * and a say-it-aloud self-check. None of them uses the microphone.
 */

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import type { ChoiceContent, SpeakContent } from "./content";

/* ------------------------------------------------------------------ */
/* Step list and heading                                               */
/* ------------------------------------------------------------------ */

export function StepList({ labels, current }: { labels: readonly string[]; current: number }) {
  return (
    <ol className="step-list" aria-label="Steps in this practice">
      {labels.map((label, index) => {
        const number = index + 1;
        const state = number < current ? "done" : number === current ? "current" : "upcoming";
        return (
          <li
            key={label}
            className={`step-list__item step-list__item--${state}`}
            aria-current={state === "current" ? "step" : undefined}
          >
            <span className="step-list__number" aria-hidden="true">
              {number}
            </span>
            <span>
              {label}
              {state === "done" && <span className="step-list__state"> · done</span>}
              {state === "current" && <span className="visually-hidden"> (current step)</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Heading for a step. Takes focus when the step appears. */
export function StepHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <h3 className="step-heading" tabIndex={-1} ref={ref}>
      {children}
    </h3>
  );
}

/* ------------------------------------------------------------------ */
/* Choice step                                                         */
/* ------------------------------------------------------------------ */

interface ChoiceStepProps {
  content: ChoiceContent;
  continueLabel: string;
  /** Called when the learner continues after finding the correct option. */
  onContinue: (firstChoiceCorrect: boolean) => void;
}

export function ChoiceStep({ content, continueLabel, onContinue }: ChoiceStepProps) {
  const announce = useAnnounce();
  const questionId = useId();
  const [tried, setTried] = useState<readonly string[]>([]);
  const [lastId, setLastId] = useState<string | null>(null);
  const [firstChoiceCorrect, setFirstChoiceCorrect] = useState<boolean | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);

  const last = content.options.find((option) => option.id === lastId) ?? null;
  const solved = last?.correct === true;

  useEffect(() => {
    if (solved) continueRef.current?.focus();
  }, [solved]);

  const choose = (optionId: string): void => {
    if (solved || tried.includes(optionId)) return;
    const option = content.options.find((candidate) => candidate.id === optionId);
    if (!option) return;
    if (firstChoiceCorrect === null) setFirstChoiceCorrect(option.correct);
    setTried([...tried, optionId]);
    setLastId(optionId);
    announce(`${option.correct ? "Correct." : "Not this one."} ${option.feedback}`);
  };

  return (
    <div className="step-body">
      <p className="question" id={questionId}>
        {content.question}
      </p>
      <ul className="option-list" aria-labelledby={questionId}>
        {content.options.map((option) => {
          const wasTried = tried.includes(option.id);
          const isCorrectPick = wasTried && option.correct;
          const isWrongPick = wasTried && !option.correct;
          const locked = solved || wasTried;
          return (
            <li key={option.id}>
              <button
                type="button"
                className={`option${isCorrectPick ? " option--correct" : ""}${isWrongPick ? " option--wrong" : ""}`}
                aria-disabled={locked}
                onClick={() => choose(option.id)}
              >
                <span className="option__text">{option.text}</span>
                {isCorrectPick && <span className="option__state">Correct</span>}
                {isWrongPick && <span className="option__state">Not this one</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {last && (
        <p className={`feedback ${last.correct ? "feedback--good" : "feedback--retry"}`}>
          <strong>{last.correct ? "Correct. " : "Not this one. "}</strong>
          {last.feedback}
          {!last.correct && " Choose again."}
        </p>
      )}

      {solved && (
        <div className="actions">
          <button
            type="button"
            className="btn btn--primary"
            ref={continueRef}
            onClick={() => onContinue(firstChoiceCorrect === true)}
          >
            {continueLabel}
          </button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Verb pattern repair                                                 */
/* ------------------------------------------------------------------ */

interface RepairStepProps {
  before: string;
  middle: string;
  after: string;
  options: readonly string[];
  answers: readonly [string, string];
  rule: string;
  complete: string;
  /** Extra help shown under the exercise (for example a note in Spanish). */
  help?: ReactNode;
  continueLabel: string;
  onContinue: (firstTryCorrect: boolean) => void;
}

export function RepairStep(props: RepairStepProps) {
  const announce = useAnnounce();
  const firstId = useId();
  const secondId = useId();
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [checked, setChecked] = useState<null | { first: boolean; second: boolean }>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [firstTryCorrect, setFirstTryCorrect] = useState<boolean | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);

  const solved = checked?.first === true && checked.second === true;

  useEffect(() => {
    if (solved) continueRef.current?.focus();
  }, [solved]);

  const check = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (solved) return;
    if (first === "" || second === "") {
      const text = "Choose a word for both blanks, then check your answer.";
      setMessage(text);
      announce(text);
      return;
    }
    const result = { first: first === props.answers[0], second: second === props.answers[1] };
    const allCorrect = result.first && result.second;
    if (firstTryCorrect === null) setFirstTryCorrect(allCorrect);
    setChecked(result);

    if (allCorrect) {
      const text = `Correct. ${props.rule}`;
      setMessage(text);
      announce(text);
      return;
    }
    const wrong = [
      !result.first ? "the first blank" : null,
      !result.second ? "the second blank" : null,
    ]
      .filter((part): part is string => part !== null)
      .join(" and ");
    const text = `Not yet. ${props.rule} Change ${wrong} and check again.`;
    setMessage(text);
    announce(text);
  };

  const blankState = (correct: boolean | undefined): string =>
    correct === undefined ? "" : correct ? " field--good" : " field--retry";

  return (
    <form className="step-body" onSubmit={check} noValidate>
      <p className="question">Complete the sentence.</p>
      <p className="cloze" aria-hidden="true">
        {props.before} <span className="cloze__blank">{first === "" ? "1" : first}</span>{" "}
        {props.middle} <span className="cloze__blank">{second === "" ? "2" : second}</span>{" "}
        {props.after}
      </p>

      <div className="blank-fields">
        <div className={`field${blankState(checked?.first)}`}>
          <label htmlFor={firstId}>
            Blank 1: {props.before} <span aria-hidden="true">___</span>
            <span className="visually-hidden">blank</span> {props.middle}
          </label>
          <select
            id={firstId}
            value={first}
            disabled={solved}
            onChange={(event) => {
              setFirst(event.target.value);
              setChecked(null);
            }}
          >
            <option value="">Choose a word</option>
            {props.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {checked && <p className="field__state">{checked.first ? "Correct" : "Not yet"}</p>}
        </div>
        <div className={`field${blankState(checked?.second)}`}>
          <label htmlFor={secondId}>
            Blank 2: {props.middle} <span aria-hidden="true">___</span>
            <span className="visually-hidden">blank</span> {props.after}
          </label>
          <select
            id={secondId}
            value={second}
            disabled={solved}
            onChange={(event) => {
              setSecond(event.target.value);
              setChecked(null);
            }}
          >
            <option value="">Choose a word</option>
            {props.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {checked && <p className="field__state">{checked.second ? "Correct" : "Not yet"}</p>}
        </div>
      </div>

      {message !== null && (
        <p className={`feedback ${solved ? "feedback--good" : "feedback--retry"}`}>
          {message}
          {solved && (
            <>
              {" "}
              <span className="feedback__example">“{props.complete}”</span>
            </>
          )}
        </p>
      )}

      {props.help}

      <div className="actions">
        {solved ? (
          <button
            type="button"
            className="btn btn--primary"
            ref={continueRef}
            onClick={() => props.onContinue(firstTryCorrect === true)}
          >
            {props.continueLabel}
          </button>
        ) : (
          <button type="submit" className="btn btn--primary">
            Check answer
          </button>
        )}
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Say it aloud                                                        */
/* ------------------------------------------------------------------ */

interface SpeakStepProps {
  content: SpeakContent;
  finishLabel: string;
  /** Called with the number of self-check boxes ticked. */
  onFinish: (checkedCount: number) => void;
}

export function SpeakStep({ content, finishLabel, onFinish }: SpeakStepProps) {
  const groupId = useId();
  const [ticked, setTicked] = useState<readonly boolean[]>(() => content.checks.map(() => false));

  const toggle = (index: number): void => {
    setTicked(ticked.map((value, position) => (position === index ? !value : value)));
  };

  return (
    <div className="step-body">
      <p className="question">{content.prompt}</p>
      <p className="hint">
        Say it out loud. This step does not use the microphone and nothing is recorded.
      </p>

      <details className="disclosure">
        <summary>Show a model answer</summary>
        <p className="model-answer">“{content.modelAnswer}”</p>
      </details>

      <fieldset className="checks">
        <legend id={groupId}>Check yourself</legend>
        {content.checks.map((label, index) => (
          <label key={label} className="check">
            <input
              type="checkbox"
              checked={ticked[index] === true}
              onChange={() => toggle(index)}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <div className="actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onFinish(ticked.filter(Boolean).length)}
        >
          {finishLabel}
        </button>
      </div>
    </div>
  );
}
