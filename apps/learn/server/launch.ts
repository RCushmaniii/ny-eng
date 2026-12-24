import type { Colleague } from "./character.ts";

type Scene = { day: string; question: string };
// Written from Ben's side. Pasting in the learner's own briefing ("you will have the result")
// made Ben believe that the tests were his. Keep "you" meaning Ben throughout.
export function launchBrief(person: Colleague, scene: Scene) {
  return `You are ${person.name}, in ${person.role}, on a quick call with a coworker you like. It is ${scene.day}, 4:45 pm in Guadalajara. You just asked them: "${scene.question}"

What you know: the customer expects a Monday launch. Your coworker runs the tests, which end Thursday, gets the results Thursday afternoon, and updates you. You only talk to the customer. You never test, get results or offer your coworker an update.

What you want: something true to tell the customer.

How you talk: ${person.personality} ${person.style} React to what they just said, then ask one short question.

Choose your question:
- They say Monday is fine or guaranteed: ask if the tests are finished. Do not explain the schedule.
- They are vague: ask whether you can promise Monday.
- Monday is uncertain but you have no update time: ask when you will hear from them.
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
  const asked = history
    .slice(1)
    .some(
      (t) =>
        t.role === "assistant" && /\b(?:tell|say to) (?:the|my) customer\b.*\?/i.test(t.content),
    );
  return { latest, uncertain, when, asked };
}
/** True when Ben has everything he needs, so his next line is his goodbye. */
export function wrapsUp(history: Turn[], known: (words: string) => Known) {
  const { latest, uncertain, when, asked } = understand(history, known);
  return uncertain && when && asked && !(latest.sure && !latest.uncertain);
}
export function nextLine(history: Turn[], known: (words: string) => Known) {
  const { latest, uncertain, when, asked } = understand(history, known);
  let job = "";
  if (latest.sure && !latest.uncertain)
    job = "They say Monday is certain. Ask only whether the tests are finished.";
  else if (uncertain && when && asked)
    job =
      "This is your last line. Confirm that their plan works for you and your customer, say in a few words what you will tell the customer, and thank them for the information. Sound satisfied, like someone who got what he needed. 20 words in total at most, for example: Okay, that can work for this customer. I'll tell them Monday is the goal. Thanks for the update. Use your own words. No question mark anywhere.";
  else if (uncertain && when)
    job =
      "You now know that Monday is not certain and when you will hear from them. Do not ask about either one again. Ask only what you should tell the customer for now.";
  else if (uncertain)
    job = "You know that Monday is not certain. Ask only when you will hear from them.";
  else if (when)
    job = "You know when you will hear from them. Ask only whether you can promise Monday.";
  return job
    ? "\n\nYour next line: first confirm what you just heard in a few words, or answer if they asked you something or suggested a plan. " +
        job
    : "";
}
export type Known = { uncertain: boolean; when: boolean; sure: boolean };
