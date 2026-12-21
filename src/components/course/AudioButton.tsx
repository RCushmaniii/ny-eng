// AudioButton — shared audio component for the advanced course.
//
// Calls Azure Neural TTS via /api/tts/synthesize first. Falls back to
// browser SpeechSynthesis if Azure is unavailable (dev server, API error).
// Client-side caching prevents re-fetching the same text.
//
// Used in: SentenceTransformer, ErrorSpotter, WordPairLab, and any
// component that needs text-to-speech.
//
// Two looks, one behaviour for fetching and playing:
//   variant="icon" (default) — the round speaker button every course uses.
//     Unchanged: a click always (re)starts playback.
//   variant="labelled" — Brand Kit 2.0 (three-page pilot). A pill with a visible
//     label that says what state it is in, and a second click stops playback.
//     It is styled by `.bk2-listen` in src/styles/brand-v2/brand-v2.css, so it
//     must be rendered inside a <BrandScope>.

import { useState, useCallback, useEffect, useRef } from "react";
import { Volume2, Loader2, Square } from "lucide-react";

interface AudioButtonProps {
  text: string;
  lang?: "en-US" | "es-MX";
  rate?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
  variant?: "icon" | "labelled";
  /** Visible text for variant="labelled" when nothing is playing. */
  idleLabel?: string;
  /** Visible text for variant="labelled" while the audio is being fetched. */
  loadingLabel?: string;
  /** Visible text for variant="labelled" while the audio plays. */
  playingLabel?: string;
  /** Announced to screen readers, for variant="labelled", when the audio starts. */
  playingStatusLabel?: string;
}

type Status = "idle" | "loading" | "playing";

// Module-level audio cache shared across all AudioButton instances
const audioCache = new Map<string, string>();

export default function AudioButton({
  text,
  lang = "en-US",
  rate = 0.85,
  size = "md",
  className = "",
  label,
  variant = "icon",
  idleLabel = "Listen",
  loadingLabel = "Loading audio…",
  playingLabel = "Stop playback",
  playingStatusLabel = "Playing",
}: AudioButtonProps) {
  const [status, setStatus] = useState<Status>("idle");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  // Bumped on every start and stop, so a slow fetch that resolves after the
  // listener pressed stop does not begin playing.
  const runRef = useRef(0);
  const isPlaying = status !== "idle";

  const stop = useCallback(() => {
    runRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      speechSynthesis.cancel();
    }
    setStatus("idle");
  }, []);

  const speakBrowserFallback = useCallback(
    (run: number) => {
      if (run !== runRef.current) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setStatus("idle");
        return;
      }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      const done = () => {
        if (run === runRef.current) setStatus("idle");
      };
      u.onend = done;
      u.onerror = done;
      setStatus("playing");
      speechSynthesis.speak(u);
    },
    [text, lang, rate],
  );

  // The labelled button can sit inside a <details>. Closing it stops the audio,
  // so nothing keeps playing from a part of the page that is no longer shown.
  useEffect(() => {
    if (variant !== "labelled") return;
    const details = buttonRef.current?.closest("details");
    if (!details) return;
    const onToggle = () => {
      if (!details.open) stop();
    };
    details.addEventListener("toggle", onToggle);
    return () => details.removeEventListener("toggle", onToggle);
  }, [variant, stop]);

  const speak = useCallback(async () => {
    // Stop any current playback
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const run = ++runRef.current;
    setStatus("loading");

    // A failed audio element can report twice (its error event, and the rejected
    // play()). The browser voice must start once.
    let fellBack = false;
    const fallBack = () => {
      if (fellBack) return;
      fellBack = true;
      speakBrowserFallback(run);
    };

    try {
      // Check cache first
      let audioUrl = audioCache.get(text);

      if (!audioUrl) {
        const ttsLang = lang.startsWith("es") ? "es" : "en";
        const response = await fetch("/api/tts/synthesize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, lang: ttsLang }),
        });

        if (!response.ok) throw new Error(`TTS ${response.status}`);

        const blob = await response.blob();
        if (blob.size < 100) throw new Error("Audio too small");

        audioUrl = URL.createObjectURL(blob);
        audioCache.set(text, audioUrl);
      }

      if (run !== runRef.current) return;

      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.addEventListener("ended", () => {
        if (run === runRef.current) setStatus("idle");
      });
      audio.addEventListener("error", () => {
        if (run !== runRef.current) return;
        fallBack();
      });
      await audio.play();
      if (run === runRef.current) setStatus("playing");
    } catch {
      // Azure TTS unavailable — fall back to browser SpeechSynthesis
      fallBack();
    }
  }, [text, lang, speakBrowserFallback]);

  if (variant === "labelled") {
    const visible =
      status === "playing" ? playingLabel : status === "loading" ? loadingLabel : idleLabel;
    // The button's name is its visible text, which changes with the state. The
    // change is announced from a status region beside the button, not inside it.
    return (
      <>
        <button
          ref={buttonRef}
          type="button"
          onClick={isPlaying ? stop : speak}
          className={`bk2-listen ${className}`}
          data-state={status}
          aria-label={label ? `${visible}: ${label}` : undefined}
        >
          <span className="bk2-listen__icon" aria-hidden="true">
            {status === "loading" ? (
              <Loader2 size={18} className="bk2-listen__spin" />
            ) : status === "playing" ? (
              <Square size={14} fill="currentColor" />
            ) : (
              <Volume2 size={18} />
            )}
          </span>
          <span>{visible}</span>
          {status === "playing" && (
            <span className="bk2-listen__bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
        </button>
        <span role="status" className="bk2-visually-hidden">
          {status === "loading" ? loadingLabel : status === "playing" ? playingStatusLabel : ""}
        </span>
      </>
    );
  }

  const sizeClasses = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-11 h-11",
  };

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 22,
  };

  return (
    <button
      type="button"
      onClick={speak}
      className={`inline-flex items-center justify-center rounded-full transition-all duration-200 ${
        isPlaying
          ? "bg-amber-500 text-white scale-110 shadow-lg shadow-amber-500/30"
          : "bg-slate-100 text-slate-600 hover:bg-amber-100 hover:text-amber-600 hover:scale-105"
      } ${sizeClasses[size]} ${className}`}
      aria-label={label || `Listen to: ${text}`}
      title={label || `Listen: "${text}"`}
    >
      {isPlaying ? (
        <Loader2 size={iconSizes[size]} className="animate-spin" />
      ) : (
        <Volume2 size={iconSizes[size]} />
      )}
    </button>
  );
}
