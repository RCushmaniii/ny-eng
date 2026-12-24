import { useEffect, useRef, useState } from "react";
import { useRecorder } from "../voice-lab/useRecorder";
import { useVoice } from "../studio/Sound";
import { task } from "../studio/practice";
import { LESSON_1 } from "../lesson/lesson1";
import example from "../studio/audio/l1-checked-updated.wav";

const exercise = LESSON_1.exercises.find((e) => e.id === "l1-checked-updated");
if (exercise?.kind !== "say") throw Error("Missing speaking exercise");
const line = exercise.text;
type Hint = { word: "checked" | "updated"; start: number; end: number };
type Advice = {
  evidence: string;
  strength?: string;
  why?: string;
  category?: string;
  alternative?: string;
  focus?: string;
  retry?: string;
  withheld?: boolean;
};

function Drill({ next }: { next: () => void }) {
  const [status, setStatus] = useState("");
  const rec = useRecorder(setStatus);
  const [hints, setHints] = useState<Hint[]>([]);
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const model = useRef<HTMLAudioElement>(null);
  const until = useRef(Infinity);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (rec.phase === "recording" && rec.elapsedSeconds >= 12) void rec.stop();
  }, [rec.phase, rec.elapsedSeconds, rec.stop]);
  async function analyze() {
    if (!rec.recording || busy) return;
    if (request.current && !request.current.signal.aborted) return;
    const pending = (request.current = new AbortController());
    setBusy(true);
    setStatus("Finding the endings in your recording…");
    try {
      const response = await fetch("/api/ben/speech", {
        method: "POST",
        body: rec.recording.blob.slice(44),
        headers: { "Content-Type": "application/octet-stream", "X-Assess-Clip": "yes" },
        signal: AbortSignal.any([pending.signal, AbortSignal.timeout(14000)]),
      });
      if (!response.ok) throw Error();
      const result = await response.json();
      if (!result.hints?.length) throw Error();
      setHints(result.hints);
      setStatus(
        "Compare each ending with the example. These replay points are estimates, and your accent can sound different.",
      );
      if (result.hints.length === 1)
        setStatus("I could locate one word. Compare the ending with the example.");
    } catch {
      setStatus("I couldn’t check the endings. You can still listen, try again or continue.");
    } finally {
      request.current = null;
      setBusy(false);
    }
  }
  function replay(h: Hint) {
    const a = audio.current;
    if (!a) return;
    model.current?.pause();
    a.currentTime = Math.max(0, h.start - 0.16);
    until.current = h.end + 0.16;
    void a.play().catch(() => setStatus("Use the audio player to hear your recording."));
  }
  const clip = rec.recording;
  const active = rec.phase === "recording";
  return (
    <>
      <small>1 of 3 · Past-tense endings</small>
      <h1>Read this update aloud</h1>
      <blockquote>{line}</blockquote>
      <p>Listen for one syllable in “checked” and three in “updated.”</p>
      {!active && (
        <audio
          ref={model}
          controls
          preload="metadata"
          src={example}
          aria-label="Example"
          onPlay={() => audio.current?.pause()}
        />
      )}
      {clip ? (
        <>
          <strong>Your recording</strong>
          <audio
            ref={audio}
            controls
            src={clip.url}
            aria-label="Your recording"
            onPlay={() => model.current?.pause()}
            onPause={() => {
              until.current = Infinity;
            }}
            onTimeUpdate={(e) => {
              if (e.currentTarget.currentTime >= until.current) e.currentTarget.pause();
            }}
          />
          {clip.clippingWarning ? (
            <p>The sound distorted. Try again a little farther from the mic.</p>
          ) : (
            !hints.length && (
              <>
                <small>
                  Checking sends this clip to Microsoft Azure Speech in the US. Use only the
                  practice sentence. No audio is saved by this app.
                </small>
                <button className="main-cta" disabled={busy} onClick={analyze}>
                  Check my recording
                </button>
              </>
            )
          )}
          {hints.map((h) => (
            <div key={h.word}>
              <button onClick={() => replay(h)}>Replay “{h.word}”</button>
              <small>
                {" "}
                · {h.start.toFixed(1)}–{h.end.toFixed(1)} s
              </small>
              <p>
                {h.word === "checked"
                  ? "Listen for a short /t/ before “everything.” Keep “checked” to one beat."
                  : "Listen for the last syllable in up-DAY-tid. Keep the middle syllable strongest."}
              </p>
            </div>
          ))}
          <button
            disabled={busy}
            onClick={() => {
              rec.discard();
              setHints([]);
              setStatus("");
            }}
          >
            Discard and retry
          </button>
        </>
      ) : (
        <>
          <small>
            The mic stays local until you choose to send the clip. Stop when you finish.
          </small>
          <button
            className="main-cta"
            disabled={["requesting", "processing"].includes(rec.phase)}
            onClick={() => {
              model.current?.pause();
              if (active) void rec.stop();
              else void rec.start();
            }}
          >
            {active
              ? "Stop recording"
              : rec.phase === "requesting"
                ? "Waiting for microphone…"
                : "Record my voice"}
          </button>
        </>
      )}
      <div role="status">{rec.problem?.message || status}</div>
      <button className={hints.length ? "main-cta" : ""} onClick={next}>
        {clip ? "Continue to your reply" : "Skip to your reply"}
      </button>
    </>
  );
}

export function Practice({ next, previous }: { next?: () => void; previous?: string }) {
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState<Advice>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const voice = useVoice((text) => {
    setDraft(text);
    setResult(undefined);
  });
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  async function check() {
    if (busy || voice.busy || !draft.trim()) return;
    if (request.current && !request.current.signal.aborted) return;
    const pending = (request.current = new AbortController());
    setBusy(true);
    setError("");
    setResult(undefined);
    try {
      const res = await fetch("/api/ben", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "practice", text: draft, consent: true }),
        signal: AbortSignal.any([pending.signal, AbortSignal.timeout(21500)]),
      });
      if (!res.ok) throw Error();
      const advice: Advice = await res.json();
      if (advice.withheld || !advice.evidence) throw Error();
      setResult(advice);
    } catch {
      setError(
        "No verified suggestion this time. Your reply is unscored. You can edit it or move on.",
      );
    } finally {
      request.current = null;
      setBusy(false);
    }
  }
  return (
    <>
      {next && (
        <>
          <small>2 of 3 · Prepare for Ben</small>
          <h1>{task.question}</h1>
          <p>{task.situation}</p>
        </>
      )}
      {previous && <blockquote>Earlier · {previous}</blockquote>}
      <label>
        {next ? "What would you tell Ben?" : "Try the update again in your own words"}
        <textarea
          rows={3}
          value={draft}
          maxLength={800}
          disabled={busy || voice.busy}
          onChange={(e) => {
            setError("");
            setResult(undefined);
            setDraft(e.target.value);
          }}
        />
      </label>
      <small>
        Use fictional details. Checking sends your text to OpenAI. Safety logs may last 30 days.{" "}
        {voice.available &&
          "Your browser may process speech externally. Review the words before sending."}
      </small>
      <div className="ben-actions">
        {voice.available && (
          <button
            disabled={busy || (voice.busy && voice.phase !== "live")}
            onClick={() => (voice.busy ? voice.finish() : voice.start())}
          >
            {voice.phase === "starting"
              ? "Starting microphone…"
              : voice.busy
                ? "Finish speaking"
                : "Use mic"}
          </button>
        )}
        {voice.busy && <button onClick={voice.cancel}>Cancel</button>}
        {!result && (
          <button
            className="main-cta"
            disabled={busy || voice.busy || !draft.trim()}
            onClick={check}
          >
            Check my reply
          </button>
        )}
      </div>
      <div role="status">
        {busy ? "Checking your English…" : error || voice.problem || voice.partial}
      </div>
      {result && (
        <section aria-label="Reply feedback">
          <blockquote>“{result.evidence}”</blockquote>
          {result.strength && <p>{result.strength}</p>}
          {result.focus && (
            <p>
              <strong>{result.category}</strong> · {result.focus}
            </p>
          )}
          {result.alternative && result.alternative !== result.evidence && (
            <p>Try “{result.alternative}”</p>
          )}
          {result.why && result.alternative && <p>{result.why}</p>}
          {result.retry && <p>{result.retry}</p>}
          <button onClick={() => setResult(undefined)}>Set aside this suggestion</button>
        </section>
      )}
      {next && (
        <button className={result ? "main-cta" : ""} onClick={next}>
          Continue to Ben
        </button>
      )}
    </>
  );
}

export function Prepare({ finish }: { finish: () => void }) {
  const [reply, setReply] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panel.current?.focus();
  }, [reply]);
  return (
    <section className="ben-room ben-prepare">
      <div ref={panel} tabIndex={-1} className="ben-dialog">
        {reply ? <Practice next={finish} /> : <Drill next={() => setReply(true)} />}
        <small>Private practice · Unscored</small>
      </div>
    </section>
  );
}
