/**
 * The two guided practices on Today: the M01 sample for a new learner and
 * the M02 resume for a returning learner. Both are coached practice, so
 * finishing them never changes a skills score.
 */

import { useState } from "react";
import {
  M01_CHOICE,
  M01_REPAIR,
  M01_REPAIR_SPANISH,
  M01_REPORT,
  M01_SPEAK,
  M02_CHOICE,
  M02_CONTEXT,
  M02_SPEAK,
} from "./content";
import { ChoiceStep, RepairStep, SpeakStep, StepHeading, StepList } from "./PracticeSteps";

export interface PracticeOutcome {
  /** Plain sentences describing how the practice went. */
  lines: string[];
}

interface MissionProps {
  onComplete: (outcome: PracticeOutcome) => void;
}

function selfCheckLine(ticked: number, total: number): string {
  return `Self-check: you ticked ${ticked} of ${total}.`;
}

/* ------------------------------------------------------------------ */
/* M01 sample                                                          */
/* ------------------------------------------------------------------ */

const M01_STEPS = ["Find the key point", "Repair the verb pattern", "Say it aloud"] as const;

export function M01Sample({ onComplete }: MissionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [firstChoiceCorrect, setFirstChoiceCorrect] = useState(false);
  const [repairFirstTry, setRepairFirstTry] = useState(false);

  return (
    <div className="practice">
      <StepList labels={M01_STEPS} current={step} />

      {step === 1 && (
        <section key="step-1" className="step">
          <StepHeading>Step 1 of 3 · Find the key point</StepHeading>
          <figure className="reading">
            <figcaption>
              <span className="reading__title">{M01_REPORT.title}</span>
              <span className="reading__from">{M01_REPORT.from}</span>
            </figcaption>
            {M01_REPORT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </figure>
          <ChoiceStep
            content={M01_CHOICE}
            continueLabel="Continue to step 2"
            onContinue={(firstCorrect) => {
              setFirstChoiceCorrect(firstCorrect);
              setStep(2);
            }}
          />
        </section>
      )}

      {step === 2 && (
        <section key="step-2" className="step">
          <StepHeading>Step 2 of 3 · Repair the verb pattern</StepHeading>
          <RepairStep
            before={M01_REPAIR.before}
            middle={M01_REPAIR.middle}
            after={M01_REPAIR.after}
            options={M01_REPAIR.options}
            answers={M01_REPAIR.answers}
            rule={M01_REPAIR.rule}
            complete={M01_REPAIR.complete}
            continueLabel="Continue to step 3"
            onContinue={(firstTry) => {
              setRepairFirstTry(firstTry);
              setStep(3);
            }}
            help={
              <details className="disclosure" lang="es-MX">
                <summary>{M01_REPAIR_SPANISH.summary}</summary>
                {M01_REPAIR_SPANISH.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </details>
            }
          />
        </section>
      )}

      {step === 3 && (
        <section key="step-3" className="step">
          <StepHeading>Step 3 of 3 · Say it aloud</StepHeading>
          <SpeakStep
            content={M01_SPEAK}
            finishLabel="Finish sample"
            onFinish={(ticked) =>
              onComplete({
                lines: [
                  firstChoiceCorrect
                    ? "Key point: you chose the opening sentence on your first try."
                    : "Key point: you found the opening sentence after a hint.",
                  repairFirstTry
                    ? "Verb pattern: “follow up with … on …” was correct on your first try."
                    : "Verb pattern: you corrected “follow up with … on …” after feedback.",
                  selfCheckLine(ticked, M01_SPEAK.checks.length),
                ],
              })
            }
          />
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* M02 resume                                                          */
/* ------------------------------------------------------------------ */

const M02_STEPS = ["Say what changed", "Name the owner and the deadline", "Say it aloud"] as const;

export function M02Resume({ onComplete }: MissionProps) {
  // Step 1 was completed in an earlier (fictional) session. The practice resumes at step 2.
  const [step, setStep] = useState<2 | 3>(2);
  const [firstChoiceCorrect, setFirstChoiceCorrect] = useState(false);

  return (
    <div className="practice">
      <StepList labels={M02_STEPS} current={step} />

      <figure className="reading">
        <figcaption>
          <span className="reading__title">{M02_CONTEXT.title}</span>
        </figcaption>
        <p>{M02_CONTEXT.summary}</p>
        <p className="hint">{M02_CONTEXT.stepOneDone}</p>
      </figure>

      {step === 2 && (
        <section key="step-2" className="step">
          <StepHeading>Step 2 of 3 · Name the owner and the deadline</StepHeading>
          <ChoiceStep
            content={M02_CHOICE}
            continueLabel="Continue to step 3"
            onContinue={(firstCorrect) => {
              setFirstChoiceCorrect(firstCorrect);
              setStep(3);
            }}
          />
        </section>
      )}

      {step === 3 && (
        <section key="step-3" className="step">
          <StepHeading>Step 3 of 3 · Say it aloud</StepHeading>
          <SpeakStep
            content={M02_SPEAK}
            finishLabel="Finish M02"
            onFinish={(ticked) =>
              onComplete({
                lines: [
                  firstChoiceCorrect
                    ? "Owner and deadline: you chose the right sentence on your first try."
                    : "Owner and deadline: you found the right sentence after a hint.",
                  selfCheckLine(ticked, M02_SPEAK.checks.length),
                ],
              })
            }
          />
        </section>
      )}
    </div>
  );
}
