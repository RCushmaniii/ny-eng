import { describe, expect, it } from "vitest";
import {
  checkRecording,
  clippingShare,
  concatChunks,
  downmixToMono,
  encodeWav,
  MAX_RECORDING_SECONDS,
  MAX_WAV_BYTES,
  resample,
  resampledLength,
  rmsLevel,
  TARGET_SAMPLE_RATE,
  wavByteLength,
} from "./wav";

function ascii(view: DataView, offset: number, length: number): string {
  let text = "";
  for (let i = 0; i < length; i += 1) text += String.fromCharCode(view.getUint8(offset + i));
  return text;
}

function sine(
  frequency: number,
  sampleRate: number,
  seconds: number,
  amplitude = 0.5,
): Float32Array {
  const samples = new Float32Array(Math.round(sampleRate * seconds));
  for (let i = 0; i < samples.length; i += 1) {
    samples[i] = amplitude * Math.sin((2 * Math.PI * frequency * i) / sampleRate);
  }
  return samples;
}

describe("encodeWav", () => {
  it("writes a mono 16-bit 16 kHz PCM header", () => {
    const view = new DataView(encodeWav(new Float32Array(4), 16_000));
    expect(ascii(view, 0, 4)).toBe("RIFF");
    expect(view.getUint32(4, true)).toBe(36 + 8);
    expect(ascii(view, 8, 4)).toBe("WAVE");
    expect(ascii(view, 12, 4)).toBe("fmt ");
    expect(view.getUint32(16, true)).toBe(16);
    expect(view.getUint16(20, true)).toBe(1); // PCM
    expect(view.getUint16(22, true)).toBe(1); // mono
    expect(view.getUint32(24, true)).toBe(16_000);
    expect(view.getUint32(28, true)).toBe(32_000); // byte rate
    expect(view.getUint16(32, true)).toBe(2); // block align
    expect(view.getUint16(34, true)).toBe(16); // bits per sample
    expect(ascii(view, 36, 4)).toBe("data");
    expect(view.getUint32(40, true)).toBe(8);
  });

  it("encodes 60 seconds at 16 kHz as exactly 1,920,000 data bytes and 1,920,044 in total", () => {
    const buffer = encodeWav(new Float32Array(60 * TARGET_SAMPLE_RATE), TARGET_SAMPLE_RATE);
    const view = new DataView(buffer);
    expect(view.getUint32(40, true)).toBe(1_920_000);
    expect(buffer.byteLength).toBe(1_920_044);
    expect(wavByteLength(60 * TARGET_SAMPLE_RATE)).toBe(1_920_044);
  });

  it("keeps the 75-second hard cap under the 2.5 MB limit, header included", () => {
    const bytes = wavByteLength(MAX_RECORDING_SECONDS * TARGET_SAMPLE_RATE);
    expect(bytes).toBe(2_400_044);
    expect(bytes).toBeLessThanOrEqual(MAX_WAV_BYTES);
  });

  it("scales samples to signed 16-bit and clamps out-of-range values", () => {
    const view = new DataView(
      encodeWav(new Float32Array([0, 1, -1, 0.5, 2, -2, Number.NaN]), 16_000),
    );
    const read = (index: number): number => view.getInt16(44 + index * 2, true);
    expect(read(0)).toBe(0);
    expect(read(1)).toBe(32_767);
    expect(read(2)).toBe(-32_768);
    expect(read(3)).toBe(16_384);
    expect(read(4)).toBe(32_767);
    expect(read(5)).toBe(-32_768);
    expect(read(6)).toBe(0);
  });
});

describe("resample", () => {
  it("produces one third of the samples for 48,000 → 16,000", () => {
    expect(resampledLength(48_000, 48_000, 16_000)).toBe(16_000);
    expect(resample(new Float32Array(48_000), 48_000, 16_000)).toHaveLength(16_000);
    expect(resample(new Float32Array(480_000), 48_000, 16_000)).toHaveLength(160_000);
  });

  it("produces the rounded length for 44,100 → 16,000", () => {
    expect(resampledLength(44_100, 44_100, 16_000)).toBe(16_000);
    expect(resample(new Float32Array(44_100), 44_100, 16_000)).toHaveLength(16_000);
    // 1,000 samples × 16,000 ÷ 44,100 = 362.8 → 363
    expect(resample(new Float32Array(1_000), 44_100, 16_000)).toHaveLength(363);
  });

  it("returns a copy when the rates already match", () => {
    const input = new Float32Array([0.1, 0.2, 0.3]);
    const output = resample(input, 16_000, 16_000);
    expect(Array.from(output)).toEqual(Array.from(input));
    expect(output).not.toBe(input);
  });

  it("averages whole groups of samples at an integer ratio", () => {
    const output = resample(new Float32Array([0, 0.3, 0.6, 1, 1, 1]), 48_000, 16_000);
    expect(output).toHaveLength(2);
    expect(output[0]).toBeCloseTo(0.3, 6);
    expect(output[1]).toBeCloseTo(1, 6);
  });

  it("keeps a constant signal constant at a fractional ratio", () => {
    const output = resample(new Float32Array(4_410).fill(0.25), 44_100, 16_000);
    expect(output).toHaveLength(1_600);
    for (const sample of output) expect(sample).toBeCloseTo(0.25, 6);
  });

  it("preserves the level of a speech-band tone", () => {
    const input = sine(440, 48_000, 1);
    const output = resample(input, 48_000, 16_000);
    expect(rmsLevel(output)).toBeCloseTo(rmsLevel(input), 2);
  });

  it("interpolates linearly when upsampling", () => {
    const output = resample(new Float32Array([0, 1]), 8_000, 16_000);
    expect(output).toHaveLength(4);
    expect(output[0]).toBeCloseTo(0, 6);
    expect(output[1]).toBeCloseTo(0.5, 6);
    expect(output[2]).toBeCloseTo(1, 6);
    expect(output[3]).toBeCloseTo(1, 6);
  });

  it("handles empty input and rejects impossible rates", () => {
    expect(resample(new Float32Array(0), 48_000, 16_000)).toHaveLength(0);
    expect(() => resample(new Float32Array(10), 0, 16_000)).toThrow(RangeError);
  });
});

describe("downmixToMono and concatChunks", () => {
  it("averages two channels", () => {
    const mono = downmixToMono([new Float32Array([1, 0, -1]), new Float32Array([0, 0, -1])]);
    expect(Array.from(mono)).toEqual([0.5, 0, -1]);
  });

  it("copies a single channel and returns empty for no channels", () => {
    const channel = new Float32Array([0.25, -0.25]);
    const mono = downmixToMono([channel]);
    expect(Array.from(mono)).toEqual([0.25, -0.25]);
    expect(mono).not.toBe(channel);
    expect(downmixToMono([])).toHaveLength(0);
  });

  it("joins chunks in order", () => {
    const joined = concatChunks([new Float32Array([1, 2]), new Float32Array([3])]);
    expect(Array.from(joined)).toEqual([1, 2, 3]);
  });

  it("stops at the sample limit", () => {
    const joined = concatChunks([new Float32Array([1, 2]), new Float32Array([3, 4, 5])], 4);
    expect(Array.from(joined)).toEqual([1, 2, 3, 4]);
  });
});

describe("level helpers", () => {
  it("measures RMS", () => {
    expect(rmsLevel(new Float32Array(0))).toBe(0);
    expect(rmsLevel(new Float32Array(100))).toBe(0);
    expect(rmsLevel(new Float32Array(100).fill(0.5))).toBeCloseTo(0.5, 6);
    expect(rmsLevel(sine(440, 16_000, 1, 1))).toBeCloseTo(Math.SQRT1_2, 3);
  });

  it("measures the share of clipped samples", () => {
    expect(clippingShare(new Float32Array(0))).toBe(0);
    expect(clippingShare(new Float32Array([0, 0.5, 0.98, -0.5]))).toBe(0);
    expect(clippingShare(new Float32Array([1, -1, 0.99, 0]))).toBe(0.75);
  });
});

describe("checkRecording", () => {
  const usable = { durationSeconds: 12, rms: 0.08, clipping: 0, wavBytes: 384_044 };

  it("accepts a normal recording", () => {
    expect(checkRecording(usable)).toEqual({ rejection: null, clippingWarning: false });
  });

  it("rejects a recording under one second", () => {
    expect(checkRecording({ ...usable, durationSeconds: 0.6 }).rejection).toBe("too_short");
  });

  it("rejects silence", () => {
    expect(checkRecording({ ...usable, rms: 0.0004 }).rejection).toBe("silent");
  });

  it("rejects anything over 2.5 MB", () => {
    expect(checkRecording({ ...usable, wavBytes: MAX_WAV_BYTES + 1 }).rejection).toBe("too_large");
    expect(checkRecording({ ...usable, wavBytes: MAX_WAV_BYTES }).rejection).toBeNull();
  });

  it("warns about clipping without rejecting", () => {
    expect(checkRecording({ ...usable, clipping: 0.02 })).toEqual({
      rejection: null,
      clippingWarning: true,
    });
  });
});
