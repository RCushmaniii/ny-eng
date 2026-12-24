// Offline fixture prepared from the existing lesson clip. No learner recordings.
import { readFileSync } from "node:fs";
import { assessSpeech } from "../server/speech.mjs";
// Prepare reference.pcm with the command in the speech benchmark.
if (process.argv[2] !== "--metered") throw Error("Explicit speech experiment required");
const source = readFileSync(
  new URL("../../../docs/executive-english/private/ben/reference.pcm", import.meta.url),
);
if (source.length !== 111360) throw Error("Expected 3.48 s lesson reference");
const cut = (a, b, extra = Buffer.alloc(0)) =>
  Buffer.concat([source.subarray(0, a * 32), extra, source.subarray(b * 32)]);
const inputs = {
  original: source,
  quieter: Buffer.from(source),
  checkedEnd: cut(1020, 1110),
  updatedEnd: cut(2540, 2650),
  extraSyllable: cut(1110, 1110, source.subarray(2540 * 32, 2650 * 32)),
  omitWord: cut(1140, 1970),
  repeatWord: cut(1970, 1970, source.subarray(1140 * 32, 1970 * 32)),
  pause: cut(1980, 1980, Buffer.alloc(24000)),
};
for (let i = 0; i < source.length; i += 2)
  inputs.quieter.writeInt16LE(Math.round(source.readInt16LE(i) * 0.4), i);
for (const [name, pcm] of Object.entries(inputs)) {
  const start = Date.now();
  const r = await assessSpeech(
    { key: process.env.AZURE_TTS_KEY, region: process.env.AZURE_TTS_REGION },
    pcm,
  );
  console.log(
    name,
    Date.now() - start,
    r.FluencyScore,
    r.Words.map(
      (w) =>
        w.Word +
        "=" +
        w.AccuracyScore +
        (w.ErrorType === "None" ? "" : w.ErrorType) +
        (["checked", "updated"].includes(w.Word)
          ? "/" + w.Phonemes?.at(-1)?.AccuracyScore + "/" + w.Syllables?.at(-1)?.AccuracyScore
          : ""),
    ).join(" "),
  );
}
