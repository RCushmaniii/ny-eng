import { LESSON_1 } from "../lesson/lesson1";
const all = LESSON_1.exercises;
export const drills = [
  {
    id: "speaking",
    name: "Speaking",
    description: "Deliver an update, then answer Dana.",
    items: all.filter((e) => e.kind === "say" || e.id === "l1-where-are-we"),
  },
  {
    id: "listening",
    name: "Listening",
    description: "Catch the changes hidden in a message.",
    items: all.filter((e) => e.kind === "listen-choose"),
  },
  {
    id: "pronunciation",
    name: "Pronunciation",
    description: "Hear and repeat five tricky words.",
    items: all.filter((e) => e.kind === "say-words"),
  },
  {
    id: "rapid",
    name: "Rapid fire",
    description: "Three quick decisions about timing.",
    items: all.filter((e) => e.kind === "listen-choose").slice(-3),
  },
  {
    id: "grammar",
    name: "Grammar & verb patterns",
    description: "Practice “follow up” and “depend” in three taps.",
    items: all.filter((e) => e.kind === "fill" || e.kind === "build"),
  },
  {
    id: "vocabulary",
    name: "Business vocabulary",
    description: "Fix an update and ask for help naturally.",
    items: all.filter((e) => e.kind === "say-better"),
  },
  {
    id: "conversation",
    name: "The launch decision",
    description: "Answer Dana and Ben without a script.",
    items: all.filter((e) => e.kind === "respond"),
  },
];
export function drillFor(search: string) {
  return drills.find((d) => d.id === new URLSearchParams(search).get("set")) ?? drills[0]!;
}
export function preference(key: string) {
  try {
    return localStorage.getItem("ee." + key) === "yes";
  } catch {
    return false;
  }
}
export function remember(key: string, value: boolean) {
  try {
    localStorage.setItem("ee." + key, value ? "yes" : "no");
  } catch {
    /* Optional preferences. */
  }
}
let tone: AudioContext | undefined;
export function reward() {
  if (!preference("audio") || preference("quiet") || typeof AudioContext === "undefined") return;
  try {
    const ctx = (tone ??= new AudioContext());
    void ctx.resume().catch(() => {});
    [523, 784].forEach((hz, i) => {
      const start = ctx.currentTime + i * 0.085,
        osc = ctx.createOscillator(),
        gain = ctx.createGain();
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.04, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.25);
    });
  } catch {
    /* Audio is optional. */
  }
}
