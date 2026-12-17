import type { Lesson } from "./types";

/**
 * Lesson 1 · "It's going to be late."
 *
 * Language targets, all of them things B2-C1 Spanish speakers still get wrong at work:
 * phrasal verbs that carry the whole meaning (push back, hold off, sign off, call off),
 * hedged commitments (wouldn't promise, at the earliest), false friends (actually, eventually,
 * doubt), verb patterns (follow up with / on, depend on, explain something to someone),
 * reduced forms in fast speech (should've, I've) and past-tense endings (shipped, updated).
 *
 * Drafted for the preview. Robert has not reviewed it as the coach.
 */
export const LESSON_1: Lesson = {
  id: "status-updates-1",
  unit: "Unit 1 · Status updates",
  title: "It’s going to be late",
  summary: "Understand a delay the first time you hear it, and report one without overpromising.",
  minutes: 8,
  phrases: [
    { phrase: "push back (a date)", meaning: "move it later" },
    { phrase: "hold off on (something)", meaning: "wait before doing it" },
    { phrase: "sign off on (something)", meaning: "give formal approval" },
    { phrase: "follow up with (a person) on (an issue)", meaning: "contact them again about it" },
    { phrase: "at the earliest", meaning: "not before that moment, possibly later" },
    { phrase: "get back to (someone)", meaning: "reply later" },
    { phrase: "running behind (schedule)", meaning: "later than planned" },
    { phrase: "eventually", meaning: "in the end, at some point (not “eventualmente”)" },
  ],
  exercises: [
    {
      id: "l1-pushed-back",
      kind: "listen-choose",
      skill: "listening",
      focus: "Phrasal verbs that move a date",
      speaker: "Dana, operations lead",
      audio: "We’re slammed this week, so the audit’s been pushed back to the fifteenth.",
      question: "What happened to the audit?",
      options: [
        {
          text: "It was moved to an earlier date.",
          correct: false,
          why: "That would be “brought forward” or “moved up”. “Pushed back” goes the other way.",
        },
        {
          text: "It was postponed.",
          correct: true,
          why: "“Pushed back” means moved to a later date.",
        },
        {
          text: "It was called off.",
          correct: false,
          why: "“Called off” means cancelled. This audit still has a date.",
        },
        {
          text: "It was finished under pressure.",
          correct: false,
          why: "“Slammed” means very busy. Nothing was said about finishing.",
        },
      ],
    },
    {
      id: "l1-follow-up",
      kind: "build",
      skill: "grammar",
      focus: "Verb pattern: follow up",
      prompt: "Tell your manager you will contact the supplier again about the delay.",
      answer: ["I’ll", "follow", "up", "with", "the", "supplier", "on", "the", "delay"],
      alsoAccept: [["I’ll", "follow", "up", "on", "the", "delay", "with", "the", "supplier"]],
      distractors: ["to", "of", "at"],
      why: "You follow up with a person and on an issue. “Follow up to the supplier” and “follow up the supplier” are both wrong.",
    },
    {
      id: "l1-shouldve",
      kind: "listen-type",
      skill: "listening",
      focus: "Reduced forms in fast speech",
      speaker: "Marco, purchasing",
      audio: "We should’ve flagged it sooner.",
      accept: ["We should have flagged it sooner."],
      strict: ["should", "have", "flagged"],
      note: "In fast speech “should have” sounds like “should of”. It is always written “should have” or “should’ve”. To “flag” a problem is to point it out early.",
    },
    {
      id: "l1-checked-updated",
      kind: "say",
      skill: "speaking",
      focus: "Past-tense endings",
      text: "We checked everything and updated the client.",
      watch: ["checked", "updated"],
      note: "“Checked” ends in /t/ and is one syllable, never “check-ed”. “Updated” ends in /ɪd/ and has three. If the ending is swallowed, a listener hears the present tense.",
    },
    {
      id: "l1-hold-off",
      kind: "listen-choose",
      skill: "listening",
      focus: "Two phrasal verbs in one sentence",
      speaker: "Priya, communications",
      audio: "Legal hasn’t signed off yet, so let’s hold off on the announcement.",
      question: "What is the speaker asking for?",
      options: [
        {
          text: "Cancel the announcement, because Legal rejected it.",
          correct: false,
          why: "Nobody rejected anything. “Hold off” means wait, not cancel.",
        },
        {
          text: "Go ahead now, since Legal has finished its review.",
          correct: false,
          why: "“Hasn’t signed off” means the approval has not been given.",
        },
        {
          text: "Have Legal make the announcement.",
          correct: false,
          why: "Legal approves it. The speaker did not ask Legal to announce it.",
        },
        {
          text: "Wait, because approval is still pending.",
          correct: true,
          why: "“Sign off” is to approve formally, and “hold off” is to wait.",
        },
      ],
    },
    {
      id: "l1-actually",
      kind: "say-better",
      skill: "vocabulary",
      focus: "False friend: actually",
      flawed: "Actually, we are working in the new version.",
      instruction: "Your colleague means “actualmente”. Say what they meant, in natural English.",
      required: [
        ["currently", "right now", "at the moment", "at present", "these days"],
        ["working on"],
      ],
      banned: ["actually", "working in"],
      model: "We’re currently working on the new version.",
      why: "“Actually” means “in fact”. For “actualmente” say “currently” or “right now”. And you work on a project, not in it.",
      spanish:
        "“Actually” no significa “actualmente”, significa “en realidad”. Para “actualmente” usa “currently” o “right now”. Además, en inglés trabajas “on” un proyecto, no “in”.",
    },
    {
      id: "l1-wouldnt-promise",
      kind: "listen-choose",
      skill: "listening",
      focus: "Hedged commitments",
      speaker: "Dana, operations lead",
      audio:
        "The truck’s booked for Tuesday, but I wouldn’t promise the client anything before Thursday.",
      question: "What is safe to tell the client?",
      options: [
        {
          text: "Delivery is confirmed for Tuesday.",
          correct: false,
          why: "Tuesday is when the truck is scheduled. The speaker warns you not to promise it.",
        },
        {
          text: "It is guaranteed to arrive on Thursday.",
          correct: false,
          why: "“Nothing before Thursday” sets the earliest safe date. It guarantees nothing.",
        },
        {
          text: "Expect it Thursday at the earliest.",
          correct: true,
          why: "The speaker separates what is scheduled from what is safe to promise.",
        },
        {
          text: "The carrier still has to be scheduled.",
          correct: false,
          why: "“Booked” means it is already scheduled.",
        },
      ],
    },
    {
      id: "l1-get-back",
      kind: "listen-type",
      skill: "listening",
      focus: "Linked words and contractions",
      speaker: "Marco, purchasing",
      audio: "I’ll get back to you once I’ve heard from the vendor.",
      accept: ["I will get back to you once I have heard from the vendor."],
      strict: ["get", "back", "once", "heard"],
      note: "“Get back to you” promises a reply, not an answer today. “Once” here means “as soon as”, not “one time”.",
    },
    {
      id: "l1-depends-on",
      kind: "build",
      skill: "grammar",
      focus: "Verb pattern: depend on",
      prompt: "Say that the Monday launch is not certain: the tests will decide it.",
      answer: [
        "Whether",
        "we",
        "launch",
        "on",
        "Monday",
        "depends",
        "on",
        "how",
        "the",
        "tests",
        "go",
      ],
      alsoAccept: [],
      distractors: ["of", "from", "goes"],
      why: "It is always “depends on”, never “depends of” or “depends from”. After “how”, the verb agrees with “the tests”: go.",
    },
    {
      id: "l1-eventually",
      kind: "listen-choose",
      skill: "listening",
      focus: "False friend: eventually",
      speaker: "Priya, communications",
      audio:
        "Eventually we’ll move everything to the new system, but don’t expect it this quarter.",
      question: "What do you now know about the move?",
      options: [
        {
          text: "It might happen. Nobody has decided.",
          correct: false,
          why: "That is “eventualmente” in Spanish. In English “eventually” means it will happen, later.",
        },
        {
          text: "It will happen at some point, and not soon.",
          correct: true,
          why: "“Eventually” means in the end. The speaker is certain about the move and vague about the date.",
        },
        {
          text: "It has to be done within three months.",
          correct: false,
          why: "The speaker said not to expect it in this period.",
        },
        {
          text: "It is already under way.",
          correct: false,
          why: "“We’ll move” is the future. Nothing has started.",
        },
      ],
    },
    {
      id: "l1-doubt",
      kind: "say-better",
      skill: "vocabulary",
      focus: "False friend: doubt · verb pattern: explain",
      flawed: "I have a doubt. Can you explain me the new process?",
      instruction: "This sentence has two errors Spanish speakers make. Say it correctly.",
      required: [
        ["question", "one thing i am not clear on", "something i am not clear on"],
        [
          "explain the new process to me",
          "explain the new process",
          "explain how the new process",
          "walk me through",
          "take me through",
        ],
      ],
      banned: ["doubt", "explain me"],
      model: "I have a question. Could you walk me through the new process?",
      why: "In English, a “doubt” means you don’t believe something. For “duda” say “question”. And “explain” never takes “me” directly: explain it to me.",
      spanish:
        "“Tengo una duda” es “I have a question”. “I have a doubt” suena a que desconfías de algo. Y “explain” no acepta “me” directo: se dice “explain it to me” o “walk me through it”.",
    },
    {
      id: "l1-draft-by-five",
      kind: "listen-choose",
      skill: "listening",
      focus: "Answer without overpromising",
      speaker: "Your manager",
      context:
        "Your situation: you can finish a draft today. The final version needs until tomorrow.",
      audio: "Any chance you could get me that report by end of day?",
      question: "Which reply says exactly that?",
      options: [
        {
          text: "Sure, I’ll have it done by five.",
          correct: false,
          why: "“It” is the whole report. You have just promised the final version today.",
        },
        {
          text: "I’ll do my best to wrap it up today.",
          correct: false,
          why: "“Wrap it up” means finish it, and “do my best” gives your manager nothing to plan around.",
        },
        {
          text: "The draft won’t be ready until tomorrow, but I can send the final by five.",
          correct: false,
          why: "This reverses your situation: the draft is today, the final is tomorrow.",
        },
        {
          text: "I can get you a draft by five. The final will take until tomorrow.",
          correct: true,
          why: "It says what arrives today, what does not, and when the rest comes.",
        },
      ],
    },
    {
      id: "l1-running-behind",
      kind: "say",
      skill: "speaking",
      focus: "A full update, in one breath",
      text: "The delivery is running behind schedule, and I’ll confirm the new date tomorrow.",
      watch: ["running", "behind", "schedule", "confirm"],
      note: "Stress the news: BEHIND schedule, NEW date. “Schedule” starts with /sk/ in American English. Do not add a vowel before it.",
    },
  ],
};
