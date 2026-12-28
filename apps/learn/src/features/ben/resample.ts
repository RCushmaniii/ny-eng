/**
 * 24 kHz to 16 kHz for the video face, one reply at a time. The browser's own converter has no
 * low-pass filter, which folds harsh noise into "s" sounds. This one filters, and it remembers the
 * end of each packet so the joins are seamless.
 */
const HALF = 24;
const CUTOFF = (0.94 * 8000) / 24000;
const tap = (t: number) => {
  const a = Math.abs(t) / HALF;
  if (a >= 1) return 0;
  const window = 0.42 + 0.5 * Math.cos(Math.PI * a) + 0.08 * Math.cos(2 * Math.PI * a);
  const x = 2 * CUTOFF * t;
  return 2 * CUTOFF * (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x)) * window;
};
const KERNELS = [0, 0.5].map((shift) =>
  Float32Array.from({ length: 2 * HALF + 1 }, (_, i) => tap(i - HALF - shift)),
);

/** Returns a function that takes PCM16 at 24 kHz and gives PCM16 bytes at 16 kHz. */
export function downsampler() {
  let buffer = new Float32Array(HALF);
  let base = -HALF;
  let made = 0;
  return (pcm: Int16Array, last = false): Uint8Array => {
    const joined = new Float32Array(buffer.length + pcm.length + (last ? HALF : 0));
    joined.set(buffer);
    for (let i = 0; i < pcm.length; i++) joined[buffer.length + i] = pcm[i]!;
    const end = base + joined.length;
    const out: number[] = [];
    for (;;) {
      const at = made * 1.5;
      const centre = Math.floor(at);
      if (last ? at >= end - HALF : centre + HALF >= end) break;
      const kernel = KERNELS[made % 2]!;
      let sum = 0;
      for (let i = -HALF; i <= HALF; i++)
        sum += (joined[centre + i - base] ?? 0) * kernel[i + HALF]!;
      out.push(Math.max(-32768, Math.min(32767, Math.round(sum))));
      made++;
    }
    const keep = Math.max(base, Math.floor(made * 1.5) - HALF);
    buffer = joined.slice(keep - base);
    base = keep;
    return new Uint8Array(Int16Array.from(out).buffer);
  };
}
