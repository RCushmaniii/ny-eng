import { expect, it } from "vitest";
import { downsampler } from "./resample";

const tone = (hz: number, seconds = 1) =>
  Int16Array.from({ length: 24000 * seconds }, (_, i) =>
    Math.round(12000 * Math.sin((2 * Math.PI * hz * i) / 24000)),
  );
const samples = (bytes: Uint8Array) => new Int16Array(bytes.buffer);
const loudness = (x: Int16Array) => Math.sqrt(x.reduce((sum, v) => sum + v * v, 0) / x.length);

it("gives the same sound in packets as in one piece, with nothing lost", () => {
  const input = tone(440);
  const whole = samples(downsampler()(input, true));
  const convert = downsampler();
  const parts: number[] = [];
  for (let i = 0; i < input.length; i += 1111)
    parts.push(...samples(convert(input.subarray(i, i + 1111), i + 1111 >= input.length)));
  expect(whole.length).toBe(16000);
  expect(parts).toEqual([...whole]);
});

it("keeps speech and removes what 16 kHz cannot carry", () => {
  expect(loudness(samples(downsampler()(tone(1000), true)))).toBeGreaterThan(8000);
  expect(loudness(samples(downsampler()(tone(10000), true)))).toBeLessThan(40);
});
