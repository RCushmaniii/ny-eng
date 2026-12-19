/**
 * Pure audio helpers for the voice test: downmix, resample, WAV encoding
 * and basic quality checks. No browser APIs, so everything here is tested
 * in Node.
 */

export const TARGET_SAMPLE_RATE = 16_000;
export const WAV_HEADER_BYTES = 44;
const BYTES_PER_SAMPLE = 2;

/** Intended briefing length. */
export const BRIEF_TARGET_SECONDS = 60;
/** Recording stops by itself here. */
export const MAX_RECORDING_SECONDS = 75;
export const MIN_RECORDING_SECONDS = 1;
/** Upper limit for one turn, header included. */
export const MAX_WAV_BYTES = 2_500_000;
/** Below this RMS the recording is treated as silence (about −46 dBFS). */
export const SILENCE_RMS_THRESHOLD = 0.005;
/** A sample at or above this magnitude counts as clipped. */
export const CLIPPING_LEVEL = 0.99;
/** Share of clipped samples above which a warning is shown. */
export const CLIPPING_WARNING_SHARE = 0.001;

/** Averages channels into one. A single channel is returned as a copy. */
export function downmixToMono(channels: readonly Float32Array[]): Float32Array {
  const first = channels[0];
  if (first === undefined) return new Float32Array(0);
  if (channels.length === 1) return new Float32Array(first);

  let frames = first.length;
  for (const channel of channels) frames = Math.min(frames, channel.length);

  const mono = new Float32Array(frames);
  for (const channel of channels) {
    for (let i = 0; i < frames; i += 1) {
      mono[i] = (mono[i] ?? 0) + (channel[i] ?? 0);
    }
  }
  const scale = 1 / channels.length;
  for (let i = 0; i < frames; i += 1) {
    mono[i] = (mono[i] ?? 0) * scale;
  }
  return mono;
}

/** Joins chunks into one buffer, optionally stopping at `maxSamples`. */
export function concatChunks(
  chunks: readonly Float32Array[],
  maxSamples = Number.POSITIVE_INFINITY,
): Float32Array {
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const length = Math.min(total, Math.max(0, Math.floor(maxSamples)));

  const joined = new Float32Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    if (offset >= length) break;
    const room = length - offset;
    joined.set(chunk.length > room ? chunk.subarray(0, room) : chunk, offset);
    offset += Math.min(chunk.length, room);
  }
  return joined;
}

/** Number of output samples `resample` produces. */
export function resampledLength(inputLength: number, fromRate: number, toRate: number): number {
  if (fromRate <= 0 || toRate <= 0) throw new RangeError("Sample rates must be positive.");
  return Math.round((inputLength * toRate) / fromRate);
}

/**
 * Converts mono audio between sample rates.
 *
 * Downsampling averages each output sample over the span of input it
 * covers, with fractional weights at both edges. That acts as a simple
 * low-pass filter and avoids the aliasing that picking every nth sample
 * would cause. Upsampling uses linear interpolation.
 */
export function resample(input: Float32Array, fromRate: number, toRate: number): Float32Array {
  const outputLength = resampledLength(input.length, fromRate, toRate);
  if (fromRate === toRate) return new Float32Array(input);

  const output = new Float32Array(outputLength);
  if (input.length === 0 || outputLength === 0) return output;

  const ratio = fromRate / toRate;
  const lastIndex = input.length - 1;

  if (ratio > 1) {
    for (let i = 0; i < outputLength; i += 1) {
      const start = i * ratio;
      const end = Math.min((i + 1) * ratio, input.length);
      let sum = 0;
      let weight = 0;
      for (let j = Math.floor(start); j < end; j += 1) {
        const covered = Math.min(j + 1, end) - Math.max(j, start);
        if (covered <= 0) continue;
        sum += (input[j] ?? 0) * covered;
        weight += covered;
      }
      output[i] = weight > 0 ? sum / weight : (input[lastIndex] ?? 0);
    }
    return output;
  }

  for (let i = 0; i < outputLength; i += 1) {
    const position = Math.min(i * ratio, lastIndex);
    const left = Math.floor(position);
    const right = Math.min(left + 1, lastIndex);
    const fraction = position - left;
    output[i] = (input[left] ?? 0) * (1 - fraction) + (input[right] ?? 0) * fraction;
  }
  return output;
}

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let i = 0; i < text.length; i += 1) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

/** Size in bytes of a mono 16-bit WAV with this many samples. */
export function wavByteLength(sampleCount: number): number {
  return WAV_HEADER_BYTES + sampleCount * BYTES_PER_SAMPLE;
}

/**
 * Encodes mono float samples (−1 … 1) as a signed 16-bit PCM WAV file.
 * Out-of-range samples are clamped.
 */
export function encodeWav(samples: Float32Array, sampleRate: number): ArrayBuffer {
  const dataBytes = samples.length * BYTES_PER_SAMPLE;
  const buffer = new ArrayBuffer(WAV_HEADER_BYTES + dataBytes);
  const view = new DataView(buffer);
  const channels = 1;
  const blockAlign = channels * BYTES_PER_SAMPLE;

  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(view, 8, "WAVE");
  writeAscii(view, 12, "fmt ");
  view.setUint32(16, 16, true); // fmt chunk size
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true); // byte rate
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, BYTES_PER_SAMPLE * 8, true); // bits per sample
  writeAscii(view, 36, "data");
  view.setUint32(40, dataBytes, true);

  let offset = WAV_HEADER_BYTES;
  for (let i = 0; i < samples.length; i += 1) {
    const sample = samples[i] ?? 0;
    const clamped = Number.isNaN(sample) ? 0 : Math.max(-1, Math.min(1, sample));
    view.setInt16(offset, Math.round(clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff), true);
    offset += BYTES_PER_SAMPLE;
  }
  return buffer;
}

/** Root mean square level, 0 for an empty buffer. */
export function rmsLevel(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const sample = samples[i] ?? 0;
    sum += sample * sample;
  }
  return Math.sqrt(sum / samples.length);
}

/** Share (0 … 1) of samples at or above the clipping level. */
export function clippingShare(samples: Float32Array, level = CLIPPING_LEVEL): number {
  if (samples.length === 0) return 0;
  let clipped = 0;
  for (let i = 0; i < samples.length; i += 1) {
    if (Math.abs(samples[i] ?? 0) >= level) clipped += 1;
  }
  return clipped / samples.length;
}

export type RejectionReason = "too_short" | "silent" | "too_large";

export interface RecordingCheck {
  /** Null when the recording is usable. */
  rejection: RejectionReason | null;
  /** A warning only. Clipping never rejects a recording. */
  clippingWarning: boolean;
}

/** Decides whether a finished recording can be used. Rejections carry no penalty. */
export function checkRecording(input: {
  durationSeconds: number;
  rms: number;
  clipping: number;
  wavBytes: number;
}): RecordingCheck {
  const clippingWarning = input.clipping > CLIPPING_WARNING_SHARE;
  if (input.durationSeconds < MIN_RECORDING_SECONDS) {
    return { rejection: "too_short", clippingWarning };
  }
  if (input.wavBytes > MAX_WAV_BYTES) return { rejection: "too_large", clippingWarning };
  if (input.rms < SILENCE_RMS_THRESHOLD) return { rejection: "silent", clippingWarning };
  return { rejection: null, clippingWarning };
}
