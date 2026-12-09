// Question-pool variants for the Verb Patterns Mastery exam.
// Each slot's original question lives in exam-mastery.ts (its id is the slot number);
// these are the extra interchangeable versions. See ExamQuestion in src/data/course/exam.ts.
import type { ExamQuestion } from "../course/exam";

export const masteryExamVariants: ExamQuestion[] = [
  // ─── Slot 1 (Lesson 8, grammar) — stop: pause vs quit ───
  {
    id: 101,
    slot: 1,
    unit: 8,
    category: "grammar",
    prompt: "On the drive to work, you paused in order to buy gas. Which is correct?",
    promptEs: "De camino al trabajo, te detuviste para cargar gasolina. ¿Cuál es correcta?",
    options: [
      { text: "I stopped to buy gas.", correct: true },
      { text: "I stopped buying gas.", correct: false },
      { text: "I stopped buy gas.", correct: false },
      { text: "I stopped for buying gas.", correct: false },
    ],
    explanation: "stop TO DO = pause in order to do it. stop DOING = quit the habit.",
    explanationEs: "stop TO DO = pausar para hacerlo. stop DOING = dejar el hábito.",
  },
  {
    id: 102,
    slot: 1,
    unit: 8,
    category: "grammar",
    prompt:
      "Your phone distracts you in every meeting. You want to quit the habit. Which is correct?",
    promptEs: "Tu celular te distrae en cada junta. Quieres dejar el hábito. ¿Cuál es correcta?",
    options: [
      { text: "I should stop checking my phone.", correct: true },
      { text: "I should stop to check my phone.", correct: false },
      { text: "I should stop check my phone.", correct: false },
      { text: "I should stop of checking my phone.", correct: false },
    ],
    explanation: "stop DOING = end the habit. stop TO DO = pause in order to do it.",
    explanationEs: "stop DOING = terminar el hábito. stop TO DO = pausar para hacerlo.",
  },

  // ─── Slot 2 (Lesson 8, grammar) — remember / forget: the task ───
  {
    id: 201,
    slot: 2,
    unit: 8,
    category: "grammar",
    prompt:
      "The door was unlocked all day — you failed to do the task. Complete: “I forgot ___ the door this morning.”",
    promptEs:
      "La puerta estuvo sin llave todo el día — no hiciste la tarea. Completa: “I forgot ___ the door this morning.”",
    options: [
      { text: "to lock", correct: true },
      { text: "locking", correct: false },
      { text: "lock", correct: false },
      { text: "of locking", correct: false },
    ],
    explanation:
      "forget TO DO = fail to do a task. forget DOING = lose the memory of a past action.",
    explanationEs:
      "forget TO DO = no hacer una tarea. forget DOING = perder el recuerdo de una acción pasada.",
  },
  {
    id: 202,
    slot: 2,
    unit: 8,
    category: "grammar",
    prompt: "It's a task for tomorrow. Complete: “Remember ___ the invoice to the email.”",
    promptEs: "Es una tarea para mañana. Completa: “Remember ___ the invoice to the email.”",
    options: [
      { text: "to attach", correct: true },
      { text: "attaching", correct: false },
      { text: "attach", correct: false },
      { text: "for attaching", correct: false },
    ],
    explanation: "remember TO DO = don't forget a future task.",
    explanationEs: "remember TO DO = no olvidar una tarea futura.",
  },

  // ─── Slot 3 (Lesson 8, grammar) — try: effort vs experiment ───
  {
    id: 301,
    slot: 3,
    unit: 8,
    category: "grammar",
    prompt:
      "You made a real effort, but it was impossible. Complete: “We tried ___ the deadline, but we couldn’t.”",
    promptEs:
      "Hiciste un esfuerzo real, pero fue imposible. Completa: “We tried ___ the deadline, but we couldn’t.”",
    options: [
      { text: "to meet", correct: true },
      { text: "meeting", correct: false },
      { text: "meet", correct: false },
      { text: "for meeting", correct: false },
    ],
    explanation: "try TO DO = make an effort (often without success). try DOING = test a method.",
    explanationEs:
      "try TO DO = hacer un esfuerzo (a menudo sin éxito). try DOING = probar un método.",
  },
  {
    id: 302,
    slot: 3,
    unit: 8,
    category: "grammar",
    prompt:
      "You're proposing a fix to test. Complete: “If the page won't load, try ___ your browser cache.”",
    promptEs:
      "Propones una solución para probar. Completa: “If the page won't load, try ___ your browser cache.”",
    options: [
      { text: "clearing", correct: true },
      { text: "to clear", correct: false },
      { text: "clear", correct: false },
      { text: "for clearing", correct: false },
    ],
    explanation: "try DOING = experiment with a method to see if it works.",
    explanationEs: "try DOING = experimentar con un método para ver si funciona.",
  },

  // ─── Slot 4 (Lesson 8, grammar) — regret: bad news vs sorry about the past ───
  {
    id: 401,
    slot: 4,
    unit: 8,
    category: "grammar",
    prompt: "Formal announcement. Complete: “We regret ___ that the position has been filled.”",
    promptEs: "Anuncio formal. Completa: “We regret ___ that the position has been filled.”",
    options: [
      { text: "to announce", correct: true },
      { text: "announcing", correct: false },
      { text: "announce", correct: false },
      { text: "of announcing", correct: false },
    ],
    explanation:
      "regret TO DO = formal phrase for giving bad news now (to inform, to announce, to say).",
    explanationEs:
      "regret TO DO = frase formal para dar malas noticias ahora (to inform, to announce, to say).",
  },
  {
    id: 402,
    slot: 4,
    unit: 8,
    category: "grammar",
    prompt:
      "You're sorry about a past decision. Complete: “I regret ___ that offer — it was a mistake.”",
    promptEs:
      "Te arrepientes de una decisión pasada. Completa: “I regret ___ that offer — it was a mistake.”",
    options: [
      { text: "accepting", correct: true },
      { text: "to accept", correct: false },
      { text: "accept", correct: false },
      { text: "of accepting", correct: false },
    ],
    explanation: "regret DOING = be sorry about something you did in the past.",
    explanationEs: "regret DOING = arrepentirte de algo que hiciste en el pasado.",
  },

  // ─── Slot 5 (Lesson 8, translation) — meaning-changer with -ing (past) ───
  {
    id: 501,
    slot: 5,
    unit: 8,
    category: "translation",
    prompt: 'Translate: "Nunca olvidaré cuando conocí a mi mentor."',
    promptEs: 'Traduce: "Nunca olvidaré cuando conocí a mi mentor."',
    options: [
      { text: "I'll never forget meeting my mentor.", correct: true },
      { text: "I'll never forget to meet my mentor.", correct: false },
      { text: "I'll never forget meet my mentor.", correct: false },
      { text: "I'll never forget of meeting my mentor.", correct: false },
    ],
    explanation: "forget DOING = a memorable past event. (forget TO DO = fail to do a task.)",
    explanationEs:
      "forget DOING = un evento pasado memorable. (forget TO DO = no hacer una tarea.)",
  },
  {
    id: 502,
    slot: 5,
    unit: 8,
    category: "translation",
    prompt: 'Translate: "Me arrepiento de no haber estudiado más."',
    promptEs: 'Traduce: "Me arrepiento de no haber estudiado más."',
    options: [
      { text: "I regret not studying more.", correct: true },
      { text: "I regret to not study more.", correct: false },
      { text: "I regret not study more.", correct: false },
      { text: "I regret of not studying more.", correct: false },
    ],
    explanation:
      "regret DOING (or NOT DOING) = sorry about the past. regret TO DO is only for bad news.",
    explanationEs:
      "regret DOING (o NOT DOING) = arrepentirte del pasado. regret TO DO es solo para malas noticias.",
  },

  // ─── Slot 6 (Lesson 8, grammar) — go on: continue vs move to something new ───
  {
    id: 601,
    slot: 6,
    unit: 8,
    category: "grammar",
    prompt: "He didn't stop. Complete: “The CEO went ___ for another twenty minutes.”",
    promptEs: "No se detuvo. Completa: “The CEO went ___ for another twenty minutes.”",
    options: [
      { text: "on talking", correct: true },
      { text: "on to talk", correct: false },
      { text: "on to talking", correct: false },
      { text: "on talk", correct: false },
    ],
    explanation: "go on DOING = continue the same action. go on TO DO = move to a new one.",
    explanationEs: "go on DOING = continuar la misma acción. go on TO DO = pasar a una nueva.",
  },
  {
    id: 602,
    slot: 6,
    unit: 8,
    category: "grammar",
    prompt:
      "Her career moved to a new stage. Complete: “After five years in sales, she went ___ the company.”",
    promptEs:
      "Su carrera pasó a una nueva etapa. Completa: “After five years in sales, she went ___ the company.”",
    options: [
      { text: "on to lead", correct: true },
      { text: "on leading", correct: false },
      { text: "on to leading", correct: false },
      { text: "on lead", correct: false },
    ],
    explanation:
      "go on TO DO = move to a new action or stage. go on DOING = continue the same one.",
    explanationEs:
      "go on TO DO = pasar a una acción o etapa nueva. go on DOING = continuar la misma.",
  },

  // ─── Slot 7 (Lesson 9, grammar) — tell + person ───
  {
    id: 701,
    slot: 7,
    unit: 9,
    category: "grammar",
    prompt: "Choose the correct sentence with “tell”.",
    promptEs: "Elige la oración correcta con “tell”.",
    options: [
      { text: "She told the team that the project was approved.", correct: true },
      { text: "She said the team that the project was approved.", correct: false },
      { text: "She told that the project was approved.", correct: false },
      { text: "She told to the team that the project was approved.", correct: false },
    ],
    explanation: "TELL takes the person directly (told the team). SAY never takes a person.",
    explanationEs: "TELL lleva la persona directa (told the team). SAY nunca lleva persona.",
  },
  {
    id: 702,
    slot: 7,
    unit: 9,
    category: "grammar",
    prompt: "Which sentence about the client's feedback is correct?",
    promptEs: "¿Cuál oración sobre los comentarios del cliente es correcta?",
    options: [
      { text: "The client told me that the price was too high.", correct: true },
      { text: "The client said me that the price was too high.", correct: false },
      { text: "The client told that the price was too high.", correct: false },
      { text: "The client told to me that the price was too high.", correct: false },
    ],
    explanation: "TELL + person + that… “Said me” and “told to me” both copy “me dijo”.",
    explanationEs: "TELL + persona + that… “Said me” y “told to me” copian “me dijo”.",
  },

  // ─── Slot 8 (Lesson 9, grammar) — say with no listener ───
  {
    id: 801,
    slot: 8,
    unit: 9,
    category: "grammar",
    prompt: "Complete: “The manager ___ that the results were excellent.”",
    promptEs: "Completa: “The manager ___ that the results were excellent.”",
    options: [
      { text: "said", correct: true },
      { text: "told", correct: false },
      { text: "said us", correct: false },
      { text: "told to us", correct: false },
    ],
    explanation: "No listener named → SAY that… TELL would need a person.",
    explanationEs: "Sin oyente nombrado → SAY that… TELL necesitaría persona.",
  },
  {
    id: 802,
    slot: 8,
    unit: 9,
    category: "grammar",
    prompt: "Complete: “Everyone ___ that the training was useful.”",
    promptEs: "Completa: “Everyone ___ that the training was useful.”",
    options: [
      { text: "said", correct: true },
      { text: "told", correct: false },
      { text: "said me", correct: false },
      { text: "told to me", correct: false },
    ],
    explanation: "SAY that… needs no person. TELL always needs one (told me that…).",
    explanationEs: "SAY that… no necesita persona. TELL siempre la necesita (told me that…).",
  },

  // ─── Slot 9 (Lesson 9, grammar) — the suggest trap ───
  {
    id: 901,
    slot: 9,
    unit: 9,
    category: "grammar",
    prompt: "Which sentence about the launch is correct?",
    promptEs: "¿Cuál oración sobre el lanzamiento es correcta?",
    options: [
      { text: "My colleague suggested that we postpone the launch.", correct: true },
      { text: "My colleague suggested us to postpone the launch.", correct: false },
      { text: "My colleague suggested us postponing the launch.", correct: false },
      { text: "My colleague suggested to us to postpone the launch.", correct: false },
    ],
    explanation: "suggest that sb do — or suggest DOING. Never “suggest sb to do”.",
    explanationEs: "suggest that sb do — o suggest DOING. Nunca “suggest sb to do”.",
  },
  {
    id: 902,
    slot: 9,
    unit: 9,
    category: "grammar",
    prompt: "Choose the correct sentence with “suggest”.",
    promptEs: "Elige la oración correcta con “suggest”.",
    options: [
      { text: "He suggested meeting on Monday.", correct: true },
      { text: "He suggested to meet on Monday.", correct: false },
      { text: "He suggested us to meet on Monday.", correct: false },
      { text: "He suggested us meeting on Monday.", correct: false },
    ],
    explanation: "suggest DOING — or suggest that sb do. Never “suggest to do” or “suggest us”.",
    explanationEs: "suggest DOING — o suggest that sb do. Nunca “suggest to do” ni “suggest us”.",
  },

  // ─── Slot 10 (Lesson 9, grammar) — recommend + -ing ───
  {
    id: 1001,
    slot: 10,
    unit: 9,
    category: "grammar",
    prompt: "Complete: “We recommend ___ your password every three months.”",
    promptEs: "Completa: “We recommend ___ your password every three months.”",
    options: [
      { text: "changing", correct: true },
      { text: "to change", correct: false },
      { text: "change", correct: false },
      { text: "that changing", correct: false },
    ],
    explanation: "recommend DOING — never “recommend to change”.",
    explanationEs: "recommend DOING — nunca “recommend to change”.",
  },
  {
    id: 1002,
    slot: 10,
    unit: 9,
    category: "grammar",
    prompt: "Complete: “Our consultant recommended ___ the launch until spring.”",
    promptEs: "Completa: “Our consultant recommended ___ the launch until spring.”",
    options: [
      { text: "delaying", correct: true },
      { text: "to delay", correct: false },
      { text: "delay", correct: false },
      { text: "that delaying", correct: false },
    ],
    explanation: "recommend DOING — same trap as suggest.",
    explanationEs: "recommend DOING — misma trampa que suggest.",
  },

  // ─── Slot 11 (Lesson 9, translation) — reporting verb + to do ───
  {
    id: 1101,
    slot: 11,
    unit: 9,
    category: "translation",
    prompt: 'Translate: "Me advirtió que revisara bien los números."',
    promptEs: 'Traduce: "Me advirtió que revisara bien los números."',
    options: [
      { text: "She warned me to double-check the numbers.", correct: true },
      { text: "She warned me double-checking the numbers.", correct: false },
      { text: "She warned me double-check the numbers.", correct: false },
      { text: "She said me to double-check the numbers.", correct: false },
    ],
    explanation: "warn someone TO DO something.",
    explanationEs: "warn someone TO DO something.",
  },
  {
    id: 1102,
    slot: 11,
    unit: 9,
    category: "translation",
    prompt: 'Translate: "El proveedor prometió enviar las muestras esta semana."',
    promptEs: 'Traduce: "El proveedor prometió enviar las muestras esta semana."',
    options: [
      { text: "The supplier promised to send the samples this week.", correct: true },
      { text: "The supplier promised sending the samples this week.", correct: false },
      { text: "The supplier promised send the samples this week.", correct: false },
      { text: "The supplier promised for sending the samples this week.", correct: false },
    ],
    explanation: "promise TO DO something — no person needed.",
    explanationEs: "promise TO DO something — no necesita persona.",
  },

  // ─── Slot 12 (Lesson 9, grammar) — which reporting verb takes to-do? ───
  {
    id: 1201,
    slot: 12,
    unit: 9,
    category: "grammar",
    prompt: "Complete: “After a long call, they ___ to extend the deadline.”",
    promptEs: "Completa: “After a long call, they ___ to extend the deadline.”",
    options: [
      { text: "agreed", correct: true },
      { text: "suggested", correct: false },
      { text: "recommended", correct: false },
      { text: "told", correct: false },
    ],
    explanation: "agree TO DO. (suggest/recommend take -ing; tell needs a person.)",
    explanationEs: "agree TO DO. (suggest/recommend toman -ing; tell necesita persona.)",
  },
  {
    id: 1202,
    slot: 12,
    unit: 9,
    category: "grammar",
    prompt: "Complete: “He ___ to sign the contract without changes.”",
    promptEs: "Completa: “He ___ to sign the contract without changes.”",
    options: [
      { text: "refused", correct: true },
      { text: "suggested", correct: false },
      { text: "recommended", correct: false },
      { text: "avoided", correct: false },
    ],
    explanation: "refuse TO DO. (suggest/recommend/avoid take -ing, not to-do.)",
    explanationEs: "refuse TO DO. (suggest/recommend/avoid toman -ing, no to-do.)",
  },

  // ─── Slot 13 (Lesson 10, grammar) — diagnosis: direct object ───
  {
    id: 1301,
    slot: 13,
    unit: 10,
    category: "grammar",
    prompt: "Which sentence about confirming the price is correct?",
    promptEs: "¿Cuál oración sobre confirmar el precio es correcta?",
    options: [
      { text: "I contacted the supplier to confirm the price.", correct: true },
      { text: "I contacted to the supplier to confirm the price.", correct: false },
      { text: "I contacted with the supplier to confirm the price.", correct: false },
      { text: "I contacted at the supplier to confirm the price.", correct: false },
    ],
    explanation: "contact someone — direct object, no preposition before the person.",
    explanationEs: "contact someone — objeto directo, sin preposición antes de la persona.",
  },
  {
    id: 1302,
    slot: 13,
    unit: 10,
    category: "grammar",
    prompt: "Which sentence about the customer's question is correct?",
    promptEs: "¿Cuál oración sobre la pregunta del cliente es correcta?",
    options: [
      { text: "She answered the customer within an hour.", correct: true },
      { text: "She answered to the customer within an hour.", correct: false },
      { text: "She answered at the customer within an hour.", correct: false },
      { text: "She answered with the customer within an hour.", correct: false },
    ],
    explanation: "answer someone — direct, even though reply and respond need “to”.",
    explanationEs: "answer someone — directo, aunque reply y respond necesiten “to”.",
  },

  // ─── Slot 14 (Lesson 10, grammar) — diagnosis: thing + to + person ───
  {
    id: 1401,
    slot: 14,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “Could you describe the issue ___?”",
    promptEs: "Completa: “Could you describe the issue ___?”",
    options: [
      { text: "to me", correct: true },
      { text: "me", correct: false },
      { text: "at me", correct: false },
      { text: "on me", correct: false },
    ],
    explanation: "describe STH TO SB — never “describe me”.",
    explanationEs: "describe STH TO SB — nunca “describe me”.",
  },
  {
    id: 1402,
    slot: 14,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “I’ll explain the new process ___ before Monday.”",
    promptEs: "Completa: “I’ll explain the new process ___ before Monday.”",
    options: [
      { text: "to them", correct: true },
      { text: "them", correct: false },
      { text: "at them", correct: false },
      { text: "on them", correct: false },
    ],
    explanation: "explain STH TO SB — the person always comes after “to”.",
    explanationEs: "explain STH TO SB — la persona siempre va después de “to”.",
  },

  // ─── Slot 15 (Lesson 10, grammar) — diagnosis: causative, no “to” ───
  {
    id: 1501,
    slot: 15,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “The director let the team ___ from home on Fridays.”",
    promptEs: "Completa: “The director let the team ___ from home on Fridays.”",
    options: [
      { text: "work", correct: true },
      { text: "to work", correct: false },
      { text: "working", correct: false },
      { text: "for working", correct: false },
    ],
    explanation: "let someone DO — no “to” (causative).",
    explanationEs: "let someone DO — sin “to” (causativo).",
  },
  {
    id: 1502,
    slot: 15,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “The auditor made us ___ every receipt.”",
    promptEs: "Completa: “The auditor made us ___ every receipt.”",
    options: [
      { text: "show", correct: true },
      { text: "to show", correct: false },
      { text: "showing", correct: false },
      { text: "for showing", correct: false },
    ],
    explanation: "make someone DO — no “to” (causative).",
    explanationEs: "make someone DO — sin “to” (causativo).",
  },

  // ─── Slot 16 (Lesson 10, grammar) — diagnosis: someone + preposition ───
  {
    id: 1601,
    slot: 16,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “The outage prevented the team ___ accessing the files.”",
    promptEs: "Completa: “The outage prevented the team ___ accessing the files.”",
    options: [
      { text: "from", correct: true },
      { text: "to", correct: false },
      { text: "of", correct: false },
      { text: "about", correct: false },
    ],
    explanation: "prevent someone FROM doing something.",
    explanationEs: "prevent someone FROM doing something.",
  },
  {
    id: 1602,
    slot: 16,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “The client blamed our team ___ the delay.”",
    promptEs: "Completa: “The client blamed our team ___ the delay.”",
    options: [
      { text: "for", correct: true },
      { text: "of", correct: false },
      { text: "about", correct: false },
      { text: "to", correct: false },
    ],
    explanation: "blame someone FOR something.",
    explanationEs: "blame someone FOR something.",
  },

  // ─── Slot 17 (Lesson 10, translation) — diagnosis: verb + -ing ───
  {
    id: 1701,
    slot: 17,
    unit: 10,
    category: "translation",
    prompt: 'Translate: "Evito hablar de política en el trabajo."',
    promptEs: 'Traduce: "Evito hablar de política en el trabajo."',
    options: [
      { text: "I avoid talking about politics at work.", correct: true },
      { text: "I avoid to talk about politics at work.", correct: false },
      { text: "I avoid talk about politics at work.", correct: false },
      { text: "I avoid for talking about politics at work.", correct: false },
    ],
    explanation: "avoid DOING — never “avoid to talk”.",
    explanationEs: "avoid DOING — nunca “avoid to talk”.",
  },
  {
    id: 1702,
    slot: 17,
    unit: 10,
    category: "translation",
    prompt: 'Translate: "Estamos considerando contratar a otro diseñador."',
    promptEs: 'Traduce: "Estamos considerando contratar a otro diseñador."',
    options: [
      { text: "We are considering hiring another designer.", correct: true },
      { text: "We are considering to hire another designer.", correct: false },
      { text: "We are considering hire another designer.", correct: false },
      { text: "We are considering for hiring another designer.", correct: false },
    ],
    explanation: "consider DOING — the Spanish infinitive becomes -ing.",
    explanationEs: "consider DOING — el infinitivo del español se vuelve -ing.",
  },

  // ─── Slot 18 (Lesson 10, grammar) — diagnosis: verb + preposition ───
  {
    id: 1801,
    slot: 18,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “We need to focus ___ the most profitable accounts.”",
    promptEs: "Completa: “We need to focus ___ the most profitable accounts.”",
    options: [
      { text: "on", correct: true },
      { text: "in", correct: false },
      { text: "at", correct: false },
      { text: "of", correct: false },
    ],
    explanation: "focus ON — never “focus in”.",
    explanationEs: "focus ON — nunca “focus in”.",
  },
  {
    id: 1802,
    slot: 18,
    unit: 10,
    category: "grammar",
    prompt: "Complete: “Our team will deal ___ the backlog this week.”",
    promptEs: "Completa: “Our team will deal ___ the backlog this week.”",
    options: [
      { text: "with", correct: true },
      { text: "about", correct: false },
      { text: "of", correct: false },
      { text: "on", correct: false },
    ],
    explanation: "deal WITH a problem or task — never “deal about”.",
    explanationEs: "deal WITH un problema o tarea — nunca “deal about”.",
  },

  // ─── Slot 19 (Lesson 10, translation) — diagnosis: someone + preposition + something ───
  {
    id: 1901,
    slot: 19,
    unit: 10,
    category: "translation",
    prompt: 'Translate: "Presenté al nuevo empleado con el equipo."',
    promptEs: 'Traduce: "Presenté al nuevo empleado con el equipo."',
    options: [
      { text: "I introduced the new employee to the team.", correct: true },
      { text: "I introduced the new employee with the team.", correct: false },
      { text: "I introduced the new employee the team.", correct: false },
      { text: "I introduced the new employee at the team.", correct: false },
    ],
    explanation: "introduce someone TO someone — the Spanish “con” becomes “to”.",
    explanationEs: "introduce someone TO someone — el “con” del español se vuelve “to”.",
  },
  {
    id: 1902,
    slot: 19,
    unit: 10,
    category: "translation",
    prompt: 'Translate: "Le agradecí a mi colega la ayuda."',
    promptEs: 'Traduce: "Le agradecí a mi colega la ayuda."',
    options: [
      { text: "I thanked my colleague for the help.", correct: true },
      { text: "I thanked to my colleague for the help.", correct: false },
      { text: "I thanked my colleague the help.", correct: false },
      { text: "I thanked my colleague of the help.", correct: false },
    ],
    explanation: "thank someone FOR something — the person is direct, the reason takes FOR.",
    explanationEs: "thank someone FOR something — la persona va directa, el motivo lleva FOR.",
  },

  // ─── Slot 20 (Lesson 10, grammar) — diagnosis: verb + someone + to do ───
  {
    id: 2001,
    slot: 20,
    unit: 10,
    category: "grammar",
    prompt: "Choose the correct sentence with “ask”.",
    promptEs: "Elige la oración correcta con “ask”.",
    options: [
      { text: "I asked my assistant to book the flights.", correct: true },
      { text: "I asked to my assistant to book the flights.", correct: false },
      { text: "I asked my assistant book the flights.", correct: false },
      { text: "I asked my assistant for book the flights.", correct: false },
    ],
    explanation: "ask someone TO DO — the person is direct, then “to” + verb.",
    explanationEs: "ask someone TO DO — la persona va directa, luego “to” + verbo.",
  },
  {
    id: 2002,
    slot: 20,
    unit: 10,
    category: "grammar",
    prompt: "Choose the correct sentence with “remind”.",
    promptEs: "Elige la oración correcta con “remind”.",
    options: [
      { text: "My manager reminded me to update the report.", correct: true },
      { text: "My manager reminded me update the report.", correct: false },
      { text: "My manager reminded me about update the report.", correct: false },
      { text: "My manager reminded to me to update the report.", correct: false },
    ],
    explanation: "remind someone TO DO. “About” is only for a topic (a noun), never before a verb.",
    explanationEs:
      "remind someone TO DO. “About” es solo para un tema (un sustantivo), nunca antes de un verbo.",
  },
];
