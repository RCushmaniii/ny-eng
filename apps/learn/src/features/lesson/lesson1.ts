import type { Lesson } from "./types";

/**
 * Lesson 1 · "Delivering bad news without losing credibility."
 *
 * One situation, one working day: a Monday launch for a customer in Chicago is at risk, and four
 * colleagues each want a date. Every line belongs to that day.
 *
 * Language targets, all of them things B2-C1 Spanish speakers still get wrong at work:
 * phrasal verbs that carry the whole meaning (push back, hold off, sign off, call off),
 * hedged commitments (wouldn't promise, at the earliest), false friends (actually, eventually,
 * doubt), verb patterns (follow up with / on, depend on, explain something to someone),
 * reduced forms in fast speech (should've, I've) and past-tense endings (checked, updated).
 *
 * Speaking comes in three kinds, in the order Robert set on 2026-12-17: first a sentence to read
 * aloud, then single words, then questions answered in the learner's own words.
 *
 * Every person and event is fictional. Drafted for the preview: Robert has not reviewed it as
 * the coach, and the coach's notes are not yet his words.
 */
export const LESSON_1: Lesson = {
  id: "status-updates-1",
  unit: "Unit 1 · Status updates",
  title: "Delivering bad news without losing credibility",
  level: "B2 · Upper intermediate",
  minutes: 12,
  scenario: {
    setting:
      "You run operations at a plant in Guadalajara. A new product line launches for a customer in Chicago on Monday. It is Wednesday morning: a supplier is late, the tests are not finished, and everyone wants a date from you.",
    challenge: "Can you explain where things stand without promising what you can’t deliver?",
  },
  goals: [
    "Catch a changed date the first time you hear it, in natural American English",
    "Explain a delay clearly: where it stands, why, and the new time",
    "Commit only to what you can deliver",
    "Hold your position when a colleague pushes for a date",
  ],
  recap:
    "You practiced reporting a delay, hedging a date you can’t confirm, and holding your position when a colleague pushes.",
  cast: {
    dana: { name: "Dana Mitchell", role: "Director of Operations, your manager", tone: 1 },
    marco: { name: "Marco Ruiz", role: "Purchasing", tone: 2 },
    priya: { name: "Priya Nair", role: "Communications", tone: 3 },
    ben: { name: "Ben Carter", role: "Sales", tone: 4 },
  },
  takeaways: [
    "I’d hold off on confirming that.",
    "It depends on how the tests go.",
    "I’ll get back to you by Thursday afternoon.",
  ],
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
      id: "l1-checked-updated",
      kind: "say",
      skill: "speaking",
      focus: "Past-tense endings",
      scene: "Warm-up. You will need this line on the customer call.",
      text: "We checked everything and updated the client.",
      watch: ["checked", "updated"],
      note: "“Checked” ends in /t/ and is one syllable, never “check-ed”. “Updated” ends in /ɪd/ and has three. If the ending is swallowed, a listener hears the present tense.",
    },
    {
      id: "l1-pushed-back",
      kind: "listen-choose",
      skill: "listening",
      focus: "Phrasal verbs that move a date",
      scene: "Wednesday, 8:40 a.m. A voice message from Dana.",
      speaker: "dana",
      audio: "The supplier’s slammed this week, so the parts have been pushed back to Friday.",
      question: "What happened to the parts?",
      options: [
        {
          text: "They were sent ahead of schedule.",
          correct: false,
          why: "That would be “brought forward” or “moved up”. “Pushed back” goes the other way.",
        },
        {
          text: "Their delivery was postponed.",
          correct: true,
          why: "“Pushed back” means moved to a later date.",
        },
        {
          text: "The order was called off.",
          correct: false,
          why: "“Called off” means canceled. These parts still have a date.",
        },
        {
          text: "They arrived damaged.",
          correct: false,
          why: "“Slammed” means very busy. Nothing was said about damage.",
        },
      ],
    },
    {
      id: "l1-follow-up",
      kind: "fill",
      skill: "grammar",
      focus: "Verb pattern: follow up",
      scene: "Dana wants to know what you will do about it.",
      prompt: "Tell Dana you will contact the supplier again about the delay.",
      parts: ["I’ll follow up", "the supplier", "the delay."],
      gaps: [
        { accept: ["with"], why: "You follow up with a person." },
        { accept: ["on"], why: "You follow up on an issue." },
      ],
      choices: ["to", "with", "of", "on", "at"],
      note: "Follow up with a person, on an issue. “Follow up to the supplier” and “follow up the supplier” are both wrong.",
    },
    {
      id: "l1-words",
      kind: "say-words",
      skill: "speaking",
      focus: "Words that get mispronounced in status updates",
      scene: "Five words you will need today.",
      words: [
        {
          word: "schedule",
          tip: "SKEH-jool. Two syllables, and it starts on the s: no vowel in front of it.",
        },
        {
          word: "postponed",
          tip: "post-POHND. Two syllables. The ending is only a /d/, never “post-pon-ed”.",
        },
        {
          word: "Wednesday",
          tip: "WENZ-day. Two syllables. The first d is silent.",
        },
        {
          word: "comfortable",
          tip: "KUMF-ter-bul. Three syllables, not four: the “or” disappears.",
        },
        {
          word: "thoroughly",
          tip: "THUR-oh-lee. Start with the tongue between the teeth: “th”, not “t” or “s”.",
        },
      ],
      note: "Count the syllables against the model. An extra one (“post-pon-ed”, “Wed-nes-day”, “com-for-ta-ble”) is the first thing a listener notices.",
    },
    {
      id: "l1-shouldve",
      kind: "listen-type",
      skill: "listening",
      focus: "Reduced forms in fast speech",
      scene: "Marco, from purchasing, stops by your desk.",
      speaker: "marco",
      audio: "We should’ve flagged it sooner.",
      accept: ["We should have flagged it sooner."],
      strict: ["should", "have", "flagged"],
      note: "In fast speech “should have” sounds like “should of”. It is always written “should have” or “should’ve”. To “flag” a problem is to point it out early.",
    },
    {
      id: "l1-hold-off",
      kind: "listen-choose",
      skill: "listening",
      focus: "Two phrasal verbs in one sentence",
      scene: "10:15 a.m. The launch announcement is ready to go out.",
      speaker: "priya",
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
      id: "l1-running-behind",
      kind: "say",
      skill: "speaking",
      focus: "A full update, in one breath",
      scene: "Now give Dana the update.",
      text: "The delivery is running behind schedule, and I’ll confirm the new date tomorrow.",
      watch: ["running", "behind", "schedule", "confirm"],
      note: "Stress the news: BEHIND schedule, NEW date. “Schedule” starts with /sk/ in American English. Do not add a vowel before it.",
    },
    {
      id: "l1-actually",
      kind: "say-better",
      skill: "vocabulary",
      focus: "False friend: actually",
      scene: "A colleague’s update in the team chat, before the customer sees it.",
      flawed: "Actually, we are working in the new version.",
      instruction: "Your colleague means “actualmente”. Say what they meant, in natural English.",
      required: [
        {
          label: "a word that means “actualmente”",
          any: ["currently", "right now", "at the moment", "at present", "these days"],
        },
        { label: "“working on”", any: ["working on"] },
      ],
      banned: ["actually", "working in"],
      model: "We’re currently working on the new version.",
      why: "“Actually” means “in fact”. For “actualmente” say “currently” or “right now”. And you work on a project, not in it.",
      spanish:
        "“Actually” no significa “actualmente”, significa “en realidad”. Para “actualmente” usa “currently” o “right now”. Además, en inglés trabajas “on” un proyecto, no “in”.",
    },
    {
      id: "l1-where-are-we",
      kind: "respond",
      skill: "speaking",
      focus: "Report a delay in your own words",
      scene: "11:30 a.m. Dana calls.",
      situation:
        "The test report for the customer was due at nine. It is not finished: the supplier’s parts came in two days late. You can finish it tomorrow morning.",
      speaker: "dana",
      question: "Where are we with the test report?",
      goals: [
        {
          id: "why",
          label: "Say why it is late",
          achieved: "You gave the reason",
          detect: { concept: "reason", any: ["supplier", "parts"] },
          missing:
            "Dana still does not know why. One clause is enough: “the supplier’s parts came in late”.",
        },
        {
          id: "when",
          label: "Say when it will be ready",
          achieved: "You gave a new time",
          detect: { concept: "time", ignore: ["today", "morning"], any: ["tomorrow"] },
          missing:
            "Dana has nothing to plan around yet. Give her a time: “you’ll have it tomorrow morning”.",
        },
      ],
      avoid: [],
      minWords: 8,
      bonus: ["running behind", "behind schedule", "get back to you", "at the latest", "follow up"],
      model:
        "It’s running behind, I’m afraid. The supplier’s parts came in late, so you’ll have it by tomorrow morning at the latest.",
      note: "A good update has three parts: where it stands, why, and the new time. Put the new time last, so it is what your manager remembers.",
    },
    {
      id: "l1-wouldnt-promise",
      kind: "listen-choose",
      skill: "listening",
      focus: "Hedged commitments",
      scene: "Still on the call. Dana turns to the first shipment.",
      speaker: "dana",
      audio:
        "The truck’s booked for Monday, but I wouldn’t promise the customer anything before Wednesday.",
      question: "What is safe to tell the customer?",
      options: [
        {
          text: "Delivery is confirmed for Monday.",
          correct: false,
          why: "Monday is when the truck is scheduled. The speaker warns you not to promise it.",
        },
        {
          text: "It is guaranteed to arrive on Wednesday.",
          correct: false,
          why: "“Nothing before Wednesday” sets the earliest safe date. It guarantees nothing.",
        },
        {
          text: "Expect it Wednesday at the earliest.",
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
      scene: "You ask Marco when the parts will really arrive.",
      speaker: "marco",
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
      scene: "Put the uncertainty into one sentence.",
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
      distractors: [
        { word: "of", why: "It is “depends on”, never “depends of”." },
        { word: "from", why: "It is “depends on”, never “depends from”." },
        { word: "goes", why: "The verb agrees with “the tests”, which is plural: the tests go." },
      ],
      target: { words: ["depends", "on"], label: "depends on" },
      why: "It is always “depends on”, never “depends of” or “depends from”.",
    },
    {
      id: "l1-eventually",
      kind: "listen-choose",
      skill: "listening",
      focus: "False friend: eventually",
      scene: "Priya, about the customer portal.",
      speaker: "priya",
      audio:
        "Eventually we’ll move every customer update to the new portal, but don’t expect it this quarter.",
      question: "What do you now know about the portal?",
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
      scene: "You need Marco to explain the supplier’s new process. Fix this before you say it.",
      flawed: "I have a doubt. Can you explain me the new process?",
      instruction: "This sentence has two errors Spanish speakers make. Say it correctly.",
      required: [
        {
          label: "“question” in place of “doubt”",
          any: ["question", "one thing i am not clear on", "something i am not clear on"],
        },
        {
          label: "“explain” without “me” straight after it",
          any: [
            "explain the new process to me",
            "explain the new process",
            "explain how the new process",
            "walk me through",
            "take me through",
          ],
        },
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
      scene: "3:00 p.m. Dana again, about the test report.",
      speaker: "dana",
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
      id: "l1-can-we-launch",
      kind: "respond",
      skill: "speaking",
      focus: "Say “not yet” without a flat “no”",
      scene: "4:45 p.m. Ben, from sales, catches you on the way out.",
      situation:
        "The launch is planned for Monday. Testing ends on Thursday, and you will have the result on Thursday afternoon.",
      speaker: "ben",
      question: "So can I tell the customer we’re launching on Monday?",
      goals: [
        {
          id: "uncertain",
          label: "Make it clear that Monday is not certain yet",
          achieved: "You made it clear that Monday is not certain",
          detect: { concept: "uncertain", unless: "flat-yes" },
          missing:
            "Ben could still walk away thinking Monday is safe. Say it plainly: “I’d hold off on that”, or “it depends on the tests”.",
        },
        {
          id: "when",
          label: "Say when you will know",
          achieved: "You said when you will know",
          detect: { concept: "time", ignore: ["monday"] },
          missing:
            "Ben still has no day to give the customer. Add one: “I’ll know by Thursday afternoon.”",
        },
      ],
      avoid: [
        {
          id: "flat-no",
          label: "Do it without a flat “no”",
          detect: { concept: "flat-no" },
          advice:
            "A flat “no” closes the conversation and leaves Ben with nothing to tell the customer. Open with what he can do instead: “I’d hold off on that.”",
        },
      ],
      minWords: 8,
      bonus: ["hold off", "depends on", "get back to you", "at the earliest", "would not promise"],
      model:
        "I’d hold off on that. It depends on how the tests go, and I’ll know by Thursday afternoon. I’ll get back to you then.",
      note: "The pattern for a date you can’t confirm: what it depends on, then when you will know. It gives the other person something to plan around.",
    },
  ],
};
