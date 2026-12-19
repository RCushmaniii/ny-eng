/**
 * Pre-renders the audio clips for the 60-second CEO challenge so the public
 * page plays static files: no per-visitor voice request, and the audio works
 * with native browser controls.
 *
 * Source of truth for the words: src/data/executive-english/challenge.ts.
 * Uses the site's own voice endpoint (the same one every lesson page calls).
 * Each clip is one billable request of under 500 characters, so only run this
 * when a line changes.
 *
 *   npx tsx scripts/gen-executive-english-audio.ts
 *   npx tsx scripts/gen-executive-english-audio.ts --only finance-update
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { allClips } from "../src/data/executive-english/challenge";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = resolve(REPO, "public/audio/executive-english");
const ENDPOINT = "https://www.nyenglishteacher.com/api/tts/synthesize";

const onlyIndex = process.argv.indexOf("--only");
const only = onlyIndex > -1 ? process.argv[onlyIndex + 1] : undefined;
const clips = only ? allClips.filter((c) => c.id === only) : allClips;

if (clips.length === 0) {
  console.error(`No clip matches "${only}". Known ids: ${allClips.map((c) => c.id).join(", ")}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });

for (const clip of clips) {
  if (clip.text.length > 500) {
    console.error(`✗ ${clip.id}: ${clip.text.length} characters, over the endpoint's 500 limit`);
    process.exit(1);
  }
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: clip.text, voice: clip.voice, lang: "en", rate: 1.0 }),
  });
  if (!response.ok) {
    console.error(`✗ ${clip.id}: HTTP ${response.status} ${await response.text()}`);
    process.exit(1);
  }
  const type = response.headers.get("content-type") ?? "";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!type.includes("audio/") || bytes.length < 2000) {
    console.error(`✗ ${clip.id}: unexpected response (${type}, ${bytes.length} bytes)`);
    process.exit(1);
  }
  writeFileSync(resolve(OUT_DIR, `${clip.id}.mp3`), bytes);
  console.log(
    `✓ ${clip.id}.mp3  ${bytes.length} bytes  (${clip.text.length} chars, ${clip.voice})`,
  );
}
