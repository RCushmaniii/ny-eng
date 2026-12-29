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
  level: "B2–C1",
  minutes: 6,
  scenario: {
    setting:
      "You coordinate the launch at a plant in Guadalajara. A new product line is scheduled to launch Monday for a customer in Chicago. It is Wednesday morning: a supplier is late, the tests are not finished, and everyone wants a date from you.",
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
      scene: "Warm up for the customer call.",
      text: "We checked everything and updated the client.",
      watch: ["checked", "updated"],
      note: "Try one syllable for “checked” (/t/) and three for “updated” (/ɪd/).",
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
          text: "Their delivery moved up.",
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
          text: "The shipment arrived damaged.",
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
      prompt: "Complete your reply to Dana.",
      parts: ["I’ll follow up", "the supplier", "the delay."],
      gaps: [
        { accept: ["with"], why: "You follow up with a person." },
        { accept: ["on"], why: "You follow up on an issue." },
      ],
      choices: ["to", "with", "of", "on"],
      note: "Follow up with a person and on an issue. Practice the whole pattern aloud. “I’ll follow up with purchasing on the delivery date.”",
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
          tip: "Try a common American pronunciation: KUMF · ter · bul.",
        },
        {
          word: "thoroughly",
          tip: "THUR-oh-lee. Start with the tongue between the teeth: “th”, not “t” or “s”.",
        },
      ],
      note: "Listen for the stressed syllable in each model. A transcript can show a mismatch, but it can’t tell which sound caused it.",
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
      question: "What does Priya want you to do?",
      options: [
        {
          text: "Cancel it because Legal said no.",
          correct: false,
          why: "Nobody rejected anything. “Hold off” means wait, not cancel.",
        },
        {
          text: "Publish it because Legal approved it.",
          correct: false,
          why: "“Hasn’t signed off” means the approval has not been given.",
        },
        {
          text: "Ask Legal to share the news.",
          correct: false,
          why: "Legal approves it. The speaker did not ask Legal to announce it.",
        },
        {
          text: "Wait until Legal gives its approval.",
          correct: true,
          why: "“Sign off” is to approve formally, and “hold off” is to wait.",
        },
      ],
    },
    {
      id: "l1-running-behind",
      kind: "say",
      skill: "speaking",
      focus: "Pause between the delay and the next step",
      scene: "Pause at the slash before giving the next step.",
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
      instruction: "Fix the update about work happening now.",
      repair: [
        { original: "Actually", choices: ["Previously", "Currently", "Eventually"] },
        { original: " in ", choices: ["in", "at", "on"] },
      ],
      required: [
        {
          label: "a word that means “actualmente”",
          any: ["currently", "right now", "at the moment", "at present", "these days", "now"],
        },
        {
          label: "work is underway on the new version",
          meaning: "active-work",
          any: [
            "working on",
            "at work on",
            "developing the new version",
            "building the new version",
            "updating the software",
          ],
        },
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
        "It’s Wednesday. The samples arrived two days late. Your report was due at 9 a.m. today. You can finish it Thursday morning.",
      speaker: "dana",
      question: "Where are we with the test report?",
      goals: [
        {
          id: "why",
          label: "Say why it is late",
          achieved: "You gave the reason",
          detect: { concept: "delay" },
          missing: "Give the reason in one clause. Try “the samples came in late.”",
        },
        {
          id: "when",
          label: "Say when it will be ready",
          achieved: "You gave a new time",
          detect: { concept: "report-time" },
          missing:
            "Dana has nothing to plan around yet. Give her a time: “you’ll have it tomorrow morning”.",
        },
      ],
      avoid: [],
      facts: "The samples came in late. The report can be ready tomorrow morning.",
      minWords: 8,
      bonus: ["running behind", "behind schedule", "get back to you", "at the latest", "follow up"],
      model:
        "It’s running behind, I’m afraid. The samples came in late, so you’ll have it by tomorrow morning at the latest.",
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
      question: "Which detail has Dana confirmed?",
      coaching:
        "“Booked” describes the truck. “I wouldn’t promise” is Dana’s advice about what you can tell the customer.",
      options: [
        {
          text: "The Monday delivery is confirmed.",
          correct: false,
          why: "The truck is booked for Monday. Delivery is still unconfirmed.",
        },
        {
          text: "The Wednesday delivery is confirmed.",
          correct: false,
          why: "Dana never guarantees Wednesday.",
        },
        {
          text: "The Monday truck reservation is confirmed.",
          correct: true,
          why: "The truck is reserved for Monday. The arrival date is still open.",
        },
        {
          text: "The Wednesday truck reservation is confirmed.",
          correct: false,
          why: "The reservation is for Monday. Wednesday comes up when Dana discusses what to promise.",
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
      excerpt: "once I’ve heard",
      strict: ["get", "back", "once", "have", "heard"],
      note: "“Get back to you” promises a reply, not an answer today. “Once” here means “as soon as”, not “one time”.",
    },
    {
      id: "l1-depends-on",
      kind: "fill",
      skill: "grammar",
      focus: "Verb pattern: depend on",
      scene: "Update the team about Monday’s launch.",
      prompt: "Choose the missing word.",
      parts: ["Monday’s launch depends", "the test results."],
      gaps: [{ accept: ["on"], why: "Use “depends on” for what determines the outcome." }],
      choices: ["of", "from", "on", "in"],
      note: "Spanish uses “depender de.” In English, learn “depend on” as a pair.",
      spokenExample: "Whether we launch on Monday depends on how the tests go.",
    },
    {
      id: "l1-eventually",
      kind: "listen-choose",
      skill: "listening",
      focus: "False friend: eventually",
      scene: "You ask Priya if you should post the launch update in the new portal.",
      speaker: "priya",
      audio:
        "Eventually we’ll move every customer update to the new portal, but don’t expect it this quarter.",
      question: "What does Priya imply about the switch?",
      options: [
        {
          text: "The team is still deciding.",
          correct: false,
          why: "That is “eventualmente” in Spanish. In English “eventually” means it will happen, later.",
        },
        {
          text: "It’s planned for a later quarter.",
          correct: true,
          why: "“Eventually” means in the end. The speaker is certain about the move and vague about the date.",
        },
        {
          text: "It’s due by quarter’s end.",
          correct: false,
          why: "The speaker said not to expect it in this period.",
        },
        {
          text: "The switch is already complete.",
          correct: false,
          why: "“We’ll move” puts the switch in the future.",
        },
      ],
    },
    {
      id: "l1-doubt",
      kind: "say-better",
      skill: "vocabulary",
      focus: "False friend: doubt · verb pattern: explain",
      scene: "Ask Marco for help with the new supplier process.",
      flawed: "I have a doubt. Can you explain me the new process?",
      instruction: "Ask Marco for more information about the new process.",
      required: [
        {
          label: "an idiomatic request for information",
          any: [
            "question",
            "one thing i am not clear on",
            "something i am not clear on",
            "could you walk me through",
            "can you walk me through",
            "could you explain",
            "would you mind explaining",
            "could you take me through",
            "can you take me through",
            "could you talk me through",
            "can you talk me through",
            "would you walk me through",
            "can you explain",
            "could you show me",
            "please walk me through",
            "please talk me through",
            "please take me through",
            "please explain",
            "would you explain",
          ],
        },
        {
          label: "a natural request for details about the new process",
          meaning: "process-request",
          any: [
            "explain the new process to me",
            "explain the new process",
            "explain the process",
            "explain how the process",
            "explaining the process",
            "explaining the new process",
            "explain how the new process",
            "walk me through",
            "take me through",
            "talk me through",
            "show me how",
            "explain it to me",
          ],
        },
      ],
      banned: ["doubt", "explain me"],
      model: "I have a question. Could you walk me through the new process?",
      why: "Use “question” to ask for information. “Doubt” suggests uncertainty or reservations. “Walk me through it” asks for a step-by-step explanation.",
      spanish:
        "“Tengo una duda” es “I have a question”. “I have a doubt” suena a que desconfías de algo. Y “explain” no acepta “me” directo: se dice “explain it to me” o “walk me through it”.",
    },
    {
      id: "l1-draft-by-five",
      kind: "listen-choose",
      skill: "listening",
      focus: "Answer without overpromising",
      scene: "3:00 p.m. Dana again, about sending a draft of the test report.",
      speaker: "dana",
      context: "The workday ends at 5 p.m. The draft is ready. The final version needs another day.",
      audio: "Any chance you could get me that report by end of day?",
      question: "What can you realistically send Dana by her deadline?",
      options: [
        {
          text: "I can send the final version today.",
          correct: false,
          why: "Only the draft will be ready today.",
        },
        {
          text: "I can send the final version tomorrow.",
          correct: false,
          why: "Tomorrow misses the end-of-day deadline.",
        },
        {
          text: "I can send a draft tomorrow morning.",
          correct: false,
          why: "Dana needs the report today. A draft tomorrow would be late.",
        },
        {
          text: "I can send a draft by five.",
          correct: true,
          why: "You can promise a draft today. The final version comes tomorrow.",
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
        "It’s Wednesday. Test results arrive Thursday afternoon. The launch is planned for the following Monday.",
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
          label: "Say when you’ll follow up",
          achieved: "You gave a follow-up time",
          detect: { concept: "launch-time" },
          missing:
            "Ben still has no day to give the customer. Add one: “I’ll know by Thursday afternoon.”",
        },
      ],
      avoid: [
        {
          id: "flat-no",
          label: "Respond diplomatically without a blunt refusal",
          detect: { concept: "flat-no" },
          advice:
            "A flat “no” closes the conversation and leaves Ben with nothing to tell the customer. Open with what he can do instead: “I’d hold off on that.”",
        },
      ],
      facts:
        "Testing ends Thursday afternoon. A guarantee would commit the team too early. Give Ben a time for your next update.",
      risks: [
        {
          any: [
            "guarantee",
            "guaranteed",
            "guarantees",
            "definitely",
            "for sure",
            "promise",
            "promised",
            "confirmed",
            "certainly",
            "absolutely",
            "no problem",
            "go ahead",
          ],
          about: ["monday", "launch", "launching", "the customer", "them"],
          advice:
            "Ben will repeat that to the customer as a promise. The test results aren’t in until Thursday afternoon, so Monday is still open.",
        },
      ],
      minWords: 8,
      bonus: ["hold off", "depends on", "get back to you", "at the earliest", "would not promise"],
      model:
        "I’d hold off on that. It depends on how the tests go. I’ll get back to you Thursday afternoon.",
      note: "Sales needs to know whether it’s safe to make a promise. “I’d hold off” gives clear direction. Commit to your next update while the launch date is still uncertain.",
    },
  ],
};
