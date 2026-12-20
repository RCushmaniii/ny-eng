/*
 * Audio worklet for the M19 voice test.
 *
 * Copies raw microphone samples off the audio thread in batches. It keeps
 * nothing itself: every batch is posted to the page, which holds the audio
 * in memory only. Loaded with audioWorklet.addModule(), so it must stay a
 * plain script (no imports, no TypeScript).
 *
 * Messages to the page:   { type: "chunk", channels: Float32Array[] }
 *                         { type: "flushed" }
 * Messages from the page: "flush"  post whatever is buffered, then "flushed"
 *                         "stop"   stop processing
 */

const BATCH_FRAMES = 4096;

class PcmCaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffers = [];
    this.filled = 0;
    this.active = true;
    this.port.onmessage = (event) => {
      if (event.data === "flush") {
        this.flush();
        this.port.postMessage({ type: "flushed" });
      } else if (event.data === "stop") {
        this.active = false;
      }
    };
  }

  flush() {
    if (this.filled === 0) return;
    const channels = this.buffers.map((buffer) => buffer.slice(0, this.filled));
    this.filled = 0;
    this.port.postMessage(
      { type: "chunk", channels },
      channels.map((channel) => channel.buffer),
    );
  }

  process(inputs) {
    if (!this.active) return false;

    const input = inputs[0];
    if (!input || input.length === 0 || !input[0]) return true;

    if (this.buffers.length !== input.length) {
      this.flush();
      this.buffers = input.map(() => new Float32Array(BATCH_FRAMES));
    }

    const frames = input[0].length;
    let offset = 0;
    while (offset < frames) {
      const count = Math.min(BATCH_FRAMES - this.filled, frames - offset);
      for (let channel = 0; channel < input.length; channel += 1) {
        this.buffers[channel].set(input[channel].subarray(offset, offset + count), this.filled);
      }
      this.filled += count;
      offset += count;
      if (this.filled === BATCH_FRAMES) this.flush();
    }
    return true;
  }
}

registerProcessor("pcm-capture", PcmCaptureProcessor);
