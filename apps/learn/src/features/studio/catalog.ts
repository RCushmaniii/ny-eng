import type { Lesson } from "../lesson/types";

// These ids stay tied to the person across every scene. Provider voice names are set offline.
export const profiles = {
  narrator:
    "A warm, curious documentary host talking to one colleague she likes. Conversational and unhurried, smiling, with natural pauses and real interest in the questions.",
  dana: "You are a 49-year-old bilingual operations director from Guadalajara, Jalisco. Speak clear, fluent American English with a subtle, natural Mexican cadence. Mature, conversational, confident and direct. Speak to a trusted team lead between meetings, never an audience.",
  marco:
    "Mexican purchasing manager. Conversational professional English with a light, natural Mexican accent. Thoughtful and matter-of-fact.",
  priya:
    "Communications lead, internationally experienced. Articulate, measured and friendly. Talk to a colleague at a normal pace.",
  ben: "Speak as a personable male American sales manager in your early forties, in conversational American English. A trusted colleague in a hallway at the end of a busy Wednesday. Warm, slightly impatient, with a natural questioning rise. Avoid a narrator voice.",
};
export function lines(lesson: Lesson) {
  const list: { id: string; text: string; role: keyof typeof profiles }[] = [];
  const add = (id: string, text: string, role: keyof typeof profiles = "narrator") =>
    list.push({ id, text, role });
  for (const item of lesson.exercises) {
    if ("speaker" in item)
      add(
        item.id,
        item.kind === "respond" ? item.question : item.audio,
        item.speaker as keyof typeof profiles,
      );
    if ("model" in item) add(item.id + "-model", item.model);
    if (item.kind === "build") add(item.id + "-model", item.answer.join(" ") + ".");
    if (item.kind === "fill")
      add(
        item.id + "-model",
        item.spokenExample ??
          item.parts
            .flatMap((p, i) => [p, item.gaps[i]?.accept[0] ?? ""])
            .join(" ")
            .trim()
            .replace(/ \./g, "."),
      );
    if (item.kind === "say") add(item.id, item.text);
    if (item.kind === "say-words")
      item.words.forEach(({ word }) => add("word-" + word.toLowerCase(), word));
  }
  lesson.takeaways.forEach((text, index) => add("takeaway-" + index, text));
  for (const word of ["checked", "updated", "running", "behind"]) add("word-" + word, word);
  return list;
}
