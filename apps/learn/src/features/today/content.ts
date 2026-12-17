/**
 * Practice content for the Today preview. Every person, company, number and
 * event below is fictional.
 */

export interface ChoiceOption {
  id: string;
  text: string;
  correct: boolean;
  /** Shown after this option is chosen. A hint for wrong options. */
  feedback: string;
}

export interface ChoiceContent {
  question: string;
  options: readonly ChoiceOption[];
}

export interface SpeakContent {
  prompt: string;
  modelAnswer: string;
  checks: readonly string[];
}

/* ------------------------------------------------------------------ */
/* M01 · Cut a rambling shift report to one key point                  */
/* ------------------------------------------------------------------ */

export const M01_REPORT = {
  title: "Night shift report (fictional)",
  from: "Shift lead, by voice message at 6:40 a.m.",
  paragraphs: [
    "Good morning. So, night shift. We started on time and I want to say the team did well, considering. Lines 1 and 2 ran normally the whole night.",
    "The resin truck was supposed to arrive before midnight and it still wasn’t here at one, so line 3 stopped for about 40 minutes until it came. While we waited, maintenance replaced a sensor on the line 3 conveyor, which was already on their list. Also, one visitor badge is missing. Security is looking for it.",
    "In the end line 3 finished 1,200 units short of plan. The supplier promises the next truck by 2 p.m. today. That’s all from me.",
  ],
} as const;

export const M01_CHOICE: ChoiceContent = {
  question: "Which sentence should open your update?",
  options: [
    {
      id: "team",
      text: "Night shift started on time and the team did well, considering.",
      correct: false,
      feedback:
        "That is true, but it does not tell your manager what happened to the plan. Lead with the result.",
    },
    {
      id: "result",
      text: "Line 3 finished 1,200 units short because resin arrived late; the next delivery is due by 2 p.m.",
      correct: true,
      feedback:
        "Yes. One sentence gives the result, the cause and what happens next. The sensor and the badge can wait.",
    },
    {
      id: "details",
      text: "Maintenance replaced a sensor on line 3 and security is looking for a visitor badge.",
      correct: false,
      feedback:
        "Those are details. Neither one changed the output. Find the sentence with the number your manager will ask about.",
    },
  ],
};

export const M01_REPAIR = {
  /** The sentence is rendered as: before [blank 1] middle [blank 2] after. */
  before: "I’ll follow up",
  middle: "the supplier",
  after: "the late delivery.",
  options: ["with", "on", "to", "at", "for"],
  answers: ["with", "on"],
  rule: "Follow up with a person, follow up on an issue.",
  complete: "I’ll follow up with the supplier on the late delivery.",
} as const;

/** Mexican Spanish, addressed as tú. Rendered inside an element with lang="es-MX". */
export const M01_REPAIR_SPANISH = {
  summary: "Explicación en español",
  paragraphs: [
    "En español dices “dar seguimiento a” tanto para la persona como para el tema: “voy a dar seguimiento al proveedor” y “voy a dar seguimiento a la entrega”.",
    "En inglés necesitas dos preposiciones distintas: follow up with + la persona y follow up on + el asunto. Si dices “follow up the supplier”, falta la preposición.",
  ],
} as const;

export const M01_SPEAK: SpeakContent = {
  prompt: "Give your manager the update in two sentences.",
  modelAnswer:
    "Line 3 finished 1,200 units short because the resin delivery arrived late. The next truck is due by 2 p.m., and I’ll follow up with the supplier on the timing.",
  checks: ["I led with the result", "I named what happens next and when"],
};

/* ------------------------------------------------------------------ */
/* M02 · Explain what changed, who owns it and when you'll update      */
/* ------------------------------------------------------------------ */

export const M02_CONTEXT = {
  title: "The change (fictional)",
  summary:
    "Starting Monday, resin deliveries arrive at 6 a.m., not at midnight. Line 3 will start its first run two hours later.",
  stepOneDone: "Step 1, completed earlier: you said what changed in one sentence.",
} as const;

export const M02_CHOICE: ChoiceContent = {
  question: "Which sentence names an owner and a deadline?",
  options: [
    {
      id: "vague",
      text: "Someone from Purchasing will look into the new schedule soon.",
      correct: false,
      feedback: "“Someone” and “soon” leave your team guessing. Look for a name and a day.",
    },
    {
      id: "deadline-only",
      text: "The new delivery schedule will be confirmed by Thursday.",
      correct: false,
      feedback: "There is a deadline, but nobody owns it. Who will confirm the schedule?",
    },
    {
      id: "owner-deadline",
      text: "Marco Ibarra in Purchasing owns the new schedule, and I’ll update you on Thursday after his call with the supplier.",
      correct: true,
      feedback: "Yes. Your team knows who owns it and when they will hear from you again.",
    },
  ],
};

export const M02_SPEAK: SpeakContent = {
  prompt: "Tell your team what changed, who owns it and when you’ll update them.",
  modelAnswer:
    "Starting Monday, resin arrives at 6 a.m., not at midnight, so line 3 starts two hours later. Marco Ibarra in Purchasing owns the new schedule. I’ll update you on Thursday after his call with the supplier.",
  checks: ["I said what changed", "I named the owner", "I said when I’ll give the next update"],
};

/* ------------------------------------------------------------------ */
/* Due review                                                          */
/* ------------------------------------------------------------------ */

export const REVIEW_COPY = {
  instruction: "Answer in one sentence with “follow up”.",
  correction: "I’ll follow up with the supplier on the invoice.",
  correct: "next review in 3 days",
  missed: "comes back tomorrow with a new prompt",
} as const;
