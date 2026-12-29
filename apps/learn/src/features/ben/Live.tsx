import { useState, useEffect, useRef } from "react";
import { Icon, useVoice } from "../studio/Sound";
import { scene } from "./scene";
import { usePlayback } from "./usePlayback";
import { Coaching, type Advice } from "./Coaching";
import { welcome } from "./welcome";
import { preference, remember } from "../home/drills";
import { setSpanishHeader } from "../../language";
import { listen } from "./natural";
import { recognitionConstructor } from "../lesson/speech";
import { replyStream } from "./stream";

// Private artwork may be absent in a public checkout.
const portrait = Object.values(
  import.meta.glob<string>("../../../../../docs/executive-english/private/ben/ben-still.webp", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];

// Silent footage of the same approved face, blinking and shifting. Private, and free to play.
const idle = Object.values(
  import.meta.glob<string>("../../../../../docs/executive-english/private/ben/ben-idle.mp4", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];
const still = () =>
  document.documentElement.classList.contains("calm") ||
  matchMedia("(prefers-reduced-motion: reduce)").matches;

type Turn = { text: string; reply: string; spoken: boolean };
async function post(body: object, wait = 16000) {
  const res = await fetch("/api/ben", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(wait),
    keepalive: true,
  });
  if (!res.ok) {
    if (res.status === 502) throw (await res.json()).stage;
    throw res.status;
  }
  return res.json();
}
/** Counts how far people get. No identity, no words. Automated browsers are not people. */
function note(step: string) {
  if (!navigator.webdriver) void post({ action: "note", step }).catch(() => {});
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

  const [natural, setNatural] = useState(
      () => !document.documentElement.classList.contains("quiet") && !!recognitionConstructor(),
    ),
    [muted, setMuted] = useState(false),
    [micState, setMicState] = useState(""),
    [caption, setCaption] = useState("");
  const mic = useRef<null | (() => void)>(null),
    source = useRef<{ stream: MediaStream; ctx: AudioContext; meter: AnalyserNode } | null>(null),
    micLevel = useRef(0),
    bars = useRef<HTMLSpanElement>(null),
    ring = useRef<HTMLSpanElement>(null),
    waiting = useRef(false),
    micEpoch = useRef(0),
    refText = useRef(scene.question),
    playing = useRef(false),
    goodbye = useRef(false);
  const autoTurn = useRef<(s: string, end: number) => void>(() => {});
  const [round, setRound] = useState(0);
  const [spanish, setSpanish] = useState(() => preference("ben-spanish"));
  const counted = useRef(false);
  const [again, setAgain] = useState(false);
  const [video, setVideo] = useState(
      () => videoAvailable && natural && !preference("ben-voice-only"),
    ),
    [draft, setDraft] = useState(""),
    [busy, setBusy] = useState(""),
    [error, setError] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]),
    [feedback, setFeedback] = useState<Advice>(),
    [dispute, setDispute] = useState(false);
  const [phase, setPhase] = useState<"intro" | "talk" | "review">("intro");
  const [blocked, setBlocked] = useState(false);
  // The improved wording from the last call, kept in view so the learner can use it on Ben.
  const [stronger, setStronger] = useState("");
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
  const latest = caption || turns.at(-1)?.reply || scene.question;
  playing.current = !!media.status;
  refText.current = latest;
  function stopMic() {
    micEpoch.current++;
    mic.current?.();
    mic.current = null;
    setMicState("");
  }
  function closeMic() {
    stopMic();
    source.current?.stream.getTracks().forEach((t) => t.stop());
    void source.current?.ctx.close();
    source.current = null;
  }
  async function openMic() {
    if (source.current?.stream.active) return true;
    const ticket = ++micEpoch.current;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false,
      });
      if (ticket !== micEpoch.current || document.hidden) {
        stream.getTracks().forEach((t) => t.stop());
        return false;
      }
      const ctx = new AudioContext();
      const meter = ctx.createAnalyser();
      meter.fftSize = 1024;
      ctx.createMediaStreamSource(stream).connect(meter);
      source.current = { stream, ctx, meter };
      return true;
    } catch {
      return false;
    }
  }
  function mute() {
    closeMic();
    setMuted(true);
    voice.cancel();
  }
  async function arm() {
    if (mic.current || document.hidden) return;
    if (!(await openMic()) || !source.current) {
      if (!document.hidden) {
        mute();
        setError("The microphone is not available. Type your reply below.");
      }
      return;
    }
    if (mic.current) return;
    try {
      mic.current = listen(source.current.stream, source.current.meter, {
        partial: setDraft,
        state: setMicState,
        level: (value) => {
          micLevel.current = value;
        },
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
      mute();
      setError("Automatic listening is not available. Type your reply below.");
    }
  }
  const quiet = () => document.documentElement.classList.contains("quiet");
  function leave() {
    closeMic();
    epoch.current++;
    media.close();
    release(session.current);
    session.current = "";
  }
  useEffect(() => {
    // A deliberate handoff between tabs. Never broadcast text, audio or session credentials.
    const tabs =
      typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel("ee-ben-local");
    channel.current = tabs;
    if (tabs)
      tabs.onmessage = ({ data }) => {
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
  async function review(count: number, done = false) {
    stopMic();
    note(done ? "completed" : count ? "ended-early" : "ended-empty");
    const version = epoch.current;
    const coaching = count ? post({ action: "coach", id: session.current }, 25000) : null;
    void coaching?.catch(() => {});
    // The coaching is prepared while Ben says goodbye, but the screen waits until he has finished.
    // The microphone stays open until then too: closing it makes Windows and headsets switch audio
    // modes, and Robert's picture froze during both goodbyes where it closed early.
    if (playing.current) {
      goodbye.current = true;
      const limit = performance.now() + 20000;
      while (playing.current && performance.now() < limit && version === epoch.current)
        await new Promise((resolve) => setTimeout(resolve, 20));
      goodbye.current = false;
      if (version !== epoch.current) return;
    }
    closeMic();
    setPhase("review");
    if (coaching) {
      setBusy("Reviewing your English…");
      try {
        const result = await coaching;
        if (version === epoch.current) {
          note(result.withheld ? "coaching-failed" : "coaching-shown");
          if (result.withheld)
            setError(
              "I couldn’t verify a reliable suggestion. Check the transcript and try again. No score was recorded.",
            );
          else setFeedback(result);
        }
      } catch {
        note("coaching-failed");
        setError("Coaching unavailable. Your conversation is still here for review.");
      }
    }
    media.report();
    release(session.current);
    session.current = "";
  }
  async function act(action: "start" | "turn" | "finish", spoken?: string, byVoice = natural) {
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
        note(byVoice && !quiet() ? "start-voice" : "start-typed");
        setNatural(byVoice);
        const animated = video && !quiet();
        const opened = post({
          action,
          mode: "live",
          consent: true,
          quiet: quiet(),
          animated,
          natural: byVoice && !quiet(),
        });
        void opened.catch(() => {});
        // The video starts connecting while the browser asks about the microphone.
        const face = animated
          ? media.connect(opened.then(({ id }) => post({ action: "avatar", id })))
          : Promise.resolve();
        // Ask for the microphone before Ben speaks, never over the top of him.
        if (byVoice && !quiet()) {
          setBusy(copy.allow);
          const allowed = await openMic();
          if (version === epoch.current && !allowed) {
            note("mic-blocked");
            setMuted(true);
            setError(copy.blocked);
          }
        }
        setBusy(copy.calling);
        const { id } = await opened;
        if (version !== epoch.current) {
          release(id);
          return;
        }
        session.current = id;
        note("connected");
        setPhase("talk");
        setBusy("");
        if (animated) {
          const opening = post({ action: "audio", id, index: 0 });
          void opening.catch(() => {});
          // Let it ring until his face is ready. If that takes too long, he starts by voice.
          await Promise.race([face, new Promise((resolve) => setTimeout(resolve, 7000))]);
          if (version === epoch.current && !document.hidden) await media.play(opening);
        } else if (version === epoch.current) await read(0);
      } else {
        const text = (spoken ?? draft).trim();
        if (!text || text.length > 800) return;
        setBusy("Ben is thinking…");
        const start = performance.now();
        const payload = { action, id: session.current, index: turns.length, text, spoken: byVoice };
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
        const spokenTurn = heard.current > 0;
        setTurns((t) => [...t, { text, reply: result.reply, spoken: spokenTurn }]);
        setDraft("");
        setCaption("");
        setBusy("");
        const count = turns.length + 1;
        if (!streaming) await read(count);
        if (version !== epoch.current) return;
        if (heard.current) performance.measure("ben-transcript-to-ready", { start: heard.current });
        heard.current = 0;
        if (result.done || result.limited) await review(count, !!result.done);
      }
    } catch (e) {
      if (version !== epoch.current) return;
      performance.mark("ben-request-failure");
      mute();
      media.stop();
      setCaption("");
      if (action === "start") note("start-failed");
      setBlocked(e === 429 && action === "start");
      setError(
        e === 429
          ? action === "start"
            ? copy.taken
            : "This reply hit a request or usage limit. Your transcript is still here. You can end the conversation."
          : e === 410
            ? "Session expired. Your transcript is still available. End to restart."
            : e === 409
              ? "Your previous reply was received. Retry the same wording to recover it."
              : action === "start"
                ? copy.failed
                : "Ben’s reply didn’t come through. Your words are saved below. Press Send reply.",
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
    setMuted(false);
    setCaption("");
    heard.current = 0;
    setPhase("intro");
  }
  function callAgain() {
    note("again");
    setAgain(true);
    setStronger(dispute ? "" : (feedback?.better ?? ""));
    retry();
    void act("start", undefined, natural);
  }
  const talking = phase === "talk",
    intro = phase === "intro";
  autoTurn.current = (line, end) => {
    if (!talking || muted || document.hidden || lock.current) return;
    heard.current = end;
    void act("turn", line);
  };
  useEffect(() => {
    if (
      !talking ||
      !natural ||
      muted ||
      lock.current ||
      document.hidden ||
      !round ||
      error ||
      quiet()
    )
      return;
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
    // Fetch the video code while the learner reads the introduction, not after they press Start.
    if (intro && videoAvailable) void import("simli-client").catch(() => {});
  }, [intro, videoAvailable]);
  useEffect(() => {
    // "Hide rewards" in the menu also silences the call. Never leave the microphone open then.
    const watch = new MutationObserver(() => {
      if (!quiet() || !source.current) return;
      mute();
      media.stop();
    });
    watch.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (counted.current) return;
    counted.current = true;
    note("visit");
  }, []);
  useEffect(() => {
    setSpanishHeader(spanish);
    return () => setSpanishHeader(false);
  }, [spanish]);
  useEffect(() => {
    if (phase === "review" && !media.status && media.connected) media.disconnect();
  }, [phase, media.status, media.connected]);
  useEffect(() => {
    if (!talking || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0,
      shown = 0;
    const draw = () => {
      const now = Math.max(media.level(), playing.current ? 0 : micLevel.current);
      shown += (now - shown) * (now > shown ? 0.5 : 0.15);
      // Only the bars and the ring react. Set on the whole call, this restyled every element in it
      // on every frame.
      for (const part of [bars.current, ring.current])
        part?.style.setProperty("--level", shown.toFixed(2));
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [talking]);
  const pending =
    !!busy || media.status.includes("Connecting") || media.status.includes("Preparing");
  const typing = !natural || muted || quiet();
  // One line that always answers "whose turn is it, and what do I do?"
  const [turn, cue] = busy
    ? ["wait", busy]
    : media.status
      ? media.status === "Ben is speaking"
        ? ["ben", "Ben is speaking. Listen."]
        : ["wait", media.status.includes("Connecting") ? "Calling Ben…" : media.status]
      : typing
        ? ["you", "Your turn. Type your reply."]
        : micState
          ? ["you", "Your turn. Speak now."]
          : ["wait", "Opening the microphone…"];
  const copy = welcome[spanish ? "es" : "en"],
    lang = spanish ? "es-MX" : undefined,
    greet = intro && !again;
  const Name = greet ? "p" : "h1";
  return (
    <>
      {greet && (
        <header className="ben-welcome" lang={lang}>
          <h1>{copy.title}</h1>
          <p>{copy.promise}</p>
          <ol className="ben-how" aria-label={copy.how}>
            {copy.steps.map(([name, detail], i) => (
              <li key={name}>
                <Icon name={(["sound", "mic", "hint"] as const)[i]!} size={22} />
                <strong>{name}</strong> <span>{detail}</span>
              </li>
            ))}
          </ol>
        </header>
      )}
      <section
        className={
          (media.connected ? "ben-room ben-call" : "ben-room") +
          (phase === "review" ? " ben-done" : "")
        }
      >
        <aside data-turn={talking ? turn : undefined}>
          <span ref={ring} className="ben-ring" aria-hidden="true" />
          {!media.connected && portrait && (
            <img className="ben-approved" src={portrait} alt="Ben Carter" />
          )}
          {!media.connected && idle && !still() && (
            <video
              className="ben-idle"
              src={idle}
              aria-hidden="true"
              tabIndex={-1}
              autoPlay
              loop
              muted
              playsInline
            />
          )}
          <video
            ref={media.video}
            className={media.connected ? "ben-live" : "ben-live ben-off"}
            autoPlay
            muted
            playsInline
          />
          <audio ref={media.audio} autoPlay />
          <div>
            <small lang={intro ? lang : undefined}>
              {intro && spanish
                ? "Tu colega virtual con IA · Gerente de ventas"
                : "Your AI colleague · Sales Manager"}
              {!media.connected && talking && !quiet() ? " · Voice call" : ""}
            </small>
            <Name className="ben-name">Ben Carter</Name>
          </div>
        </aside>
        <div className={talking ? "ben-dialog ben-talk" : "ben-dialog"}>
          {intro ? (
            <>
              <div className="ben-top">
                <span lang={lang}>
                  {copy.kind} · {copy.time}
                </span>
                <button
                  className="ben-quiet"
                  lang={spanish ? "en" : "es-MX"}
                  onClick={() => {
                    setSpanish(!spanish);
                    remember("ben-spanish", !spanish);
                  }}
                >
                  {spanish ? "In English" : "En español"}
                </button>
              </div>
              <div className="ben-brief" lang={lang}>
                <h2>{copy.skill}</h2>
                <div>
                  <h3>{copy.situationTitle}</h3>
                  <p>{copy.situation}</p>
                </div>
                <div className="ben-goals">
                  <h3>{copy.missionTitle}</h3>
                  <ol className="ben-steps">
                    {copy.mission.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                </div>
                <p className="ben-ease">{copy.ease}</p>
                <div className="ben-begin">
                  <button
                    className="main-cta"
                    onClick={() => act("start", undefined, voice.available)}
                    disabled={pending}
                  >
                    <Icon name={voice.available ? "mic" : "keyboard"} size={22} /> {copy.start}
                  </button>
                  {voice.available && (
                    <button
                      className="ben-alt"
                      onClick={() => act("start", undefined, false)}
                      disabled={pending}
                    >
                      {copy.type}
                    </button>
                  )}
                </div>
                {busy && <div role="status">{busy}</div>}
                <small>{copy.consent}</small>
                <details>
                  <summary>{copy.settings}</summary>
                  {videoAvailable && voice.available && (
                    <label>
                      <input
                        type="checkbox"
                        checked={video}
                        onChange={(e) => {
                          setVideo(e.target.checked);
                          remember("ben-voice-only", !e.target.checked);
                        }}
                        disabled={pending}
                      />{" "}
                      {copy.video}
                    </label>
                  )}
                  <small>
                    {copy.privacy} {video && copy.simli} {copy.quiet}
                  </small>
                </details>
              </div>
              {blocked && channel.current && (
                <button
                  onClick={() => {
                    channel.current?.postMessage("end-other-practice");
                    setBlocked(false);
                    setError(copy.freed);
                  }}
                >
                  {copy.free}
                </button>
              )}
            </>
          ) : (
            <>
              {talking && (
                <>
                  <div className="ben-cue" data-turn={turn} role="status">
                    <Icon
                      name={
                        turn === "ben"
                          ? "sound"
                          : turn === "you" && !typing
                            ? "mic"
                            : typing && turn === "you"
                              ? "keyboard"
                              : "time"
                      }
                      size={24}
                    />
                    <span>{cue}</span>
                    {turn !== "wait" && !typing && !(turn === "ben" && media.connected) && (
                      <span ref={bars} className="ben-level" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </span>
                    )}
                  </div>
                  <p className="ben-goal">
                    {stronger ? (
                      <>
                        <b>Try your new line:</b> “{stronger}”
                      </>
                    ) : (
                      <>
                        <b>Your mission:</b> Tell Ben why you can’t meet at 10. Suggest another
                        time.
                      </>
                    )}
                  </p>
                  <div className="ben-line">
                    <small>Ben</small>
                    <h2>{latest}</h2>
                  </div>
                  <div className="ben-line ben-mine">
                    {typing ? (
                      <label>
                        Your reply
                        <textarea
                          ref={input}
                          rows={2}
                          readOnly={voice.busy || pending}
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                        />
                      </label>
                    ) : (
                      <>
                        <small>You</small>
                        <p>
                          {draft ||
                            (turn === "you"
                              ? "Your words appear here as you speak. Pause when you finish."
                              : turns.at(-1)?.text)}
                        </p>
                      </>
                    )}
                  </div>
                  <div className="ben-actions ben-controls">
                    {typing ? (
                      <>
                        <button
                          className="main-cta"
                          disabled={pending || voice.busy || !draft.trim() || draft.length > 800}
                          onClick={() => act("turn")}
                        >
                          Send reply
                        </button>
                        {voice.available && !quiet() && (
                          <button
                            className="ben-quiet"
                            disabled={pending}
                            onClick={() => {
                              setError("");
                              setDraft("");
                              setMuted(false);
                              setNatural(true);
                              setRound((n) => n + 1);
                            }}
                          >
                            Use my voice
                          </button>
                        )}
                      </>
                    ) : (
                      <button className="ben-quiet" onClick={mute}>
                        Type instead
                      </button>
                    )}
                    <button
                      className="ben-quiet"
                      disabled={pending || (!media.status && !media.last.current)}
                      onClick={() => {
                        if (media.status) return media.stop();
                        media.unlock();
                        void media.play();
                      }}
                    >
                      {media.status === "Ben is speaking" ? "Stop Ben" : "Hear Ben again"}
                    </button>
                    <button
                      className="ben-quiet"
                      onClick={() => {
                        mute();
                        media.stop();
                        // He was only saying goodbye. Go straight to the coaching.
                        if (goodbye.current) return;
                        if (lock.current) {
                          leave();
                          setPhase("review");
                          setBusy("");
                          setError("The call ended during a reply. Your transcript is below.");
                        } else void act("finish");
                      }}
                    >
                      End call
                    </button>
                  </div>
                  {draft.length > 800 && <p>Shorten your reply to 800 characters.</p>}
                  <details>
                    <summary>Help</summary>
                    <p lang="es-MX">
                      Tienes una cita con el doctor a las 10. ¿A qué hora sí puedes?
                    </p>
                    <div className="ben-actions">
                      <button
                        className="ben-quiet"
                        disabled={pending || !media.last.current}
                        onClick={() => {
                          media.unlock();
                          void media.play(null, true);
                        }}
                      >
                        Hear Ben slower
                      </button>
                      {media.connected &&
                        (["Original", "Medium", "Close"] as const).map((name) => (
                          <button
                            key={name}
                            className="ben-quiet"
                            onClick={() => media.frame(name)}
                          >
                            {name} camera
                          </button>
                        ))}
                    </div>
                  </details>
                </>
              )}
              {phase === "review" && (
                <>
                  <h2>
                    {busy
                      ? "Ben has your answer"
                      : turns.length
                        ? "You finished the call"
                        : "The call ended"}
                  </h2>
                  {!turns.length && (
                    <p>Answer Ben at least once to get coaching on your English.</p>
                  )}
                  {feedback && (
                    <Coaching
                      advice={feedback}
                      heard={turns.some((t) => t.spoken)}
                      disputed={dispute}
                      onDispute={() => setDispute(true)}
                    />
                  )}
                  {!busy && (
                    <button disabled={pending} className="main-cta" onClick={callAgain}>
                      Call Ben again
                    </button>
                  )}
                </>
              )}
              {!talking && (
                <details>
                  <summary>What you and Ben said</summary>
                  <p>Ben · {scene.question}</p>
                  {turns.map((t, i) => (
                    <div key={i}>
                      <p>You · {t.text}</p>
                      <p>Ben · {t.reply}</p>
                    </div>
                  ))}
                </details>
              )}
            </>
          )}
          {phase === "review" && busy && <div role="status">{busy}</div>}
          {talking && quiet() && (
            <p className="ben-spoken" aria-live="polite">
              {turns.at(-1)?.reply}
            </p>
          )}
          {media.warning && talking && <small>{media.warning}</small>}
          {error && (
            <p role="alert" lang={intro || error === copy.blocked ? lang : undefined}>
              {error}
            </p>
          )}
        </div>
      </section>
      {greet && (
        <section className="ben-after" lang={lang}>
          <h2>{copy.after}</h2>
          <ul>
            {copy.rewards.map(([name, detail]) => (
              <li key={name}>
                <strong>{name}</strong>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
