/**
 * M19 voice test: an engineering test of microphone capture on real devices.
 *
 * Real: capture, limits, WAV encoding, playback, discard, failure handling,
 * the typed path and the measurements.
 * Test doubles (labelled in the interface): the transcript and the CEO
 * follow-up. No speech recognition and no AI run, and nothing is uploaded.
 */

import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import {
  chooseFollowUp,
  isTranscriptEdited,
  MODEL_ANSWERS,
  SIMULATED_TRANSCRIPT,
  type FollowUp,
  type FollowUpFlag,
} from "./followUp";
import { MeasurementsPanel } from "./MeasurementsPanel";
import { PracticeTimer } from "./PracticeTimer";
import type { RecorderProblem } from "./problems";
import { useRecorder, type ReadyRecording, type Recorder } from "./useRecorder";
import { BRIEF_TARGET_SECONDS, MAX_RECORDING_SECONDS, TARGET_SAMPLE_RATE } from "./wav";

type Mode = "voice" | "typed";
type Stage = "record" | "typed" | "transcript" | "followUp";
type AttemptState =
  | "created"
  | "recording"
  | "awaiting_transcript"
  | "awaiting_feedback"
  | "ready_to_complete";

interface AttemptResult {
  source: Mode;
  /** The confirmed transcript or the typed answer. */
  text: string;
  followUp: FollowUp;
  transcriptEdited: boolean;
  /** True when the unsupported-claim feedback was shown before this answer. */
  coached: boolean;
}

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

const NUMBER_FORMAT = new Intl.NumberFormat("en-US");

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

export function VoiceLabScreen() {
  const announce = useAnnounce();
  const recorder = useRecorder(announce);

  const [mode, setMode] = useState<Mode>("voice");
  const [typedText, setTypedText] = useState("");
  const [flag, setFlag] = useState<FollowUpFlag | null>(null);
  const [coached, setCoached] = useState(false);
  const [result, setResult] = useState<AttemptResult | null>(null);

  const stage: Stage = result
    ? "followUp"
    : mode === "typed"
      ? "typed"
      : recorder.recording
        ? "transcript"
        : "record";

  const attemptState: AttemptState = result
    ? "ready_to_complete"
    : stage === "transcript"
      ? "awaiting_transcript"
      : recorder.phase === "recording" || recorder.phase === "processing"
        ? "recording"
        : "created";

  // Move focus to the heading of each new stage (not on first load).
  const stageHeadingRef = useRef<HTMLHeadingElement>(null);
  const flagRef = useRef<HTMLDivElement>(null);
  const previousStage = useRef<Stage>(stage);
  useEffect(() => {
    if (previousStage.current === stage) return;
    previousStage.current = stage;
    stageHeadingRef.current?.focus();
  }, [stage]);

  /** Runs the rule-based follow-up on confirmed text. */
  const submitText = (source: Mode, text: string, transcriptEdited: boolean): void => {
    const followUp = chooseFollowUp(text);
    if (followUp.flag) {
      setFlag(followUp.flag);
      setCoached(true);
      announce(`Unsupported claim. ${followUp.flag.feedback} ${followUp.question}`);
      window.requestAnimationFrame(() => flagRef.current?.focus());
      return;
    }
    setFlag(null);
    setResult({ source, text, followUp, transcriptEdited, coached });
    announce("Follow-up question ready.");
  };

  const switchToText = (): void => {
    recorder.discard({ silent: true });
    setFlag(null);
    setMode("typed");
    announce("Typed answer. Microphone off.");
  };

  const backToRecording = (): void => {
    setFlag(null);
    setMode("voice");
  };

  const discardRecording = (): void => {
    setFlag(null);
    recorder.discard();
  };

  const recordAgain = (): void => {
    setFlag(null);
    void recorder.start();
  };

  const tryAgain = (): void => {
    recorder.discard({ silent: true });
    setResult(null);
    setFlag(null);
    setCoached(false);
    setTypedText("");
    setMode("voice");
    announce("Briefing cleared. Microphone off. You can start again.");
  };

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Engineering test</p>
        <h1 className="page-title" tabIndex={-1}>
          M19 voice test
        </h1>
        <div className="notice notice--info" role="note">
          <p>
            <strong>Engineering preview.</strong> Your recording stays in this tab’s memory and is
            never uploaded. The transcript and the CEO follow-up below are test doubles: no speech
            recognition and no AI are running.
          </p>
        </div>
      </header>

      <div className="lab">
        <CaseCard />

        <div className="lab__flow">
          <AttemptStepper state={attemptState} typed={result?.source === "typed"} />

          {stage === "record" && (
            <RecordStage
              recorder={recorder}
              headingRef={stageHeadingRef}
              onContinueWithText={switchToText}
            />
          )}

          {stage === "typed" && (
            <TypedStage
              headingRef={stageHeadingRef}
              flagRef={flagRef}
              text={typedText}
              flag={flag}
              onChange={setTypedText}
              onSubmit={(text) => submitText("typed", text, false)}
              onBack={backToRecording}
            />
          )}

          {stage === "transcript" && recorder.recording && (
            <TranscriptStage
              key={recorder.recording.url}
              headingRef={stageHeadingRef}
              flagRef={flagRef}
              recording={recorder.recording}
              flag={flag}
              onConfirm={(text, edited) => submitText("voice", text, edited)}
              onDiscard={discardRecording}
              onRecordAgain={recordAgain}
              onContinueWithText={switchToText}
            />
          )}

          {stage === "followUp" && result && (
            <FollowUpStage
              headingRef={stageHeadingRef}
              result={result}
              recording={recorder.recording}
              onTryAgain={tryAgain}
            />
          )}
        </div>

        <MeasurementsPanel measurements={recorder.measurements} />
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Case                                                                */
/* ------------------------------------------------------------------ */

function CaseCard() {
  return (
    <section className="card case" aria-labelledby="case-heading">
      <p className="eyebrow">Fictional case</p>
      <h2 id="case-heading" className="card-title">
        Quarterly results
      </h2>
      <table className="figures figures--large">
        <caption className="visually-hidden">Quarterly figures (fictional)</caption>
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Measure</th>
            <th scope="col">Change</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Sales</th>
            <td>+12%</td>
          </tr>
          <tr>
            <th scope="row">Operating costs</th>
            <td>+19%</td>
          </tr>
          <tr>
            <th scope="row">Customer complaints</th>
            <td>2× (doubled)</td>
          </tr>
        </tbody>
      </table>
      <p>
        Today is Wednesday. Finance can deliver the overtime and expedited-freight breakdown by
        Friday.
      </p>
      <figure className="quote">
        <blockquote>
          <p>“What would you do first, and what do you need from me?”</p>
        </blockquote>
        <figcaption>The CEO’s question</figcaption>
      </figure>
      <p className="fine">
        Your brief: {BRIEF_TARGET_SECONDS} seconds. Recording stops by itself at{" "}
        {MAX_RECORDING_SECONDS} seconds.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Attempt state                                                       */
/* ------------------------------------------------------------------ */

const ATTEMPT_STATES: ReadonlyArray<{ id: AttemptState; label: string }> = [
  { id: "created", label: "Created" },
  { id: "recording", label: "Recording" },
  { id: "awaiting_transcript", label: "Awaiting transcript confirmation" },
  { id: "awaiting_feedback", label: "Awaiting feedback" },
  { id: "ready_to_complete", label: "Ready to complete" },
];

function AttemptStepper({ state, typed }: { state: AttemptState; typed: boolean }) {
  const currentIndex = ATTEMPT_STATES.findIndex((entry) => entry.id === state);
  const current = ATTEMPT_STATES[currentIndex];

  return (
    <section className="attempt" aria-labelledby="attempt-heading">
      <h2 id="attempt-heading" className="section-title">
        Attempt state
      </h2>
      <p className="attempt__current">
        Current state: <strong>{current?.label ?? "Created"}</strong>
      </p>
      <ol className="stepper">
        {ATTEMPT_STATES.map((entry, index) => {
          const voiceOnly = entry.id === "recording" || entry.id === "awaiting_transcript";
          let status: "current" | "passed" | "skipped" | "upcoming" = "upcoming";
          if (index === currentIndex) status = "current";
          else if (index < currentIndex) status = typed && voiceOnly ? "skipped" : "passed";
          return (
            <li
              key={entry.id}
              className={`stepper__item stepper__item--${status}`}
              aria-current={status === "current" ? "step" : undefined}
            >
              <span className="stepper__label">{entry.label}</span>
              {status === "current" && <span className="stepper__status">current</span>}
              {status === "passed" && <span className="stepper__status">passed</span>}
              {status === "skipped" && (
                <span className="stepper__status">skipped: typed response</span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="fine">
        “Awaiting feedback” passes instantly here, because the follow-up comes from fixed rules and
        not from a model. This lab awards no XP and no course credit.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function TestDoubleBadge() {
  return <span className="badge badge--double">Test double</span>;
}

function ProblemBox({ problem }: { problem: RecorderProblem }) {
  return (
    <div className={`notice ${problem.severity === "failure" ? "notice--error" : "notice--retry"}`}>
      <p className="notice__title">{problem.title}</p>
      <p>{problem.message}</p>
      <p className="fine">Code: {problem.safeCode}</p>
    </div>
  );
}

function FlagFeedback({
  flag,
  flagRef,
  instruction,
}: {
  flag: FollowUpFlag;
  flagRef: RefObject<HTMLDivElement | null>;
  instruction: string;
}) {
  return (
    <div className="notice notice--retry" tabIndex={-1} ref={flagRef}>
      <p className="notice__title">
        Unsupported claim <TestDoubleBadge />
      </p>
      <p>{flag.feedback}</p>
      <p>Now say it again in your own words. {instruction}</p>
    </div>
  );
}

function Playback({ recording }: { recording: ReadyRecording }) {
  return (
    <div className="playback">
      <h3 className="playback__title">Your recording</h3>
      <audio className="playback__audio" controls preload="metadata" src={recording.url}>
        Your browser cannot play this recording.
      </audio>
      <p className="fine">
        {recording.durationSeconds.toFixed(1)} seconds · {NUMBER_FORMAT.format(recording.wavBytes)}{" "}
        bytes · WAV, mono, {NUMBER_FORMAT.format(TARGET_SAMPLE_RATE)} Hz, 16-bit · held in this
        tab’s memory only
      </p>
      {recording.clippingWarning && (
        <div className="notice notice--retry">
          <p className="notice__title">Warning: parts of this recording are clipped</p>
          <p>
            {recording.clippingPercent.toFixed(2)}% of samples reached full scale. The recording is
            still usable. For a cleaner sample, move back from the microphone or speak a little more
            quietly.
          </p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: record                                                       */
/* ------------------------------------------------------------------ */

interface RecordStageProps {
  recorder: Recorder;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onContinueWithText: () => void;
}

function RecordStage({ recorder, headingRef, onContinueWithText }: RecordStageProps) {
  const { phase, micOn, elapsedSeconds, problem } = recorder;
  const recording = phase === "recording";
  const busy = phase === "requesting" || phase === "processing";

  let buttonLabel = "Start recording";
  if (phase === "requesting") buttonLabel = "Waiting for microphone permission…";
  else if (recording) buttonLabel = "Stop recording";
  else if (phase === "processing") buttonLabel = "Preparing your recording…";

  const onMainButton = (): void => {
    if (busy) return;
    if (recording) void recorder.stop();
    else void recorder.start();
  };

  const overTarget = elapsedSeconds >= BRIEF_TARGET_SECONDS;

  return (
    <section className="card stage" aria-labelledby="stage-heading">
      <h2 id="stage-heading" className="card-title" tabIndex={-1} ref={headingRef}>
        Record your briefing
      </h2>
      <p>
        Answer the CEO’s question in up to {BRIEF_TARGET_SECONDS} seconds. The microphone is
        requested only when you press Start recording.
      </p>

      <p className={`mic ${micOn ? "mic--on" : "mic--off"}`}>
        <span className="mic__dot" aria-hidden="true" />
        Microphone: {micOn ? "on" : "off"}
      </p>

      <div className="recorder">
        <button
          type="button"
          className={`btn ${recording ? "btn--stop" : "btn--primary"}`}
          aria-disabled={busy}
          onClick={onMainButton}
        >
          {buttonLabel}
        </button>
        <p className="elapsed" role="timer" aria-live="off">
          <span className="numeral numeral--small">{formatClock(elapsedSeconds)}</span>
          <span className="elapsed__detail">
            {recording
              ? overTarget
                ? `Recording. Over the ${BRIEF_TARGET_SECONDS}-second target. Stops at ${formatClock(MAX_RECORDING_SECONDS)}.`
                : `Recording. Target ${formatClock(BRIEF_TARGET_SECONDS)}. Stops at ${formatClock(MAX_RECORDING_SECONDS)}.`
              : `Elapsed. Target ${formatClock(BRIEF_TARGET_SECONDS)}, limit ${formatClock(MAX_RECORDING_SECONDS)}.`}
          </span>
        </p>
      </div>

      {problem && <ProblemBox problem={problem} />}

      <div className="actions actions--divided">
        <button type="button" className="btn btn--secondary" onClick={onContinueWithText}>
          Continue with text instead
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: typed answer                                                 */
/* ------------------------------------------------------------------ */

interface TypedStageProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  flagRef: RefObject<HTMLDivElement | null>;
  text: string;
  flag: FollowUpFlag | null;
  onChange: (text: string) => void;
  onSubmit: (text: string) => void;
  onBack: () => void;
}

function TypedStage(props: TypedStageProps) {
  const announce = useAnnounce();
  const fieldId = useId();
  const hintId = useId();
  const errorId = useId();
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (props.text.trim() === "") {
      const message = "Type your briefing first.";
      setError(message);
      announce(message);
      return;
    }
    setError(null);
    props.onSubmit(props.text);
  };

  return (
    <section className="card stage" aria-labelledby="stage-heading">
      <h2 id="stage-heading" className="card-title" tabIndex={-1} ref={props.headingRef}>
        Answer with text
      </h2>
      <p>
        Type what you would say to the CEO. A typed answer gets the same follow-up. Spoken skills
        are not assessed for a typed response.
      </p>

      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor={fieldId}>Your briefing</label>
          <p className="hint" id={hintId}>
            Two to four sentences. This text stays in this tab and is not sent anywhere.
          </p>
          <textarea
            id={fieldId}
            rows={6}
            value={props.text}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            aria-invalid={error ? true : undefined}
            onChange={(event) => {
              props.onChange(event.target.value);
              if (error) setError(null);
            }}
          />
          {error && (
            <p className="field__error" id={errorId}>
              {error}
            </p>
          )}
        </div>

        {props.flag && (
          <FlagFeedback
            flag={props.flag}
            flagRef={props.flagRef}
            instruction="Edit your text and submit it again."
          />
        )}

        <div className="actions">
          <button type="submit" className="btn btn--primary">
            Submit typed answer
          </button>
          <button type="button" className="btn btn--secondary" onClick={props.onBack}>
            Back to recording
          </button>
        </div>
      </form>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: transcript confirmation (test double)                        */
/* ------------------------------------------------------------------ */

interface TranscriptStageProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  flagRef: RefObject<HTMLDivElement | null>;
  recording: ReadyRecording;
  flag: FollowUpFlag | null;
  onConfirm: (text: string, edited: boolean) => void;
  onDiscard: () => void;
  onRecordAgain: () => void;
  onContinueWithText: () => void;
}

function TranscriptStage(props: TranscriptStageProps) {
  const announce = useAnnounce();
  const fieldId = useId();
  const captionId = useId();
  const errorId = useId();
  const [text, setText] = useState(SIMULATED_TRANSCRIPT);
  const [error, setError] = useState<string | null>(null);
  const edited = isTranscriptEdited(SIMULATED_TRANSCRIPT, text);

  const confirm = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (text.trim() === "") {
      const message = "The transcript is empty. Type what you said, or record again.";
      setError(message);
      announce(message);
      return;
    }
    setError(null);
    props.onConfirm(text, edited);
  };

  return (
    <section className="card stage" aria-labelledby="stage-heading">
      <div className="stage__head">
        <h2 id="stage-heading" className="card-title" tabIndex={-1} ref={props.headingRef}>
          Check the transcript
        </h2>
        <TestDoubleBadge />
      </div>

      <Playback recording={props.recording} />
      <div className="actions">
        <button type="button" className="btn btn--secondary" onClick={props.onRecordAgain}>
          Record again
        </button>
        <button type="button" className="btn btn--quiet" onClick={props.onDiscard}>
          Discard
        </button>
      </div>

      <form onSubmit={confirm} noValidate className="stage__form">
        <div className="field">
          <label htmlFor={fieldId}>Transcript (simulated)</label>
          <p className="hint" id={captionId}>
            Simulated transcript. This is not what you said. In the real product you would see your
            own words here and could correct recognition errors before any scoring.
          </p>
          <textarea
            id={fieldId}
            rows={6}
            value={text}
            aria-describedby={error ? `${captionId} ${errorId}` : captionId}
            aria-invalid={error ? true : undefined}
            onChange={(event) => {
              setText(event.target.value);
              if (error) setError(null);
            }}
          />
          {error && (
            <p className="field__error" id={errorId}>
              {error}
            </p>
          )}
          <p className="hint">
            One recognition error is planted in a number so you can practice correcting it. You can
            also replace the text with what you actually said. The follow-up is chosen from the text
            in this box.
          </p>
        </div>

        <p className="status-line">
          {edited ? "Edited: counted as assisted for content scoring" : "Not edited"}
        </p>

        {props.flag && (
          <FlagFeedback
            flag={props.flag}
            flagRef={props.flagRef}
            instruction="Edit the transcript and confirm it again, or record again."
          />
        )}

        <div className="actions">
          <button type="submit" className="btn btn--primary">
            Confirm transcript
          </button>
          <button type="button" className="btn btn--secondary" onClick={props.onContinueWithText}>
            Continue with text instead
          </button>
        </div>
      </form>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stage: CEO follow-up (test double)                                  */
/* ------------------------------------------------------------------ */

interface FollowUpStageProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  result: AttemptResult;
  recording: ReadyRecording | null;
  onTryAgain: () => void;
}

function FollowUpStage({ headingRef, result, recording, onTryAgain }: FollowUpStageProps) {
  const { followUp } = result;
  const modelAnswer =
    followUp.branch === "unsupported_claim" ? null : MODEL_ANSWERS[followUp.branch];

  return (
    <section className="card stage" aria-labelledby="stage-heading">
      <div className="stage__head">
        <h2 id="stage-heading" className="card-title" tabIndex={-1} ref={headingRef}>
          CEO follow-up
        </h2>
        <TestDoubleBadge />
      </div>
      <p className="fine">
        Chosen by fixed keyword rules from the text you confirmed. No AI wrote or selected this
        question.
      </p>

      <figure className="quote quote--ceo">
        <blockquote>
          <p>“{followUp.question}”</p>
        </blockquote>
        <figcaption>The CEO</figcaption>
      </figure>

      <p>
        Answer aloud in one or two sentences. Nothing is recorded in this step, and the microphone
        is off.
      </p>

      <PracticeTimer seconds={20} />

      {modelAnswer !== null && (
        <details className="disclosure">
          <summary>Compare after you speak</summary>
          <p className="model-answer">“{modelAnswer}”</p>
          <p className="fine">A model answer written for this preview. Yours can differ.</p>
        </details>
      )}

      <h3 className="stage__subtitle">What this attempt recorded</h3>
      <ul className="plain-list">
        <li>
          {result.source === "typed"
            ? "Spoken skills not assessed (typed response)."
            : result.transcriptEdited
              ? "Edited: counted as assisted for content scoring."
              : "Transcript confirmed without edits."}
        </li>
        {result.coached && (
          <li>
            You retried after feedback on an unsupported claim, so this counts as coached practice.
          </li>
        )}
        <li>No score was produced: no speech recognition and no AI ran.</li>
        <li>No XP and no course credit. This lab is an engineering test.</li>
      </ul>

      <details className="disclosure">
        <summary>Text the follow-up was chosen from</summary>
        <p className="model-answer">{result.text}</p>
      </details>

      {recording && <Playback recording={recording} />}

      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={onTryAgain}>
          Try the briefing again
        </button>
      </div>
      <p className="fine">
        Trying again clears your recording and text and leaves the microphone off.
      </p>
    </section>
  );
}
