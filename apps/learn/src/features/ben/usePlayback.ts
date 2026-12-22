import { useRef, useState } from "react";
import type { SimliClient } from "simli-client";

type AudioReply = { pcm: string; first: number; ms: number };
export function usePlayback() {
  const video = useRef<HTMLVideoElement>(null),
    audio = useRef<HTMLAudioElement>(null);
  const face = useRef<SimliClient | null>(null),
    context = useRef<AudioContext | null>(null);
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
  function unlock() {
    context.current ??= new AudioContext();
    void context.current
      .resume()
      .catch(() => setWarning("Enable sound in your browser to listen."));
  }
  function stop() {
    generation.current++;
    clearTimeout(timer.current);
    fallback.current = null;
    if (source.current) {
      source.current.onended = null;
      source.current.stop();
      source.current = null;
    }
    try {
      face.current?.ClearBuffer();
    } catch {
      disconnect();
    }
    setStatus("");
  }
  function disconnect() {
    connection.current++;
    const old = face.current;
    face.current = null;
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
        disconnect();
        setWarning("Video unavailable. Continuing with voice.");
        fallback.current?.();
      }
      avatar.on("stop", dropped);
      avatar.on("error", dropped);
      avatar.on("speaking", () => {
        if (face.current !== avatar || !fallback.current) return;
        clearTimeout(timer.current);
        setStatus("Ben is speaking");
        performance.measure("ben-avatar-delay", { start: sent.current });
        timer.current = window.setTimeout(
          () => {
            fallback.current = null;
            setStatus("");
          },
          (last.current?.pcm.length ?? 0) / 64 + 2500,
        );
      });
      avatar.on("silent", () => {
        if (face.current !== avatar || !fallback.current) return;
        clearTimeout(timer.current);
        fallback.current = null;
        setStatus("");
      });
      await Promise.race([avatar.start(), new Promise((_, reject) => setTimeout(reject, 11000))]);
      if (face.current !== avatar) return;
      setConnected(true);
      performance.measure("ben-video-start", { start });
    } catch {
      if (ticket === connection.current) {
        disconnect();
        setWarning("Video unavailable. Continuing with voice.");
      }
    } finally {
      setStatus("");
    }
  }
  async function play(request: Promise<AudioReply> | null = null, slow = false) {
    stop();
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
        const player = ctx.createBufferSource();
        player.buffer = buffer;
        player.playbackRate.value = slow ? 0.8 : 1;
        player.connect(ctx.destination);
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
        player.start();
        setStatus("Ben is speaking");
      };
      const avatar = face.current;
      if (!avatar || slow) {
        if (slow && avatar) disconnect();
        direct();
        return;
      }
      // Anti-alias before sending the provider's 16 kHz PCM16 mono stream.
      const offline = new OfflineAudioContext(1, Math.ceil((raw.length * 2) / 3), 16000);
      const input = offline.createBufferSource();
      input.buffer = buffer;
      input.connect(offline.destination);
      input.start();
      const down = (await offline.startRendering()).getChannelData(0);
      if (seq !== generation.current) return;
      if (face.current !== avatar) {
        direct();
        return;
      }
      const data = new Uint8Array(
        Int16Array.from(down, (x) => Math.round(Math.min(1, Math.max(-1, x)) * 32767)).buffer,
      );
      fallback.current = direct;
      sent.current = performance.now();
      const recover = () => {
        if (seq !== generation.current || !fallback.current) return;
        disconnect();
        setWarning("Video interrupted. Replaying with voice.");
        direct();
      };
      timer.current = window.setTimeout(recover, 4500);
      try {
        for (let i = 0; i < data.length; i += 6000) avatar.sendAudioData(data.slice(i, i + 6000));
      } catch {
        recover();
      }
    } catch {
      if (seq === generation.current) {
        setStatus("");
        setWarning("Voice unavailable. Continue with text.");
      }
    }
  }
  return {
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
