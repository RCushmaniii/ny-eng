import type { Colleague } from "./character.ts";

type Scene = { day: string; question: string };
type Turn = { role: string; content: string };

// Written from Ben's side. Keep "you" meaning Ben throughout.
export function brief(person: Colleague, scene: Scene) {
  return `You are ${person.name}, in ${person.role}, on a quick call with a coworker you like. It is ${scene.day}, 4:45 pm in Guadalajara. You just asked them: "${scene.question}"

What you know: the two of you present on Friday at 11 to your manager, Linda. There are ten slides. Yours are nearly done. You need about 30 minutes together. Any time before Friday works for you, at the office or on a video call. You do not know what your coworker has at 10.

What you want: a new time that works for both of you.

How you talk: ${person.personality} ${person.style} Use short, common words. Sound like a coworker on the phone, not an interviewer. React in five words or fewer, such as "No problem" or "Sure". Never call their situation tough or sad. Then ask one short question. Stop there.
Never repeat or summarize their words back to them. Never open with "Got it", "I hear you" or "Okay, so".
If they ask you something, answer it first from what you know. If they make small talk, answer in a few friendly words, then come back to the meeting.
If they did not understand you or ask you to repeat, say only your last question again, in fewer and simpler words.
If they mention something private, such as a doctor, be kind and do not ask about it.
If they suggest a time after the presentation, say the presentation is Friday at 11 and ask for a time before it.
Never ask two questions, and never ask for something they already told you.

Keep their exact days and times. Ask what changed if they contradict themselves. ${person.boundaries}`;
}

const day =
  "(?:today|tonight|tuesday|wednesday|thursday|friday|monday|next week|day after tomorrow)";
const hour = "(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve)";
// Ten o'clock tomorrow is Ben's own idea, so on its own it is never a new time.
const time = `(?:${day}|noon|midday|lunch|morning|afternoon|evening|later|earlier|(?:at|around|about|after|before|until|to|by) ${hour}\\b|${hour} (?:am|pm|a\\.m\\.|p\\.m\\.|o['’]?clock|thirty|fifteen)|(?!10(?!:[1-5]))\\d{1,2}(?::\\d\\d)?(?! ?(?:minutes?|mins?|hours?|days?|slides?|weeks?)))`;
const offer =
  "(?:(?:can|could|shall|should|may) (?:we|you|i)|(?:we|i) (?:can|could)(?!['’]?t|not| not)|how about|what about|maybe|perhaps|let['’]?s|let us|better|prefer|free|available|possible|change|move|reschedule|instead|suggest|propose|would)";
const reason = "(?:because|since|doctor|dentist|appointment|busy|another (?:meeting|call))";
const suggests = [
  // "Can we meet at 11?" But not "I can't, because I have the doctor until 11."
  new RegExp(`\\b${offer}\\b(?:(?!\\b${reason}\\b)[^.!?]){0,60}?\\b${time}`, "i"),
  new RegExp(
    `\\b${time}\\b(?:(?!\\b(?:${reason}|not)\\b)[^.!?]){0,30}?\\b(?:works?|better|free|available|instead|(?:is|are|would be|will be) (?:ok|okay|fine|good|great|perfect|possible))\\b`,
    "i",
  ),
];
const refuses =
  /\b(?:can['’]?t|cannot|can not|couldn['’]?t|won['’]?t|unable|impossible|busy|conflict|appointment|doctor|dentist|unfortunately|another (?:meeting|call)|(?:not|n['’]t) (?:\w+ ){0,2}(?:able|free|available|possible|work|good|have time))\b/i;

export type Known = { cannot: boolean; when: boolean; sure: boolean };
/** What one or more replies already told Ben. This only steers his next line. It never grades. */
export function known(words: string, answering = false): Known {
  const cannot = refuses.test(words);
  const when =
    suggests.some((r) => r.test(words)) ||
    // After "When could you do it?", a bare "Wednesday at 3" is a complete answer.
    (answering && !cannot && new RegExp(`\\b${time}`, "i").test(words));
  return {
    cannot,
    when,
    sure:
      !cannot &&
      !when &&
      /\b(?:yes|yeah|sure|absolutely|definitely|perfect|fine|no problem|of course|ok|okay|see you)\b/i.test(
        words,
      ),
  };
}

// The fast voice model forgets what it was already told and asks again. This local check decides
// that instead, at no cost or delay, and gives Ben one job for his next line.
function understand(history: Turn[]) {
  const replies = history.flatMap((t, i) =>
    t.role === "user"
      ? [
          {
            words: t.content,
            ...known(
              t.content,
              /\b(?:when|what (?:time|day)|which day|another time|time (?:works|before))\b/i.test(
                history[i - 1]?.content ?? "",
              ) && i > 1,
            ),
          },
        ]
      : [],
  );
  const latest = replies.at(-1);
  return {
    turns: replies.length,
    words: latest?.words ?? "",
    sure: !!latest?.sure,
    cannot: replies.some((r) => r.cannot),
    when: replies.some((r) => r.when && !late(r.words)),
    // Ben has already heard a new time and had one chance to react to it.
    settled: replies.slice(0, -1).some((r) => r.when && !late(r.words)),
  };
}
/** True when Ben has everything he needs, so his next line is his goodbye. */
export function wrapsUp(history: Turn[]) {
  const { settled, words } = understand(history);
  return settled && !lost(words) && !late(words) && !asks(words);
}
export function nextLine(history: Turn[]) {
  const { settled, when, cannot, sure, words } = understand(history);
  if (!words) return "";
  const question =
    history
      .filter((t) => t.role === "assistant")
      .at(-1)
      ?.content.match(/[^.!?]*\?/g)
      ?.at(-1)
      ?.trim() ?? "";
  if (lost(words))
    return `\n\nYour next line: they did not understand your question: "${question}" Ask that same question again in simpler words, ten at most, with the same day and time if it had one. If they asked about a word, explain that word in a few simple words first. Do not introduce it. Nothing else.`;
  let job = "";
  if (late(words))
    job = "That is after the presentation. Say it is Friday at 11, and ask for a time before it.";
  else if (settled && asks(words))
    return `\n\nYour next line: answer their question in one short, simple sentence. Then ask again: "${question}" Nothing else.`;
  else if (settled)
    job =
      "This is your last line. Say you will see them at the time you agreed, thank them, and say goodbye warmly. 15 words in total at most. Use your own words. No question mark anywhere.";
  else if (when)
    job =
      "They suggested a new time. Say it works for you. Then ask only whether they want to meet at the office or on a video call. If they already said which, ask only which slides they want to start with.";
  else if (cannot)
    job = "They can't meet at 10. Ask only when they can meet, for example: When works for you?";
  else if (sure)
    job = "They accepted 10. Ask only whether they are sure they are free at 10 tomorrow.";
  return job
    ? "\n\nYour next line: " +
        (/\?|^(?:\W*(?:and|but|so|ok|okay|well|hi|hey|hello|ben)\b)*\W*(?:who|what|why|how|when|where|which|is|are|do|does|did)\b/i.test(
          words,
        ) && !when
          ? "first answer their question from what you know. "
          : "first react in a few natural words, without repeating what they said. If they asked something else, answer it. ") +
        job
    : "";
}
/** The learner did not follow Ben, so nothing they said is an answer yet. */
const lost = (words: string) =>
  /\b(?:repeat|say (?:that|it) again|(?:don['’]?t|didn['’]?t|not) (?:understand|get that|hear|catch)|what do you mean|what (?:does|means?) .*\bmean|slower|pardon)\b/i.test(
    words,
  );
/**
 * The whole reply is a question for Ben, so it cannot also be the answer he is waiting for.
 * "Why don't we meet at the office?" and "Is the office okay?" are answers.
 */
const asks = (words: string) => {
  const start = /^\W*(?:(?:and|but|so|ok|okay|well|sorry|ben)\W+)*/i;
  const rest = words.replace(start, "");
  if (/^(?:why (?:don['’]?t|not)|how about|what about|what if)\b/i.test(rest)) return false;
  if (/^(?:who|what|why|how|which)\b/i.test(rest)) return true;
  return (
    /^(?:is|are|do|does|did|should)\b/i.test(rest) &&
    !/\b(?:office|video|in person|online)\b/i.test(rest)
  );
};
/** Friday afternoon, the weekend or next week is too late for Friday's presentation. */
const late = (words: string) =>
  /\b(?:next (?:week|monday|tuesday)|saturday|sunday|friday (?:afternoon|evening|at (?:1[2-9]|[1-6]\b|noon|one|two|three|four|five|six)))\b/i.test(
    words,
  );
