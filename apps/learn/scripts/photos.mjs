// Run offline after changing a photo. Needs ffmpeg. Writes the phone and thumbnail sizes.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const dir = fileURLToPath(new URL("../src/features/studio/", import.meta.url));
const save = (name, folder, height) => {
  mkdirSync(dir + folder, { recursive: true });
  execFileSync("ffmpeg", [
    ...["-v", "error", "-y", "-i", dir + name + ".webp"],
    ...["-vf", `scale=-2:${height}:flags=lanczos`, "-c:v", "libwebp", "-quality", "72"],
    ...["-compression_level", "6", dir + folder + "/" + name + ".webp"],
  ]);
};
for (const name of ["ben", "dana", "marco", "priya", "office"]) save(name, "phone", 640);
for (const name of ["ben", "dana", "marco", "priya"]) save(name, "thumb", 200);
