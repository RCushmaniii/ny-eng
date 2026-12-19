/**
 * The 60-second CEO challenge: the free public sample of Executive English.
 *
 * Deliberately:
 * - Anonymous and stateless. No account, no storage, no network calls of its
 *   own; the audio is static files played by native <audio> controls.
 * - NO microphone. This site sends `microphone=()` on every path, and the
 *   sample is self-assessed by design. Voice capture lives in apps/learn.
 * - No course credit and no saved score. The results screen says so.
 * - Timers are optional. Untimed is the default path.
 * - Step changes move focus to the new heading; feedback is announced through
 *   one polite live region. The timer is never announced second by second.
 *
 * The same content is written out as plain HTML under the island (see
 * ChallengePage.astro) so it is readable without JavaScript.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  approaches,
  BRIEF_SECONDS,
  ceoQuestion,
  facts,
  financeUpdate,
  FOLLOW_UP_SECONDS,
  modelOpening,
  questions,
  selfCheck,
  ui,
  type ChallengeUi,
  type Clip,
  type Lang,
} from "@data/executive-english/challenge";

const TOTAL_STEPS = questions.length + 2;
const BRIEF_STEP = questions.length;
const FOLLOW_UP_STEP = questions.length + 1;

type Step = number | "review";

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function FactsTable({ lang, t }: { lang: Lang; t: ChallengeUi }) {
  return (
    <figure className="ee-facts">
      <figcaption>
        {t.factsCaption} <span className="ee-facts__note">{t.fictional}</span>
      </figcaption>
      <dl>
        {facts.map((fact) => (
          <div key={fact.id}>
            <dt>{fact.label[lang]}</dt>
            <dd lang="en">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function ClipPlayer({ clip, label, t }: { clip: Clip; label: string; t: ChallengeUi }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [rate, setRate] = useState("1");
  const selectId = `ee-speed-${clip.id}`;

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = Number(rate);
  }, [rate]);

  return (
    <div className="ee-player">
      <p className="ee-player__label" id={`ee-clip-${clip.id}`}>
        {label}
      </p>
      <div className="ee-player__row">
        <audio
          ref={audioRef}
          controls
          preload="metadata"
          src={clip.src}
          aria-labelledby={`ee-clip-${clip.id}`}
          onPlay={(event) => {
            event.currentTarget.playbackRate = Number(rate);
          }}
        />
        <label className="ee-player__speed" htmlFor={selectId}>
          <span>{t.speedLabel}</span>
          <select id={selectId} value={rate} onChange={(event) => setRate(event.target.value)}>
            <option value="0.8">0.8×</option>
            <option value="1">1×</option>
            <option value="1.2">1.2×</option>
          </select>
        </label>
      </div>
    </div>
  );
}

function PracticeTimer({
  seconds,
  t,
  announce,
}: {
  seconds: number;
  t: ChallengeUi;
  announce: (message: string) => void;
}) {
  const [remaining, setRemaining] = useState(seconds);
  const [state, setState] = useState<"idle" | "running" | "paused" | "done">("idle");

  useEffect(() => {
    if (state !== "running") return;
    const id = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(id);
          setState("done");
          announce(t.timerDone);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [state, announce, t.timerDone]);

  const start = () => {
    setRemaining(seconds);
    setState("running");
    announce(t.timerStarted(seconds));
  };
  const reset = () => {
    setRemaining(seconds);
    setState("idle");
  };

  return (
    <div className="ee-timer" data-state={state}>
      <p className="ee-timer__readout">
        {state === "idle" && t.untimedNote}
        {(state === "running" || state === "paused") && t.timerRemaining(formatClock(remaining))}
        {state === "done" && t.timerDone}
      </p>
      <div className="ee-timer__controls">
        {state === "idle" && (
          <button type="button" className="ee-btn ee-btn--quiet" onClick={start}>
            {t.timerStart(seconds)}
          </button>
        )}
        {state === "running" && (
          <button type="button" className="ee-btn ee-btn--quiet" onClick={() => setState("paused")}>
            {t.timerPause}
          </button>
        )}
        {state === "paused" && (
          <button
            type="button"
            className="ee-btn ee-btn--quiet"
            onClick={() => setState("running")}
          >
            {t.timerResume}
          </button>
        )}
        {state !== "idle" && (
          <button type="button" className="ee-btn ee-btn--quiet" onClick={reset}>
            {t.timerReset}
          </button>
        )}
      </div>
      <p className="ee-timer__hint">{t.timerOptional}</p>
    </div>
  );
}

export default function CeoChallenge({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const [step, setStep] = useState<Step>(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [approachIndex, setApproachIndex] = useState(0);
  const [checked, setChecked] = useState<boolean[]>(() => selfCheck.map(() => false));
  const [status, setStatus] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const announce = useCallback((message: string) => setStatus(message), []);

  // Move focus to the new step's heading so keyboard and screen-reader users
  // land where the content changed, and bring the top of the card to just
  // under the site's fixed header (scroll-margin-top in the stylesheet) so a
  // phone shows the whole step, not its middle. Skipped on first paint: the
  // page has just loaded and focus belongs at the top.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    rootRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const goTo = (next: Step) => {
    setWrong([]);
    setSolved(false);
    setStatus("");
    setStep(next);
  };

  const restart = () => {
    setFirstTryCorrect(0);
    setApproachIndex(0);
    setChecked(selfCheck.map(() => false));
    goTo(0);
  };

  const answer = (question: (typeof questions)[number], index: number) => {
    if (solved || wrong.includes(index)) return;
    if (index === question.correct) {
      if (wrong.length === 0) setFirstTryCorrect((count) => count + 1);
      setSolved(true);
      announce(`${t.correctLabel} ${question.explanation[lang]}`);
    } else {
      setWrong((current) => [...current, index]);
      announce(`${t.notYetLabel} ${question.hint[lang]} ${t.tryAgainSuffix}`);
    }
  };

  const stepLabel = step === "review" ? t.review : t.stepOf(step + 1, TOTAL_STEPS);
  const approach = approaches[approachIndex] ?? approaches[0]!;
  const checkedCount = checked.filter(Boolean).length;

  return (
    <div className="ee-challenge" ref={rootRef}>
      <div className="ee-challenge__bar">
        <span className="ee-challenge__brand">Executive English</span>
        <span className="ee-challenge__step">{stepLabel}</span>
      </div>
      {step !== "review" && (
        <div
          className="ee-challenge__progress"
          role="progressbar"
          aria-label={stepLabel}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-valuenow={step + 1}
        >
          <span style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }} />
        </div>
      )}

      <div className="ee-challenge__body">
        {typeof step === "number" && step < questions.length && (
          <QuestionStep
            key={questions[step]!.id}
            lang={lang}
            t={t}
            question={questions[step]!}
            isFirst={step === 0}
            wrong={wrong}
            solved={solved}
            headingRef={headingRef}
            onAnswer={(index) => answer(questions[step]!, index)}
            onContinue={() => goTo(step + 1)}
          />
        )}

        {step === BRIEF_STEP && (
          <section aria-labelledby="ee-step-heading">
            <h2 id="ee-step-heading" ref={headingRef} tabIndex={-1} className="ee-challenge__h">
              {t.briefHeading}
            </h2>
            <FactsTable lang={lang} t={t} />
            <blockquote className="ee-quote" lang="en">
              <p>“{ceoQuestion.text}”</p>
            </blockquote>
            <ClipPlayer clip={ceoQuestion} label={t.ceoAsks} t={t} />
            <p className="ee-challenge__guidance">{t.briefGuidance}</p>
            <PracticeTimer seconds={BRIEF_SECONDS} t={t} announce={announce} />
            <fieldset className="ee-options">
              <legend>
                {t.approachPrompt} <span className="ee-options__note">{t.approachNote}</span>
              </legend>
              {approaches.map((option, index) => (
                <button
                  type="button"
                  key={option.id}
                  className="ee-option"
                  lang="en"
                  onClick={() => {
                    setApproachIndex(index);
                    goTo(FOLLOW_UP_STEP);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </fieldset>
          </section>
        )}

        {step === FOLLOW_UP_STEP && (
          <section aria-labelledby="ee-step-heading">
            <h2 id="ee-step-heading" ref={headingRef} tabIndex={-1} className="ee-challenge__h">
              {t.followUpHeading}
            </h2>
            <blockquote className="ee-quote" lang="en">
              <p>“{approach.followUp.text}”</p>
            </blockquote>
            <ClipPlayer clip={approach.followUp} label={t.ceoAsks} t={t} />
            <p className="ee-challenge__guidance">{t.followUpGuidance}</p>
            <PracticeTimer seconds={FOLLOW_UP_SECONDS} t={t} announce={announce} />
            <details className="ee-details">
              <summary>{t.compare}</summary>
              <p lang="en">{approach.model}</p>
            </details>
            <fieldset className="ee-checks">
              <legend>{t.selfCheckLegend}</legend>
              {selfCheck.map((item, index) => (
                <label key={item.en} className="ee-check">
                  <input
                    type="checkbox"
                    checked={checked[index] ?? false}
                    onChange={(event) =>
                      setChecked((current) =>
                        current.map((value, i) => (i === index ? event.target.checked : value)),
                      )
                    }
                  />
                  <span>{item[lang]}</span>
                </label>
              ))}
            </fieldset>
            <button type="button" className="ee-btn ee-btn--primary" onClick={() => goTo("review")}>
              {t.seeResults}
            </button>
          </section>
        )}

        {step === "review" && (
          <section aria-labelledby="ee-step-heading">
            <h2 id="ee-step-heading" ref={headingRef} tabIndex={-1} className="ee-challenge__h">
              {t.resultsHeading}
            </h2>
            <ul className="ee-results">
              <li>
                <strong>{firstTryCorrect}</strong>
                <span>{t.firstChoices(firstTryCorrect, questions.length)}</span>
              </li>
              <li>
                <strong>{checkedCount}</strong>
                <span>{t.selfReported(checkedCount, selfCheck.length)}</span>
              </li>
            </ul>
            <div className="ee-callout">
              <p className="ee-callout__label">{t.nextStepLabel}</p>
              <p>
                {firstTryCorrect < questions.length
                  ? t.nextMissed
                  : checkedCount < selfCheck.length
                    ? t.nextIncomplete
                    : t.nextStretch}
              </p>
            </div>
            <details className="ee-details">
              <summary>{t.modelOpening}</summary>
              <p lang="en">{modelOpening}</p>
            </details>
            <p className="ee-challenge__fineprint">{t.nothingSaved}</p>
            <div className="ee-challenge__actions">
              <button type="button" className="ee-btn ee-btn--primary" onClick={restart}>
                {t.tryAgain}
              </button>
              <a className="ee-btn ee-btn--quiet" href={t.nextCtaHref}>
                {t.nextCta}
              </a>
            </div>
          </section>
        )}
      </div>

      <p className="ee-sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}

function QuestionStep({
  lang,
  t,
  question,
  isFirst,
  wrong,
  solved,
  headingRef,
  onAnswer,
  onContinue,
}: {
  lang: Lang;
  t: ChallengeUi;
  question: (typeof questions)[number];
  isFirst: boolean;
  wrong: number[];
  solved: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onAnswer: (index: number) => void;
  onContinue: () => void;
}) {
  return (
    <section aria-labelledby="ee-step-heading">
      <h2 id="ee-step-heading" ref={headingRef} tabIndex={-1} className="ee-challenge__h">
        {question.heading[lang]}
      </h2>
      {isFirst && t.practiceLanguageNote && (
        <p className="ee-challenge__guidance">{t.practiceLanguageNote}</p>
      )}
      {isFirst ? (
        <>
          <ClipPlayer clip={financeUpdate} label={t.listenLabel} t={t} />
          <details className="ee-details">
            <summary>{t.transcript}</summary>
            <p lang="en">{financeUpdate.text}</p>
          </details>
          <p className="ee-challenge__fineprint">{t.audioUnavailable}</p>
        </>
      ) : (
        <FactsTable lang={lang} t={t} />
      )}
      <fieldset className="ee-options">
        <legend lang="en">{question.prompt}</legend>
        {question.options.map((option, index) => {
          const isWrong = wrong.includes(index);
          const isRight = solved && index === question.correct;
          return (
            <button
              type="button"
              key={option}
              lang="en"
              className="ee-option"
              data-state={isRight ? "correct" : isWrong ? "wrong" : undefined}
              aria-disabled={isWrong || solved}
              onClick={() => onAnswer(index)}
            >
              <span>{option}</span>
              {isRight && <span className="ee-option__tag">{t.correctLabel}</span>}
              {isWrong && <span className="ee-option__tag">{t.notYetLabel}</span>}
            </button>
          );
        })}
      </fieldset>
      {(solved || wrong.length > 0) && (
        <div className="ee-callout" data-tone={solved ? "good" : "hint"}>
          {solved ? (
            <p>{question.explanation[lang]}</p>
          ) : (
            <p>
              {question.hint[lang]} {t.tryAgainSuffix}
            </p>
          )}
        </div>
      )}
      {solved && (
        <button type="button" className="ee-btn ee-btn--primary" onClick={onContinue}>
          {t.continue}
        </button>
      )}
    </section>
  );
}
