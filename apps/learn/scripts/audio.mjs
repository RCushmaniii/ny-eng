// Offline only. No client imports, API keys in arguments, or automatic generation during a build.
import { parseEnv } from "node:util";
import { recordingModels } from "./recordings.mjs";
const defaults = {
  dana: "Kore",
  marco: "Orus",
  priya: "Despina",
  ben: "Achird",
  narrator: "Sulafat",
};
// Only select the TTS secret. Never inject the parent site's environment into Vite.
export function ttsCredential() {
  const local = new URL("../.env.local", import.meta.url),
    app = new URL("../.env", import.meta.url),
    repo = new URL("../../../.env", import.meta.url);
  const read = (file) =>
    existsSync(file) ? parseEnv(readFileSync(file, "utf8").replace(/^\uFEFF/, "")) : {};
  return (
    process.env.GEMINI_API_TTS_KEY ||
    read(local).GEMINI_API_TTS_KEY ||
    read(app).GEMINI_API_TTS_KEY ||
    read(repo).GEMINI_API_TTS_KEY ||
    process.env.GEMINI_API_KEY ||
    read(local).GEMINI_API_KEY
  );
}
import { generateGemini, geminiRequest } from "../server/gemini.mjs";
import { createHash } from "node:crypto";
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { LESSON_1 } from "../src/features/lesson/lesson1.ts";
import { lines, profiles } from "../src/features/studio/catalog.ts";

export function request(provider, model, voice, text, style) {
  if (provider === "gemini")
    return { url: "gemini", body: geminiRequest(model, voice, text, style) };
  if (provider !== "cloud") throw Error("Use gemini or cloud");
  return {
    url: "https://texttospeech.googleapis.com/v1/text:synthesize",
    body: {
      input: { text, prompt: style },
      voice: { name: voice, languageCode: "en-US", modelName: model },
      audioConfig: { audioEncoding: "LINEAR16", sampleRateHertz: 24000 },
    },
  };
}
export function wave(data) {
  if (data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WAVE")
    return data;
  if (!data.length || data.length % 2) throw Error("Expected PCM16 audio");
  const h = Buffer.alloc(44);
  h.write("RIFF");
  h.writeUInt32LE(36 + data.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(24000, 24);
  h.writeUInt32LE(48000, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}
export function decode(json) {
  const parts = json.audioContent
    ? [json.audioContent]
    : json.candidates?.[0]?.content?.parts?.map((p) => p.inlineData?.data).filter(Boolean);
  if (!parts?.length) throw Error("Provider returned no audio");
  return wave(Buffer.concat(parts.map((p) => Buffer.from(p, "base64"))));
}
async function run(args) {
  const provider = args.includes("--cloud") ? "cloud" : "gemini";
  const baseModel =
    provider === "cloud"
      ? process.env.EE_CLOUD_MODEL
      : process.env.EE_GEMINI_MODEL || "gemini-3.8-flash-tts";
  const catalog = lines(LESSON_1);
  if (args.includes("--list")) return console.log(JSON.stringify(catalog));
  const id = args.find((v) => !v.startsWith("-"));
  const targets = catalog.filter((row) => !id || row.id === id);
  if (!targets.length) throw Error("Unknown line");
  const dir = new URL("../src/features/studio/audio/", import.meta.url);
  for (const line of targets) {
    const model = provider === "gemini" ? recordingModels[line.id] || baseModel : baseModel;
    const voice = process.env["EE_VOICE_" + line.role.toUpperCase()] || defaults[line.role];
    if (!model || !voice) {
      if (args.includes("--generate"))
        throw Error("Missing model or voice selection for " + line.role);
      console.log(line.id, "needs configuration");
      continue;
    }
    const style = line.id.startsWith("word-")
      ? "Say this single English word just once, clearly and naturally in American English. No introduction or extra words."
      : profiles[line.role];
    const { url, body } = request(provider, model, voice, line.text, style);
    const hash = createHash("sha256")
      .update(url + JSON.stringify(body))
      .digest("hex");
    const dest = new URL(line.id + ".wav", dir),
      stamp = new URL(line.id + ".sha256", dir);
    if (existsSync(dest) && existsSync(stamp) && readFileSync(stamp, "utf8") === hash) {
      console.log(line.id, "cached");
      continue;
    }
    if (!args.includes("--generate")) {
      console.log(line.id, "dry run");
      continue;
    }
    if (!id) throw Error("Choose one line to generate");
    if (existsSync(dest) && !args.includes("--replace"))
      throw Error("Existing clip differs. Review before using --replace.");
    const token = provider === "cloud" ? process.env.GOOGLE_ACCESS_TOKEN : ttsCredential();
    if (!token) throw Error("Missing server credential");
    if (provider === "gemini") {
      const response = await generateGemini(token, body);
      writeFileSync(dest, decode(response));
      writeFileSync(stamp, hash);
      console.log(line.id, "generated");
      continue;
    }
    const headers = {
      Authorization: "Bearer " + token,
      "x-goog-user-project": process.env.EE_CLOUD_PROJECT,
    };
    if (provider === "cloud" && !headers["x-goog-user-project"])
      throw Error("Missing Cloud project");
    const response = await fetch(url, {
      method: "POST",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "error",
      signal: AbortSignal.timeout(90000),
    });
    if (!response.ok) throw Error("Speech service returned " + response.status);
    writeFileSync(dest, decode(await response.json()));
    writeFileSync(stamp, hash);
    console.log(line.id, "generated");
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url))
  await run(process.argv.slice(2)).catch((err) => {
    if (err?.status === 429) {
      const msg = String(err?.message);
      const limit = /perday|per.day|daily/i.test(msg)
        ? "daily quota"
        : /perminute|per.minute/i.test(msg)
          ? "minute quota"
          : "capacity or quota";
      const interval = Number(msg.match(/retry in ([0-9.]+)s/i)?.[1]);
      console.error(
        "Google limit:",
        limit,
        Number.isFinite(interval) ? "Retry hint in seconds " + Math.ceil(interval) : "",
      );
    }
    console.error(
      "Audio generation failed.",
      Number.isInteger(err?.status) ? err.status : "No usable response.",
    );
    process.exitCode = 1;
  });
