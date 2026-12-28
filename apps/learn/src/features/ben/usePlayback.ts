import { useRef, useState } from "react";
import type { SimliClient } from "simli-client";
import { downsampler } from "./resample";

type AudioReply = { pcm: string; first: number; ms: number };
export function usePlayback() {
  const video = useRef<HTMLVideoElement>(null),
    audio = useRef<HTMLAudioElement>(null);
  const face = useRef<SimliClient | null>(null),
    context = useRef<AudioContext | null>(null);
  // The client object exists before its video does. Send it nothing until it is ready.
  const ready = useRef(false);
  const source = useRef<AudioBufferSourceNode | null>(null),
    generation = useRef(0),
    connection = useRef(0);
  const timer = useRef(0),
    fallback = useRef<null | (() => void)>(null),
    sent = useRef(0);
  const [connected, setConnected] = useState(false),
    [status, setStatus] = useState(""),
    [warning, setWarning] = useState("");
  const last = useRef<AudioReply | null>(null);
  const monitor = useRef<null | (() => void)>(null);
  // Everything Ben says passes through one meter, so the portrait can react to his real voice.
  const loudness = useRef<AnalyserNode | null>(null);
  function speaker(ctx: AudioContext) {
    if (loudness.current?.context !== ctx) {
      loudness.current = ctx.createAnalyser();
      loudness.current.fftSize = 1024;
      loudness.current.connect(ctx.destination);
    }
    return loudness.current;
  }
  const samples = useRef(new Float32Array(1024));
  function level() {
    if (!loudness.current || (!source.current && !queued.current.size)) return 0;
    loudness.current.getFloatTimeDomainData(samples.current);
    let sum = 0;
    for (const v of samples.current) sum += v * v;
    return Math.min(1, Math.sqrt(sum / samples.current.length) * 5);
  }
  const spokeAt = useRef(0);
  // The last moment the video was known to be alive.
  const seenAt = useRef(0);
  // The last moment his voice was heard on it.
  const heardAt = useRef(0);
  /** Seconds of the current clip already heard on video, so his voice carries on from there. */
  function heardSoFar() {
    if (!avatarStarted.current) return 0;
    const until = Math.min(
      performance.now(),
      Math.max(seenAt.current, heardAt.current) || Infinity,
    );
    return Math.max(0, (until - spokeAt.current) / 1000 - 0.3);
  }
  const remoteSpeaking = useRef<null | (() => void)>(null);
  function measureSignal(ctx: AudioContext, start: number, avatar: boolean) {
    monitor.current?.();
    const analyser = ctx.createAnalyser(),
      data = new Float32Array(analyser.fftSize);
    let remote: MediaStreamAudioSourceNode | undefined;
    const since = performance.now();
    const clear = () => {
      clearInterval(interval);
      remote?.disconnect();
      monitor.current = null;
    };
    const interval = window.setInterval(() => {
      if (performance.now() - since > 8000) {
        performance.mark("ben-no-signal");
        clear();
        return;
      }
      if (avatar) {
        const a = audio.current;
        if (
          !a ||
          a.muted ||
          a.paused ||
          !(a.srcObject instanceof MediaStream) ||
          !a.srcObject.getAudioTracks().length
        )
          return;
        if (!remote) {
          remote = ctx.createMediaStreamSource(a.srcObject);
          remote.connect(analyser);
        }
      }
      analyser.getFloatTimeDomainData(data);
      if (data.some((x) => Math.abs(x) > 0.025)) {
        performance.measure("ben-audio-signal", { start });
        // Live media can arrive without Simli's separate SPEAK notification.
        // Do not replay an answer the learner is already hearing.
        if (avatar && !avatarStarted.current && fallback.current) remoteSpeaking.current?.();
        clear();
      }
    }, 20);
    monitor.current = clear;
    return analyser;
  }
  // Simli rarely says when Ben stops, so the learner waited seconds for "Your turn". Listen to the
  // sound itself: once it has gone quiet near the end of the clip, it is the learner's turn.
  const ending = useRef(0);
  function whenQuiet(length: number, done: () => void) {
    clearInterval(ending.current);
    const ctx = context.current,
      stream = audio.current?.srcObject;
    if (!ctx || !(stream instanceof MediaStream) || !stream.getAudioTracks().length) return;
    const remote = ctx.createMediaStreamSource(stream),
      analyser = ctx.createAnalyser(),
      data = new Float32Array(analyser.fftSize),
      began = performance.now(),
      seq = generation.current;
    remote.connect(analyser);
    let loud = began;
    const watch = (ending.current = window.setInterval(() => {
      const now = performance.now();
      analyser.getFloatTimeDomainData(data);
      if (data.some((x) => Math.abs(x) > 0.02)) loud = heardAt.current = now;
      // Silence with a frozen picture is a dropped call, not the end of his sentence.
      const over = now - began > length * 0.85 && now - loud > 450 && now - seenAt.current < 400;
      if (!over && seq === generation.current && now - began < 35000) return;
      clearInterval(watch);
      remote.disconnect();
      if (over && seq === generation.current) {
        performance.measure("ben-end-detected", { start: loud });
        done();
      }
    }, 50));
  }
  const queued = useRef(new Set<AudioBufferSourceNode>());
  const streaming = useRef(false);
  const avatarStarted = useRef(false),
    silent = useRef(false);
  function unlock() {
    context.current ??= new AudioContext();
    void context.current
      .resume()
      .catch(() => setWarning("Enable sound in your browser to listen."));
  }
  function stop() {
    silence();
    monitor.current?.();
    if (fallback.current || queued.current.size || source.current)
      performance.mark("ben-playback-cut");
    streaming.current = false;
    for (const player of queued.current) {
      player.onended = null;
      player.stop();
    }
    queued.current.clear();
    generation.current++;
    clearTimeout(timer.current);
    fallback.current = null;
    if (source.current) {
      source.current.onended = null;
      source.current.stop();
      source.current = null;
    }
    try {
      if (ready.current) face.current?.ClearBuffer();
    } catch {
      disconnect();
    }
    setStatus("");
  }
  // Local wall time is diagnostic only. Simli history owns billed seconds.
  const meter = useRef<{ connected: number; speech: number; speaking: number } | null>(null);
  function silence() {
    const m = meter.current;
    if (m?.speaking) {
      m.speech += performance.now() - m.speaking;
      m.speaking = 0;
    }
  }
  function report() {
    const m = meter.current;
    if (!m) return;
    silence();
    const duration = performance.now() - m.connected;
    performance.measure("ben-connected", { start: m.connected, duration });
    performance.measure("ben-idle", {
      start: m.connected,
      duration: Math.max(0, duration - m.speech),
    });
    meter.current = null;
  }
  function frame(name: "Original" | "Medium" | "Close") {
    const camera =
      name === "Original"
        ? {}
        : name === "Medium"
          ? { zoom: 1.32, pos_y_off: 0.25 }
          : { zoom: 1.65, pos_y_off: 0.52 };
    face.current?.setCamera(camera, { lerpSeconds: 0.35 });
  }
  function disconnect() {
    report();
    remoteSpeaking.current = null;
    connection.current++;
    // His voice may carry on without the video, so its silence no longer means he has finished.
    clearInterval(ending.current);
    const old = face.current;
    face.current = null;
    ready.current = false;
    setConnected(false);
    if (audio.current) audio.current.muted = true;
    if (old) void old.stop().catch(() => {});
  }
  function close() {
    stop();
    disconnect();
    last.current = null;
    if (context.current) void context.current.close().catch(() => {});
    context.current = null;
  }
  async function connect(token: Promise<{ token: string }>) {
    const ticket = ++connection.current;
    const start = performance.now();
    setStatus("Connecting video…");
    setWarning("");
    try {
      const [{ SimliClient, LogLevel }, credentials] = await Promise.all([
        import("simli-client"),
        token,
      ]);
      if (ticket !== connection.current || !video.current || !audio.current) return;
      audio.current.muted = false;
      const avatar = new SimliClient(
        credentials.token,
        video.current,
        audio.current,
        null,
        LogLevel.CRITICAL,
      );
      face.current = avatar;
      function dropped() {
        if (face.current !== avatar) return;
        performance.mark("ben-avatar-transport-failure");
        disconnect();
        setWarning("Video unavailable. Continuing with voice.");
        fallback.current?.();
      }
      avatar.on("startup_error", () => {
        if (face.current === avatar) performance.mark("ben-startup-error");
      });
      avatar.on("stop", dropped);
      avatar.on("error", dropped);
      const speaking = () => {
        if (face.current !== avatar || !fallback.current) return;
        const m = meter.current;
        if (m && !m.speaking) m.speaking = performance.now();
        if (!avatarStarted.current) spokeAt.current = performance.now();
        avatarStarted.current = true;
        silent.current = false;
        clearTimeout(timer.current);
        // iPhones can move the picture and block the sound. Fall back to his voice alone.
        const sound = audio.current;
        if (sound?.paused)
          void sound.play().catch(() => {
            if (face.current === avatar) dropped();
          });
        setStatus("Ben is speaking");
        performance.measure("ben-avatar-delay", { start: sent.current });
        timer.current = window.setTimeout(
          () => {
            fallback.current = null;
            setStatus("");
          },
          streaming.current ? 32000 : (last.current?.pcm.length ?? 0) / 64 + 2500,
        );
        if (!streaming.current)
          whenQuiet((last.current?.pcm.length ?? 0) / 64, () => {
            clearTimeout(timer.current);
            fallback.current = null;
            silence();
            setStatus("");
          });
      };
      remoteSpeaking.current = speaking;
      avatar.on("speaking", speaking);
      avatar.on("silent", () => {
        if (face.current === avatar) silence();
        if (face.current !== avatar || !fallback.current) return;
        if (streaming.current) {
          silent.current = true;
          return;
        }
        clearTimeout(timer.current);
        fallback.current = null;
        setStatus("");
      });
      await Promise.race([avatar.start(), new Promise((_, reject) => setTimeout(reject, 11000))]);
      if (face.current !== avatar) return;
      meter.current = { connected: performance.now(), speech: 0, speaking: 0 };
      ready.current = true;
      setConnected(true);
      // The video service says nothing when the connection drops: the last frame just stays up.
      // Watch for new frames and carry on by voice when they stop.
      const picture = video.current;
      if (picture && "requestVideoFrameCallback" in picture) {
        seenAt.current = performance.now();
        const frame = () => {
          seenAt.current = performance.now();
          if (face.current === avatar) picture.requestVideoFrameCallback(frame);
        };
        picture.requestVideoFrameCallback(frame);
        let still = false;
        const watch = window.setInterval(() => {
          if (face.current !== avatar) return clearInterval(watch);
          if (document.hidden) seenAt.current = performance.now();
          else if (performance.now() - seenAt.current > 2500) {
            if (!still) performance.mark("ben-video-frozen");
            // Only the picture stopped. Show his portrait and never cut off a voice that still works.
            if (performance.now() - heardAt.current < 1000) {
              if (!still) setConnected(false);
              still = true;
              return;
            }
            clearInterval(watch);
            dropped();
          } else if (still) {
            still = false;
            setConnected(true);
          }
        }, 500);
      }
      performance.measure("ben-video-start", { start });
    } catch {
      if (ticket === connection.current) {
        disconnect();
        setWarning("Video unavailable. Continuing with voice.");
      }
    } finally {
      // Ben may already be speaking by voice while the video connects.
      setStatus((now) => (now === "Connecting video…" ? "" : now));
    }
  }
  async function play(request: Promise<AudioReply> | null = null, slow = false) {
    stop();
    if (ready.current || !request) setWarning("");
    avatarStarted.current = false;
    const seq = generation.current;
    if (request) last.current = null;
    setStatus("Preparing Ben’s voice…");
    try {
      const clip = request ? await request : last.current;
      if (seq !== generation.current || !clip || !context.current) return;
      last.current = clip;
      const bytes = Uint8Array.from(atob(clip.pcm), (s) => s.charCodeAt(0));
      const raw = new Int16Array(bytes.buffer);
      const ctx = context.current;
      const buffer = ctx.createBuffer(1, raw.length, 24000);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < raw.length; i++) samples[i] = raw[i]! / 32768;
      const direct = () => {
        if (seq !== generation.current) return;
        fallback.current = null;
        clearTimeout(timer.current);
        const from = avatar ? heardSoFar() : 0;
        if (from >= buffer.duration - 0.7) {
          setStatus("");
          return;
        }
        const player = ctx.createBufferSource();
        player.buffer = buffer;
        player.playbackRate.value = slow ? 0.8 : 1;
        player.connect(speaker(ctx));
        source.current = player;
        player.onended = () => {
          if (source.current === player) {
            source.current = null;
            setStatus("");
          }
        };
        if (ctx.state !== "running") {
          setStatus("");
          setWarning("Press Repeat to enable sound.");
          return;
        }
        player.start(0, from);
        setStatus("Ben is speaking");
      };
      const avatar = ready.current ? face.current : null;
      if (!avatar || slow) {
        if (slow && avatar) disconnect();
        direct();
        return;
      }
      const data = downsampler()(raw, true);
      avatarStarted.current = false;
      fallback.current = direct;
      sent.current = performance.now();
      measureSignal(ctx, sent.current, true);
      const recover = () => {
        if (seq !== generation.current || !fallback.current) return;
        disconnect();
        setWarning("Video interrupted. Continuing with voice.");
        direct();
      };
      timer.current = window.setTimeout(recover, 4500);
      try {
        for (let i = 0; i < data.length; i += 6000) avatar.sendAudioData(data.slice(i, i + 6000));
      } catch {
        recover();
      }
    } catch (err) {
      if (seq === generation.current) {
        performance.mark(
          err === "validation"
            ? "ben-validation-failure"
            : err === "provider"
              ? "ben-generation-failure"
              : "ben-decode-failure",
        );
        setStatus("");
        setWarning(
          err === "validation"
            ? "Audio didn’t match the text, so it was withheld. Read Ben’s message."
            : err === "provider"
              ? "Speech generation failed. Read Ben’s message."
              : "Audio could not be played. Continue with text.",
        );
      }
    }
  }
  const avatarFallback = fallback;
  function stream(start: number) {
    stop();
    setWarning("");
    last.current = null;
    const seq = generation.current,
      ctx = context.current;
    if (!ctx) throw Error("Audio unavailable");
    let next = 0,
      all = "",
      using = ready.current ? face.current : null,
      chain = Promise.resolve(),
      sentAny = false,
      complete = false;
    streaming.current = true;
    const convert = downsampler();
    let monitorNode: AnalyserNode | undefined;
    avatarStarted.current = false;
    silent.current = false;
    function schedule(raw: Int16Array) {
      if (!ctx || seq !== generation.current) return;
      if (ctx.state !== "running") {
        performance.mark("ben-browser-blocked");
        setStatus("");
        setWarning("Sound blocked. Use Repeat to enable playback.");
        return;
      }
      const node = ctx.createBufferSource();
      const buffer = ctx.createBuffer(1, raw.length, 24000);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < raw.length; i++) data[i] = raw[i]! / 32768;
      node.buffer = buffer;
      node.connect(speaker(ctx));
      monitorNode ??= measureSignal(ctx, start, false);
      if (monitor.current) node.connect(monitorNode);
      queued.current.add(node);
      node.onended = () => {
        queued.current.delete(node);
        if (complete && !queued.current.size && seq === generation.current) setStatus("");
      };
      if (!next) performance.measure("ben-to-audio-scheduled", { start });
      // A small cushion, so one late packet cannot put a gap in the middle of a word.
      next = next > ctx.currentTime ? next : ctx.currentTime + 0.12;
      node.start(next);
      next += buffer.duration;
      setStatus("Ben is speaking");
    }
    function fallback() {
      if (!using || seq !== generation.current) return;
      const from = heardSoFar();
      disconnect();
      using = null;
      fallbackTimer();
      setWarning("Video interrupted. Continuing with audio.");
      // Carry on from where the picture stopped. Starting again made him repeat his whole answer.
      const rest = new Int16Array(Uint8Array.from(all, (c) => c.charCodeAt(0)).buffer).subarray(
        Math.round(from * 24000),
      );
      if (!complete || rest.length > 0.7 * 24000) schedule(rest);
      else setStatus("");
    }
    function fallbackTimer() {
      clearTimeout(timer.current);
      fallbackRef.current = null;
    }
    const fallbackRef = avatarFallback;
    function push(encoded: string) {
      if (seq !== generation.current) return;
      const decoded = atob(encoded);
      all += decoded;
      const raw = new Int16Array(Uint8Array.from(decoded, (c) => c.charCodeAt(0)).buffer);
      if (!using) {
        schedule(raw);
        return;
      }
      chain = chain
        .then(async () => {
          if (!using || seq !== generation.current) return;
          const bytes = convert(raw);
          if (!sentAny) {
            sentAny = true;
            sent.current = performance.now();
            if (ctx) measureSignal(ctx, start, true);
            fallbackRef.current = fallback;
            timer.current = window.setTimeout(fallback, 4500);
            setStatus("Preparing video…");
          }
          for (let i = 0; i < bytes.length; i += 6000)
            using.sendAudioData(bytes.slice(i, i + 6000));
        })
        .catch(fallback);
    }
    return {
      push,
      async finish() {
        await chain;
        if (seq !== generation.current) return;
        if (using && sentAny) {
          const tail = convert(new Int16Array(0), true);
          try {
            if (tail.length) using.sendAudioData(tail);
          } catch {
            fallback();
          }
        }
        complete = true;
        streaming.current = false;
        if (all) last.current = { pcm: btoa(all), ms: 0, first: 0 };
        if (!using && !queued.current.size) setStatus("");
        if (using && sentAny && avatarStarted.current) {
          clearTimeout(timer.current);
          if (silent.current) {
            fallbackRef.current = null;
            setStatus("");
          } else
            timer.current = window.setTimeout(
              () => {
                fallbackRef.current = null;
                setStatus("");
              },
              all.length / 48 + 1700,
            );
          if (!silent.current)
            whenQuiet(all.length / 48 - (performance.now() - spokeAt.current), () => {
              clearTimeout(timer.current);
              fallbackRef.current = null;
              silence();
              setStatus("");
            });
        }
      },
    };
  }
  return {
    report,
    level,
    frame,
    stream,
    video,
    audio,
    connected,
    status,
    warning,
    unlock,
    connect,
    close,
    stop,
    play,
    disconnect,
    last,
  };
}
