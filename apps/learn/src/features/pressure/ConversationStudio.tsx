import { useEffect, useRef, useState } from "react";
import { listen } from "../ben/natural";
import { recognitionConstructor } from "../lesson/speech";
import dana from "../studio/dana.webp";
import { Ben, Icon, tasks } from "./Presentation";
import type { Turn } from "./evidence";

export function ConversationStudio({
  video,
  second,
  voice,
  question,
  focus,
  status,
  previous,
  submit,
  interrupt,
  review,
  busy,
  warning,
}: {
  video: import("react").ReactNode;
  second: boolean;
  voice: boolean;
  question: string;
  focus?: string;
  status: string;
  previous?: string;
  submit: (v: Turn) => void;
  interrupt: () => void;
  review: () => void;
  busy: boolean;
  warning: string;
}) {
  const [typing, setTyping] = useState(!voice || !recognitionConstructor());
  const [muted, setMuted] = useState(false),
    [captions, setCaptions] = useState(true),
    [show, setShow] = useState(true);
  const [draft, setDraft] = useState(""),
    [listening, setListening] = useState(false);
  const [issue, setIssue] = useState(
    voice && !recognitionConstructor()
      ? "Speech recognition isn’t available in this browser. Type your answer instead."
      : "",
  );
  const speaking = status === "Ben is speaking";
  const entry = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (typing && !busy) {
      const id = requestAnimationFrame(() => entry.current?.scrollIntoView({ block: "nearest" }));
      return () => cancelAnimationFrame(id);
    }
  }, [question, typing, busy]);
  const current = useRef({ speaking, submit, interrupt, question });
  current.current = { speaking, submit, interrupt, question };
  useEffect(() => {
    let cancelled = false,
      stop: (() => void) | undefined,
      stream: MediaStream | undefined,
      ctx: AudioContext | undefined;
    setListening(false);
    if (typing || muted || busy || (!!status && !speaking)) return;
    function fallback(message: string) {
      if (!cancelled) {
        setIssue(message);
        setTyping(true);
      }
    }
    function release() {
      stop?.();
      stream?.getTracks().forEach((t) => t.stop());
      void ctx?.close().catch(() => {});
    }
    async function open() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true },
          video: false,
        });
        if (cancelled) {
          release();
          return;
        }
        ctx = new AudioContext();
        const meter = ctx.createAnalyser();
        ctx.createMediaStreamSource(stream).connect(meter);
        stop = listen(stream, meter, {
          partial: (value) => {
            if (!cancelled) setDraft(value);
          },
          state: (s) => {
            if (!cancelled) setListening(s === "Listening…");
          },
          level: () => {},
          submit: (value) => {
            if (!cancelled) {
              setListening(false);
              setDraft("");
              current.current.submit({ text: value, original: value, source: "recognition" });
            }
          },
          fail: fallback,
          reference: () => current.current.question,
          speaking: () => current.current.speaking,
          interrupt: () => current.current.interrupt(),
        });
      } catch {
        fallback(
          "Microphone unavailable. Allow access in your browser and try again, or type below.",
        );
      }
    }
    function hide() {
      if (document.hidden) {
        setMuted(true);
        current.current.interrupt();
      }
    }
    document.addEventListener("visibilitychange", hide);
    void open();
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", hide);
      release();
    };
  }, [typing, muted, busy, question, !!status && !speaking]);
  const cue = busy
    ? "One moment…"
    : speaking
      ? second
        ? "Dana is speaking"
        : "Ben is speaking"
      : status
        ? status === "Connecting video…"
          ? "Connecting video…"
          : "Preparing audio…"
        : typing
          ? "Type your reply"
          : muted
            ? "Microphone off"
            : listening
              ? second
                ? "Dana is listening"
                : "Ben is listening"
              : "Opening microphone…";
  function toggle() {
    if (!typing && !muted) {
      setMuted(true);
      return;
    }
    setIssue("");
    setMuted(false);
    setTyping(false);
  }
  return (
    <div className="studio">
      {focus && <h1>Try again</h1>}
      <div className="stage">
        <div>
          <div className="camera">
            {second ? <img className="portrait" src={dana} alt="Dana Mitchell" /> : <Ben />}
            {video}
            <span className="status" role="status">
              <i /> {cue}
            </span>
            {!captions && !warning ? null : <h2>{question}</h2>}
          </div>
          <div className="toolbar">
            <div>
              <h3>{second ? "Dana Mitchell · Operations" : "Ben Carter · Sales"}</h3>
              <p>
                {typing
                  ? "Your turn"
                  : listening && !status && !busy
                    ? "Your turn — speak now"
                    : speaking
                      ? second
                        ? "You can interrupt Dana."
                        : "You can interrupt Ben."
                      : muted
                        ? "Unmute to respond."
                        : "Use the controls below."}
              </p>
            </div>
            <div className="controls">
              {recognitionConstructor() && (
                <button className="primary" disabled={busy} onClick={toggle}>
                  <Icon name={typing || muted ? "mic" : "mute"} />
                  {typing ? "Voice" : muted ? "Unmute" : "Mute"}
                </button>
              )}
              {
                <button aria-pressed={captions} onClick={() => setCaptions(!captions)}>
                  <b>CC</b> Captions
                </button>
              }
              {!typing && (
                <button
                  onClick={() => {
                    setTyping(true);
                    interrupt();
                  }}
                >
                  <Icon name="keys" /> Type
                </button>
              )}
            </div>
          </div>
          {speaking && (
            <button className="link" onClick={interrupt}>
              Stop {second ? "Dana" : "Ben"}
            </button>
          )}
          {(issue || warning) && <p role="alert">{issue || warning}</p>}
          {typing ? (
            <form
              ref={entry}
              onSubmit={(e) => {
                e.preventDefault();
                if (draft.trim() && !busy) {
                  submit({ text: draft.trim(), original: draft.trim(), source: "typed" });
                  setDraft("");
                }
              }}
            >
              <label>
                Your answer
                <textarea
                  rows={3}
                  maxLength={800}
                  value={draft}
                  disabled={busy}
                  onChange={(e) => setDraft(e.target.value)}
                />
              </label>
              <button className="primary" disabled={!draft.trim() || busy}>
                Send reply <Icon name="arrow" />
              </button>
            </form>
          ) : (
            draft && <p className="heard">{draft}</p>
          )}
          {previous && (
            <details>
              <summary>Your first reply</summary>
              <p>{previous}</p>
            </details>
          )}
        </div>
        <aside className="panel">
          <h2>Your brief</h2>
          {second ? (
            <>
              <p>
                <strong>Today is {tasks[1].day}.</strong>
                <br />
                The board presentation starts in one hour.
              </p>
              <h3>Available today</h3>
              <p>A preliminary range</p>
              <h3>Thursday</h3>
              <p>A verified figure</p>
            </>
          ) : (
            <>
              <p>
                <strong>Today is {tasks[0].day}.</strong>
                <br />
                The customer wants 100 by Friday.
              </p>
              <h3>Confirmed</h3>
              <div className="fact">
                Friday<strong>60 units</strong>
              </div>
              <div className="fact">
                Monday<strong>40 units</strong>
              </div>
              <p>Or all 100 on Monday.</p>
              <p>No expedited delivery approved.</p>
            </>
          )}
          <hr />
          <strong>Agree on a next step.</strong>
          {focus && (
            <div className="focus">
              {show && (
                <p>
                  <strong>Your focus</strong>
                  <br />
                  {focus}
                </p>
              )}
              <button className="link" onClick={() => setShow(!show)}>
                {show ? "Hide focus" : "Show focus"}
              </button>
              <br />
              <button className="link" onClick={review}>
                Review coaching
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
