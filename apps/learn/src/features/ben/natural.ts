import { recognitionConstructor } from "../lesson/speech";

export const pauseFor = (text: string) =>
  /\b(?:uh|um|erm|and|but|so|if|until|let me|i mean|actually|because|on|at|the|to|we|i|will|would|could|can|about|that|or|then)[.,… ]*$/i.test(
    text,
  ) || text.trim().split(/\s+/).length < 4
    ? 2800
    : 1450;

export function echo(heard: string, ben: string) {
  const words = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .split(/\s+/)
      .filter(Boolean);
  const h = words(heard),
    b = words(ben);
  return (
    !h.length ||
    b.join(" ").includes(h.join(" ")) ||
    (h.length > 3 && h.filter((w) => b.includes(w)).length / h.length > 0.85)
  );
}

// The caller owns the microphone and keeps it open for the whole call. Reopening it every turn
// makes Windows and Bluetooth headsets switch audio modes, which breaks up Ben’s voice.
export function listen(
  stream: MediaStream,
  meter: AnalyserNode,
  hooks: {
    partial: (value: string) => void;
    submit: (value: string, end: number) => void;
    state: (value: string) => void;
    fail: (message: string) => void;
    interrupt: () => void;
    speaking: () => boolean;
    reference: () => string;
    level: (value: number) => void;
  },
) {
  const Recognition = recognitionConstructor();
  if (!Recognition) throw Error("Recognition unavailable");
  const track = stream.getAudioTracks()[0]!;
  let active = true,
    rec: InstanceType<typeof Recognition> | undefined,
    final = "",
    current = "",
    timer = 0,
    restart = 0,
    errors = 0,
    ready = false;
  let interrupted = false,
    ended = 0;
  const wave = new Float32Array(meter.fftSize);
  let lastSound = 0,
    changed = 0;
  const polling = window.setInterval(() => {
    meter.getFloatTimeDomainData(wave);
    let energy = 0;
    for (const v of wave) energy += v * v;
    hooks.level(Math.min(1, Math.sqrt(energy / wave.length) * 7));
    if (energy / wave.length > 0.00025) lastSound = performance.now();
  }, 40);
  function stop() {
    if (!active) return;
    active = false;
    clearTimeout(timer);
    clearTimeout(restart);
    clearInterval(polling);
    hooks.level(0);
    track.onended = null;
    rec?.abort();
  }
  function fail(msg: string) {
    stop();
    hooks.fail(msg);
  }
  function check() {
    if (!active || !current) return;
    const now = performance.now();
    const end = lastSound && Math.abs(lastSound - changed) < 4000 ? lastSound : changed;
    const pause = pauseFor(current);
    // Background noise can look like speech. Once the words stop arriving, stop waiting.
    const remaining = Math.min(
      Math.max(pause - (now - end), 350 - (now - changed)),
      pause + 700 - (now - changed),
    );
    if (remaining > 0) {
      timer = window.setTimeout(check, Math.min(remaining, 200));
      return;
    }
    if (hooks.speaking() && !interrupted) {
      current = final = "";
      hooks.partial("");
      return;
    }
    ended = end;
    if (changed >= end) performance.measure("ben-speech-recognition", { start: end, end: changed });
    performance.measure("ben-pause-and-recognition", { start: end });
    stop();
    hooks.submit(current, ended);
  }
  function begin() {
    if (!active || !Recognition) return;
    const r = (rec = new Recognition());
    r.lang = "en-US";
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onaudiostart = () => {
      if (active) {
        ready = true;
        hooks.state("Listening…");
      }
    };
    r.onresult = (event) => {
      if (!active || rec !== r) return;
      errors = 0;
      const pieces = [];
      for (let i = 0; i < event.results.length; i++)
        pieces.push(event.results[i]?.[0]?.transcript ?? "");
      const text = pieces.join(" ").trim();
      if (!text) return;
      if (hooks.speaking() && !interrupted) {
        if (!hooks.reference() || echo(text, hooks.reference())) {
          r.abort();
          return;
        }
        if (text.split(/\s+/).length < 2 && !/^(stop|wait|sorry)[.!?]?$/i.test(text)) return;
        interrupted = true;
        hooks.interrupt();
      }
      if (!interrupted && echo(text, hooks.reference()) && text.split(/\s+/).length >= 4) return;
      current = [final, text].filter(Boolean).join(" ");
      hooks.partial(current);
      if (current.length > 800) return fail("That was a long reply. Edit it before sending.");
      changed = performance.now();
      clearTimeout(timer);
      timer = window.setTimeout(check, 400);
    };
    r.onerror = (e) => {
      if (!active || rec !== r) return;
      if (e.error === "aborted") return;
      if (e.error === "no-speech") return;
      if (e.error === "network" && errors++ < 1) return;
      fail(
        e.error === "not-allowed"
          ? "Microphone access is blocked. Type instead."
          : "Recognition paused. You can edit, type or try the mic again.",
      );
    };
    r.onend = () => {
      if (!active || rec !== r) return;
      if (!ready && ++errors > 2) return fail("Couldn’t start listening. Type your reply instead.");
      final = current;
      restart = window.setTimeout(begin, 220);
    };
    try {
      (r.start as (source: MediaStreamTrack) => void)(track);
    } catch {
      fail("Speech recognition unavailable. Try typing.");
    }
  }
  track.onended = () => {
    if (active) fail("Microphone disconnected. Type or reconnect.");
  };
  begin();
  return stop;
}
