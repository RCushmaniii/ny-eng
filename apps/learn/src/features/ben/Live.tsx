import { useState, useEffect, useRef } from "react";
import { Link } from "../../router";
import { useVoice } from "../studio/Sound";
import { task } from "../studio/practice";
import { usePlayback } from "./usePlayback";
import { listen } from "./natural";
import { recognitionConstructor } from "../lesson/speech";
import { replyStream } from "./stream";

// Private artwork may be absent in a public checkout.
const portrait = Object.values(import.meta.glob<string>("../../../../../docs/executive-english/private/ben/ben-still.webp", {
  eager: true, query: "?url", import: "default",
}))[0];

type Feedback = Record<
  "category" | "strength" | "evidence" | "focus" | "alternative" | "why" | "retry",
  string
> & { limited?: boolean };
type Turn = { text: string; reply: string };
async function post(body: object) {
  const res = await fetch("/api/ben", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(16000),
    keepalive: true,
  });
  if (!res.ok) {
    if (res.status === 502) throw (await res.json()).stage;
    throw res.status;
  }
  return res.json();
}
function release(id: string) {
  const since = performance.getEntriesByName("ben-session-start").at(-1)?.startTime ?? Infinity;
  const metrics = performance
    .getEntries()
    .filter((e) => e.startTime >= since && e.name.startsWith("ben-"))
    .slice(-64)
    .map((e) => [e.name, Math.round(e.duration)]);
  if (id) void post({ action: "end", id, metrics }).catch(() => {});
}
export default function Live({ videoAvailable }: { videoAvailable: boolean }) {
  const media = usePlayback();

  const [natural, setNatural] = useState(() => !document.documentElement.classList.contains("quiet") && !!recognitionConstructor()),
    [muted, setMuted] = useState(false),
    [micState, setMicState] = useState(""),
    [caption, setCaption] = useState(""),
    [practice, setPractice] = useState(false);
  const mic = useRef<null | (() => void)>(null),
    waiting = useRef(false),
    micEpoch = useRef(0),
    refText = useRef(task.question),
    playing = useRef(false);
  const autoTurn = useRef<(s: string, end: number) => void>(() => {});
  const [round, setRound] = useState(0);
  const [video, setVideo] = useState(videoAvailable && natural),
    [draft, setDraft] = useState(""),
    [busy, setBusy] = useState(""),
    [error, setError] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]),
    [feedback, setFeedback] = useState<Feedback>(),
    [dispute, setDispute] = useState(false);
  const [phase, setPhase] = useState<"intro" | "talk" | "review">("intro");
  const [blocked, setBlocked] = useState(false);
  const channel = useRef<BroadcastChannel | null>(null);
  const session = useRef(""),
    lock = useRef(false),
    epoch = useRef(0),
    heard = useRef(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const voice = useVoice((text) => {
    heard.current = performance.now();
    setDraft((old) => [old, text].filter(Boolean).join(" "));
    input.current?.focus();
  });
  const latest = caption || turns.at(-1)?.reply || task.question;
  playing.current = !!media.status;
  refText.current = latest;
  function stopMic() {
    micEpoch.current++;
    mic.current?.();
    mic.current = null;
    setMicState("");
  }
  function mute() {
    stopMic();
    setMuted(true);
    voice.cancel();
  }
  async function arm() {
    if (mic.current || document.hidden) return;
    const ticket = ++micEpoch.current;
    setMicState("Starting microphone…");
    try {
      const track = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      if (ticket !== micEpoch.current) {
        track.getTracks().forEach((t) => t.stop());
        return;
      }
      try {
        mic.current = listen(track, {
          partial: setDraft,
          state: setMicState,
          submit: (s, end) => {
            mic.current = null;
            setMicState("");
            autoTurn.current(s, end);
          },
          fail: (m) => {
            mute();
            setError(m);
          },
          reference: () => refText.current,
          speaking: () => playing.current,
          interrupt: () => {
            performance.mark("ben-barge-in");
            media.stop();
            playing.current = false;
          },
        });
      } catch {
        track.getTracks().forEach((t) => t.stop());
        throw Error("capture");
      }
    } catch {
      if (ticket === micEpoch.current) {
        mute();
        setError("Automatic listening is unavailable. Type your reply or use the manual mic.");
      }
    }
  }
  const quiet = () => document.documentElement.classList.contains("quiet");
  function leave() {
    stopMic();
    epoch.current++;
    media.close();
    release(session.current);
    session.current = "";
  }
  useEffect(() => {
    // A deliberate handoff between tabs. Never broadcast text, audio or session credentials.
    const tabs = typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel("ee-ben-local");
    channel.current = tabs;
    if (tabs) tabs.onmessage = ({ data }) => {
      if (data !== "end-other-practice" || !session.current) return;
      leave();
      setPhase("review");
      setBusy("");
      setError("Conversation ended from another tab. You can review the transcript here.");
    };
    const hide = () => {
      if (document.hidden) {
        media.stop();
        media.disconnect();
        mute();
      }
    };
    window.addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", hide);
    return () => {
      tabs?.close();
      channel.current = null;
      window.removeEventListener("pagehide", leave);
      document.removeEventListener("visibilitychange", hide);
      leave();
    };
  }, []);
  async function read(index: number) {
    if (!quiet() && !document.hidden)
      await media.play(post({ action: "audio", id: session.current, index }));
  }
  async function review(count: number) {
    stopMic();
    setPhase("review");
    if (count) {
      setBusy("Reviewing your English…");
      const version = epoch.current;
      try {
        const result = await post({ action: "coach", id: session.current });
        if (version === epoch.current) {
          if (result.withheld)
            setError(
              "I couldn’t verify a reliable suggestion. Check the transcript and try again. No score was recorded.",
            );
          else setFeedback(result);
        }
      } catch {
        setError("Coaching unavailable. Your conversation is still here for review.");
      }
    }
    media.report();
    release(session.current);
    session.current = "";
  }
  async function act(action: "start" | "turn" | "finish", spoken?: string) {
    if (lock.current) return;
    setBlocked(false);
    lock.current = true;
    stopMic();
    const version = epoch.current;
    setError("");
    media.stop();
    voice.cancel();
    try {
      if (action === "finish") {
        await review(turns.length);
        return;
      }
      if (!quiet()) media.unlock();
      if (action === "start") {
        performance.mark("ben-session-start");
        setBusy("Connecting…");
        const { id } = await post({
          action,
          mode: "live",
          consent: true,
          quiet: quiet(),
          animated: video && !quiet(),
          natural: natural && !quiet(),
        });
        if (version !== epoch.current) {
          release(id);
          return;
        }
        session.current = id;
        setPhase("talk");
        setBusy("");
        if (video && !quiet()) {
          const opening = post({ action: "audio", id, index: 0 });
          void opening.catch(() => {});
          await media.connect(post({ action: "avatar", id }));
          if (version === epoch.current && !document.hidden) await media.play(opening);
        } else if (version === epoch.current) await read(0);
      } else {
        const text = (spoken ?? draft).trim();
        if (!text || text.length > 800) return;
        setBusy("Ben is thinking…");
        const start = performance.now();
        const payload = { action, id: session.current, index: turns.length, text };
        const streaming = natural && !quiet();
        const player = streaming ? media.stream(heard.current || start) : null;
        const result = player
          ? await replyStream(
              payload,
              (chunk) => {
                if (epoch.current === version) {
                  player.push(chunk);
                  setBusy("");
                }
              },
              (value) => {
                if (epoch.current === version) setCaption(value);
              },
            )
          : await post(payload);
        await player?.finish();
        if (version !== epoch.current) return;
        performance.measure("ben-turn", { start });
        setTurns((t) => [...t, { text, reply: result.reply }]);
        setDraft("");
        setCaption("");
        setBusy("");
        const count = turns.length + 1;
        if (!streaming) await read(count);
        if (version !== epoch.current) return;
        if (heard.current) performance.measure("ben-transcript-to-ready", { start: heard.current });
        heard.current = 0;
        if (result.done || result.limited) await review(count);
      }
    } catch (e) {
      if (version !== epoch.current) return;
      performance.mark("ben-request-failure");
      mute();
      media.stop();
      setCaption("");
      setBlocked(e === 429 && action === "start");
      setError(
        e === 429
          ? action === "start"
            ? "Only one conversation can run at a time. End the other conversation or retry in a minute. An abandoned session expires five minutes after it started."
            : "This reply hit a request or usage limit. Your transcript is still here. You can end the conversation."
          : e === 410
            ? "Session expired. Your transcript is still available. End to restart."
            : e === 409
              ? "Your previous reply was received. Retry the same wording to recover it."
              : "Connection interrupted. Your reply is safe. Retry the same wording.",
      );
    } finally {
      lock.current = false;
      setBusy("");
      setRound((n) => n + 1);
    }
  }
  function retry() {
    leave();
    setTurns([]);
    setFeedback(undefined);
    setError("");
    setDraft("");
    setDispute(false);
    setPractice(false);
    setMuted(false);
    setCaption("");
    heard.current = 0;
    setPhase("intro");
  }
  const talking = phase === "talk",
    intro = phase === "intro";
  autoTurn.current = (line, end) => {
    if (!talking || muted || document.hidden || lock.current) return;
    heard.current = end;
    void act("turn", line);
  };
  useEffect(() => {
    if (!talking || !natural || muted || lock.current || document.hidden || !round || error) return;
    if (!mic.current && !waiting.current) {
      waiting.current = true;
      const delay = window.setTimeout(() => {
        waiting.current = false;
        void arm();
      }, 220);
      return () => {
        clearTimeout(delay);
        waiting.current = false;
      };
    }
  }, [round, talking, natural, muted, error]);
  useEffect(() => {
    if (!talking) return;
    const deadline = window.setTimeout(() => {
      mute();
      media.stop();
      media.disconnect();
      setError("The session has ended. Your transcript is available here.");
    }, 299000);
    return () => clearTimeout(deadline);
  }, [talking]);
  useEffect(() => {
    if (phase === "review" && !media.status && media.connected) media.disconnect();
  }, [phase, media.status, media.connected]);
  const pending =
    !!busy || media.status.includes("Connecting") || media.status.includes("Preparing");
  return (
    <section className={media.connected ? "ben-room ben-call" : "ben-room"}>
      <aside>
        {!media.connected && portrait && <img className="ben-approved" src={portrait} alt="Ben Carter" />}
        <video ref={media.video} hidden={!media.connected} autoPlay muted playsInline />
        <audio ref={media.audio} autoPlay />
        <div>
          <small>Sales · {media.connected ? "Live video" : portrait ? "Ben’s portrait" : "Voice and text"}</small>
          <h1>Ben Carter</h1>
        </div>
      </aside>
      <div className="ben-dialog">
        <header>
          <span>Challenge 01 · The delayed launch</span>
          <strong>AI practice · Unscored</strong>
        </header>
        {intro ? (
          <>
            <h2>What can Ben promise his customer?</h2>
            <p>{task.situation}</p>
            <div className="ben-modes" role="group" aria-label="Practice mode">
              <button disabled={pending} aria-pressed={!natural} onClick={() => setNatural(false)}>
                Guided practice
              </button>
              <button
                disabled={!voice.available || pending}
                aria-pressed={natural}
                onClick={() => setNatural(true)}
              >
                Natural conversation
              </button>
            </div>
            <p>
              {natural
                ? "Use headphones. The mic listens automatically, including while Ben speaks. Pause to think. Your words are sent after a pause. Mute to type or review."
                : "Speak or type. Check your words before sending."}
            </p>
            {videoAvailable && <label>
              <input
                type="checkbox"
                checked={video}
                onChange={(e) => setVideo(e.target.checked)}
                disabled={pending}
              />{" "}
              Live video with Ben
            </label>}
            <small>
              Starting sends {natural ? "automatically transcribed" : "reviewed"} replies to OpenAI
              for AI conversation, generated speech and coaching. Safety logs may last up to 30
              days. Use fictional details. {video && "Video sends Ben’s generated audio to Simli. "}Your browser
              may process speech externally. Quiet mode skips audio and video.
            </small>
            <button className="main-cta" onClick={() => act("start")} disabled={pending}>
              Start conversation
            </button>
            {blocked && channel.current && (
              <button onClick={() => {
                channel.current?.postMessage("end-other-practice");
                setBlocked(false);
                setError("End requested in this browser. Select Start conversation to retry.");
              }}>End practice in another tab</button>
            )}
          </>
        ) : (
          <>
            <details>
              <summary>Conversation transcript</summary>
              <p>Ben · {task.question}</p>
              {turns.map((t, i) => (
                <div key={i}>
                  <p>You · {t.text}</p>
                  <p>Ben · {t.reply}</p>
                </div>
              ))}
            </details>
            {media.connected && talking && (
              <details>
                <summary>Camera framing</summary>
                <div className="ben-actions">
                  {(["Original", "Medium", "Close"] as const).map(name =>
                    <button key={name} onClick={() => media.frame(name)}>{name}</button>)}
                </div>
              </details>
            )}
            {(!natural || !talking) && turns.length > 0 && <p className="ben-you">You · {turns.at(-1)?.text}</p>}
            <h2 aria-live="polite">{latest}</h2>
            <div className="ben-actions">
              {media.status ? (
                <button disabled={media.status.includes("Connecting")} onClick={() => media.stop()}>
                  Stop playback
                </button>
              ) : (
                media.last.current && (
                  <>
                    <button
                      disabled={voice.busy || pending}
                      onClick={() => {
                        media.unlock();
                        void media.play();
                      }}
                    >
                      Repeat
                    </button>
                    <button
                      disabled={voice.busy || pending}
                      onClick={() => {
                        media.unlock();
                        void media.play(null, true);
                      }}
                    >
                      Slower · audio only
                    </button>
                  </>
                )
              )}
            </div>
            {talking && (
              <>
                {natural && (
                  <div className="ben-actions ben-controls">
                    <button
                      className="main-cta"
                      disabled={muted && !!draft}
                      onClick={() => {
                        if (!muted) mute();
                        else {
                          setError("");
                          setMuted(false);
                          setRound((n) => n + 1);
                        }
                      }}
                    >
                      {muted ? "Resume mic" : "Mute mic"}
                    </button>
                    <span role="status">{muted ? "Mic off" : media.status || busy || micState || "Waiting for Ben"}</span>
                    <button
                      onClick={() => {
                        mute();
                        media.stop();
                        if (lock.current) {
                          leave();
                          setPhase("review");
                          setBusy("");
                          setError("Practice ended during a reply. Review your transcript.");
                        } else void act("finish");
                      }}
                    >
                      End conversation
                    </button>
                  </div>
                )}
                {natural && !muted && draft && <p aria-live="polite">Heard · {draft}</p>}
                <label hidden={natural && !muted}>
                  Your reply
                  <textarea
                    ref={input}
                    rows={2}
                    readOnly={voice.busy || pending}
                    placeholder="Speak or type, then review and send"
                    value={draft}
                    onChange={(e) => {
                      if (natural && !muted) mute();
                      setDraft(e.target.value);
                    }}
                  />
                </label>
                {draft.length > 800 && <p>Shorten your reply to 800 characters.</p>}
                {(!natural || muted) && (
                  <div className="ben-actions">
                    {voice.busy ? (
                      <>
                        <button
                          disabled={voice.phase !== "live"}
                          className="main-cta"
                          onClick={voice.finish}
                        >
                          Finish speaking
                        </button>
                        <button onClick={voice.cancel}>Cancel</button>
                      </>
                    ) : (
                      <>
                        {voice.available && (
                          <button
                            className={!draft ? "main-cta" : ""}
                            disabled={pending}
                            onClick={() => {
                              media.stop();
                              voice.start();
                            }}
                          >
                            Use mic
                          </button>
                        )}
                        <button
                          className={draft || !voice.available ? "main-cta" : ""}
                          disabled={pending || !draft.trim() || draft.length > 800}
                          onClick={() => act("turn")}
                        >
                          Send reply
                        </button>
                      </>
                    )}
                    {!natural && (
                      <button disabled={pending} onClick={() => act("finish")}>
                        End conversation
                      </button>
                    )}
                  </div>
                )}
                {(!natural || muted) && (
                  <small>
                    {voice.available
                      ? "Your browser may send audio to its recognition service. Check what it heard before sending."
                      : "Microphone recognition unavailable here. Type instead."}
                  </small>
                )}
                <details>
                  <summary>Need a hint?</summary>What remains uncertain? When can you contact Ben?
                  <p lang="es-MX">
                    ¿Qué falta por confirmar? ¿Cuándo le puedes dar una actualización a Ben?
                  </p>
                </details>
              </>
            )}
            {phase === "review" && (
              <>
                <h3>English coaching</h3>
                {feedback && !dispute && (
                  <>
                    {feedback.strength && <>
                      <strong>What you did well</strong>
                      <p>{feedback.strength}</p>
                    </>}
                    {!feedback.limited && (
                      <>
                        <strong>{feedback.category}</strong>
                        <p>{feedback.focus}</p>
                      </>
                    )}
                    <strong>
                      {natural ? "Check what the mic heard" : "Your original expression"}
                    </strong>
                    <blockquote>“{feedback.evidence}”</blockquote>
                    {!feedback.limited && feedback.alternative !== feedback.evidence && (
                      <>
                        <strong>Another way to say it</strong>
                        <p>{feedback.alternative}</p>
                      </>
                    )}
                    {!feedback.limited && (
                      <>
                        <strong>Why it works</strong>
                        <p>{feedback.why}</p>
                      </>
                    )}
                    <strong>Your next challenge</strong>
                    <p>
                      {feedback.limited
                        ? "Say the same thing in one short sentence. Keep your timing and level of certainty."
                        : feedback.retry}
                    </p>
                    <button
                      className="main-cta"
                      onClick={() => {
                        media.stop();
                        setDraft("");
                        setPractice(!practice);
                      }}
                    >
                      {practice ? "Close practice" : "Practice this reply"}
                    </button>
                    {practice && (
                      <>
                        <textarea
                          aria-label="Practice your reply"
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                          placeholder="Try again in your own words"
                        />
                        {voice.available && (
                          <button onClick={() => (voice.busy ? voice.finish() : voice.start())}>
                            {voice.busy ? "Finish speaking" : "Use mic"}
                          </button>
                        )}
                        <small>Compare with the suggestion above. This retry is unscored.</small>
                      </>
                    )}
                  </>
                )}
                {feedback && (
                  <button
                    onClick={() => {
                      voice.cancel();
                      setDispute(!dispute);
                    }}
                  >
                    {dispute ? "Restore feedback" : "Set aside inaccurate feedback"}
                  </button>
                )}
                <button disabled={pending} className="main-cta" onClick={retry}>
                  Try again
                </button>
              </>
            )}
          </>
        )}
        <div role="status">
          {voice.busy
            ? voice.phase === "live"
              ? "Listening… " + voice.partial
              : voice.phase === "starting"
                ? "Starting microphone…"
                : "Finishing…"
            : voice.problem || (talking && natural && !muted ? "" : busy || media.status)}
        </div>
        {media.warning && !intro && <small>{media.warning}</small>}
        {error && <p role="alert">{error}</p>}
        <footer>
          <Link to="/sample">Original exercise →</Link>
          <span>Private · 5 minutes · Up to 6 replies</span>
        </footer>
      </div>
    </section>
  );
}
