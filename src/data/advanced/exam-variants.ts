// Question-pool variants for the Advanced final exam.
// Each slot's original question lives in exam.ts (its id is the slot number);
// these are the extra interchangeable versions. See ExamQuestion in src/data/course/exam.ts.
import type { ExamQuestion } from "../course/exam";

export const examVariants: ExamQuestion[] = [
  // ─── Slot 1 (Unit 1, vocabulary) ───
  {
    id: 101,
    slot: 1,
    unit: 1,
    category: "vocabulary",
    prompt: "Which sentence uses the most precise verb for a research project?",
    promptEs: "¿Qué oración usa el verbo más preciso para un proyecto de investigación?",
    options: [
      { text: "We conducted a study on customer behavior last quarter.", correct: true },
      { text: "We did a study on customer behavior last quarter.", correct: false },
      { text: "We made a study on customer behavior last quarter.", correct: false },
      { text: "We had a study going on customer behavior last quarter.", correct: false },
    ],
    explanation:
      "'Conducted' is the precise verb for studies, audits, and research. 'Did' and 'had' are vague, and 'made a study' is a word-for-word translation of 'hicimos un estudio'.",
    explanationEs:
      "'Conducted' es el verbo preciso para estudios, auditorías e investigaciones. 'Did' y 'had' son vagos, y 'made a study' es una traducción literal de 'hicimos un estudio'.",
  },
  {
    id: 102,
    slot: 1,
    unit: 1,
    category: "vocabulary",
    prompt: "Which sentence upgrades the weak verb most effectively?",
    promptEs: "¿Qué oración mejora el verbo débil de forma más efectiva?",
    options: [
      { text: "She delivered a compelling presentation yesterday.", correct: true },
      { text: "She did a compelling presentation yesterday.", correct: false },
      { text: "She had a compelling presentation yesterday.", correct: false },
      { text: "She got through a compelling presentation yesterday.", correct: false },
    ],
    explanation:
      "'Delivered' signals skill and ownership. 'Did' and 'had' are weak and vague, and 'got through' suggests she barely survived it.",
    explanationEs:
      "'Delivered' transmite habilidad y responsabilidad. 'Did' y 'had' son débiles y vagos, y 'got through' sugiere que apenas sobrevivió a la presentación.",
  },

  // ─── Slot 2 (Unit 1, grammar) ───
  {
    id: 201,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence replaces 'very important' with one precise word?",
    promptEs: "¿Qué oración reemplaza 'very important' con una sola palabra precisa?",
    options: [
      { text: "The presentation was critical for the team.", correct: true },
      { text: "The presentation was very much important for the team.", correct: false },
      { text: "The presentation was really very important for the team.", correct: false },
      { text: "The presentation was quite important for the team.", correct: false },
    ],
    explanation:
      "'Critical' carries the full meaning of 'very important' in one word. Swapping or stacking adverbs ('quite', 'really very') keeps the sentence weak.",
    explanationEs:
      "'Critical' lleva todo el significado de 'very important' en una sola palabra. Cambiar o apilar adverbios ('quite', 'really very') mantiene débil la oración.",
  },
  {
    id: 202,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence removes the filler adverb most effectively?",
    promptEs: "¿Qué oración elimina el adverbio de relleno de forma más efectiva?",
    options: [
      { text: "She excels at solving complex problems.", correct: true },
      { text: "She is really, really good at solving complex problems.", correct: false },
      { text: "She is very good at solving complex problems.", correct: false },
      { text: "She is quite good at solving complex problems.", correct: false },
    ],
    explanation:
      "'Excels at' replaces 'is really good at' with one strong verb. Changing 'really' to 'very' or 'quite' doesn't fix the weakness.",
    explanationEs:
      "'Excels at' reemplaza 'is really good at' con un solo verbo fuerte. Cambiar 'really' por 'very' o 'quite' no corrige la debilidad.",
  },

  // ─── Slot 3 (Unit 2, grammar) ───
  {
    id: 301,
    slot: 3,
    unit: 2,
    category: "grammar",
    prompt: "Choose the correct option: 'We have ___ information about the new policy.'",
    promptEs: "Elige la opción correcta: 'Tenemos ___ información sobre la nueva política.'",
    options: [
      { text: "little", correct: true },
      { text: "few", correct: false },
      { text: "fewer", correct: false },
      { text: "many", correct: false },
    ],
    explanation:
      "'Information' is uncountable in English, so it takes 'little'. 'Few', 'fewer', and 'many' are only for countable nouns. Spanish allows 'informaciones'; English never says 'informations'.",
    explanationEs:
      "'Information' es incontable en inglés, así que lleva 'little'. 'Few', 'fewer' y 'many' son solo para sustantivos contables. El español permite 'informaciones'; el inglés nunca dice 'informations'.",
  },
  {
    id: 302,
    slot: 3,
    unit: 2,
    category: "grammar",
    prompt: "Choose the correct option: 'How ___ time do we have before the deadline?'",
    promptEs: "Elige la opción correcta: '¿___ tiempo tenemos antes de la fecha límite?'",
    options: [
      { text: "much", correct: true },
      { text: "many", correct: false },
      { text: "few", correct: false },
      { text: "lots", correct: false },
    ],
    explanation:
      "'Time' is uncountable, so the question is 'How much time...?'. 'How many' is only for countable nouns: 'How many hours...?'",
    explanationEs:
      "'Time' es incontable, así que la pregunta es 'How much time...?'. 'How many' es solo para sustantivos contables: 'How many hours...?'",
  },

  // ─── Slot 4 (Unit 2, vocabulary) ───
  {
    id: 401,
    slot: 4,
    unit: 2,
    category: "vocabulary",
    prompt: "Which sentence uses 'tell' correctly?",
    promptEs: "¿Qué oración usa 'tell' correctamente?",
    options: [
      { text: "He told me that the meeting had been cancelled.", correct: true },
      { text: "He told that the meeting had been cancelled.", correct: false },
      { text: "He told to me that the meeting had been cancelled.", correct: false },
      { text: "He said me that the meeting had been cancelled.", correct: false },
    ],
    explanation:
      "'Tell' needs the person directly after it, with no 'to': 'told me'. 'Say' never takes the person directly: 'said that...' or 'said to me...'.",
    explanationEs:
      "'Tell' necesita a la persona justo después, sin 'to': 'told me'. 'Say' nunca lleva a la persona directamente: 'said that...' o 'said to me...'.",
  },
  {
    id: 402,
    slot: 4,
    unit: 2,
    category: "vocabulary",
    prompt: "Which sentence uses 'make' correctly?",
    promptEs: "¿Qué oración usa 'make' correctamente?",
    options: [
      { text: "She makes smart investments every year.", correct: true },
      { text: "I need to make my homework tonight.", correct: false },
      { text: "We make business with three countries.", correct: false },
      { text: "He always makes the dishes after dinner.", correct: false },
    ],
    explanation:
      "You MAKE investments, decisions, and mistakes. You DO homework, business, and the dishes. Spanish 'hacer' covers both, which is why this trap lasts so long.",
    explanationEs:
      "Con 'make' van investments, decisions y mistakes. Con 'do' van homework, business y the dishes. El verbo 'hacer' cubre ambos en español, por eso esta trampa dura tanto.",
  },

  // ─── Slot 5 (Unit 3, grammar) ───
  {
    id: 501,
    slot: 5,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence uses the correct object pronouns?",
    promptEs: "¿Qué oración usa los pronombres de objeto correctos?",
    options: [
      { text: "The manager spoke to him and me about the project.", correct: true },
      { text: "The manager spoke to he and I about the project.", correct: false },
      { text: "The manager spoke to him and I about the project.", correct: false },
      { text: "The manager spoke to he and me about the project.", correct: false },
    ],
    explanation:
      "After a preposition ('to'), both pronouns must be object forms: him and me. Test each one alone: 'spoke to him', 'spoke to me'.",
    explanationEs:
      "Después de una preposición ('to'), ambos pronombres deben ser de objeto: him y me. Prueba cada uno por separado: 'spoke to him', 'spoke to me'.",
  },
  {
    id: 502,
    slot: 5,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence uses the correct subject pronouns?",
    promptEs: "¿Qué oración usa los pronombres de sujeto correctos?",
    options: [
      { text: "She and I finished the report early.", correct: true },
      { text: "Her and me finished the report early.", correct: false },
      { text: "Her and I finished the report early.", correct: false },
      { text: "Me and her finished the report early.", correct: false },
    ],
    explanation:
      "The subject of a sentence needs subject pronouns: she and I. Test each one alone: 'She finished', 'I finished' — never 'Her finished'.",
    explanationEs:
      "El sujeto de una oración necesita pronombres de sujeto: she y I. Prueba cada uno por separado: 'She finished', 'I finished' — nunca 'Her finished'.",
  },

  // ─── Slot 6 (Unit 3, grammar) ───
  {
    id: 601,
    slot: 6,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence avoids misusing a reflexive pronoun?",
    promptEs: "¿Qué oración evita el mal uso de un pronombre reflexivo?",
    options: [
      { text: "The report was written by John and me.", correct: true },
      { text: "The report was written by John and myself.", correct: false },
      { text: "The report was written by John and I.", correct: false },
      { text: "The report was written by John and mine.", correct: false },
    ],
    explanation:
      "After 'by', use the object pronoun 'me'. 'Myself' only works when the subject acts on itself ('I hurt myself') or for emphasis.",
    explanationEs:
      "Después de 'by', usa el pronombre de objeto 'me'. 'Myself' solo funciona cuando el sujeto actúa sobre sí mismo ('I hurt myself') o para dar énfasis.",
  },
  {
    id: 602,
    slot: 6,
    unit: 3,
    category: "grammar",
    prompt: "Choose the sentence with the correct pronoun:",
    promptEs: "Elige la oración con el pronombre correcto:",
    options: [
      { text: "He gave the award to her during the ceremony.", correct: true },
      { text: "He gave the award to herself during the ceremony.", correct: false },
      { text: "He gave the award to she during the ceremony.", correct: false },
      { text: "He gave the award to hers during the ceremony.", correct: false },
    ],
    explanation:
      "'Herself' would mean she gave the award to herself, but HE gave it, so the subject and the receiver are different people. Use the object pronoun: 'to her'.",
    explanationEs:
      "'Herself' significaría que ella se dio el premio a sí misma, pero ÉL lo dio, así que quien da y quien recibe son personas diferentes. Usa el pronombre de objeto: 'to her'.",
  },

  // ─── Slot 7 (Unit 4, grammar) ───
  {
    id: 701,
    slot: 7,
    unit: 4,
    category: "grammar",
    prompt:
      "Choose the correct relative pronoun: 'The person ___ called you is waiting in the lobby.'",
    promptEs:
      "Elige el pronombre relativo correcto: 'La persona ___ te llamó está esperando en el lobby.'",
    options: [
      { text: "who", correct: true },
      { text: "which", correct: false },
      { text: "whose", correct: false },
      { text: "whom", correct: false },
    ],
    explanation:
      "Use 'who' for a person who is the subject of the clause (the person called you). 'Which' is for things, 'whose' shows possession, and 'whom' is only for objects.",
    explanationEs:
      "Usa 'who' para una persona que es el sujeto de la cláusula (la persona te llamó). 'Which' es para cosas, 'whose' muestra posesión y 'whom' es solo para objetos.",
  },
  {
    id: 702,
    slot: 7,
    unit: 4,
    category: "grammar",
    prompt:
      "Choose the correct relative pronoun: 'The client ___ contract expires next month called us.'",
    promptEs:
      "Elige el pronombre relativo correcto: 'El cliente ___ contrato vence el próximo mes nos llamó.'",
    options: [
      { text: "whose", correct: true },
      { text: "who", correct: false },
      { text: "which", correct: false },
      { text: "whom", correct: false },
    ],
    explanation:
      "'Whose' shows possession: the client's contract → the client whose contract. It is the English equivalent of 'cuyo'.",
    explanationEs:
      "'Whose' muestra posesión: el contrato del cliente → the client whose contract. Es el equivalente en inglés de 'cuyo'.",
  },

  // ─── Slot 8 (Unit 4, grammar) ───
  {
    id: 801,
    slot: 8,
    unit: 4,
    category: "grammar",
    prompt: "You own only one car. Which sentence punctuates the relative clause correctly?",
    promptEs:
      "Solo tienes un carro. ¿Qué oración usa correctamente la puntuación en la cláusula relativa?",
    options: [
      { text: "My car, which is a 2020 model, needs new tires.", correct: true },
      { text: "My car which is a 2020 model needs new tires.", correct: false },
      { text: "My car, that is a 2020 model, needs new tires.", correct: false },
      { text: "My car that is a 2020 model needs new tires.", correct: false },
    ],
    explanation:
      "With only one car, the clause adds extra information, so it is non-defining: it needs commas and 'which' — never 'that'.",
    explanationEs:
      "Con un solo carro, la cláusula agrega información extra, así que es no definitoria: necesita comas y 'which' — nunca 'that'.",
  },
  {
    id: 802,
    slot: 8,
    unit: 4,
    category: "grammar",
    prompt: "There was only one meeting today. Which sentence is punctuated correctly?",
    promptEs: "Hoy solo hubo una junta. ¿Qué oración tiene la puntuación correcta?",
    options: [
      { text: "The meeting, which was very productive, lasted three hours.", correct: true },
      { text: "The meeting which was very productive, lasted three hours.", correct: false },
      { text: "The meeting, that was very productive, lasted three hours.", correct: false },
      { text: "The meeting, who was very productive, lasted three hours.", correct: false },
    ],
    explanation:
      "The clause adds extra information about a meeting we already know, so it takes a comma on BOTH sides and 'which'. 'That' never follows a comma here, and 'who' is only for people.",
    explanationEs:
      "La cláusula agrega información extra sobre una junta que ya conocemos, así que lleva coma en AMBOS lados y 'which'. 'That' nunca va después de una coma en este caso, y 'who' es solo para personas.",
  },

  // ─── Slot 9 (Unit 5, grammar) ───
  {
    id: 901,
    slot: 9,
    unit: 5,
    category: "grammar",
    prompt: "Choose the sentence with the correct article:",
    promptEs: "Elige la oración con el artículo correcto:",
    options: [
      { text: "I have a headache.", correct: true },
      { text: "I have the headache.", correct: false },
      { text: "I have headache.", correct: false },
      { text: "I have an headache.", correct: false },
    ],
    explanation:
      "Symptoms and conditions take 'a': a headache, a cold, a fever. 'The headache' would mean a specific one you already talked about.",
    explanationEs:
      "Los síntomas y malestares llevan 'a': a headache, a cold, a fever. 'The headache' significaría uno específico del que ya hablaste.",
  },
  {
    id: 902,
    slot: 9,
    unit: 5,
    category: "grammar",
    prompt: "Which sentence uses articles naturally?",
    promptEs: "¿Qué oración usa los artículos de forma natural?",
    options: [
      { text: "She goes to work by bus every morning.", correct: true },
      { text: "She goes to the work by the bus every morning.", correct: false },
      { text: "She goes to work by the bus every morning.", correct: false },
      { text: "She goes to the work by bus every morning.", correct: false },
    ],
    explanation:
      "'Go to work' and 'by bus' (by car, by train) are fixed expressions with no article. Spanish says 'al trabajo' and 'en el autobús', but English drops both articles.",
    explanationEs:
      "'Go to work' y 'by bus' (by car, by train) son expresiones fijas sin artículo. El español dice 'al trabajo' y 'en el autobús', pero el inglés elimina ambos artículos.",
  },

  // ─── Slot 10 (Unit 5, grammar) ───
  {
    id: 1001,
    slot: 10,
    unit: 5,
    category: "grammar",
    prompt: "Choose the correct option: '___ Lake Chapala is in ___ Jalisco, Mexico.'",
    promptEs: "Elige la opción correcta: '___ Lago de Chapala está en ___ Jalisco, México.'",
    options: [
      { text: "— / —", correct: true },
      { text: "The / the", correct: false },
      { text: "The / —", correct: false },
      { text: "— / the", correct: false },
    ],
    explanation:
      "Named lakes (Lake Chapala, Lake Michigan) and states, cities, and countries (Jalisco, Mexico) take no article. Spanish says 'el Lago de Chapala', but English drops it.",
    explanationEs:
      "Los lagos con nombre (Lake Chapala, Lake Michigan) y los estados, ciudades y países (Jalisco, Mexico) no llevan artículo. El español dice 'el Lago de Chapala', pero el inglés lo elimina.",
  },
  {
    id: 1002,
    slot: 10,
    unit: 5,
    category: "grammar",
    prompt: "Choose the correct option: '___ Nile flows through ___ Egypt.'",
    promptEs: "Elige la opción correcta: '___ Nilo pasa por ___ Egipto.'",
    options: [
      { text: "The / —", correct: true },
      { text: "— / —", correct: false },
      { text: "The / the", correct: false },
      { text: "— / the", correct: false },
    ],
    explanation:
      "Rivers, oceans, and mountain ranges take 'the' (the Nile, the Pacific, the Alps), but countries take no article (Egypt, Nepal, France).",
    explanationEs:
      "Los ríos, océanos y cordilleras llevan 'the' (the Nile, the Pacific, the Alps), pero los países no llevan artículo (Egypt, Nepal, France).",
  },

  // ─── Slot 11 (Unit 6, vocabulary) ───
  {
    id: 1101,
    slot: 11,
    unit: 6,
    category: "vocabulary",
    prompt: "How is the final 's' pronounced in 'he works'?",
    promptEs: "¿Cómo se pronuncia la 's' final en 'he works'?",
    options: [
      { text: "/s/ — like 'see'", correct: true },
      { text: "/z/ — like 'zoo'", correct: false },
      { text: "/ɪz/ — like a new syllable", correct: false },
      { text: "Silent — not pronounced", correct: false },
    ],
    explanation:
      "'Works' ends in /k/, a voiceless sound, so the 's' is a voiceless /s/. Third-person 's' follows the same rule as plurals.",
    explanationEs:
      "'Works' termina en /k/, un sonido sin voz, así que la 's' es una /s/ sin voz. La 's' de tercera persona sigue la misma regla que los plurales.",
  },
  {
    id: 1102,
    slot: 11,
    unit: 6,
    category: "vocabulary",
    prompt: "How is the ending pronounced in 'she watches'?",
    promptEs: "¿Cómo se pronuncia la terminación en 'she watches'?",
    options: [
      { text: "/ɪz/ — like a new syllable", correct: true },
      { text: "/s/ — like 'see'", correct: false },
      { text: "/z/ — like 'zoo'", correct: false },
      { text: "Silent — not pronounced", correct: false },
    ],
    explanation:
      "After sibilant sounds (s, z, sh, ch, x, ge), the ending becomes an extra syllable /ɪz/: watch-es, bus-es, charg-es.",
    explanationEs:
      "Después de sonidos sibilantes (s, z, sh, ch, x, ge), la terminación se vuelve una sílaba extra /ɪz/: watch-es, bus-es, charg-es.",
  },

  // ─── Slot 12 (Unit 6, vocabulary) ───
  {
    id: 1201,
    slot: 12,
    unit: 6,
    category: "vocabulary",
    prompt: "Which word has the stress on the FIRST syllable?",
    promptEs: "¿Qué palabra tiene el acento en la PRIMERA sílaba?",
    options: [
      { text: "kitchen", correct: true },
      { text: "important", correct: false },
      { text: "tomorrow", correct: false },
      { text: "together", correct: false },
    ],
    explanation:
      "'Kitchen' = KITCH-en: stress on the first syllable, with a reduced -en. 'Important' (im-POR-tant), 'tomorrow' (to-MOR-row), and 'together' (to-GETH-er) are all stressed on the second syllable.",
    explanationEs:
      "'Kitchen' = KITCH-en: acento en la primera sílaba, con la terminación -en reducida. 'Important' (im-POR-tant), 'tomorrow' (to-MOR-row) y 'together' (to-GETH-er) llevan el acento en la segunda sílaba.",
  },
  {
    id: 1202,
    slot: 12,
    unit: 6,
    category: "vocabulary",
    prompt: "Which syllable carries the stress in 'forgotten'?",
    promptEs: "¿Qué sílaba lleva el acento en 'forgotten'?",
    options: [
      { text: "The second: for-GOT-ten", correct: true },
      { text: "The first: FOR-got-ten", correct: false },
      { text: "The third: for-got-TEN", correct: false },
      { text: "All three equally", correct: false },
    ],
    explanation:
      "'Forgotten' = for-GOT-ten. The stress falls on GOT, and the final -ten is so reduced that it almost melts into a nasal /n/.",
    explanationEs:
      "'Forgotten' = for-GOT-ten. El acento cae en GOT, y la terminación -ten se reduce tanto que casi se funde en una /n/ nasal.",
  },

  // ─── Slot 13 (Unit 7, grammar) ───
  {
    id: 1301,
    slot: 13,
    unit: 7,
    category: "grammar",
    prompt: "Which sentence uses the correct register for a formal report?",
    promptEs: "¿Qué oración usa el registro correcto para un informe formal?",
    options: [
      { text: "It is important that we are transparent with stakeholders.", correct: true },
      { text: "It's important that we're transparent with stakeholders.", correct: false },
      {
        text: "It's gonna be really important that we're transparent with stakeholders.",
        correct: false,
      },
      { text: "It's important we're gonna be transparent with stakeholders.", correct: false },
    ],
    explanation:
      "Formal reports use full forms: 'it is', 'we are'. Contractions like 'it's' are fine in conversation, and 'gonna' belongs only in casual speech.",
    explanationEs:
      "Los informes formales usan formas completas: 'it is', 'we are'. Las contracciones como 'it's' están bien en una conversación, y 'gonna' solo va en el habla casual.",
  },
  {
    id: 1302,
    slot: 13,
    unit: 7,
    category: "grammar",
    prompt: "Which sentence fits a formal acceptance speech?",
    promptEs: "¿Qué oración es adecuada para un discurso formal de agradecimiento?",
    options: [
      {
        text: "I am honored to be here today, and I would like to thank the committee.",
        correct: true,
      },
      { text: "I'm honored to be here today and I'd like to thank the committee.", correct: false },
      { text: "I'm honored to be here today and I wanna thank the committee.", correct: false },
      {
        text: "I am really very honored to be here today, and I'd like to thank the whole committee.",
        correct: false,
      },
    ],
    explanation:
      "On formal occasions, expand every contraction: 'I am', 'I would like'. One stray 'I'd' or 'wanna' breaks the formal register.",
    explanationEs:
      "En ocasiones formales, escribe completa cada contracción: 'I am', 'I would like'. Un solo 'I'd' o 'wanna' rompe el registro formal.",
  },

  // ─── Slot 14 (Unit 7, grammar) ───
  {
    id: 1401,
    slot: 14,
    unit: 7,
    category: "grammar",
    prompt: "Which sentence avoids a double negative?",
    promptEs: "¿Qué oración evita la doble negación?",
    options: [
      { text: "I don't know anything about the new policy.", correct: true },
      { text: "I don't know nothing about the new policy.", correct: false },
      { text: "I don't know none about the new policy.", correct: false },
      { text: "I didn't know nothing about the new policy.", correct: false },
    ],
    explanation:
      "After a negative contraction like 'don't', use 'anything', not 'nothing'. Spanish 'no sé nada' uses two negatives; English uses only one.",
    explanationEs:
      "Después de una contracción negativa como 'don't', usa 'anything', no 'nothing'. El español 'no sé nada' usa dos negativos; el inglés usa solo uno.",
  },
  {
    id: 1402,
    slot: 14,
    unit: 7,
    category: "grammar",
    prompt: "Which sentence uses 'can't' correctly?",
    promptEs: "¿Qué oración usa 'can't' correctamente?",
    options: [
      { text: "She can't find her keys anywhere.", correct: true },
      { text: "She can't find her keys nowhere.", correct: false },
      { text: "She can't never find her keys anywhere.", correct: false },
      { text: "She can't find her keys no place.", correct: false },
    ],
    explanation:
      "'Can't' already makes the sentence negative, so it pairs with 'anywhere'. 'Nowhere', 'never', and 'no place' would create a double negative.",
    explanationEs:
      "'Can't' ya hace negativa la oración, así que va con 'anywhere'. 'Nowhere', 'never' y 'no place' crearían una doble negación.",
  },

  // ─── Slot 15 (Unit 8, vocabulary) ───
  {
    id: 1501,
    slot: 15,
    unit: 8,
    category: "vocabulary",
    prompt: "What does 'resourcefulness' mean, based on its parts?",
    promptEs: "¿Qué significa 'resourcefulness' según sus partes?",
    options: [
      { text: "the quality of being full of ways to solve problems", correct: true },
      { text: "the act of wasting resources", correct: false },
      { text: "the state of having no resources at all", correct: false },
      { text: "the process of finding lost resources again", correct: false },
    ],
    explanation:
      "Break it down: resource (an available supply) + -ful (full of) + -ness (the state of). 'Resourcefulness' = the quality of being full of ways to solve problems.",
    explanationEs:
      "Desglósala: resource (un recurso disponible) + -ful (lleno de) + -ness (el estado de). 'Resourcefulness' = la cualidad de estar lleno de formas de resolver problemas.",
  },
  {
    id: 1502,
    slot: 15,
    unit: 8,
    category: "vocabulary",
    prompt: "What does 'underpaid' mean, based on its parts?",
    promptEs: "¿Qué significa 'underpaid' según sus partes?",
    options: [
      { text: "paid less than the work deserves", correct: true },
      { text: "paid before the work begins", correct: false },
      { text: "paid again for the same work", correct: false },
      { text: "paid more than the work deserves", correct: false },
    ],
    explanation:
      "Break it down: under- (too little / below) + paid. 'Underpaid' = receiving less money than your work deserves. Its opposite is 'overpaid'.",
    explanationEs:
      "Desglósala: under- (demasiado poco / debajo) + paid. 'Underpaid' = recibir menos dinero del que merece tu trabajo. Lo opuesto es 'overpaid'.",
  },

  // ─── Slot 16 (Unit 8, vocabulary) ───
  {
    id: 1601,
    slot: 16,
    unit: 8,
    category: "vocabulary",
    prompt: "Which suffix turns a noun into an adjective meaning 'without'?",
    promptEs: "¿Qué sufijo convierte un sustantivo en un adjetivo que significa 'sin'?",
    options: [
      { text: "-less", correct: true },
      { text: "-ful", correct: false },
      { text: "-ness", correct: false },
      { text: "-ment", correct: false },
    ],
    explanation:
      "'-less' means without: care → careless, hope → hopeless, use → useless. '-ful' means the opposite (careful).",
    explanationEs:
      "'-less' significa sin: care → careless, hope → hopeless, use → useless. '-ful' significa lo opuesto (careful).",
  },
  {
    id: 1602,
    slot: 16,
    unit: 8,
    category: "vocabulary",
    prompt: "Which suffix turns a noun or adjective into a verb meaning 'to make or become'?",
    promptEs:
      "¿Qué sufijo convierte un sustantivo o adjetivo en un verbo que significa 'hacer o volverse'?",
    options: [
      { text: "-en", correct: true },
      { text: "-ness", correct: false },
      { text: "-ful", correct: false },
      { text: "-ally", correct: false },
    ],
    explanation:
      "'-en' creates verbs: strength → strengthen, weak → weaken, short → shorten. '-ness' makes nouns, '-ful' makes adjectives, and '-ally' makes adverbs.",
    explanationEs:
      "'-en' crea verbos: strength → strengthen, weak → weaken, short → shorten. '-ness' crea sustantivos, '-ful' crea adjetivos y '-ally' crea adverbios.",
  },

  // ─── Slot 17 (Unit 9, grammar) ───
  {
    id: 1701,
    slot: 17,
    unit: 9,
    category: "grammar",
    prompt:
      "Which version combines these sentences most efficiently? 'We discussed the problem. Then we found a solution. Then we told the team.'",
    promptEs:
      "¿Qué versión combina estas oraciones de forma más eficiente? 'Discutimos el problema. Luego encontramos una solución. Luego le dijimos al equipo.'",
    options: [
      { text: "We discussed the problem, found a solution, and told the team.", correct: true },
      {
        text: "We discussed the problem and then we found a solution and then we told the team.",
        correct: false,
      },
      { text: "Discussing the problem, a solution was found and told the team.", correct: false },
      {
        text: "We discussed, found, and told the problem, the solution, and the team.",
        correct: false,
      },
    ],
    explanation:
      "A verb chain with one subject ('We discussed..., found..., and told...') removes the repeated 'then we'. Chaining 'and then' is wordy, and 'Discussing the problem, a solution was found' has a dangling phrase.",
    explanationEs:
      "Una cadena de verbos con un solo sujeto ('We discussed..., found..., and told...') elimina el 'then we' repetido. Encadenar 'and then' es demasiado largo, y 'Discussing the problem, a solution was found' tiene una frase mal conectada con su sujeto.",
  },
  {
    id: 1702,
    slot: 17,
    unit: 9,
    category: "grammar",
    prompt:
      "Which version combines these sentences most professionally? 'I want to improve. I need to practice every day. I have to find a good teacher.'",
    promptEs:
      "¿Qué versión combina estas oraciones de manera más profesional? 'Quiero mejorar. Necesito practicar todos los días. Tengo que encontrar un buen maestro.'",
    options: [
      { text: "To improve, I need to practice every day and find a good teacher.", correct: true },
      {
        text: "I want to improve and I need to practice every day and I have to find a good teacher.",
        correct: false,
      },
      {
        text: "For improve, I need to practice every day and find a good teacher.",
        correct: false,
      },
      { text: "Improving, I need practice every day and a good teacher to find.", correct: false },
    ],
    explanation:
      "An introductory phrase of purpose ('To improve,') replaces a whole sentence. 'For improve' is a translation of 'para mejorar' — English uses 'to' for purpose.",
    explanationEs:
      "Una frase introductoria de propósito ('To improve,') reemplaza una oración completa. 'For improve' es una traducción de 'para mejorar' — el inglés usa 'to' para expresar propósito.",
  },

  // ─── Slot 18 (Unit 9, grammar) ───
  {
    id: 1801,
    slot: 18,
    unit: 9,
    category: "grammar",
    prompt: "Which sentence places 'even' correctly?",
    promptEs: "¿Qué oración coloca 'even' correctamente?",
    options: [
      { text: "She didn't even apologize after the mistake.", correct: true },
      { text: "She even didn't apologize after the mistake.", correct: false },
      { text: "She didn't apologize after the even mistake.", correct: false },
      { text: "Even, she didn't apologize after the mistake.", correct: false },
    ],
    explanation:
      "In a negative sentence, 'even' goes after the auxiliary: 'didn't even apologize'. Spanish 'ni siquiera' comes first, which leads to 'She even didn't'.",
    explanationEs:
      "En una oración negativa, 'even' va después del auxiliar: 'didn't even apologize'. El 'ni siquiera' del español va primero, lo que lleva al error 'She even didn't'.",
  },
  {
    id: 1802,
    slot: 18,
    unit: 9,
    category: "grammar",
    prompt: "Which sentence places 'almost' correctly?",
    promptEs: "¿Qué oración coloca 'almost' correctamente?",
    options: [
      { text: "I have almost finished the entire report.", correct: true },
      { text: "I almost have finished the entire report.", correct: false },
      { text: "Almost I have finished the entire report.", correct: false },
      { text: "I have finished the almost entire report.", correct: false },
    ],
    explanation:
      "With a perfect tense, 'almost' goes between the auxiliary and the main verb: 'have almost finished'.",
    explanationEs:
      "Con un tiempo perfecto, 'almost' va entre el auxiliar y el verbo principal: 'have almost finished'.",
  },

  // ─── Slot 19 (Unit 10, vocabulary) ───
  {
    id: 1901,
    slot: 19,
    unit: 10,
    category: "vocabulary",
    prompt: "Which sentence uses the natural collocation for an illness?",
    promptEs: "¿Qué oración usa la colocación natural para una enfermedad?",
    options: [
      { text: "I caught a cold last week and missed two days of work.", correct: true },
      { text: "I grabbed a cold last week and missed two days of work.", correct: false },
      { text: "I took a cold last week and missed two days of work.", correct: false },
      { text: "I made a cold last week and missed two days of work.", correct: false },
    ],
    explanation:
      "In English, you CATCH a cold, the flu, or a virus. 'Grabbed', 'took', and 'made' are literal translations that native speakers never use with illness.",
    explanationEs:
      "En inglés, un resfriado, la gripa o un virus se 'catch'. 'Grabbed', 'took' y 'made' son traducciones literales que los nativos nunca usan con enfermedades.",
  },
  {
    id: 1902,
    slot: 19,
    unit: 10,
    category: "vocabulary",
    prompt: "Choose the natural English collocation:",
    promptEs: "Elige la colocación natural en inglés:",
    options: [
      { text: "Can you pay attention to this part of the contract?", correct: true },
      { text: "Can you put attention to this part of the contract?", correct: false },
      { text: "Can you make attention to this part of the contract?", correct: false },
      { text: "Can you do attention to this part of the contract?", correct: false },
    ],
    explanation:
      "The fixed collocation is 'pay attention'. 'Put attention' is a direct translation of 'poner atención'.",
    explanationEs:
      "La colocación fija es 'pay attention'. 'Put attention' es una traducción directa de 'poner atención'.",
  },

  // ─── Slot 20 (Unit 10, translation) ───
  {
    id: 2001,
    slot: 20,
    unit: 10,
    category: "translation",
    prompt: "Which sentence avoids a direct translation from Spanish?",
    promptEs: "¿Qué oración evita una traducción directa del español?",
    options: [
      { text: "I'm hungry. Let's stop somewhere to eat.", correct: true },
      { text: "I have hunger. Let's stop somewhere to eat.", correct: false },
      { text: "I have hungry. Let's stop somewhere to eat.", correct: false },
      { text: "I am with hunger. Let's stop somewhere to eat.", correct: false },
    ],
    explanation:
      "English uses 'be' for physical states: I'm hungry, I'm cold, I'm thirsty. 'Tengo hambre' translated word for word ('I have hunger') sounds foreign.",
    explanationEs:
      "El inglés usa 'be' para estados físicos: I'm hungry, I'm cold, I'm thirsty. 'Tengo hambre' traducido palabra por palabra ('I have hunger') suena extranjero.",
  },
  {
    id: 2002,
    slot: 20,
    unit: 10,
    category: "translation",
    prompt: "Which sentence sounds natural in English rather than translated?",
    promptEs: "¿Qué oración suena natural en inglés y no traducida?",
    options: [
      { text: "She explained the entire process to me step by step.", correct: true },
      { text: "She explained me the entire process step by step.", correct: false },
      { text: "She explained me about the entire process step by step.", correct: false },
      { text: "She me explained the entire process step by step.", correct: false },
    ],
    explanation:
      "'Explain' cannot take the person directly after it. Say 'explain something to someone' — never 'explain me' (from 'me explicó').",
    explanationEs:
      "'Explain' no puede llevar a la persona justo después. Di 'explain something to someone' — nunca 'explain me' (de 'me explicó').",
  },
];
