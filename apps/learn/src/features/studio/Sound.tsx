import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  canRecognize,
  describeProblem,
  FREE_ANSWER,
  type ListenOptions,
  listenOnce,
  type ActiveRecognition,
} from "../lesson/speech";

const paths = {
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0V5ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6",
  keyboard:
    "M2 5h20v14H2zM5 9h.1M8.5 9h.1M12 9h.1M15.5 9h.1M19 9h.1M5 12h.1M8.5 12h.1M12 12h.1M15.5 12h.1M19 12h.1M8 15.5h8",
  time: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  check: "M4 12l5 5L20 6",
  repeat: "M3 10a9 9 0 1 1 1 7M3 4v6h6",
  sound: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",
  play: "M7 4v16l13-8z",
  pause: "M7 5h3v14H7zM15 5h3v14h-3z",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7z",
  hint: "M9 18q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4H9M10 22h4",
  stop: "M5 5h14v14H5z",
  cross: "M5 5l14 14M5 19 19 5",
  plus: "M5 12h14M12 5v14",
};
export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      height={size}
      width={size}
      viewBox="0 0 24 24"
      fill={["play", "pause", "stop", "bolt"].includes(name) ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

import { envelopes } from "./envelopes";

const captureListeners = new Set<() => void>();
let recording = false;
const subscribe = (fn: () => void) => {
  captureListeners.add(fn);
  return () => {
    captureListeners.delete(fn);
  };
};
function capture(value: boolean) {
  recording = value;
  captureListeners.forEach((fn) => fn());
}
export function useVoice(
  onResult: (words: string) => void,
  options: ListenOptions = FREE_ANSWER,
  complete?: (text: string) => boolean,
) {
  const [phase, setPhase] = useState<"idle" | "starting" | "live" | "ending">("idle");
  const [partial, setPartial] = useState("");
  const [sound, setSound] = useState(false);
  const [problem, setProblem] = useState("");
  const active = useRef<ActiveRecognition | null>(null);
  const available = canRecognize();
  function clear() {
    active.current = null;
    capture(false);
    setPhase("idle");
    setSound(false);
    setPartial("");
  }
  function cancel() {
    active.current?.cancel();
    clear();
    setProblem("");
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) cancel();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      // Leave nothing behind: a canceled session still held here would block the next start.
      cancel();
    };
  }, []);
  function start() {
    if (active.current || !available) return;

    stopAudio();
    setProblem("");
    capture(true);
    setPhase("starting");
    let settled = false;
    try {
      const handle = listenOnce(
        {
          onReady: () => setPhase("live"),
          onSound: setSound,
          onInterim: setPartial,
          complete,
          onHeard: ([words]) => {
            settled = true;
            clear();
            if (words) onResult(words);
          },
          onProblem: (code) => {
            settled = true;
            clear();
            setProblem(describeProblem(code));
          },
        },
        options,
      );
      if (!settled) active.current = handle;
    } catch {
      clear();
      setProblem("Speech recognition is unavailable. Try typing instead.");
    }
  }
  function finish() {
    setPhase("ending");
    active.current?.finish();
  }
  return {
    available,
    phase,
    busy: phase !== "idle",
    sound,
    partial,
    problem,
    start,
    finish,
    cancel,
  };
}
import { lines } from "./catalog";
import { LESSON_1 } from "../lesson/lesson1";
const files = import.meta.glob<string>("./audio/*.{mp3,wav}", {
  eager: true,
  query: "?url",
  import: "default",
});
const catalog = lines(LESSON_1);
let stopActive: (() => void) | undefined;
export function stopAudio() {
  stopActive?.();
  stopActive = undefined;
}

export function Player({
  text,
  disabled = false,
  compact = false,
  label = "Play audio",
  onUnavailable,
}: {
  text: string;
  disabled?: boolean;
  compact?: boolean;
  label?: string;
  onUnavailable?: (value: true) => void;
}) {
  const busy = useSyncExternalStore(
    subscribe,
    () => recording,
    () => false,
  );
  const item = catalog.find((line) => line.text.toLowerCase() === text.toLowerCase());
  const peaks = envelopes[item?.id ?? ""] ?? [];
  const source = files["./audio/" + item?.id + ".wav"] ?? files["./audio/" + item?.id + ".mp3"];
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false),
    [slow, setSlow] = useState(false),
    [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0),
    [duration, setDuration] = useState(0);

  const current = useRef<() => void>(undefined);
  useEffect(
    () => () => {
      if (current.current && stopActive === current.current) stopAudio();
    },
    [],
  );
  useEffect(() => {
    if (disabled && playing) stopAudio();
  }, [disabled, playing]);
  function play() {
    if (playing) {
      stopAudio();
      return;
    }
    stopAudio();
    const el = audio.current;
    let canceled = false;
    const stop = () => {
      canceled = true;
      el?.pause();
      if (el && el.readyState > 0) el.currentTime = 0;
      setTime(0);
      setPlaying(false);
    };
    stopActive = current.current = stop;
    setPlaying(true);
    setFailed(false);
    if (!el) {
      setFailed(true);
      setPlaying(false);
      return;
    }
    el.playbackRate = slow ? 0.75 : 1;
    void el.play().catch(() => {
      if (!canceled) {
        setFailed(true);
        setPlaying(false);
      }
    });
  }
  useEffect(() => {
    if (!source || failed) onUnavailable?.(true);
  }, [source, failed, onUnavailable]);
  if (!source || failed)
    return compact ? null : (
      <details>
        <summary>Audio unavailable · Read transcript{onUnavailable ? " (unscored)" : ""}</summary>
        <p>{text}</p>
      </details>
    );
  return (
    <div className={"soundbar" + (compact ? " mini" : "") + (playing ? " sounding" : "")}>
      {source && (
        <audio
          ref={audio}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
          src={source}
          preload="metadata"
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => {
            setTime(0);
            setPlaying(false);
          }}
        />
      )}
      <button
        type="button"
        className="play"
        disabled={disabled || busy}
        aria-label={playing ? "Stop audio" : label}
        onClick={play}
      >
        <Icon name={playing ? "stop" : "play"} size={17} />
      </button>
      {!compact && (
        <>
          <div className="wave">
            {peaks.map((v, i) => (
              <i
                key={i}
                data-played={(duration > 0 && i / peaks.length < time / duration) || undefined}
                style={{
                  height: v,
                  opacity: duration && i / peaks.length < time / duration ? 1 : 0.64,
                  animationDelay: -i * 0.05 + "s",
                }}
              />
            ))}
            {source && duration > 0 && (
              <input
                type="range"
                aria-label="Audio position"
                max={duration}
                min="0"
                step=".05"
                value={time}
                onChange={(e) => {
                  if (audio.current) audio.current.currentTime = Number(e.target.value);
                }}
              />
            )}
          </div>
          {duration > 0 && <span>0:{String(Math.ceil(duration - time)).padStart(2, "0")}</span>}
          <button
            type="button"
            className="rate"
            disabled={disabled || busy}
            aria-pressed={slow}
            aria-label="Slow playback"
            onClick={() => {
              if (audio.current) audio.current.playbackRate = slow ? 1 : 0.75;
              setSlow(!slow);
            }}
          >
            {slow ? "0.75" : "1"}×
          </button>
        </>
      )}
    </div>
  );
}
