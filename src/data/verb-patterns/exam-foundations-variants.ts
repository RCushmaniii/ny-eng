// Question-pool variants for the Verb Patterns Foundations exam.
// Each slot's original question lives in exam-foundations.ts (its id is the slot number);
// these are the extra interchangeable versions. See ExamQuestion in src/data/course/exam.ts.
import type { ExamQuestion } from "../course/exam";

export const foundationsExamVariants: ExamQuestion[] = [
  // ─── Slot 1 (Lesson 1, grammar) — direct-object verb ───
  {
    id: 101,
    slot: 1,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence uses “phone” correctly?",
    promptEs: "¿Cuál oración usa “phone” correctamente?",
    options: [
      { text: "I phoned the supplier this morning.", correct: true },
      { text: "I phoned to the supplier this morning.", correct: false },
      { text: "I phoned with the supplier this morning.", correct: false },
      { text: "I phoned at the supplier this morning.", correct: false },
    ],
    explanation: "phone someone — direct object, like call. No preposition before the person.",
    explanationEs:
      "phone someone — objeto directo, como call. Sin preposición antes de la persona.",
  },
  {
    id: 102,
    slot: 1,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence uses “help” correctly?",
    promptEs: "¿Cuál oración usa “help” correctamente?",
    options: [
      { text: "I helped my coworker with the report.", correct: true },
      { text: "I helped to my coworker with the report.", correct: false },
      { text: "I helped at my coworker with the report.", correct: false },
      { text: "I helped for my coworker with the report.", correct: false },
    ],
    explanation: "help someone — direct. “Help to someone” copies the Spanish “ayudar a”.",
    explanationEs: "help someone — directo. “Help to someone” copia el “ayudar a” del español.",
  },

  // ─── Slot 2 (Lesson 1, grammar) — verb that needs “to” ───
  {
    id: 201,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence about the team meeting is correct?",
    promptEs: "¿Cuál oración sobre la junta del equipo es correcta?",
    options: [
      { text: "I talked to my team about the new schedule.", correct: true },
      { text: "I talked my team about the new schedule.", correct: false },
      { text: "I talked with to my team about the new schedule.", correct: false },
      { text: "I talked for my team about the new schedule.", correct: false },
    ],
    explanation: "talk to someone — like speak, this verb needs “to” before the person.",
    explanationEs: "talk to someone — como speak, este verbo necesita “to” antes de la persona.",
  },
  {
    id: 202,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence uses “respond” correctly?",
    promptEs: "¿Cuál oración usa “respond” correctamente?",
    options: [
      { text: "She responded to the client within an hour.", correct: true },
      { text: "She responded the client within an hour.", correct: false },
      { text: "She responded at the client within an hour.", correct: false },
      { text: "She responded with to the client within an hour.", correct: false },
    ],
    explanation: "respond to someone — always “to”. (Compare: answer someone — direct.)",
    explanationEs: "respond to someone — siempre “to”. (Compara: answer someone — directo.)",
  },

  // ─── Slot 3 (Lesson 1, translation) — verb that needs “to” ───
  {
    id: 301,
    slot: 3,
    unit: 1,
    category: "translation",
    prompt: 'Translate: "Le respondí al cliente de inmediato."',
    promptEs: 'Traduce: "Le respondí al cliente de inmediato."',
    options: [
      { text: "I replied to the client right away.", correct: true },
      { text: "I replied the client right away.", correct: false },
      { text: "I answered to the client right away.", correct: false },
      { text: "I replied at the client right away.", correct: false },
    ],
    explanation: "reply to someone — always “to”. (answer someone — no “to”.)",
    explanationEs: "reply to someone — siempre “to”. (answer someone — sin “to”.)",
  },
  {
    id: 302,
    slot: 3,
    unit: 1,
    category: "translation",
    prompt: 'Translate: "Hablé con el director ayer."',
    promptEs: 'Traduce: "Hablé con el director ayer."',
    options: [
      { text: "I spoke to the director yesterday.", correct: true },
      { text: "I spoke the director yesterday.", correct: false },
      { text: "I said the director yesterday.", correct: false },
      { text: "I spoke at the director yesterday.", correct: false },
    ],
    explanation: "speak to someone — the “to” is required. Never “spoke the director”.",
    explanationEs: "speak to someone — el “to” es obligatorio. Nunca “spoke the director”.",
  },

  // ─── Slot 4 (Lesson 1, grammar) — direct-object verb ───
  {
    id: 401,
    slot: 4,
    unit: 1,
    category: "grammar",
    prompt: "Choose the correct sentence with “answer”.",
    promptEs: "Elige la oración correcta con “answer”.",
    options: [
      { text: "He answered the customer right away.", correct: true },
      { text: "He answered to the customer right away.", correct: false },
      { text: "He answered at the customer right away.", correct: false },
      { text: "He answered with the customer right away.", correct: false },
    ],
    explanation:
      "answer someone — direct, even though reply needs “to”. Same meaning, different pattern.",
    explanationEs:
      "answer someone — directo, aunque reply necesite “to”. Mismo significado, distinto patrón.",
  },
  {
    id: 402,
    slot: 4,
    unit: 1,
    category: "grammar",
    prompt: "Choose the correct sentence with “support”.",
    promptEs: "Elige la oración correcta con “support”.",
    options: [
      { text: "We supported the client during the launch.", correct: true },
      { text: "We supported to the client during the launch.", correct: false },
      { text: "We supported with the client during the launch.", correct: false },
      { text: "We supported at the client during the launch.", correct: false },
    ],
    explanation:
      "support someone — direct, like call, contact and help. The Spanish “a” disappears.",
    explanationEs:
      "support someone — directo, como call, contact y help. La “a” del español desaparece.",
  },

  // ─── Slot 5 (Lesson 1, grammar) — verb that needs “to” ───
  {
    id: 501,
    slot: 5,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence about the long wait is correct?",
    promptEs: "¿Cuál oración sobre la larga espera es correcta?",
    options: [
      { text: "She apologized to the customer for the wait.", correct: true },
      { text: "She apologized the customer for the wait.", correct: false },
      { text: "She apologized with the customer for the wait.", correct: false },
      { text: "She apologized at the customer for the wait.", correct: false },
    ],
    explanation:
      "apologize to someone (for something). “Apologized with” copies “se disculpó con”.",
    explanationEs:
      "apologize to someone (for something). “Apologized with” copia “se disculpó con”.",
  },
  {
    id: 502,
    slot: 5,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence about the client’s concerns is correct?",
    promptEs: "¿Cuál oración sobre las inquietudes del cliente es correcta?",
    options: [
      { text: "We listened to the client’s concerns.", correct: true },
      { text: "We listened the client’s concerns.", correct: false },
      { text: "We listened at the client’s concerns.", correct: false },
      { text: "We heard to the client’s concerns.", correct: false },
    ],
    explanation: "listen to someone/something — always “to”, even before a thing.",
    explanationEs: "listen to someone/something — siempre “to”, incluso antes de una cosa.",
  },

  // ─── Slot 6 (Lesson 2, grammar) — follower for a topic ───
  {
    id: 601,
    slot: 6,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “I told my boss ___ the problem.” (a topic)",
    promptEs: "Completa: “I told my boss ___ the problem.” (un tema)",
    options: [
      { text: "about", correct: true },
      { text: "to", correct: false },
      { text: "for", correct: false },
      { text: "with", correct: false },
    ],
    explanation: "tell someone about something — you discuss or explain a topic.",
    explanationEs: "tell someone about something — comentas o explicas un tema.",
  },
  {
    id: 602,
    slot: 6,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “I asked my coworker ___ her vacation.” (a topic)",
    promptEs: "Completa: “I asked my coworker ___ her vacation.” (un tema)",
    options: [
      { text: "about", correct: true },
      { text: "for", correct: false },
      { text: "to", correct: false },
      { text: "of to", correct: false },
    ],
    explanation: "ask someone about something — you want information on a topic.",
    explanationEs: "ask someone about something — quieres información sobre un tema.",
  },

  // ─── Slot 7 (Lesson 2, grammar) — follower for an action ───
  {
    id: 701,
    slot: 7,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “I asked my manager ___ review the file.” (an action)",
    promptEs: "Completa: “I asked my manager ___ review the file.” (una acción)",
    options: [
      { text: "to", correct: true },
      { text: "for", correct: false },
      { text: "about", correct: false },
      { text: "for to", correct: false },
    ],
    explanation: "ask someone to do something — you want them to take an action.",
    explanationEs: "ask someone to do something — quieres que realicen una acción.",
  },
  {
    id: 702,
    slot: 7,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “Please remind me ___ call the bank tomorrow.” (an action)",
    promptEs: "Completa: “Please remind me ___ call the bank tomorrow.” (una acción)",
    options: [
      { text: "to", correct: true },
      { text: "about", correct: false },
      { text: "for", correct: false },
      { text: "of", correct: false },
    ],
    explanation:
      "remind someone to do something — an action. “About” is only for a topic (a noun).",
    explanationEs:
      "remind someone to do something — una acción. “About” es solo para un tema (un sustantivo).",
  },

  // ─── Slot 8 (Lesson 2, grammar) — follower for something you want to receive ───
  {
    id: 801,
    slot: 8,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “We asked the client ___ the signed documents.” (you want to receive them)",
    promptEs: "Completa: “We asked the client ___ the signed documents.” (quieres recibirlos)",
    options: [
      { text: "for", correct: true },
      { text: "about", correct: false },
      { text: "to", correct: false },
      { text: "—", correct: false },
    ],
    explanation: "You want to receive something → ask someone FOR something.",
    explanationEs: "Quieres recibir algo → ask someone FOR something.",
  },
  {
    id: 802,
    slot: 8,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “She asked her boss ___ a raise.” (she wants to receive it)",
    promptEs: "Completa: “She asked her boss ___ a raise.” (quiere recibirlo)",
    options: [
      { text: "for", correct: true },
      { text: "about", correct: false },
      { text: "to", correct: false },
      { text: "for to", correct: false },
    ],
    explanation: "ask someone for something — you want to receive it.",
    explanationEs: "ask someone for something — quieres recibirlo.",
  },

  // ─── Slot 9 (Lesson 2, translation) — direct person + thing ───
  {
    id: 901,
    slot: 9,
    unit: 2,
    category: "translation",
    prompt: 'Translate: "Le conté la noticia a mi jefe."',
    promptEs: 'Traduce: "Le conté la noticia a mi jefe."',
    options: [
      { text: "I told my boss the news.", correct: true },
      { text: "I told to my boss the news.", correct: false },
      { text: "I said my boss the news.", correct: false },
      { text: "I said to my boss the news.", correct: false },
    ],
    explanation:
      "tell someone something — direct, no “to”. (And use tell, not say, when you name the person.)",
    explanationEs:
      "tell someone something — directo, sin “to”. (Y usa tell, no say, cuando nombras a la persona.)",
  },
  {
    id: 902,
    slot: 9,
    unit: 2,
    category: "translation",
    prompt: 'Translate: "Le hice una pregunta a mi maestro."',
    promptEs: 'Traduce: "Le hice una pregunta a mi maestro."',
    options: [
      { text: "I asked my teacher a question.", correct: true },
      { text: "I asked to my teacher a question.", correct: false },
      { text: "I made my teacher a question.", correct: false },
      { text: "I asked a question my teacher.", correct: false },
    ],
    explanation:
      "ask someone something — direct, no “to”. And in English you ASK a question, you don’t “make” one.",
    explanationEs:
      "ask someone something — directo, sin “to”. Y en inglés una pregunta se ASK, no se “make”.",
  },

  // ─── Slot 10 (Lesson 2, grammar) — follower for an instruction ───
  {
    id: 1001,
    slot: 10,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “Tell the team ___ start without me.” (an instruction)",
    promptEs: "Completa: “Tell the team ___ start without me.” (una instrucción)",
    options: [
      { text: "to", correct: true },
      { text: "about", correct: false },
      { text: "for", correct: false },
      { text: "—", correct: false },
    ],
    explanation: "tell someone to do something — an instruction needs “to” + verb.",
    explanationEs: "tell someone to do something — una instrucción necesita “to” + verbo.",
  },
  {
    id: 1002,
    slot: 10,
    unit: 2,
    category: "grammar",
    prompt: "Complete: “The doctor told me ___ rest for a week.” (an instruction)",
    promptEs: "Completa: “The doctor told me ___ rest for a week.” (una instrucción)",
    options: [
      { text: "to", correct: true },
      { text: "about", correct: false },
      { text: "for", correct: false },
      { text: "that", correct: false },
    ],
    explanation: "tell someone to do something — an instruction (an action), not “about”.",
    explanationEs: "tell someone to do something — una instrucción (una acción), no “about”.",
  },

  // ─── Slot 11 (Lesson 3, grammar) — flexible verb, person-first order ───
  {
    id: 1101,
    slot: 11,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence with “show” is correct?",
    promptEs: "¿Cuál oración con “show” es correcta?",
    options: [
      { text: "I showed my boss the report.", correct: true },
      { text: "I showed the report my boss.", correct: false },
      { text: "I showed to my boss the report.", correct: false },
      { text: "I showed my boss to the report.", correct: false },
    ],
    explanation:
      "show someone something (person first, no “to”) — or show something TO someone. “The report my boss” doesn’t work.",
    explanationEs:
      "show someone something (persona primero, sin “to”) — o show something TO someone. “The report my boss” no funciona.",
  },
  {
    id: 1102,
    slot: 11,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence with “lend” is correct?",
    promptEs: "¿Cuál oración con “lend” es correcta?",
    options: [
      { text: "She lent her coworker a laptop.", correct: true },
      { text: "She lent a laptop her coworker.", correct: false },
      { text: "She lent to her coworker a laptop.", correct: false },
      { text: "She lent her coworker to a laptop.", correct: false },
    ],
    explanation:
      "lend someone something — or lend something TO someone. If the person comes second, you need “to”.",
    explanationEs:
      "lend someone something — o lend something TO someone. Si la persona va segunda, necesitas “to”.",
  },

  // ─── Slot 12 (Lesson 3, grammar) — one-order verb (thing + to + person) ───
  {
    id: 1201,
    slot: 12,
    unit: 3,
    category: "grammar",
    prompt: "Complete: “Let me ___.”",
    promptEs: "Completa: “Let me ___.”",
    options: [
      { text: "suggest a better option to you", correct: true },
      { text: "suggest you a better option", correct: false },
      { text: "suggest to you a better option", correct: false },
      { text: "you suggest a better option", correct: false },
    ],
    explanation:
      "suggest something to someone — like explain, only one order. Never “suggest you something”.",
    explanationEs:
      "suggest something to someone — como explain, un solo orden. Nunca “suggest you something”.",
  },
  {
    id: 1202,
    slot: 12,
    unit: 3,
    category: "grammar",
    prompt: "Complete: “Could you ___?”",
    promptEs: "Completa: “Could you ___?”",
    options: [
      { text: "describe the problem to me", correct: true },
      { text: "describe me the problem", correct: false },
      { text: "describe to me the problem", correct: false },
      { text: "me describe the problem", correct: false },
    ],
    explanation:
      "describe something to someone — never “describe me”. The Spanish “descríbeme” causes this error.",
    explanationEs:
      "describe something to someone — nunca “describe me”. El “descríbeme” del español causa este error.",
  },

  // ─── Slot 13 (Lesson 3, translation) — one-order verb (thing + to + person) ───
  {
    id: 1301,
    slot: 13,
    unit: 3,
    category: "translation",
    prompt: 'Translate: "Le describí la situación al cliente."',
    promptEs: 'Traduce: "Le describí la situación al cliente."',
    options: [
      { text: "I described the situation to the client.", correct: true },
      { text: "I described the client the situation.", correct: false },
      { text: "I described to the client the situation.", correct: false },
      { text: "I described the client about the situation.", correct: false },
    ],
    explanation:
      "describe something to someone — thing first, then “to” + person. No double-object order.",
    explanationEs:
      "describe something to someone — cosa primero, luego “to” + persona. Sin orden de doble objeto.",
  },
  {
    id: 1302,
    slot: 13,
    unit: 3,
    category: "translation",
    prompt: 'Translate: "Le sugerí una solución a mi equipo."',
    promptEs: 'Traduce: "Le sugerí una solución a mi equipo."',
    options: [
      { text: "I suggested a solution to my team.", correct: true },
      { text: "I suggested my team a solution.", correct: false },
      { text: "I suggested to my team a solution.", correct: false },
      { text: "I suggested my team about a solution.", correct: false },
    ],
    explanation:
      "suggest something to someone — thing first, then “to” + person. Suggest never puts the person first.",
    explanationEs:
      "suggest something to someone — cosa primero, luego “to” + persona. Suggest nunca pone la persona primero.",
  },

  // ─── Slot 14 (Lesson 3, grammar) — flexible verb, thing-first order ───
  {
    id: 1401,
    slot: 14,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence about the contract is correct?",
    promptEs: "¿Cuál oración sobre el contrato es correcta?",
    options: [
      { text: "I gave the contract to the client.", correct: true },
      { text: "I gave to the client the contract.", correct: false },
      { text: "I gave the contract at the client.", correct: false },
      { text: "I gave to the contract the client.", correct: false },
    ],
    explanation:
      "give something to someone — or give someone something. With the thing first, keep “to” next to the person.",
    explanationEs:
      "give something to someone — o give someone something. Con la cosa primero, mantén “to” junto a la persona.",
  },
  {
    id: 1402,
    slot: 14,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence about the job offer is correct?",
    promptEs: "¿Cuál oración sobre la oferta de trabajo es correcta?",
    options: [
      { text: "They offered the job to my colleague.", correct: true },
      { text: "They offered to my colleague the job.", correct: false },
      { text: "They offered the job at my colleague.", correct: false },
      { text: "They offered to the job my colleague.", correct: false },
    ],
    explanation:
      "offer something to someone — or offer someone something. “To” goes right before the person.",
    explanationEs:
      "offer something to someone — o offer someone something. “To” va justo antes de la persona.",
  },

  // ─── Slot 15 (Lesson 3, grammar) — one-order verb (thing + to + person) ───
  {
    id: 1501,
    slot: 15,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence uses “explain” correctly?",
    promptEs: "¿Cuál oración usa “explain” correctamente?",
    options: [
      { text: "He explained the new policy to us.", correct: true },
      { text: "He explained us the new policy.", correct: false },
      { text: "He explained to us the new policy.", correct: false },
      { text: "He us explained the new policy.", correct: false },
    ],
    explanation: "explain something to someone — thing + to + person only. Never “explain us”.",
    explanationEs:
      "explain something to someone — cosa + to + persona únicamente. Nunca “explain us”.",
  },
  {
    id: 1502,
    slot: 15,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence uses “suggest” correctly?",
    promptEs: "¿Cuál oración usa “suggest” correctamente?",
    options: [
      { text: "He suggested a different supplier to us.", correct: true },
      { text: "He suggested us a different supplier.", correct: false },
      { text: "He suggested to us a different supplier.", correct: false },
      { text: "He us suggested a different supplier.", correct: false },
    ],
    explanation: "suggest behaves like explain — thing + to + person only. Never “suggest us”.",
    explanationEs:
      "suggest se comporta como explain — cosa + to + persona únicamente. Nunca “suggest us”.",
  },
];
