import { useEffect, useRef, useState } from "react";
import { FREE_ANSWER, ONE_WORD, READ_ALOUD, type ListenOptions } from "../lesson/speech";
import { Icon, Player, useVoice } from "./Sound";
import type { Exercise, Outcome, Point } from "../lesson/types";
import { gradeSpoken, normalize } from "../lesson/grade";
import { gradeReply, checkWord } from "../lesson/evaluate";
import { Build, Fill, ListenType } from "../lesson/exercises";
import { LESSON_1 } from "../lesson/lesson1";
import { task } from "./practice";
import ben from "./ben.webp";
import dana from "./dana.webp";
import priya from "./priya.webp";
import marco from "./marco.webp";
import office from "./office.webp";
export const photos: Record<string, string> = { ben, dana, priya, marco, office };
const scenes = [
  ["8:15 AM", "Voice studio", "office"],
  ["8:40 AM", "Voicemail", "dana"],
  ["8:45 AM", "Reply to Dana", "office"],
  ["9:00 AM", "Word studio", "office"],
  ["9:40 AM", "Voice message", "marco"],
  ["10:15 AM", "Launch announcement", "priya"],
  ["10:30 AM", "Customer call · Chicago", "office"],
  ["10:45 AM", "Team chat", "office"],
  ["11:30 AM", "Operations call", "dana"],
  ["11:35 AM", "Shipment update", "dana"],
  ["12:10 PM", "Purchasing update", "marco"],
  ["1:20 PM", "Draft an update", "office"],
  ["2:15 PM", "Portal rollout", "priya"],
  ["2:40 PM", "Message to Marco", "office"],
  ["3:00 PM", "Report deadline", "dana"],
  ["4:45 PM", "Guadalajara office", "ben"],
];
export function environment(e: Exercise) {
  const [time, channel, person] = scenes[LESSON_1.exercises.indexOf(e)] ?? [];
  return { time, channel, person: person ?? "office" };
}

type Sentence = Extract<Exercise, { kind: "say" }>;
type Word = Extract<Exercise, { kind: "say-words" }>["words"][number];
type Target = Sentence | Word;

function matches(target: Target, heard: string) {
  return "word" in target
    ? checkWord(target, heard, true)
    : normalize(target.text) === normalize(heard);
}

function Prompt({ target, heard }: { target: Target; heard: string }) {
  if ("word" in target)
    return (
      <>
        <div className="word-target" aria-live="polite">
          <span className={matches(target, heard) ? "read-token matched" : "read-token"}>
            {target.word}
          </span>
        </div>
        <p>{target.tip}</p>
        <Player text={target.word} />
      </>
    );
  const marks = gradeSpoken(target.text, [heard], target.watch).words;
  const emphasis =
    target.id === "l1-running-behind"
      ? ["behind", "schedule", "new", "date", "tomorrow"]
      : target.watch;
  return (
    <>
      <blockquote className="script-line">
        {marks.map(({ word, ok }, i) => (
          <span key={i}>
            <span className={ok ? "read-token matched" : "read-token"}>
              {emphasis.includes(word.replace(/\W/g, "").toLowerCase()) ? (
                <strong>{word}</strong>
              ) : (
                word
              )}
            </span>
            {word.endsWith(",") && <span aria-hidden="true"> /</span>}{" "}
          </span>
        ))}
      </blockquote>
      <Player text={target.text} label="Hear the sentence" />
    </>
  );
}
function Response({
  onCheck,
  options,
  label,
  target,
  autoStart = false,
}: {
  target?: Target;
  autoStart?: boolean;
  onCheck: (answer: string, spoken: boolean) => void;
  options: ListenOptions;
  label: string;
}) {
  const [typed, setTyped] = useState(false);
  const [answer, setAnswer] = useState("");
  const input = useRef<HTMLTextAreaElement>(null);
  const [confirmed, setConfirmed] = useState("");
  const voice = useVoice(
    (text) => {
      if (target) {
        if (matches(target, text)) setConfirmed(text);
        else onCheck(text, true);
        return;
      }
      setTyped(false);
      setAnswer(text);
    },
    options,
    target ? (text) => matches(target, text) : undefined,
  );
  // A run is explicitly started by the learner and only continues within the word set.
  useEffect(() => {
    if (!autoStart || document.hidden) return;
    const start = window.setTimeout(() => {
      if (!document.hidden) voice.start();
    }, 0);
    return () => window.clearTimeout(start);
  }, [autoStart]);
  useEffect(() => {
    if (!confirmed) return;
    const id = window.setTimeout(() => onCheck(confirmed, true), 550);
    return () => window.clearTimeout(id);
  }, [confirmed, onCheck]);
  const writing = typed || !voice.available;
  useEffect(() => {
    if (typed) input.current?.focus();
  }, [typed]);
  function submit() {
    if (answer.trim()) onCheck(answer.trim(), !writing);
  }
  function type() {
    voice.cancel();
    setTyped(true);
  }
  return (
    <>
      {target && <Prompt target={target} heard={confirmed || voice.partial} />}
      <div className="response">
        {confirmed ? (
          <div className="read-success" role="status">
            <Icon name="check" />
            Recognized · “{confirmed}”
          </div>
        ) : voice.busy ? (
          <>
            <div className="mic-state" role="status">
              {voice.phase === "starting"
                ? "Getting the microphone ready…"
                : voice.phase === "ending"
                  ? "Finishing…"
                  : "Speak now"}
              <span aria-hidden="true" className={voice.sound ? "meter active" : "meter"}>
                {Array.from({ length: 16 }, (_, i) => (
                  <i key={i} style={{ animationDelay: -i * 0.12 + "s" }} />
                ))}
              </span>
            </div>
            {voice.partial && <p className="heard-line">{voice.partial}</p>}
            <div className="row">
              {voice.phase === "live" && (
                <button className="main-cta" onClick={voice.finish}>
                  <Icon name="stop" />
                  Finish speaking
                </button>
              )}
              <button onClick={voice.cancel}>Cancel</button>
              <button onClick={type}>Type instead</button>
            </div>
          </>
        ) : writing || answer ? (
          <>
            {writing ? (
              <textarea
                ref={input}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={2}
                maxLength={1000}
                aria-label="Your reply"
                placeholder="Write your reply…"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    if (!e.repeat) submit();
                  }
                }}
              />
            ) : (
              <div role="status">
                <div className="kicker">What the browser heard</div>
                <p className="heard-line">“{answer}”</p>
              </div>
            )}
            <div className="row">
              <button className="main-cta" disabled={!answer.trim()} onClick={submit}>
                Check my reply <Icon name="arrow" />
              </button>
              {!writing && <button onClick={type}>Edit transcript</button>}
              {voice.available && (
                <button
                  onClick={() => {
                    setTyped(false);
                    setAnswer("");
                  }}
                >
                  {writing ? "Use voice" : "Record again"}
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="row">
              <button
                className="main-cta speak"
                onClick={(event) => {
                  if (event.detail <= 1) voice.start();
                }}
              >
                <Icon name="mic" size={25} />
                {voice.problem ? "Try microphone again" : label}
              </button>
              <button
                onClick={(event) => {
                  // The second click of a double click on the previous screen's button lands here.
                  if (event.detail <= 1) type();
                }}
              >
                <Icon name="keyboard" />
                Type instead
              </button>
            </div>
            {voice.problem && <p role="alert">{voice.problem} You can also type or skip.</p>}
          </>
        )}
      </div>
    </>
  );
}

type Submit = (outcome: Outcome, autoAdvance?: boolean) => void;
function Words({ e, submit }: { e: Extract<Exercise, { kind: "say-words" }>; submit: Submit }) {
  const [index, setIndex] = useState(0);
  const [unrecognized, setUnrecognized] = useState(false);
  const [repeated, setRepeated] = useState(false);
  const [answers, setAnswers] = useState<Point[]>([]);
  const [last, setLast] = useState<Point>();
  const word = e.words[index]!;
  const [flow, setFlow] = useState(false);
  const next = (point: Point, spokenMatch = false) => {
    const all = [...answers, point];
    if (all.length < e.words.length) {
      setFlow(spokenMatch && !document.hidden);
      setIndex(index + 1);
      setAnswers(all);
      setLast(undefined);
      return;
    }
    const missed = all.filter((p) => p.tone === "fix").length;
    submit(
      {
        selfReview: unrecognized,
        status: unrecognized ? "unchecked" : missed ? "incorrect" : "correct",
        firstStatus: unrecognized ? "unchecked" : repeated || missed ? "incorrect" : "correct",
        headline: all.length - missed + " of " + all.length + " words matched",
        points: all,
        explanation: e.note,
      },
      spokenMatch && !missed,
    );
  };
  return (
    <>
      <h1 tabIndex={-1}>Say each word</h1>
      <ol className="steps">
        {e.words.map((w, i) => (
          <li key={w.word} aria-current={index === i ? "step" : undefined}>
            {answers[i]?.tone === "good" ? "✓ " : answers[i] ? "↻ " : ""}
            {w.word}
          </li>
        ))}
      </ol>

      {last ? (
        <>
          <Prompt target={word} heard={last.tone === "good" ? word.word : ""} />
          <p role="status">
            {last.title} · {last.said}
          </p>
          <div className="row">
            <button className="main-cta" onClick={() => next(last)}>
              {index + 1 === e.words.length ? "See word results" : "Next word"}
              <Icon name="arrow" />
            </button>
            <button
              onClick={() => {
                setFlow(false);
                if (last.tone === "fix") setRepeated(true);
                setLast(undefined);
              }}
            >
              Try again
            </button>
          </div>
        </>
      ) : (
        <Response
          key={word.word}
          target={word}
          autoStart={flow}
          options={ONE_WORD}
          label="Say this word"
          onCheck={(answer, spoken) => {
            const ok = checkWord(word, answer, spoken);
            const point: Point = {
              tone: ok ? "good" : "fix",
              title: word.word + (ok ? (spoken ? " recognized" : " matched") : " · try the model"),
              said: (spoken ? "Heard “" : "Typed “") + answer + "”",
              detail: word.tip,
            };
            if (!ok && spoken) setUnrecognized(true);
            if (ok) next(point, spoken);
            else setLast(point);
          }}
        />
      )}
      <p className="fine">
        Matched words advance automatically. The mic restarts for each word until you cancel.
        Pronunciation is unscored.
      </p>
    </>
  );
}

function RepairMessage({
  exercise,
  submit,
  write,
}: {
  exercise: Extract<Exercise, { kind: "say-better" }>;
  submit: Submit;
  write(): void;
}) {
  const [edits, setEdits] = useState<string[]>([]);
  const choices = useRef<HTMLDivElement>(null);
  const edited = useRef(false);
  useEffect(() => {
    if (edited.current) choices.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [edits]);
  const steps = exercise.repair!;
  const step = steps[edits.length]!;
  const replace = (text: string, word: string, index: number) =>
    text.replace(steps[index]!.original, (original) => original.replace(original.trim(), word));
  const message = edits.reduce(replace, exercise.flawed);
  const start = message.indexOf(step.original);
  function choose(word: string) {
    if (edits.length + 1 < steps.length) {
      edited.current = true;
      setEdits([...edits, word]);
      return;
    }
    // This is a local selection. Never send an assembled sentence for open-answer assessment.
    const outcome = gradeReply(exercise, replace(message, word, edits.length), false, true);
    submit({ ...outcome, open: false });
  }
  return (
    <>
      <h1 tabIndex={-1}>{exercise.instruction}</h1>
      <blockquote className="chat-text" aria-live="polite">
        {message.slice(0, start)}
        <mark>{step.original}</mark>
        {message.slice(start + step.original.length)}
      </blockquote>
      <p className="pattern-hint" aria-live="polite">
        Choose a replacement for “{step.original.trim()}”.
      </p>
      <div
        ref={choices}
        className="pattern-choices"
        role="group"
        aria-label={"Replace " + step.original.trim()}
      >
        {step.choices.map((word) => (
          <button type="button" key={word} onClick={() => choose(word)}>
            {word}
          </button>
        ))}
      </div>
      <div className="row">
        {edits.length > 0 && <button onClick={() => setEdits(edits.slice(0, -1))}>Undo</button>}
        <button onClick={write}>Say or type your own version</button>
      </div>
    </>
  );
}

export function ExerciseView({
  e,
  submit,
  practice,
  guided,
  write,
}: {
  e: Exclude<Exercise, { kind: "listen-choose" }>;
  guided: boolean;
  write(): void;
  submit: Submit;
  practice?: string;
}) {
  const props = { locked: false, onSubmit: submit };
  const isBen = e.id === task.id;
  const prompt = practice && <p className="cue">{practice}</p>;
  switch (e.kind) {
    case "listen-type":
      return (
        <>
          <h1 tabIndex={-1}>{e.excerpt ? "What’s missing?" : "Type what you hear"}</h1>
          <ListenType exercise={e} {...props} />
        </>
      );
    case "fill":
      return <Fill exercise={e} {...props} />;
    case "build":
      return (
        <>
          <h1 tabIndex={-1}>Build the sentence</h1>
          <Build exercise={e} {...props} />
        </>
      );
    case "say-words":
      return <Words e={e} submit={submit} />;
    case "say":
      return (
        <>
          <h1 tabIndex={-1}>Say this sentence</h1>
          <p className="cue">{e.scene}</p>
          <Response
            target={e}
            options={READ_ALOUD}
            label="Say the sentence"
            onCheck={(a, s) => submit(gradeReply(e, a, s), s && matches(e, a))}
          />
          <p className="fine">
            A full match moves you on automatically. Pronunciation is unscored.
          </p>
        </>
      );
    case "say-better":
      if (guided) return <RepairMessage exercise={e} submit={submit} write={write} />;
      return (
        <>
          <h1 tabIndex={-1}>{e.instruction}</h1>
          <blockquote className="chat-text">{e.flawed}</blockquote>
          {prompt}
          <Response
            options={FREE_ANSWER}
            label="Say your version"
            onCheck={(a, s) => submit(gradeReply(e, a, s))}
          />
        </>
      );
    case "respond":
      return (
        <>
          <h1 className="conversation-question" tabIndex={-1}>
            “{e.question}”
          </h1>
          <Player text={e.question} label="Play question" />
          <p className="cue">
            {isBen
              ? "Test results arrive Thursday afternoon. Ben wants to promise a Monday launch."
              : e.situation}
          </p>
          <ul className="goals-list">
            {(isBen
              ? ["Keep Monday tentative", "Give a follow-up time", "Respond diplomatically"]
              : e.goals.map((g) => g.label)
            ).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="fine">Use your own words. Punctuation doesn’t affect your score.</p>
          {prompt}
          <Response
            options={FREE_ANSWER}
            label={isBen ? "Speak to Ben" : "Answer Dana"}
            onCheck={(a, s) => submit(gradeReply(e, a, s))}
          />
        </>
      );
  }
}
