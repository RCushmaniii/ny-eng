export type Review = {
  title: string;
  why: string;
  focus?: string;
  optional?: string;
  practice?: string;
};

// Closed constructions only. Do not award credit from keywords inside arbitrary prose.
export function checkRewrite(id: string, answer: string): Review | undefined {
  const text = answer
    .trim()
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[?.!]$/, "");
  if (id === "l1-actually") {
    const update =
      /^(?:(currently|right now|at the moment|now),? )?(we're|we are) (?:(currently|now) )?working (on|in) the new version(?: (right now|at the moment|now))?$/i.exec(
        text,
      );
    if (!update || [update[1], update[3], update[5]].filter(Boolean).length > 1) return;
    const time = update[1] || update[3] || update[5];
    const why = time
      ? "“" + time + "” places the update in the present."
      : "“" + update[2] + " working” already shows the work is underway.";
    return update[4]!.toLowerCase() === "on"
      ? {
          title: "Correct and natural",
          why: why + " “Working on” identifies the project.",
          practice: "Try a team update about a report you’re preparing now.",
        }
      : {
          title: "The timing is clear",
          why,
          focus: "Use “working on the new version”. We work on a project and in a place.",
        };
  }
  if (id !== "l1-doubt") return;
  const parts =
    /^(?:(i have a (question|doubt)|i(?:'m| am) not (?:entirely )?clear on how the new process works)[.,]?\s+)?(.+)$/i.exec(
      text,
    );
  if (!parts) return;
  const intro = parts[1],
    noun = parts[2]?.toLowerCase(),
    request = parts[3]!;
  const clarification = !!intro && !noun;
  const modal = /^((?:can|could|would) you(?: please)?) (.+)$/i.exec(request);
  const mind = /^(would you mind) (explaining|walking|taking|talking|going) (.+)$/i.exec(request);
  if (!modal && !mind) return;
  const opener = (mind || modal)![1]!;
  const phrase = mind
    ? mind[2]!.replace(/taking$/i, "take").replace(/ing$/i, "") + " " + mind[3]
    : modal![2]!;
  const explain =
    /^explain( me)? (the (?:new )?process(?: to me)?|how the (?:new )?process works)$/i.exec(
      phrase,
    );
  const walkthrough = /^(walk|take|talk) me through the (?:new )?process$/i.test(phrase);
  const recap = /^go over (?:the (?:new )?process|it) with me$/i.test(phrase);
  if (!explain && !walkthrough && !recap) return;
  if (recap && /over it/i.test(phrase) && !clarification) return;
  const polite =
    "“" +
    opener +
    "” " +
    (/^can you$/i.test(opener)
      ? "is a neutral way to ask a colleague."
      : "makes the request polite.");
  const why = [
    noun === "question"
      ? "“Question” fits a request for information."
      : clarification
        ? "“" + intro + "” tells Marco where you need help."
        : "",
    explain && !explain[1]
      ? /to me$/i.test(phrase)
        ? "You put the topic before “to me”, the right order with “explain”."
        : mind
          ? "“Mind” correctly takes the -ing form “explaining”."
          : "The topic follows “explain” directly."
      : walkthrough
        ? "You ask for a step-by-step explanation."
        : recap
          ? "You invite Marco to review the process with you."
          : "",
    polite,
  ]
    .filter(Boolean)
    .join(" ");
  if (explain?.[1])
    return {
      title: "Check the verb pattern",
      why,
      focus:
        "Put the topic after “explain”. Try “" +
        opener +
        " " +
        (mind ? "explaining" : "explain") +
        " " +
        explain[2] +
        "?”" +
        (noun === "doubt"
          ? " For information, “question” fits better than “doubt”, which suggests reservations."
          : ""),
    };
  if (noun === "doubt")
    return {
      title: "The request works",
      why,
      focus:
        "“Doubt” suggests reservations. Use “question” here or simply start with your request.",
    };
  return {
    title: "Correct and professional",
    why,
    optional: walkthrough
      ? undefined
      : "For a step-by-step explanation, you could also ask “Could you walk me through the new process?”",
    practice: walkthrough
      ? "Ask a colleague to walk you through a new expense policy."
      : "Ask for a step-by-step explanation of a new approval procedure.",
  };
}
