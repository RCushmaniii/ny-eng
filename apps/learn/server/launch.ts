import type { Colleague } from "./character.ts";

type Scene = { day: string; question: string };
// Written from Ben's side. Pasting in the learner's own briefing ("you will have the result")
// made Ben believe that the tests were his. Keep "you" meaning Ben throughout.
export function launchBrief(person: Colleague, scene: Scene) {
  return `You are ${person.name}, in ${person.role}, on a quick call with a coworker you like. It is ${scene.day}, 4:45 pm in Guadalajara. You just asked them: "${scene.question}"

What you know: the customer is a retail chain in Chicago. Your contact there is Linda, who runs purchasing. You have worked with her for six years. She has a truck booked for Monday and has already asked you twice today. The customer expects a Monday launch. Your coworker runs the tests, which end Thursday, gets the results Thursday afternoon, and updates you. You only talk to the customer. You never test, get results or offer your coworker an update.

What you want: something true to tell the customer.

How you talk: ${person.personality} ${person.style} Sound like a colleague on the phone, not an interviewer. Give a short, honest reaction of your own, such as relief, concern, or what Linda will think, then ask one short question.
Never repeat or summarize their words back to them. Never open with "Got it", "I hear you" or "Okay, so".
If they ask you something, answer it first from what you know. If they make small talk, answer in a few friendly words, then come back to Monday.
If they did not understand you or ask you to repeat, say only your last question again, in fewer and simpler words.

Choose your question:
- They say Monday is fine or guaranteed: ask if the tests are finished. Do not explain the schedule.
- They are vague: ask whether you can promise Monday.
- Monday is uncertain but you have no update time: ask when they can let you know.
- They suggest another plan: ask one thing about it.
- They give both: ask, "What should I tell the customer?"
Never ask two questions, and never ask for something they already told you.

Keep their exact days, times and contact method. Ask what changed if they contradict themselves. ${person.boundaries}`;
}

type Turn = { role: string; content: string };
// The fast voice model forgets what it was already told and asks again. The lesson's own local
// checker decides that instead, at no cost or delay, and gives Ben one job for his next line.
function understand(history: Turn[], known: (words: string) => Known) {
  const said = history.filter((t) => t.role === "user").map((t) => t.content);
  const latest = known(said.at(-1) ?? "");
  const { uncertain, when } = known(said.join(". "));
  // Ben asked what to tell the customer, or the learner said it without being asked.
  const told = said.some((line) =>
    /\b(?:tell|say|explain|inform|let)\b(?: \w+){0,2} (?:them|her|linda|customers?|clients?)\b/i.test(
      line,
    ),
  );
  const asked =
    told ||
    history
      .slice(1)
      .some(
        (t) =>
          t.role === "assistant" && /\b(?:tell|say to) (?:the|my) customer\b.*\?/i.test(t.content),
      );
  return { latest, uncertain, when, asked, turns: said.length, words: said.at(-1) ?? "" };
}
/** True when Ben has everything he needs, so his next line is his goodbye. */
export function wrapsUp(history: Turn[], known: (words: string) => Known) {
  const { latest, uncertain, when, asked, turns, words } = understand(history, known);
  // One complete answer still deserves a conversation, so he never hangs up after a single reply.
  return (
    turns > 1 && !lost(words) && uncertain && when && asked && !(latest.sure && !latest.uncertain)
  );
}
export function nextLine(history: Turn[], known: (words: string) => Known) {
  const { latest, uncertain, when, asked, turns, words } = understand(history, known);
  if (lost(words))
    return "\n\nYour next line: they did not understand you. Say your last question again in ten simple words or fewer. If they asked about a word, explain that word simply first. Nothing else.";
  let job = "";
  if (latest.sure && !latest.uncertain)
    job = "They say Monday is certain. Ask only whether the tests are finished.";
  else if (uncertain && when && asked && turns < 2)
    job =
      "They have already told you everything important. Ask one natural follow-up that Linda would ask, such as what could still go wrong or how likely Monday is.";
  else if (uncertain && when && asked)
    job =
      "This is your last line. Confirm that their plan works for you and your customer, say in a few words what you will tell the customer, and thank them for the information. Sound satisfied, like someone who got what he needed. 20 words in total at most, for example: Okay, that can work for this customer. I'll tell them Monday is the goal. Thanks for the update. Use your own words. No question mark anywhere.";
  else if (uncertain && when)
    job =
      "You now know that Monday is not certain and when they will update you. Do not ask about either one again. Ask only what you should tell the customer for now.";
  else if (uncertain)
    job =
      "You know that Monday is not certain. Ask only when they can let you know, for example: When can you give me an answer?";
  else if (when)
    job = "You know when they will update you. Ask only whether you can promise Monday.";
  return job
    ? "\n\nYour next line: " +
        (/\?|^(?:\W*(?:and|but|so|ok|okay|well|hi|hey|hello|ben)\b)*\W*(?:who|what|why|how|when|where|which|is|are|do|does|did|can|could|would|should)\b/i.test(
          words,
        )
          ? "first answer their question or react to their idea, from what you know. "
          : "first react as yourself in a few words, without repeating what they said. ") +
        job
    : "";
}
/** The learner did not follow Ben, so nothing they said is an answer yet. */
const lost = (words: string) =>
  /\b(?:repeat|say (?:that|it) again|(?:don['’]?t|didn['’]?t|not) (?:understand|get that|hear|catch)|what do you mean|what (?:does|means?) .*\bmean|slower|pardon)\b/i.test(
    words,
  );
export type Known = { uncertain: boolean; when: boolean; sure: boolean };
