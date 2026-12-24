/**
 * Microphone capture for the M19 voice test.
 *
 * Rules this hook enforces:
 * - The microphone is requested only inside `start()`, which the screen calls
 *   from a button press. Nothing is requested on load.
 * - Audio lives in this tab's memory only: Float32 chunks while recording,
 *   then one WAV Blob behind an object URL. Nothing is written to storage and
 *   the recorder itself never uploads. The Ben drill separately requests consent before sending PCM.
 * - The microphone is always released: on stop, discard, any error, an
 *   interrupted track, unmount (route change), `pagehide` and whenever the
 *   page becomes hidden (phone locked, app switched, tab changed).
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { EMPTY_MEASUREMENTS, type CapturePath, type DeviceMeasurements } from "./measurements";
import {
  classifyCaptureError,
  describeFailure,
  describeRejection,
  safeErrorName,
  type FailureCode,
  type RecorderProblem,
} from "./problems";
import {
  BRIEF_TARGET_SECONDS,
  checkRecording,
  clippingShare,
  concatChunks,
  downmixToMono,
  encodeWav,
  MAX_RECORDING_SECONDS,
  resample,
  rmsLevel,
  TARGET_SAMPLE_RATE,
} from "./wav";

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export type RecorderPhase = "idle" | "requesting" | "recording" | "processing" | "ready" | "error";

export interface ReadyRecording {
  /** Object URL for the in-memory WAV. Revoked on discard and unmount. */
  blob: Blob;
  url: string;
  durationSeconds: number;
  wavBytes: number;
  clippingWarning: boolean;
  clippingPercent: number;
}

export interface Recorder {
  phase: RecorderPhase;
  /** True while at least one captured audio track is live. Read from the tracks themselves. */
  micOn: boolean;
  /** Whole seconds since recording began. */
  elapsedSeconds: number;
  recording: ReadyRecording | null;
  problem: RecorderProblem | null;
  measurements: DeviceMeasurements;
  start: () => Promise<void>;
  stop: () => Promise<void>;
  /** Stops anything in progress, releases the microphone and forgets the recording. */
  discard: (options?: { silent?: boolean }) => void;
}

const MIC_CONSTRAINTS: MediaStreamConstraints = {
  audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
};

const WORKLET_URL = `${import.meta.env.BASE_URL}pcm-capture.worklet.js`;
const WORKLET_NAME = "pcm-capture";
const SCRIPT_PROCESSOR_FRAMES = 4096;
const TICK_MS = 250;
const FLUSH_TIMEOUT_MS = 300;

type WorkletMessage = { type: "chunk"; channels: Float32Array[] } | { type: "flushed" };

interface CaptureSession {
  stream: MediaStream;
  context: AudioContext;
  source: MediaStreamAudioSourceNode | null;
  worklet: AudioWorkletNode | null;
  processor: ScriptProcessorNode | null;
  sink: GainNode | null;
  path: CapturePath | null;
  chunks: Float32Array[];
  frames: number;
  maxFrames: number;
  startedAt: number;
  timer: number | null;
  targetAnnounced: boolean;
  onTrackEnded: (() => void) | null;
  onStateChange: (() => void) | null;
  onFlushed: (() => void) | null;
}

function hasLiveAudioTrack(stream: MediaStream): boolean {
  return stream.getAudioTracks().some((track) => track.readyState === "live");
}

function stopStream(stream: MediaStream): void {
  for (const track of stream.getTracks()) track.stop();
}

function closeContext(context: AudioContext | null): void {
  if (context && context.state !== "closed") {
    void context.close().catch(() => undefined);
  }
}

/** Asks the worklet for its last partial batch. Resolves even if it never answers. */
function flushCapture(session: CaptureSession): Promise<void> {
  const worklet = session.worklet;
  if (!worklet) return Promise.resolve();
  return new Promise((resolve) => {
    const finish = (): void => {
      window.clearTimeout(timeout);
      session.onFlushed = null;
      resolve();
    };
    const timeout = window.setTimeout(finish, FLUSH_TIMEOUT_MS);
    session.onFlushed = finish;
    worklet.port.postMessage("flush");
  });
}

export function useRecorder(announce: (message: string) => void): Recorder {
  const [phase, setPhaseState] = useState<RecorderPhase>("idle");
  const [micOn, setMicOn] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [recording, setRecording] = useState<ReadyRecording | null>(null);
  const [problem, setProblem] = useState<RecorderProblem | null>(null);
  const [measurements, setMeasurements] = useState<DeviceMeasurements>(EMPTY_MEASUREMENTS);

  const phaseRef = useRef<RecorderPhase>("idle");
  const sessionRef = useRef<CaptureSession | null>(null);
  /** Bumped on every release so a pending permission prompt can tell it was abandoned. */
  const generationRef = useRef(0);
  const urlRef = useRef<string | null>(null);
  const announceRef = useRef(announce);
  const stopRef = useRef<(reason: "user" | "limit") => Promise<void>>(async () => undefined);

  useEffect(() => {
    announceRef.current = announce;
  }, [announce]);

  const setPhase = useCallback((next: RecorderPhase): void => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  /** Stops every track, tears down the audio graph and closes the context. Safe to call twice. */
  const release = useCallback((): void => {
    generationRef.current += 1;
    const session = sessionRef.current;
    sessionRef.current = null;
    if (!session) return;

    if (session.timer !== null) window.clearInterval(session.timer);
    session.timer = null;

    if (session.onTrackEnded) {
      for (const track of session.stream.getAudioTracks()) {
        track.removeEventListener("ended", session.onTrackEnded);
      }
    }
    if (session.onStateChange) {
      session.context.removeEventListener("statechange", session.onStateChange);
    }

    if (session.worklet) {
      session.worklet.port.onmessage = null;
      try {
        session.worklet.port.postMessage("stop");
        session.worklet.port.close();
      } catch {
        // The port is already closed.
      }
    }
    if (session.processor) session.processor.onaudioprocess = null;

    for (const node of [session.source, session.worklet, session.processor, session.sink]) {
      try {
        node?.disconnect();
      } catch {
        // Already disconnected.
      }
    }

    stopStream(session.stream);
    closeContext(session.context);
    session.chunks = [];
    session.onFlushed?.();

    // Report what the tracks say, not what we expect them to say.
    setMicOn(hasLiveAudioTrack(session.stream));
  }, []);

  const dropRecording = useCallback((): void => {
    if (urlRef.current !== null) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setRecording(null);
  }, []);

  const reportFailure = useCallback(
    (code: FailureCode, errorName?: string, permissionMs?: number): void => {
      const failure = describeFailure(code, errorName);
      setProblem(failure);
      setElapsedSeconds(0);
      setPhase("error");
      if (code === "capture_failed") {
        // Permission was granted; the failure came later, while building the audio graph.
        setMeasurements({
          ...EMPTY_MEASUREMENTS,
          permissionMs: permissionMs ?? null,
          permissionResult: "granted",
        });
      } else if (code !== "interrupted") {
        setMeasurements({
          ...EMPTY_MEASUREMENTS,
          permissionMs: permissionMs ?? null,
          permissionResult: failure.safeCode,
        });
      }
      announceRef.current(
        code === "interrupted" ? failure.message : `${failure.title}. ${failure.message}`,
      );
    },
    [setPhase],
  );

  /** Capture ended without the learner asking: keep nothing. */
  const interrupt = useCallback((): void => {
    release();
    dropRecording();
    reportFailure("interrupted");
  }, [dropRecording, release, reportFailure]);

  const stop = useCallback(
    async (reason: "user" | "limit" = "user"): Promise<void> => {
      const session = sessionRef.current;
      if (!session || phaseRef.current !== "recording") return;

      setPhase("processing");
      if (session.timer !== null) window.clearInterval(session.timer);
      session.timer = null;

      await flushCapture(session);
      if (sessionRef.current !== session) return; // released while flushing

      const { chunks, maxFrames, path } = session;
      const sampleRate = session.context.sampleRate;
      release();

      const mono = concatChunks(chunks, maxFrames);
      const durationSeconds = mono.length / sampleRate;

      const encodeStartedAt = performance.now();
      const resampled = resample(mono, sampleRate, TARGET_SAMPLE_RATE);
      const wav = encodeWav(resampled, TARGET_SAMPLE_RATE);
      const encodeMs = performance.now() - encodeStartedAt;

      const rms = rmsLevel(mono);
      const clipping = clippingShare(mono);
      const check = checkRecording({ durationSeconds, rms, clipping, wavBytes: wav.byteLength });

      setMeasurements((previous) => ({
        ...previous,
        capturePath: path,
        deviceSampleRate: sampleRate,
        recordedSeconds: durationSeconds,
        wavBytes: wav.byteLength,
        encodeMs,
        clippingPercent: clipping * 100,
        rms,
      }));

      const wholeSeconds = Math.round(durationSeconds);
      const stopped =
        reason === "limit"
          ? `Recording stopped, ${wholeSeconds} seconds. That is the limit for one turn`
          : `Recording stopped, ${wholeSeconds} seconds`;

      if (check.rejection !== null) {
        const rejection = describeRejection(check.rejection);
        setProblem(rejection);
        setElapsedSeconds(0);
        setPhase("idle");
        announceRef.current(`${stopped}. ${rejection.title}. ${rejection.message}`);
        return;
      }

      const blob = new Blob([wav], { type: "audio/wav" });
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setRecording({
        blob,
        url,
        durationSeconds,
        wavBytes: wav.byteLength,
        clippingWarning: check.clippingWarning,
        clippingPercent: clipping * 100,
      });
      setPhase("ready");
      announceRef.current(stopped);
    },
    [release, setPhase],
  );

  useEffect(() => {
    stopRef.current = stop;
  }, [stop]);

  const start = useCallback(async (): Promise<void> => {
    const current = phaseRef.current;
    if (current === "requesting" || current === "recording" || current === "processing") return;

    release();
    dropRecording();
    setProblem(null);
    setElapsedSeconds(0);

    const tappedAt = performance.now();
    const generation = generationRef.current;

    if (!window.isSecureContext) {
      reportFailure("insecure_context");
      return;
    }
    const mediaDevices = navigator.mediaDevices as MediaDevices | undefined;
    const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
    if (typeof mediaDevices?.getUserMedia !== "function" || AudioContextClass === undefined) {
      reportFailure("unsupported", "MediaDevicesUnavailable");
      return;
    }

    setPhase("requesting");

    let context: AudioContext | null = null;
    let stream: MediaStream;
    try {
      // Created inside the button press so browsers that require a user gesture let it run.
      context = new AudioContextClass();
      stream = await mediaDevices.getUserMedia(MIC_CONSTRAINTS);
    } catch (error) {
      const permissionMs = performance.now() - tappedAt;
      closeContext(context);
      if (generation !== generationRef.current) return; // abandoned while the prompt was open
      reportFailure(classifyCaptureError(error), safeErrorName(error), permissionMs);
      return;
    }

    const permissionMs = performance.now() - tappedAt;
    if (generation !== generationRef.current) {
      // The learner left or chose text while the prompt was open. Let go immediately.
      stopStream(stream);
      closeContext(context);
      return;
    }

    const session: CaptureSession = {
      stream,
      context,
      source: null,
      worklet: null,
      processor: null,
      sink: null,
      path: null,
      chunks: [],
      frames: 0,
      maxFrames: Math.ceil(MAX_RECORDING_SECONDS * context.sampleRate),
      startedAt: 0,
      timer: null,
      targetAnnounced: false,
      onTrackEnded: null,
      onStateChange: null,
      onFlushed: null,
    };
    sessionRef.current = session;
    setMicOn(hasLiveAudioTrack(stream));
    setMeasurements({
      ...EMPTY_MEASUREMENTS,
      permissionMs,
      permissionResult: "granted",
      deviceSampleRate: context.sampleRate,
    });

    const collect = (channels: readonly Float32Array[]): void => {
      if (sessionRef.current !== session || session.frames >= session.maxFrames) return;
      const mono = downmixToMono(channels);
      session.chunks.push(mono);
      session.frames += mono.length;
    };

    try {
      if (context.state === "suspended") await context.resume();
      if (sessionRef.current !== session) return;

      const source = context.createMediaStreamSource(stream);
      // The graph must reach the destination to be pulled. Zero gain keeps it silent.
      const sink = context.createGain();
      sink.gain.value = 0;
      session.source = source;
      session.sink = sink;

      if ("audioWorklet" in context && typeof AudioWorkletNode === "function") {
        try {
          await context.audioWorklet.addModule(WORKLET_URL);
          if (sessionRef.current !== session) return;
          const worklet = new AudioWorkletNode(context, WORKLET_NAME, {
            numberOfInputs: 1,
            numberOfOutputs: 1,
          });
          worklet.port.onmessage = (event: MessageEvent<WorkletMessage>): void => {
            if (event.data.type === "chunk") collect(event.data.channels);
            else session.onFlushed?.();
          };
          session.worklet = worklet;
          session.path = "AudioWorklet";
        } catch {
          if (sessionRef.current !== session) return;
          session.worklet = null; // fall through to ScriptProcessorNode
        }
      }

      if (!session.worklet) {
        const processor = context.createScriptProcessor(SCRIPT_PROCESSOR_FRAMES, 1, 1);
        processor.onaudioprocess = (event: AudioProcessingEvent): void => {
          collect([event.inputBuffer.getChannelData(0)]);
        };
        session.processor = processor;
        session.path = "ScriptProcessorNode";
      }

      const capture = session.worklet ?? session.processor;
      if (!capture) throw new Error("No capture node");
      source.connect(capture);
      capture.connect(sink);
      sink.connect(context.destination);
    } catch (error) {
      if (sessionRef.current !== session) return;
      release();
      reportFailure("capture_failed", safeErrorName(error), permissionMs);
      return;
    }

    // A track that ends by itself (device unplugged, permission revoked, call started).
    session.onTrackEnded = (): void => {
      if (sessionRef.current === session) interrupt();
    };
    for (const track of stream.getAudioTracks()) {
      track.addEventListener("ended", session.onTrackEnded);
    }
    // Safari reports "interrupted" when another app takes the audio session.
    session.onStateChange = (): void => {
      const state: string = context.state;
      if (sessionRef.current === session && state === "interrupted") interrupt();
    };
    context.addEventListener("statechange", session.onStateChange);

    if (!hasLiveAudioTrack(stream)) {
      interrupt();
      return;
    }

    session.startedAt = performance.now();
    session.timer = window.setInterval(() => {
      if (sessionRef.current !== session) return;
      const elapsed = (performance.now() - session.startedAt) / 1000;
      setElapsedSeconds(Math.floor(elapsed));
      setMicOn(hasLiveAudioTrack(session.stream));
      if (!session.targetAnnounced && elapsed >= BRIEF_TARGET_SECONDS) {
        session.targetAnnounced = true;
        announceRef.current(
          `${BRIEF_TARGET_SECONDS}-second target reached. Recording stops automatically at ${MAX_RECORDING_SECONDS} seconds.`,
        );
      }
      if (elapsed >= MAX_RECORDING_SECONDS) void stopRef.current("limit");
    }, TICK_MS);

    setPhase("recording");
    announceRef.current("Recording started");
  }, [dropRecording, interrupt, release, reportFailure, setPhase]);

  const discard = useCallback(
    (options?: { silent?: boolean }): void => {
      const hadSomething = sessionRef.current !== null || urlRef.current !== null;
      release();
      dropRecording();
      setProblem(null);
      setElapsedSeconds(0);
      setPhase("idle");
      if (options?.silent !== true && hadSomething) {
        announceRef.current("Recording discarded. Microphone off.");
      }
    },
    [dropRecording, release, setPhase],
  );

  // Release on route change (unmount) and when the page is hidden or closed.
  useEffect(() => {
    const onPageHide = (): void => {
      const current = phaseRef.current;
      if (current === "requesting" || current === "recording" || current === "processing") {
        interrupt();
      } else {
        release();
      }
    };
    // Locking a phone or switching apps hides the page without firing
    // `pagehide`. A recording must not keep running where the learner cannot
    // see it, so a hidden page is treated the same way.
    const onVisibilityChange = (): void => {
      if (document.visibilityState === "hidden") onPageHide();
    };
    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      release();
      if (urlRef.current !== null) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
    };
  }, [interrupt, release]);

  const stopFromUser = useCallback((): Promise<void> => stop("user"), [stop]);

  return {
    phase,
    micOn,
    elapsedSeconds,
    recording,
    problem,
    measurements,
    start,
    stop: stopFromUser,
    discard,
  };
}
