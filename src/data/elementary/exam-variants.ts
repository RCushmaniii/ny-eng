// Question-pool variants for the Tell Your Story (Elementary) final exam.
// Each slot's original question lives in exam.ts (its id is the slot number);
// these are the extra interchangeable versions. See ExamQuestion in src/data/course/exam.ts.
import type { ExamQuestion } from "../course/exam";

export const examVariants: ExamQuestion[] = [
  // ─── Slot 1 (Unit 1, grammar) ───
  {
    id: 101,
    slot: 1,
    unit: 1,
    category: "grammar",
    prompt: "Choose the correct past simple form of 'to study':",
    promptEs: "Elige la forma correcta del pasado simple de 'to study':",
    options: [
      { text: "She studied English last night.", correct: true },
      { text: "She studyed English last night.", correct: false },
      { text: "She study English last night.", correct: false },
      { text: "She was study English last night.", correct: false },
    ],
    explanation:
      "Regular verbs add -ed for the past simple. A verb that ends in consonant + y changes y to i: study → studied. Never 'was study'.",
    explanationEs:
      "Los verbos regulares agregan -ed para el pasado simple. Un verbo que termina en consonante + y cambia la y por i: study → studied. Nunca 'was study'.",
  },
  {
    id: 102,
    slot: 1,
    unit: 1,
    category: "grammar",
    prompt: "Choose the correct past simple form of 'to visit':",
    promptEs: "Elige la forma correcta del pasado simple de 'to visit':",
    options: [
      { text: "We visited the museum last week.", correct: true },
      { text: "We visitted the museum last week.", correct: false },
      { text: "We visit the museum last week.", correct: false },
      { text: "We were visit the museum last week.", correct: false },
    ],
    explanation:
      "Regular verbs add -ed: visit → visited. The same form works for ALL persons, and you never add 'was/were' before it.",
    explanationEs:
      "Los verbos regulares agregan -ed: visit → visited. La misma forma sirve para TODAS las personas, y nunca agregas 'was/were' antes.",
  },

  // ─── Slot 2 (Unit 1, vocabulary) ───
  {
    id: 201,
    slot: 2,
    unit: 1,
    category: "vocabulary",
    prompt: "In which sentence does -ed add an extra /ɪd/ syllable?",
    promptEs: "¿En qué oración la terminación -ed agrega una sílaba extra /ɪd/?",
    options: [
      { text: "We visited my grandmother.", correct: true },
      { text: "We walked to the park.", correct: false },
      { text: "We stayed at home.", correct: false },
      { text: "We cooked dinner together.", correct: false },
    ],
    explanation:
      "'Visit' ends in -t, so -ed is a separate /ɪd/ syllable: 'visit-ed'. 'Walked' and 'cooked' end in /t/; 'stayed' ends in /d/. No extra syllable.",
    explanationEs:
      "'Visit' termina en -t, así que -ed es una sílaba aparte /ɪd/: 'visit-ed'. 'Walked' y 'cooked' terminan en /t/; 'stayed' termina en /d/. Sin sílaba extra.",
  },
  {
    id: 202,
    slot: 2,
    unit: 1,
    category: "vocabulary",
    prompt: "Which past verb is pronounced with an extra /ɪd/ syllable?",
    promptEs: "¿Qué verbo en pasado se pronuncia con una sílaba extra /ɪd/?",
    options: [
      { text: "She started a new job.", correct: true },
      { text: "She finished the report.", correct: false },
      { text: "She opened the window.", correct: false },
      { text: "She cleaned the kitchen.", correct: false },
    ],
    explanation:
      "'Start' ends in -t, so it becomes 'start-ed' with an extra syllable. 'Finished' sounds like /t/; 'opened' and 'cleaned' sound like /d/.",
    explanationEs:
      "'Start' termina en -t, así que se convierte en 'start-ed' con una sílaba extra. 'Finished' suena como /t/; 'opened' y 'cleaned' suenan como /d/.",
  },

  // ─── Slot 3 (Unit 2, grammar) ───
  {
    id: 301,
    slot: 3,
    unit: 2,
    category: "grammar",
    prompt: "Choose the correct irregular past form:",
    promptEs: "Elige la forma irregular correcta en pasado:",
    options: [
      { text: "He saw the report yesterday.", correct: true },
      { text: "He seed the report yesterday.", correct: false },
      { text: "He seen the report yesterday.", correct: false },
      { text: "He was see the report yesterday.", correct: false },
    ],
    explanation:
      "'See' is irregular: see → saw. There is no '-ed' form, and 'seen' is not the past simple.",
    explanationEs:
      "'See' es irregular: see → saw. No hay forma '-ed', y 'seen' no es el pasado simple.",
  },
  {
    id: 302,
    slot: 3,
    unit: 2,
    category: "grammar",
    prompt: "Which sentence uses the irregular past correctly?",
    promptEs: "¿Qué oración usa correctamente el pasado irregular?",
    options: [
      { text: "I took the bus this morning.", correct: true },
      { text: "I taked the bus this morning.", correct: false },
      { text: "I tooked the bus this morning.", correct: false },
      { text: "I was take the bus this morning.", correct: false },
    ],
    explanation:
      "'Take' is irregular: take → took. Don't add -ed to an irregular verb, not even to 'took'.",
    explanationEs:
      "'Take' es irregular: take → took. No agregues -ed a un verbo irregular, ni siquiera a 'took'.",
  },

  // ─── Slot 4 (Unit 2, grammar) ───
  {
    id: 401,
    slot: 4,
    unit: 2,
    category: "grammar",
    prompt: "Which past simple question is correct?",
    promptEs: "¿Qué pregunta en pasado simple es correcta?",
    options: [
      { text: "What did you do yesterday?", correct: true },
      { text: "What did you did yesterday?", correct: false },
      { text: "What you did yesterday?", correct: false },
      { text: "What you do yesterday?", correct: false },
    ],
    explanation: "Use 'did' as the helper, then the BASE verb: 'did you DO' (NOT 'did you did').",
    explanationEs:
      "Usa 'did' como ayudante, y luego el verbo BASE: 'did you DO' (NO 'did you did').",
  },
  {
    id: 402,
    slot: 4,
    unit: 2,
    category: "grammar",
    prompt: "Choose the correctly formed question in the past:",
    promptEs: "Elige la pregunta en pasado bien formada:",
    options: [
      { text: "Did she see the email?", correct: true },
      { text: "Did she saw the email?", correct: false },
      { text: "Did she sees the email?", correct: false },
      { text: "Saw she the email?", correct: false },
    ],
    explanation:
      "Yes/no questions in the past: Did + subject + BASE verb. 'Did she SEE' — 'did' already shows the past.",
    explanationEs:
      "Preguntas de sí/no en pasado: Did + sujeto + verbo BASE. 'Did she SEE' — 'did' ya marca el pasado.",
  },

  // ─── Slot 5 (Unit 3, vocabulary) ───
  {
    id: 501,
    slot: 5,
    unit: 3,
    category: "vocabulary",
    prompt: "Which sequencing connector marks the LAST event in a story?",
    promptEs: "¿Qué conector de secuencia marca el ÚLTIMO evento de una historia?",
    options: [
      { text: "Finally", correct: true },
      { text: "First", correct: false },
      { text: "Then", correct: false },
      { text: "After that", correct: false },
    ],
    explanation:
      "'Finally' closes a sequence: First → Then / After that → Finally. 'First' opens it; 'Then' and 'After that' are in the middle.",
    explanationEs:
      "'Finally' cierra una secuencia: First → Then / After that → Finally. 'First' la abre; 'Then' y 'After that' van en medio.",
  },
  {
    id: 502,
    slot: 5,
    unit: 3,
    category: "vocabulary",
    prompt:
      'Which connector fits the MIDDLE event? "First, I made coffee. ___ I checked my email. Finally, I went to bed."',
    promptEs:
      '¿Qué conector va en el evento de EN MEDIO? "First, I made coffee. ___ I checked my email. Finally, I went to bed."',
    options: [
      { text: "Then", correct: true },
      { text: "First", correct: false },
      { text: "Finally", correct: false },
      { text: "In the end", correct: false },
    ],
    explanation:
      "'Then' connects the middle events of a story. 'First' opens the sequence; 'Finally' and 'In the end' close it.",
    explanationEs:
      "'Then' conecta los eventos de en medio de una historia. 'First' abre la secuencia; 'Finally' e 'In the end' la cierran.",
  },

  // ─── Slot 6 (Unit 3, translation) ───
  {
    id: 601,
    slot: 6,
    unit: 3,
    category: "translation",
    prompt: 'How do you say "hace una hora" in English?',
    promptEs: 'Traduce: "hace una hora"',
    options: [
      { text: "an hour ago", correct: true },
      { text: "ago an hour", correct: false },
      { text: "a hour ago", correct: false },
      { text: "since one hour", correct: false },
    ],
    explanation:
      "'Ago' goes AFTER the time period: 'an hour ago'. Use 'an' because 'hour' starts with a vowel sound (the h is silent).",
    explanationEs:
      "'Ago' va DESPUÉS del período de tiempo: 'an hour ago'. Se usa 'an' porque 'hour' empieza con sonido de vocal (la h es muda).",
  },
  {
    id: 602,
    slot: 6,
    unit: 3,
    category: "translation",
    prompt: 'How do you say "el fin de semana pasado" in English?',
    promptEs: 'Traduce: "el fin de semana pasado"',
    options: [
      { text: "last weekend", correct: true },
      { text: "the weekend passed", correct: false },
      { text: "the weekend last", correct: false },
      { text: "weekend ago", correct: false },
    ],
    explanation:
      "'Last' goes BEFORE the time word, with no 'the': 'last weekend', 'last week', 'last year'.",
    explanationEs:
      "'Last' va ANTES de la palabra de tiempo, sin 'the': 'last weekend', 'last week', 'last year'.",
  },

  // ─── Slot 7 (Unit 4, grammar) ───
  {
    id: 701,
    slot: 7,
    unit: 4,
    category: "grammar",
    prompt: "Choose the right future for a plan you decided last week:",
    promptEs: "Elige el futuro correcto para un plan que decidiste la semana pasada:",
    options: [
      {
        text: "We're going to meet at the office tomorrow. We scheduled it last week.",
        correct: true,
      },
      { text: "We will meet at the office tomorrow. We scheduled it last week.", correct: false },
      { text: "We will going to meet at the office tomorrow. We scheduled it last week.", correct: false },
      { text: "We going to meet at the office tomorrow.", correct: false },
    ],
    explanation:
      "Use 'going to' for plans you ALREADY decided. The meeting was scheduled last week = pre-existing plan. 'Will' is for decisions made in the moment.",
    explanationEs:
      "Usa 'going to' para planes que YA decidiste. La junta se programó la semana pasada = plan preexistente. 'Will' es para decisiones del momento.",
  },
  {
    id: 702,
    slot: 7,
    unit: 4,
    category: "grammar",
    prompt: "Which future fits a trip that is already booked?",
    promptEs: "¿Qué futuro corresponde a un viaje que ya está reservado?",
    options: [
      {
        text: "She's going to travel to Mexico next month. She already booked the hotel.",
        correct: true,
      },
      {
        text: "She will travel to Mexico next month. She already booked the hotel.",
        correct: false,
      },
      { text: "She will going to travel to Mexico next month. She already booked the hotel.", correct: false },
      { text: "She going to travel to Mexico next month.", correct: false },
    ],
    explanation:
      "The hotel is already booked, so the trip is a plan decided BEFORE now: use 'going to'. 'Will' is for decisions made at the moment of speaking.",
    explanationEs:
      "El hotel ya está reservado, así que el viaje es un plan decidido ANTES: usa 'going to'. 'Will' es para decisiones del momento de hablar.",
  },

  // ─── Slot 8 (Unit 4, grammar) ───
  {
    id: 801,
    slot: 8,
    unit: 4,
    category: "grammar",
    prompt: "Choose the decision made at the moment of speaking (use 'will'):",
    promptEs: "Elige la decisión tomada en el momento de hablar (usa 'will'):",
    options: [
      { text: "The phone is ringing. I'll answer it.", correct: true },
      { text: "The phone is ringing. I'm going to answer it.", correct: false },
      { text: "The phone is ringing. I answer it.", correct: false },
      { text: "The phone is ringing. I going to answer it.", correct: false },
    ],
    explanation:
      "'I'll answer it' = a decision made RIGHT NOW, because you hear the phone. You didn't plan it before.",
    explanationEs:
      "'I'll answer it' = una decisión tomada AHORA MISMO, porque escuchas el teléfono. No lo planeaste antes.",
  },
  {
    id: 802,
    slot: 8,
    unit: 4,
    category: "grammar",
    prompt: "Choose the spontaneous offer (use 'will'):",
    promptEs: "Elige el ofrecimiento espontáneo (usa 'will'):",
    options: [
      { text: "You look confused. I'll help you with the report.", correct: true },
      { text: "You look confused. I'm going to help you with the report.", correct: false },
      { text: "You look confused. I help you with the report.", correct: false },
      { text: "You look confused. I going to help you.", correct: false },
    ],
    explanation:
      "'I'll help you' = an offer you decide on the spot, after seeing the person is confused. 'I'm going to' would mean you planned it earlier.",
    explanationEs:
      "'I'll help you' = un ofrecimiento que decides en el momento, al ver que la persona está confundida. 'I'm going to' significaría que lo planeaste antes.",
  },

  // ─── Slot 9 (Unit 5, grammar) ───
  {
    id: 901,
    slot: 9,
    unit: 5,
    category: "grammar",
    prompt: "Which comparative sentence is correct?",
    promptEs: "¿Qué oración comparativa es correcta?",
    options: [
      { text: "My phone is faster than my old one.", correct: true },
      { text: "My phone is more faster than my old one.", correct: false },
      { text: "My phone is more fast than my old one.", correct: false },
      { text: "My phone is fastest than my old one.", correct: false },
    ],
    explanation:
      "Short adjectives take -er: fast → faster. NEVER add 'more' to a short adjective, and NEVER 'more faster'.",
    explanationEs:
      "Los adjetivos cortos toman -er: fast → faster. NUNCA agregues 'more' a un adjetivo corto, y NUNCA 'more faster'.",
  },
  {
    id: 902,
    slot: 9,
    unit: 5,
    category: "grammar",
    prompt: "Choose the correct comparative with a short adjective:",
    promptEs: "Elige el comparativo correcto con un adjetivo corto:",
    options: [
      { text: "This exam is easier than the last one.", correct: true },
      { text: "This exam is more easier than the last one.", correct: false },
      { text: "This exam is more easy than the last one.", correct: false },
      { text: "This exam is easyer than the last one.", correct: false },
    ],
    explanation:
      "'Easy' takes -er, and the y changes to i: easy → easier. NEVER 'more easier' or 'easyer'.",
    explanationEs:
      "'Easy' toma -er, y la y cambia a i: easy → easier. NUNCA 'more easier' ni 'easyer'.",
  },

  // ─── Slot 10 (Unit 5, grammar) ───
  {
    id: 1001,
    slot: 10,
    unit: 5,
    category: "grammar",
    prompt: "Choose the correct form of 'bad' in this comparison:",
    promptEs: "Elige la forma correcta de 'bad' en esta comparación:",
    options: [
      { text: "The weather today is worse than yesterday.", correct: true },
      { text: "The weather today is more worse than yesterday.", correct: false },
      { text: "The weather today is more bad than yesterday.", correct: false },
      { text: "The weather today is badder than yesterday.", correct: false },
    ],
    explanation:
      "'Bad' is irregular: bad → worse → worst. NEVER 'more worse', 'more bad' or 'badder'.",
    explanationEs:
      "'Bad' es irregular: bad → worse → worst. NUNCA 'more worse', 'more bad' ni 'badder'.",
  },
  {
    id: 1002,
    slot: 10,
    unit: 5,
    category: "grammar",
    prompt: "Choose the correct irregular superlative:",
    promptEs: "Elige el superlativo irregular correcto:",
    options: [
      { text: "This is the best coffee in the city.", correct: true },
      { text: "This is the most best coffee in the city.", correct: false },
      { text: "This is the goodest coffee in the city.", correct: false },
      { text: "This is the most good coffee in the city.", correct: false },
    ],
    explanation:
      "'Good' is irregular: good → better → the best. NEVER 'the most best', 'the goodest' or 'the most good'.",
    explanationEs:
      "'Good' es irregular: good → better → the best. NUNCA 'the most best', 'the goodest' ni 'the most good'.",
  },

  // ─── Slot 11 (Unit 6, grammar) ───
  {
    id: 1101,
    slot: 11,
    unit: 6,
    category: "grammar",
    prompt: "Choose the correct quantifier for 'chairs':",
    promptEs: "Elige el cuantificador correcto para 'chairs':",
    options: [
      { text: "There aren't many chairs in the room.", correct: true },
      { text: "There aren't much chairs in the room.", correct: false },
      { text: "There aren't a little chairs in the room.", correct: false },
      { text: "There aren't any many chairs in the room.", correct: false },
    ],
    explanation:
      "'Chairs' is COUNTABLE (a plural you can count) — use 'many'. 'Much' and 'a little' are for uncountable nouns like money or time.",
    explanationEs:
      "'Chairs' es CONTABLE (un plural que puedes contar) — usa 'many'. 'Much' y 'a little' son para sustantivos incontables como money o time.",
  },
  {
    id: 1102,
    slot: 11,
    unit: 6,
    category: "grammar",
    prompt: "Which sentence uses the right quantifier?",
    promptEs: "¿Qué oración usa el cuantificador correcto?",
    options: [
      { text: "I have a few questions about the report.", correct: true },
      { text: "I have a little questions about the report.", correct: false },
      { text: "I have much questions about the report.", correct: false },
      { text: "I have a few of questions about the report.", correct: false },
    ],
    explanation:
      "'Questions' is countable — use 'a few'. 'A little' and 'much' go with uncountable nouns. No 'of' after 'a few' here.",
    explanationEs:
      "'Questions' es contable — usa 'a few'. 'A little' y 'much' van con sustantivos incontables. Aquí no va 'of' después de 'a few'.",
  },

  // ─── Slot 12 (Unit 6, vocabulary) ───
  {
    id: 1201,
    slot: 12,
    unit: 6,
    category: "vocabulary",
    prompt: "Which English word is uncountable (it NEVER takes -s)?",
    promptEs: "¿Qué palabra en inglés es incontable (NUNCA lleva -s)?",
    options: [
      { text: "information", correct: true },
      { text: "email", correct: false },
      { text: "conversation", correct: false },
      { text: "friend", correct: false },
    ],
    explanation:
      "'Information' is always uncountable in English — NEVER 'informations', even though Spanish says 'informaciones'. Say 'some information'.",
    explanationEs:
      "'Information' siempre es incontable en inglés — NUNCA 'informations', aunque en español se diga 'informaciones'. Di 'some information'.",
  },
  {
    id: 1202,
    slot: 12,
    unit: 6,
    category: "vocabulary",
    prompt: "Which of these words is uncountable in English?",
    promptEs: "¿Cuál de estas palabras es incontable en inglés?",
    options: [
      { text: "homework", correct: true },
      { text: "book", correct: false },
      { text: "hour", correct: false },
      { text: "suggestion", correct: false },
    ],
    explanation:
      "'Homework' is uncountable — NEVER 'homeworks'. Say 'a lot of homework'. 'Book', 'hour' and 'suggestion' are countable.",
    explanationEs:
      "'Homework' es incontable — NUNCA 'homeworks'. Di 'a lot of homework'. 'Book', 'hour' y 'suggestion' son contables.",
  },

  // ─── Slot 13 (Unit 7, grammar) ───
  {
    id: 1301,
    slot: 13,
    unit: 7,
    category: "grammar",
    prompt: "Which Wh-question has the correct word order?",
    promptEs: "¿Qué pregunta Wh- tiene el orden correcto?",
    options: [
      { text: "What does she do for a living?", correct: true },
      { text: "What she does for a living?", correct: false },
      { text: "What does she does for a living?", correct: false },
      { text: "What do she do for a living?", correct: false },
    ],
    explanation:
      "Wh + does + subject + BASE verb: 'What DOES SHE DO?'. With he/she/it use 'does', and the -s goes on 'does', not on the verb.",
    explanationEs:
      "Wh + does + sujeto + verbo BASE: 'What DOES SHE DO?'. Con he/she/it usa 'does', y la -s va en 'does', no en el verbo.",
  },
  {
    id: 1302,
    slot: 13,
    unit: 7,
    category: "grammar",
    prompt: "Choose the correctly ordered Wh-question:",
    promptEs: "Elige la pregunta Wh- con el orden correcto:",
    options: [
      { text: "What should I do next?", correct: true },
      { text: "What I should do next?", correct: false },
      { text: "What should I doing next?", correct: false },
      { text: "What should do I next?", correct: false },
    ],
    explanation:
      "Wh + helper (should) + subject + BASE verb: 'What SHOULD I DO?'. The helper goes before the subject.",
    explanationEs:
      "Wh + ayudante (should) + sujeto + verbo BASE: 'What SHOULD I DO?'. El ayudante va antes del sujeto.",
  },

  // ─── Slot 14 (Unit 7, grammar) ───
  {
    id: 1401,
    slot: 14,
    unit: 7,
    category: "grammar",
    prompt: "Choose the correct SUBJECT question (no do/does/did):",
    promptEs: "Elige la pregunta de SUJETO correcta (sin do/does/did):",
    options: [
      { text: "What happened at the meeting?", correct: true },
      { text: "What did happened at the meeting?", correct: false },
      { text: "What did you do at the meeting?", correct: false },
      { text: "What it happened at the meeting?", correct: false },
    ],
    explanation:
      "'What' IS the subject (the thing that happened), so DROP 'did' and use the normal past: 'happened'. 'What did you do?' is an object question — there 'you' is the subject.",
    explanationEs:
      "'What' ES el sujeto (lo que pasó), así que QUITA 'did' y usa el pasado normal: 'happened'. 'What did you do?' es una pregunta de objeto — ahí 'you' es el sujeto.",
  },
  {
    id: 1402,
    slot: 14,
    unit: 7,
    category: "grammar",
    prompt: "Which question asks about the SUBJECT correctly (no helper verb)?",
    promptEs: "¿Qué pregunta sobre el SUJETO es correcta (sin verbo ayudante)?",
    options: [
      { text: "Who lives in that house?", correct: true },
      { text: "Who does lives in that house?", correct: false },
      { text: "Who do you live with?", correct: false },
      { text: "Who live in that house?", correct: false },
    ],
    explanation:
      "'Who' IS the subject (the person who lives there), so no 'do/does' — and the verb takes -s like he/she: 'lives'. 'Who do you live with?' is an object question.",
    explanationEs:
      "'Who' ES el sujeto (la persona que vive ahí), así que no va 'do/does' — y el verbo lleva -s como con he/she: 'lives'. 'Who do you live with?' es una pregunta de objeto.",
  },

  // ─── Slot 15 (Unit 8, grammar) ───
  {
    id: 1501,
    slot: 15,
    unit: 8,
    category: "grammar",
    prompt: "Where does 'never' go in this sentence?",
    promptEs: "¿Dónde va 'never' en esta oración?",
    options: [
      { text: "He never eats breakfast.", correct: true },
      { text: "He eats never breakfast.", correct: false },
      { text: "He eats breakfast never.", correct: false },
      { text: "Never he eats breakfast.", correct: false },
    ],
    explanation:
      "Frequency adverbs go BEFORE the main verb: 'He NEVER EATS'. Not after the verb and not at the end like in Spanish.",
    explanationEs:
      "Los adverbios de frecuencia van ANTES del verbo principal: 'He NEVER EATS'. No después del verbo ni al final como en español.",
  },
  {
    id: 1502,
    slot: 15,
    unit: 8,
    category: "grammar",
    prompt: "Choose the sentence with 'often' in the correct position:",
    promptEs: "Elige la oración con 'often' en la posición correcta:",
    options: [
      { text: "We often have dinner together.", correct: true },
      { text: "We have often dinner together.", correct: false },
      { text: "We have dinner often together.", correct: false },
      { text: "We often having dinner together.", correct: false },
    ],
    explanation:
      "'Often' goes BEFORE the main verb: 'We OFTEN HAVE dinner'. Never between the verb and its object, and the verb stays in its normal form.",
    explanationEs:
      "'Often' va ANTES del verbo principal: 'We OFTEN HAVE dinner'. Nunca entre el verbo y su objeto, y el verbo queda en su forma normal.",
  },

  // ─── Slot 16 (Unit 8, grammar) ───
  {
    id: 1601,
    slot: 16,
    unit: 8,
    category: "grammar",
    prompt: "Where does 'never' go with the verb 'BE'?",
    promptEs: "¿Dónde va 'never' con el verbo 'BE'?",
    options: [
      { text: "They are never on time.", correct: true },
      { text: "They never are on time.", correct: false },
      { text: "Never they are on time.", correct: false },
      { text: "They are on time never.", correct: false },
    ],
    explanation:
      "With BE (am/is/are/was/were), the adverb goes AFTER the verb: 'They ARE NEVER on time'. This is the opposite of the regular rule.",
    explanationEs:
      "Con BE (am/is/are/was/were), el adverbio va DESPUÉS del verbo: 'They ARE NEVER on time'. Es lo opuesto a la regla regular.",
  },
  {
    id: 1602,
    slot: 16,
    unit: 8,
    category: "grammar",
    prompt: "Choose the correct position of 'always' with 'am':",
    promptEs: "Elige la posición correcta de 'always' con 'am':",
    options: [
      { text: "I am always tired on Mondays.", correct: true },
      { text: "I always am tired on Mondays.", correct: false },
      { text: "Always I am tired on Mondays.", correct: false },
      { text: "I am tired always on Mondays.", correct: false },
    ],
    explanation:
      "'Am' is a form of BE, so the adverb goes right AFTER it: 'I AM ALWAYS tired', NOT 'I always am tired'.",
    explanationEs:
      "'Am' es una forma de BE, así que el adverbio va justo DESPUÉS: 'I AM ALWAYS tired', NO 'I always am tired'.",
  },

  // ─── Slot 17 (Unit 9, grammar) ───
  {
    id: 1701,
    slot: 17,
    unit: 9,
    category: "grammar",
    prompt: "Which sentence is correct past continuous?",
    promptEs: "¿Qué oración está correctamente en pasado continuo?",
    options: [
      { text: "They were studying for the test last night.", correct: true },
      { text: "They was studying for the test last night.", correct: false },
      { text: "They were study for the test last night.", correct: false },
      { text: "They are studying for the test last night.", correct: false },
    ],
    explanation:
      "Past continuous = subject + was/were + verb-ing. 'They' takes 'were', and the verb MUST end in -ing: 'were studying'.",
    explanationEs:
      "Pasado continuo = sujeto + was/were + verbo-ing. 'They' lleva 'were', y el verbo DEBE terminar en -ing: 'were studying'.",
  },
  {
    id: 1702,
    slot: 17,
    unit: 9,
    category: "grammar",
    prompt: "Choose the correctly formed past continuous sentence:",
    promptEs: "Elige la oración en pasado continuo bien formada:",
    options: [
      { text: "She was working from home yesterday morning.", correct: true },
      { text: "She were working from home yesterday morning.", correct: false },
      { text: "She was work from home yesterday morning.", correct: false },
      { text: "She is working from home yesterday morning.", correct: false },
    ],
    explanation:
      "'She' takes 'was' (not 'were'), and the main verb ends in -ing: 'was working'. 'Yesterday' needs a past form, not 'is'.",
    explanationEs:
      "'She' lleva 'was' (no 'were'), y el verbo principal termina en -ing: 'was working'. 'Yesterday' necesita una forma en pasado, no 'is'.",
  },

  // ─── Slot 18 (Unit 9, grammar) ───
  {
    id: 1801,
    slot: 18,
    unit: 9,
    category: "grammar",
    prompt: "Choose the correct background action + interruption:",
    promptEs: "Elige la acción de fondo + interrupción correcta:",
    options: [
      { text: "He was driving home when it started to rain.", correct: true },
      { text: "He was drove home when it started to rain.", correct: false },
      { text: "He were driving home when it started to rain.", correct: false },
      { text: "He driving home when it started to rain.", correct: false },
    ],
    explanation:
      "The longer action is past continuous ('was driving'); the interruption is past simple ('started'). 'Was drove' and 'He driving' are not valid forms; 'he' takes 'was'.",
    explanationEs:
      "La acción más larga va en pasado continuo ('was driving'); la interrupción va en pasado simple ('started'). 'Was drove' y 'He driving' no son formas válidas; 'he' lleva 'was'.",
  },
  {
    id: 1802,
    slot: 18,
    unit: 9,
    category: "grammar",
    prompt: "Choose the correct 'while' + interruption sentence:",
    promptEs: "Elige la oración correcta con 'while' + interrupción:",
    options: [
      { text: "While I was cooking, the doorbell rang.", correct: true },
      { text: "While I was cook, the doorbell rang.", correct: false },
      { text: "While I were cooking, the doorbell rang.", correct: false },
      { text: "While I cooking, the doorbell rang.", correct: false },
    ],
    explanation:
      "'While' introduces the longer action in past continuous: 'I was cooking'. The interruption is past simple ('rang'). 'I' takes 'was', and the verb needs -ing.",
    explanationEs:
      "'While' introduce la acción más larga en pasado continuo: 'I was cooking'. La interrupción va en pasado simple ('rang'). 'I' lleva 'was', y el verbo necesita -ing.",
  },

  // ─── Slot 19 (Unit 10, translation) ───
  {
    id: 1901,
    slot: 19,
    unit: 10,
    category: "translation",
    prompt:
      'Choose the most natural English for: "Anoche estaba cocinando cuando sonó el teléfono. Voy a visitar a mis padres el domingo."',
    promptEs:
      'Elige el inglés más natural para: "Anoche estaba cocinando cuando sonó el teléfono. Voy a visitar a mis padres el domingo."',
    options: [
      {
        text: "Last night I was cooking when the phone rang. I'm going to visit my parents on Sunday.",
        correct: true,
      },
      {
        text: "Last night I was cooked when the phone rang. I will going to visit my parents on Sunday.",
        correct: false,
      },
      {
        text: "Last night I am cooking when the phone rings. I visit my parents on Sunday.",
        correct: false,
      },
      {
        text: "Last night I cooking when phone rang. I going visit my parents Sunday.",
        correct: false,
      },
    ],
    explanation:
      "The cooking was IN PROGRESS (past continuous: 'was cooking'). The phone INTERRUPTED it (past simple: 'rang'). The visit is ALREADY DECIDED (going to: 'I'm going to visit').",
    explanationEs:
      "Cocinar era la acción EN PROGRESO (pasado continuo: 'was cooking'). El teléfono la INTERRUMPIÓ (pasado simple: 'rang'). La visita YA ESTÁ DECIDIDA (going to: 'I'm going to visit').",
  },
  {
    id: 1902,
    slot: 19,
    unit: 10,
    category: "translation",
    prompt:
      'Choose the best English version of: "Esta mañana estaba manejando al trabajo cuando vi a mi jefe. Mañana voy a salir más temprano."',
    promptEs:
      'Elige la mejor versión en inglés de: "Esta mañana estaba manejando al trabajo cuando vi a mi jefe. Mañana voy a salir más temprano."',
    options: [
      {
        text: "This morning I was driving to work when I saw my boss. Tomorrow I'm going to leave earlier.",
        correct: true,
      },
      {
        text: "This morning I was drove to work when I saw my boss. Tomorrow I will going to leave more early.",
        correct: false,
      },
      {
        text: "This morning I am driving to work when I see my boss. Tomorrow I leave more earlier.",
        correct: false,
      },
      {
        text: "This morning I driving to work when I saw my boss. Tomorrow I going leave earlier.",
        correct: false,
      },
    ],
    explanation:
      "The drive was IN PROGRESS ('was driving'); seeing the boss INTERRUPTED it ('saw'). Tomorrow's plan is ALREADY DECIDED ('I'm going to leave'). 'Early' → 'earlier', never 'more earlier'.",
    explanationEs:
      "El trayecto estaba EN PROGRESO ('was driving'); ver al jefe lo INTERRUMPIÓ ('saw'). El plan de mañana YA ESTÁ DECIDIDO ('I'm going to leave'). 'Early' → 'earlier', nunca 'more earlier'.",
  },

  // ─── Slot 20 (Unit 10, grammar) ───
  {
    id: 2001,
    slot: 20,
    unit: 10,
    category: "grammar",
    prompt: "Which sentence combines grammar from several units correctly?",
    promptEs: "¿Qué oración combina correctamente la gramática de varias unidades?",
    options: [
      {
        text: "I usually take the bus, but yesterday I took a taxi because I had a lot of bags.",
        correct: true,
      },
      {
        text: "I usually taking the bus, but yesterday I take a taxi because I had a lot of bags.",
        correct: false,
      },
      {
        text: "I usually take the bus, but yesterday I was take a taxi because I had much bags.",
        correct: false,
      },
      {
        text: "I taking usually the bus, but yesterday I took taxi because I had a few bag.",
        correct: false,
      },
    ],
    explanation:
      "Correct sentence integrates: frequency adverb position ('usually take'), irregular past simple ('took'), and a quantifier with a countable plural ('a lot of bags'). 'Much' never goes with countable nouns.",
    explanationEs:
      "La oración correcta integra: posición del adverbio de frecuencia ('usually take'), pasado simple irregular ('took') y un cuantificador con plural contable ('a lot of bags'). 'Much' nunca va con sustantivos contables.",
  },
  {
    id: 2002,
    slot: 20,
    unit: 10,
    category: "grammar",
    prompt: "Choose the sentence that mixes A2 grammar with no mistakes:",
    promptEs: "Elige la oración que mezcla gramática A2 sin errores:",
    options: [
      {
        text: "I always drink coffee in the morning, but last week I tried tea, and it was better than I expected.",
        correct: true,
      },
      {
        text: "I always drink coffee in the morning, but last week I try tea, and it was more better than I expected.",
        correct: false,
      },
      {
        text: "I drink always coffee in the morning, but last week I tried tea, and it was gooder than I expected.",
        correct: false,
      },
      {
        text: "I always drinking coffee in the morning, but last week I tried tea, and it was best than I expected.",
        correct: false,
      },
    ],
    explanation:
      "Correct sentence integrates: frequency adverb before the verb ('always drink'), regular past simple ('tried'), and an irregular comparative ('better than'). Never 'more better', 'gooder' or 'best than'.",
    explanationEs:
      "La oración correcta integra: adverbio de frecuencia antes del verbo ('always drink'), pasado simple regular ('tried') y un comparativo irregular ('better than'). Nunca 'more better', 'gooder' ni 'best than'.",
  },
];
