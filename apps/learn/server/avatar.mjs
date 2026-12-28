import { readFileSync } from "node:fs";

export const profile = new URL(
  "../../../docs/executive-english/private/ben/avatar.json",
  import.meta.url,
);
export function readProfile() {
  try {
    return JSON.parse(readFileSync(profile, "utf8"));
  } catch {
    return null;
  }
}

const frames = new Map([
  ["square", [768, 768]],
  ["portrait", [768, 1366]],
  ["landscape", [1366, 768]],
]);
const limits = new Map([
  ["zoom", [0, 4]],
  ["pos_x_off", [-10, 10]],
  ["pos_y_off", [-10, 10]],
  ["pos_z_off", [-5, 5]],
  ["rot_x_off", [-180, 180]],
  ["rot_y_off", [-180, 180]],
  ["rot_z_off", [-180, 180]],
  ["orbit_x_off", [-80, 80]],
  ["orbit_y_off", [-180, 180]],
]);

export function framing(p) {
  if (
    !p ||
    typeof p.faceId !== "string" ||
    !p.faceId.trim() ||
    !frames.has(p.frame) ||
    ![p.x, p.y].every((n) => Number.isFinite(n) && n >= 0 && n <= 1) ||
    !p.camera ||
    Object.getPrototypeOf(p.camera) !== Object.prototype
  )
    return null;
  for (const [field, value] of Object.entries(p.camera)) {
    const range = limits.get(field);
    if (
      !range ||
      !Number.isFinite(value) ||
      value < range[0] ||
      value > range[1] ||
      (field === "zoom" && value === 0)
    )
      return null;
  }
  const [streaming_width, streaming_height] = frames.get(p.frame);
  return {
    faceId: p.faceId,
    streaming_width,
    streaming_height,
    avatar_position_x: p.x,
    avatar_position_y: p.y,
    camera: p.camera,
  };
}

export function usage(rows, faceId) {
  const sessions = new Map();
  for (const row of rows) {
    if (row.kind === "StaticContent") continue;
    if ((row.faceId ?? row.face_id) !== faceId) continue;
    if (!row.id) throw Error("Unidentified session");
    sessions.set(row.id, row);
  }
  let seconds = 0,
    unknown = 0,
    duration = 0;
  for (const row of sessions.values()) {
    const billed = row.estimatedCost?.simliBilledSeconds;
    if (Number.isFinite(billed) && billed >= 0) seconds += billed;
    else unknown++;
    if (duration !== null && Number.isFinite(row.sessionTotalTime))
      duration += row.sessionTotalTime;
    else duration = null;
  }
  return {
    sessions: sessions.size,
    durationSeconds: duration,
    knownBilledSeconds: seconds,
    knownBilledMinutes: seconds / 60,
    missingBilling: unknown,
  };
}
