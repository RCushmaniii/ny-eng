import { DatabaseSync } from "node:sqlite";
import { journal } from "./media.mjs";
import { assessSpeech } from "./speech.mjs";

// Only return the two locations needed by the replay exercise. No automatic grade.
export function replayHints(result, durationMs) {
  const hints = [];
  for (const [word, units] of [
    ["checked", "Phonemes"],
    ["updated", "Syllables"],
  ]) {
    const matches = result.Words.filter((w) => w.Word === word);
    if (matches.length !== 1 || !["None", "Mispronunciation"].includes(matches[0].ErrorType))
      continue;
    const w = matches[0];
    const end = w[units]?.at(-1);
    if (
      !end ||
      !Number.isFinite(end.AccuracyScore) ||
      !Number.isFinite(w.Offset) ||
      !Number.isFinite(w.Duration) ||
      w.Offset < 0 ||
      w.Duration <= 0 ||
      w.Offset + w.Duration > durationMs * 10000
    )
      continue;
    hints.push({
      word,
      start: w.Offset / 1e7,
      end: (w.Offset + w.Duration) / 1e7,
      confidence: end.AccuracyScore,
    });
  }
  hints.sort((a, b) => a.confidence - b.confidence);
  return hints.map(({ word, start, end }) => ({ word, start, end }));
}

export function speechService(config, file = journal, assess = assessSpeech) {
  const db = new DatabaseSync(file);
  db.exec(
    "CREATE TABLE IF NOT EXISTS drill_calls (id INTEGER PRIMARY KEY, stamp INTEGER, ms INTEGER, latency INTEGER)",
  );
  const reserve = db.prepare(
    "INSERT INTO drill_calls(stamp,ms) SELECT ?,? WHERE (SELECT count(*) FROM drill_calls)<20",
  );
  return async (data, signal) => {
    if (!config?.key || data.length < 32000 || data.length > 480000 || data.length % 2)
      throw Object.assign(Error("Invalid recording"), { status: 400 });
    const start = Date.now(),
      duration = data.length / 32;
    const row = reserve.run(start, Math.ceil(duration));
    if (!row.changes) throw Object.assign(Error("Speech limit"), { status: 429 });
    const result = await assess(config, data, undefined, signal);
    db.prepare("UPDATE drill_calls SET latency=? WHERE id=?").run(
      Date.now() - start,
      row.lastInsertRowid,
    );
    return { hints: replayHints(result, duration) };
  };
}
