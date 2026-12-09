// Question-pool variants for the First Steps Into English (Beginner) final exam.
// Each slot's original question lives in exam.ts (its id is the slot number);
// these are the extra interchangeable versions. See ExamQuestion in src/data/course/exam.ts.
import type { ExamQuestion } from "./exam";

export const examVariants: ExamQuestion[] = [
  // ─── Slot 1 (Unit 1, vocabulary) ───
  {
    id: 101,
    slot: 1,
    unit: 1,
    category: "vocabulary",
    prompt: 'What does "important" mean in Spanish?',
    promptEs: '¿Qué significa "important" en español?',
    options: [
      { text: "importante", correct: true },
      { text: "impotente", correct: false },
      { text: "importancia", correct: false },
      { text: "imponente", correct: false },
    ],
    explanation: '"Important" = importante. The -ant ending becomes -ante in Spanish.',
    explanationEs:
      '"Important" = importante. La terminación -ant se convierte en -ante en español.',
  },
  {
    id: 102,
    slot: 1,
    unit: 1,
    category: "vocabulary",
    prompt: 'What does "information" mean in Spanish?',
    promptEs: '¿Qué significa "information" en español?',
    options: [
      { text: "información", correct: true },
      { text: "formación", correct: false },
      { text: "transformación", correct: false },
      { text: "inflación", correct: false },
    ],
    explanation: '"Information" = información. The -tion ending becomes -ción in Spanish.',
    explanationEs:
      '"Information" = información. La terminación -tion se convierte en -ción en español.',
  },

  // ─── Slot 2 (Unit 1, grammar) ───
  {
    id: 201,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Choose the correct sentence.",
    promptEs: "Elige la oración correcta.",
    options: [
      { text: "I want to do it today.", correct: true },
      { text: "I want do it today.", correct: false },
      { text: "I want to doing it today.", correct: false },
      { text: "I to want do it today.", correct: false },
    ],
    explanation: '"I want TO do" — after "want," use "to" + the base verb.',
    explanationEs: '"I want TO do" — después de "want," usa "to" + el verbo base.',
  },
  {
    id: 202,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence is grammatically correct?",
    promptEs: "¿Cuál oración es gramaticalmente correcta?",
    options: [
      { text: "I have to be here tonight.", correct: true },
      { text: "I have be here tonight.", correct: false },
      { text: "I have to being here tonight.", correct: false },
      { text: "I to have be here tonight.", correct: false },
    ],
    explanation: '"I have TO be" — "have to" always keeps "to" before the base verb.',
    explanationEs: '"I have TO be" — "have to" siempre lleva "to" antes del verbo base.',
  },

  // ─── Slot 3 (Unit 2, translation) ───
  {
    id: 301,
    slot: 3,
    unit: 2,
    category: "translation",
    prompt: 'How do you say "Me gustaría leer el libro" in English?',
    promptEs: 'Traduce: "Me gustaría leer el libro"',
    options: [
      { text: "I would like to read the book.", correct: true },
      { text: "I like to read the book.", correct: false },
      { text: "I would like read the book.", correct: false },
      { text: "I would to like read the book.", correct: false },
    ],
    explanation: '"Would like" = gustaría. "I would like TO read" — always "to" before the verb.',
    explanationEs:
      '"Would like" = gustaría. "I would like TO read" — siempre "to" antes del verbo.',
  },
  {
    id: 302,
    slot: 3,
    unit: 2,
    category: "translation",
    prompt: 'How do you say "Me gustaría hablar contigo esta noche" in English?',
    promptEs: 'Traduce: "Me gustaría hablar contigo esta noche"',
    options: [
      { text: "I would like to speak with you tonight.", correct: true },
      { text: "I like to speak with you tonight.", correct: false },
      { text: "I would like speak with you tonight.", correct: false },
      { text: "I would liking to speak with you tonight.", correct: false },
    ],
    explanation:
      '"Would like" = gustaría ("like" = gusta). After "would like," use "to" + the base verb.',
    explanationEs:
      '"Would like" = gustaría ("like" = gusta). Después de "would like," usa "to" + el verbo base.',
  },

  // ─── Slot 4 (Unit 2, vocabulary) ───
  {
    id: 401,
    slot: 4,
    unit: 2,
    category: "vocabulary",
    prompt: 'What does "It wasn\'t good" mean?',
    promptEs: '¿Qué significa "It wasn\'t good"?',
    options: [
      { text: "No fue bueno", correct: true },
      { text: "No es bueno", correct: false },
      { text: "No será bueno", correct: false },
      { text: "No sería bueno", correct: false },
    ],
    explanation: '"Wasn\'t" = was not, the past of "isn\'t." "It wasn\'t" = no fue/no era.',
    explanationEs: '"Wasn\'t" = was not, el pasado de "isn\'t." "It wasn\'t" = no fue/no era.',
  },
  {
    id: 402,
    slot: 4,
    unit: 2,
    category: "vocabulary",
    prompt: 'What does "It was good to see you" mean?',
    promptEs: '¿Qué significa "It was good to see you"?',
    options: [
      { text: "Fue un gusto verte", correct: true },
      { text: "Es un gusto verte", correct: false },
      { text: "Será un gusto verte", correct: false },
      { text: "Sería un gusto verte", correct: false },
    ],
    explanation: '"It was" is past tense: fue/era. You say it after you saw the person.',
    explanationEs: '"It was" está en pasado: fue/era. Lo dices después de ver a la persona.',
  },

  // ─── Slot 5 (Unit 3, grammar) ───
  {
    id: 501,
    slot: 5,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence is correct for he/she?",
    promptEs: "¿Cuál oración es correcta para he/she?",
    options: [
      { text: "He has to go out tonight.", correct: true },
      { text: "He have to go out tonight.", correct: false },
      { text: "He having to go out tonight.", correct: false },
      { text: "He to has go out tonight.", correct: false },
    ],
    explanation: 'With he/she/it, "have to" becomes "HAS to."',
    explanationEs: 'Con he/she/it, "have to" se convierte en "HAS to."',
  },
  {
    id: 502,
    slot: 5,
    unit: 3,
    category: "grammar",
    prompt: "Which negative sentence is correct for third person?",
    promptEs: "¿Cuál oración negativa es correcta para la tercera persona?",
    options: [
      { text: "She doesn't want to do it tomorrow.", correct: true },
      { text: "She don't want to do it tomorrow.", correct: false },
      { text: "She doesn't wants to do it tomorrow.", correct: false },
      { text: "She not want to do it tomorrow.", correct: false },
    ],
    explanation:
      'He/she/it uses "doesn\'t" in the negative. The -s moves to "doesn\'t," so "want" has no -s.',
    explanationEs:
      'He/she/it usa "doesn\'t" en negativo. La -s pasa a "doesn\'t," así que "want" no lleva -s.',
  },

  // ─── Slot 6 (Unit 4, translation) ───
  {
    id: 601,
    slot: 6,
    unit: 4,
    category: "translation",
    prompt: 'How do you say "Quiero decirte algo importante" in English?',
    promptEs: 'Traduce: "Quiero decirte algo importante"',
    options: [
      { text: "I want to tell you something important.", correct: true },
      { text: "I want to say you something important.", correct: false },
      { text: "I want tell you something important.", correct: false },
      { text: "I want to tell to you something important.", correct: false },
    ],
    explanation:
      '"Decirte" = tell you. Use "tell" (not "say") when a person comes right after it, with no "to."',
    explanationEs:
      '"Decirte" = tell you. Usa "tell" (no "say") cuando una persona va justo después, sin "to."',
  },
  {
    id: 602,
    slot: 6,
    unit: 4,
    category: "translation",
    prompt: 'How do you say "No tienes que explicar" in English?',
    promptEs: 'Traduce: "No tienes que explicar"',
    options: [
      { text: "You don't have to explain.", correct: true },
      { text: "You don't have to explaining.", correct: false },
      { text: "You not have to explain.", correct: false },
      { text: "You haven't to explain.", correct: false },
    ],
    explanation: '"No tienes que" = you don\'t have to. Use "don\'t" + "have to" + the verb.',
    explanationEs: '"No tienes que" = you don\'t have to. Usa "don\'t" + "have to" + el verbo.',
  },

  // ─── Slot 7 (Unit 4, vocabulary) ───
  {
    id: 701,
    slot: 7,
    unit: 4,
    category: "vocabulary",
    prompt: 'What does "last night" mean in Spanish?',
    promptEs: '¿Qué significa "last night" en español?',
    options: [
      { text: "anoche", correct: true },
      { text: "esta noche", correct: false },
      { text: "toda la noche", correct: false },
      { text: "mañana en la noche", correct: false },
    ],
    explanation: '"Last night" = anoche. "Tonight" is esta noche.',
    explanationEs: '"Last night" = anoche. "Tonight" es esta noche.',
  },
  {
    id: 702,
    slot: 7,
    unit: 4,
    category: "vocabulary",
    prompt: 'What does "what happened" mean in Spanish?',
    promptEs: '¿Qué significa "what happened" en español?',
    options: [
      { text: "qué pasó", correct: true },
      { text: "qué pasa", correct: false },
      { text: "qué va a pasar", correct: false },
      { text: "por qué pasó", correct: false },
    ],
    explanation: '"What happened" = qué pasó. "Happened" is the past of "happen."',
    explanationEs: '"What happened" = qué pasó. "Happened" es el pasado de "happen."',
  },

  // ─── Slot 8 (Unit 5, grammar) ───
  {
    id: 801,
    slot: 8,
    unit: 5,
    category: "grammar",
    prompt: 'What does "She just arrived" express?',
    promptEs: '¿Qué expresa "She just arrived"?',
    options: [
      { text: "She arrived a moment ago", correct: true },
      { text: "She is going to arrive soon", correct: false },
      { text: "She arrives every day", correct: false },
      { text: "She never arrived", correct: false },
    ],
    explanation: '"Just" + past verb = acabar de. "She just arrived" = acaba de llegar.',
    explanationEs: '"Just" + verbo en pasado = acabar de. "She just arrived" = acaba de llegar.',
  },
  {
    id: 802,
    slot: 8,
    unit: 5,
    category: "grammar",
    prompt: 'What does "He just called me" mean?',
    promptEs: '¿Qué significa "He just called me"?',
    options: [
      { text: "He called me very recently", correct: true },
      { text: "He is going to call me tomorrow", correct: false },
      { text: "He calls me every day", correct: false },
      { text: "He never calls me", correct: false },
    ],
    explanation: '"He just called me" = me acaba de llamar. The call happened moments ago.',
    explanationEs: '"He just called me" = me acaba de llamar. La llamada ocurrió hace momentos.',
  },

  // ─── Slot 9 (Unit 6, grammar) ───
  {
    id: 901,
    slot: 9,
    unit: 6,
    category: "grammar",
    prompt: "Which sentence is correct (no double negative)?",
    promptEs: "¿Cuál oración es correcta (sin doble negación)?",
    options: [
      { text: "No one knows what happened.", correct: true },
      { text: "No one doesn't know what happened.", correct: false },
      { text: "No one never knows what happened.", correct: false },
      { text: "No one don't know what happened.", correct: false },
    ],
    explanation: '"No one" is already negative. Don\'t add "doesn\'t," "don\'t," or "never."',
    explanationEs: '"No one" ya es negativo. No agregues "doesn\'t," "don\'t" ni "never."',
  },
  {
    id: 902,
    slot: 9,
    unit: 6,
    category: "grammar",
    prompt: "Which sentence avoids the double negative?",
    promptEs: "¿Cuál oración evita la doble negación?",
    options: [
      { text: "You shouldn't tell anyone about this.", correct: true },
      { text: "You shouldn't tell nobody about this.", correct: false },
      { text: "You shouldn't tell no one about this.", correct: false },
      { text: "You shouldn't never tell anyone about this.", correct: false },
    ],
    explanation:
      'After a negative like "shouldn\'t," use "anyone" — not "nobody" or "no one." One negative is enough.',
    explanationEs:
      'Después de un negativo como "shouldn\'t," usa "anyone" — no "nobody" ni "no one." Una negación es suficiente.',
  },

  // ─── Slot 10 (Unit 6, translation) ───
  {
    id: 1001,
    slot: 10,
    unit: 6,
    category: "translation",
    prompt: 'How do you say "Ella debería poder llamarte esta noche" in English?',
    promptEs: 'Traduce: "Ella debería poder llamarte esta noche"',
    options: [
      { text: "She should be able to call you tonight.", correct: true },
      { text: "She should can call you tonight.", correct: false },
      { text: "She should to be able call you tonight.", correct: false },
      { text: "She must be able to call you tonight.", correct: false },
    ],
    explanation: '"Debería poder" = should be able to. Never "should can."',
    explanationEs: '"Debería poder" = should be able to. Nunca "should can."',
  },
  {
    id: 1002,
    slot: 10,
    unit: 6,
    category: "translation",
    prompt: 'How do you say "Él debería poder explicar qué pasó" in English?',
    promptEs: 'Traduce: "Él debería poder explicar qué pasó"',
    options: [
      { text: "He should be able to explain what happened.", correct: true },
      { text: "He should can explain what happened.", correct: false },
      { text: "He should be able explain what happened.", correct: false },
      { text: "He shoulds be able to explain what happened.", correct: false },
    ],
    explanation:
      '"Should be able TO explain." "Should" never takes -s, and you can\'t stack it with "can."',
    explanationEs:
      '"Should be able TO explain." "Should" nunca lleva -s, y no puedes juntarlo con "can."',
  },

  // ─── Slot 11 (Unit 7, grammar) ───
  {
    id: 1101,
    slot: 11,
    unit: 7,
    category: "grammar",
    prompt: 'What is the difference between "We should go" and "We have to go"?',
    promptEs: '¿Cuál es la diferencia entre "We should go" y "We have to go"?',
    options: [
      { text: "Should = it's a good idea. Have to = it's necessary.", correct: true },
      { text: "They mean exactly the same.", correct: false },
      { text: "Should = it's necessary. Have to = it's a good idea.", correct: false },
      { text: "Should is past tense. Have to is present tense.", correct: false },
    ],
    explanation:
      '"Should" gives advice — a good idea. "Have to" is an obligation — you need to do it.',
    explanationEs:
      '"Should" da un consejo — una buena idea. "Have to" es una obligación — necesitas hacerlo.',
  },
  {
    id: 1102,
    slot: 11,
    unit: 7,
    category: "grammar",
    prompt: 'What is the difference between "We shouldn\'t go" and "We can\'t go"?',
    promptEs: '¿Cuál es la diferencia entre "We shouldn\'t go" y "We can\'t go"?',
    options: [
      { text: "Shouldn't = not a good idea. Can't = impossible.", correct: true },
      { text: "They mean the same thing.", correct: false },
      { text: "Shouldn't = impossible. Can't = not a good idea.", correct: false },
      { text: "Shouldn't is informal. Can't is formal.", correct: false },
    ],
    explanation:
      "\"Shouldn't\" is advice: it's a bad idea, but it's possible. \"Can't\" means it's impossible.",
    explanationEs:
      '"Shouldn\'t" es un consejo: es mala idea, pero es posible. "Can\'t" significa que es imposible.',
  },

  // ─── Slot 12 (Unit 7, vocabulary) ───
  {
    id: 1201,
    slot: 12,
    unit: 7,
    category: "vocabulary",
    prompt: 'What does "reasonable" mean in Spanish?',
    promptEs: '¿Qué significa "reasonable" en español?',
    options: [
      { text: "razonable", correct: true },
      { text: "responsable", correct: false },
      { text: "recomendable", correct: false },
      { text: "realizable", correct: false },
    ],
    explanation: '"Reasonable" = razonable. Another member of the -able cognate family.',
    explanationEs: '"Reasonable" = razonable. Otro miembro de la familia de cognados -able.',
  },
  {
    id: 1202,
    slot: 12,
    unit: 7,
    category: "vocabulary",
    prompt: 'What does "acceptable" mean in Spanish?',
    promptEs: '¿Qué significa "acceptable" en español?',
    options: [
      { text: "aceptable", correct: true },
      { text: "adaptable", correct: false },
      { text: "accesible", correct: false },
      { text: "agradable", correct: false },
    ],
    explanation: '"Acceptable" = aceptable. The -able ending stays the same in both languages.',
    explanationEs:
      '"Acceptable" = aceptable. La terminación -able se mantiene igual en ambos idiomas.',
  },

  // ─── Slot 13 (Unit 8, translation) ───
  {
    id: 1301,
    slot: 13,
    unit: 8,
    category: "translation",
    prompt: 'How do you say "No tengo ganas de trabajar hoy" in English?',
    promptEs: 'Traduce: "No tengo ganas de trabajar hoy"',
    options: [
      { text: "I don't feel like working today.", correct: true },
      { text: "I don't feel like work today.", correct: false },
      { text: "I don't feel working today.", correct: false },
      { text: "I don't have feeling to work today.", correct: false },
    ],
    explanation:
      '"I don\'t feel like" + -ing verb = no tengo ganas de. "I don\'t feel like WORKING."',
    explanationEs:
      '"I don\'t feel like" + verbo en -ing = no tengo ganas de. "I don\'t feel like WORKING."',
  },
  {
    id: 1302,
    slot: 13,
    unit: 8,
    category: "translation",
    prompt: 'How do you say "¿Tienes ganas de salir esta noche?" in English?',
    promptEs: 'Traduce: "¿Tienes ganas de salir esta noche?"',
    options: [
      { text: "Do you feel like going out tonight?", correct: true },
      { text: "Do you feel like go out tonight?", correct: false },
      { text: "Do you feel going out tonight?", correct: false },
      { text: "Do you have feeling to go out tonight?", correct: false },
    ],
    explanation: '"Do you feel like" + -ing verb = ¿tienes ganas de? "Do you feel like GOING out?"',
    explanationEs:
      '"Do you feel like" + verbo en -ing = ¿tienes ganas de? "Do you feel like GOING out?"',
  },

  // ─── Slot 14 (Unit 8, grammar) ───
  {
    id: 1401,
    slot: 14,
    unit: 8,
    category: "grammar",
    prompt: 'Which sentence correctly uses "I wonder where"?',
    promptEs: '¿Cuál oración usa "I wonder where" correctamente?',
    options: [
      { text: "I wonder where they are.", correct: true },
      { text: "I wonder where are they.", correct: false },
      { text: "I wonder where do they are.", correct: false },
      { text: "I wonder they are where.", correct: false },
    ],
    explanation:
      '"I wonder where THEY ARE" uses statement word order. It\'s not a direct question.',
    explanationEs:
      '"I wonder where THEY ARE" usa orden de declaración. No es una pregunta directa.',
  },
  {
    id: 1402,
    slot: 14,
    unit: 8,
    category: "grammar",
    prompt: "Which sentence correctly asks where the restaurant is?",
    promptEs: "¿Cuál oración pregunta correctamente dónde está el restaurante?",
    options: [
      { text: "Can you tell me where the restaurant is?", correct: true },
      { text: "Can you tell me where is the restaurant?", correct: false },
      { text: "Can you tell me where does the restaurant is?", correct: false },
      { text: "Can you tell me the restaurant where is?", correct: false },
    ],
    explanation:
      'After "Can you tell me where...," use statement order: "where THE RESTAURANT IS."',
    explanationEs:
      'Después de "Can you tell me where...," usa orden de declaración: "where THE RESTAURANT IS."',
  },

  // ─── Slot 15 (Unit 9, grammar) ───
  {
    id: 1501,
    slot: 15,
    unit: 9,
    category: "grammar",
    prompt: 'Choose the correct sentence with "used to".',
    promptEs: 'Elige la oración correcta con "used to".',
    options: [
      { text: "She used to live here.", correct: true },
      { text: "She used to living here.", correct: false },
      { text: "She use to live here.", correct: false },
      { text: "She used to lives here.", correct: false },
    ],
    explanation: '"Used to" + base verb, for every person: "she used to LIVE" (no -ing, no -s).',
    explanationEs:
      '"Used to" + verbo base, para todas las personas: "she used to LIVE" (sin -ing, sin -s).',
  },
  {
    id: 1502,
    slot: 15,
    unit: 9,
    category: "grammar",
    prompt: 'Which "used to" sentence is grammatically correct?',
    promptEs: '¿Cuál oración con "used to" es gramaticalmente correcta?',
    options: [
      { text: "We used to have dinner there every day.", correct: true },
      { text: "We used to having dinner there every day.", correct: false },
      { text: "We use to have dinner there every day.", correct: false },
      { text: "We used have dinner there every day.", correct: false },
    ],
    explanation:
      '"Used to" + base verb: "we used to HAVE." Keep "to," and always write "used," not "use."',
    explanationEs:
      '"Used to" + verbo base: "we used to HAVE." Conserva el "to," y siempre escribe "used," no "use."',
  },

  // ─── Slot 16 (Unit 9, grammar) ───
  {
    id: 1601,
    slot: 16,
    unit: 9,
    category: "grammar",
    prompt: 'What is the difference between "was" and "were"?',
    promptEs: '¿Cuál es la diferencia entre "was" y "were"?',
    options: [
      { text: '"Was" goes with I/he/she/it. "Were" goes with we/you/they.', correct: true },
      { text: '"Was" is for one-time events. "Were" is for repeated events in the past.', correct: false },
      { text: '"Was" is formal. "Were" is informal.', correct: false },
      { text: '"Was" is present tense. "Were" is past tense.', correct: false },
    ],
    explanation: 'Both are the past of "be." "I was at the party." "We were there every day."',
    explanationEs:
      'Los dos son el pasado de "be." "I was at the party." "We were there every day."',
  },
  {
    id: 1602,
    slot: 16,
    unit: 9,
    category: "grammar",
    prompt: 'What is the difference between "because" and "that\'s why"?',
    promptEs: '¿Cuál es la diferencia entre "because" y "that\'s why"?',
    options: [
      { text: '"Because" gives the reason. "That\'s why" gives the result.', correct: true },
      { text: "They are used in exactly the same position.", correct: false },
      { text: '"Because" gives the result. "That\'s why" gives the reason.', correct: false },
      { text: '"That\'s why" is only used in questions.', correct: false },
    ],
    explanation:
      '"I left BECAUSE the food was terrible" (reason). "The food was terrible — THAT\'S WHY I left" (result).',
    explanationEs:
      '"I left BECAUSE the food was terrible" (razón). "The food was terrible — THAT\'S WHY I left" (resultado).',
  },

  // ─── Slot 17 (Unit 9, vocabulary) ───
  {
    id: 1701,
    slot: 17,
    unit: 9,
    category: "vocabulary",
    prompt: 'What does "at first" mean in Spanish?',
    promptEs: '¿Qué significa "at first" en español?',
    options: [
      { text: "al principio", correct: true },
      { text: "al final", correct: false },
      { text: "de vez en cuando", correct: false },
      { text: "a veces", correct: false },
    ],
    explanation: '"At first" = al principio. It opens a story before things change.',
    explanationEs: '"At first" = al principio. Abre una historia antes de que algo cambie.',
  },
  {
    id: 1702,
    slot: 17,
    unit: 9,
    category: "vocabulary",
    prompt: 'What does "a long time ago" mean in Spanish?',
    promptEs: '¿Qué significa "a long time ago" en español?',
    options: [
      { text: "hace mucho tiempo", correct: true },
      { text: "hace poco tiempo", correct: false },
      { text: "dentro de mucho tiempo", correct: false },
      { text: "todo el tiempo", correct: false },
    ],
    explanation: '"A long time ago" = hace mucho tiempo. Used to set a story far in the past.',
    explanationEs:
      '"A long time ago" = hace mucho tiempo. Se usa para ubicar una historia en el pasado lejano.',
  },

  // ─── Slot 18 (Unit 10, translation) ───
  {
    id: 1801,
    slot: 18,
    unit: 10,
    category: "translation",
    prompt: 'How do you say "Ella me va a llamar esta noche" in English?',
    promptEs: 'Traduce: "Ella me va a llamar esta noche"',
    options: [
      { text: "She's going to call me tonight.", correct: true },
      { text: "She going to call me tonight.", correct: false },
      { text: "She's go to call me tonight.", correct: false },
      { text: "She will going to call me tonight.", correct: false },
    ],
    explanation: '"Going to" needs "is" before it. "She IS going to" (she\'s going to) = va a.',
    explanationEs: '"Going to" necesita "is" antes. "She IS going to" (she\'s going to) = va a.',
  },
  {
    id: 1802,
    slot: 18,
    unit: 10,
    category: "translation",
    prompt: 'How do you say "Vamos a cenar en el nuevo restaurante" in English?',
    promptEs: 'Traduce: "Vamos a cenar en el nuevo restaurante"',
    options: [
      { text: "We're going to have dinner at the new restaurant.", correct: true },
      { text: "We going to have dinner at the new restaurant.", correct: false },
      { text: "We're go to have dinner at the new restaurant.", correct: false },
      { text: "We will going to have dinner at the new restaurant.", correct: false },
    ],
    explanation: '"Going to" needs "are" with "we." "We ARE going to" (we\'re going to) = vamos a.',
    explanationEs:
      '"Going to" necesita "are" con "we." "We ARE going to" (we\'re going to) = vamos a.',
  },

  // ─── Slot 19 (Unit 10, grammar) ───
  {
    id: 1901,
    slot: 19,
    unit: 10,
    category: "grammar",
    prompt: "Which sentence about meaning is correct?",
    promptEs: "¿Cuál oración sobre el significado es correcta?",
    options: [
      { text: "I don't know what it means.", correct: true },
      { text: "I don't know what does it mean.", correct: false },
      { text: "I don't know what it mean.", correct: false },
      { text: "I don't know what means it.", correct: false },
    ],
    explanation:
      'Inside a sentence, there is no "does": "what it MEANS." With "it," the verb takes -s.',
    explanationEs:
      'Dentro de una oración, no se usa "does": "what it MEANS." Con "it," el verbo lleva -s.',
  },
  {
    id: 1902,
    slot: 19,
    unit: 10,
    category: "grammar",
    prompt: 'Which is the correct way to ask what "extraordinary" means?',
    promptEs: '¿Cuál es la forma correcta de preguntar qué significa "extraordinary"?',
    options: [
      { text: 'What does "extraordinary" mean?', correct: true },
      { text: 'What "extraordinary" means?', correct: false },
      { text: 'What does "extraordinary" means?', correct: false },
      { text: 'What is "extraordinary" mean?', correct: false },
    ],
    explanation: '"What does ... MEAN?" — "does" is the helper verb, so "mean" stays in base form.',
    explanationEs:
      '"What does ... MEAN?" — "does" es el verbo auxiliar, así que "mean" queda en forma base.',
  },

  // ─── Slot 20 (Unit 10, translation) ───
  {
    id: 2001,
    slot: 20,
    unit: 10,
    category: "translation",
    prompt: "Which sentence uses past, present, and future correctly?",
    promptEs: "¿Cuál oración usa pasado, presente y futuro correctamente?",
    options: [
      {
        text: "She was nervous yesterday, but now she feels comfortable and she's going to do it.",
        correct: true,
      },
      {
        text: "She is nervous yesterday, but now she feels comfortable and she's going to do it.",
        correct: false,
      },
      {
        text: "She was nervous yesterday, but now she feel comfortable and she going to do it.",
        correct: false,
      },
      {
        text: "She was nervous yesterday, but now she felt comfortable and she will going to do it.",
        correct: false,
      },
    ],
    explanation:
      'Past: "was nervous yesterday." Present: "now she feels." Future: "she\'s going to." Three time frames in one sentence.',
    explanationEs:
      'Pasado: "was nervous yesterday." Presente: "now she feels." Futuro: "she\'s going to." Tres marcos temporales en una oración.',
  },
  {
    id: 2002,
    slot: 20,
    unit: 10,
    category: "translation",
    prompt: "Choose the sentence with correct past, present, and future verbs.",
    promptEs: "Elige la oración con verbos correctos en pasado, presente y futuro.",
    options: [
      {
        text: "We were there last week, we want to go again, and we're going to call them tomorrow.",
        correct: true,
      },
      {
        text: "We was there last week, we want to go again, and we're going to call them tomorrow.",
        correct: false,
      },
      {
        text: "We were there last week, we wants to go again, and we going to call them tomorrow.",
        correct: false,
      },
      {
        text: "We were there last week, we want to go again, and we will going to call them tomorrow.",
        correct: false,
      },
    ],
    explanation:
      'Past: "we were there last week." Present: "we want." Future: "we\'re going to call." Three time frames in one sentence.',
    explanationEs:
      'Pasado: "we were there last week." Presente: "we want." Futuro: "we\'re going to call." Tres marcos temporales en una oración.',
  },
];
