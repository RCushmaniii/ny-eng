import { writeFileSync } from "node:fs";
import { settings } from "./pilot-env.mjs";
import { profile, readProfile, framing, usage } from "./avatar.mjs";
const p = readProfile();
const key = settings().SIMLI_API_KEY;
async function get(path) {
  const res = await fetch("https://api.simli.ai/" + path, {
    redirect: "error",
    signal: AbortSignal.timeout(12000),
    headers: { "x-simli-api-key": key },
  });
  if (!res.ok) throw Error();
  return res.json();
}
try {
  if (!key || !framing(p) || !Number.isSafeInteger(p.started)) throw Error();
  if (process.argv.includes("--status")) {
    const result = await get(
      "faces/trinity/generation_status?face_id=" + encodeURIComponent(p.faceId),
    );
    const job = result.generations.find(
      (g) => g.face_id === p.faceId && g.started_at === p.started,
    );
    if (!job || !["pending", "processing", "completed", "failed"].includes(job.status))
      throw Error();
    console.log({ status: job.status, queue: job.queue_position });
    if (job.status === "completed" && !p.ready)
      writeFileSync(profile, JSON.stringify({ ...p, ready: true }, null, 2));
  } else {
    const { sessions } = await get("history/sessions?startTime=" + p.started);
    // Studio and other tools may also use this face. Do not charge every record to the pilot.
    console.log("Ben live history since submission (all clients)", usage(sessions, p.faceId));
    for (const kind of new Set(
      sessions
        .filter((s) => (s.faceId ?? s.face_id) === p.faceId && s.kind !== "StaticContent")
        .map((s) => s.kind),
    )) {
      console.log(
        kind,
        usage(
          sessions.filter((s) => s.kind === kind),
          p.faceId,
        ),
      );
    }
  }
} catch {
  console.error("Unable to verify Ben. Check the private profile and provider availability.");
  process.exitCode = 1;
}
