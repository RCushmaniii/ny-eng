// Question-pool variants for the Intermediate final exam.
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
    prompt: "What does 'figure out' mean?",
    promptEs: "¿Qué significa 'figure out'?",
    options: [
      { text: "to understand or solve something", correct: true },
      { text: "to draw a picture of someone", correct: false },
      { text: "to leave a place without permission", correct: false },
      { text: "to count money out loud", correct: false },
    ],
    explanation:
      "'Figure out' means to understand or solve something after thinking about it: 'I can't figure out why the report isn't working.'",
    explanationEs:
      "'Figure out' significa entender o resolver algo después de pensarlo: 'I can't figure out why the report isn't working.'",
  },
  {
    id: 102,
    slot: 1,
    unit: 1,
    category: "vocabulary",
    prompt: "What does 'end up' mean?",
    promptEs: "¿Qué significa 'end up'?",
    options: [
      { text: "to be in a situation you didn't plan", correct: true },
      { text: "to finish a meeting on time", correct: false },
      { text: "to wake up very early", correct: false },
      { text: "to climb to the top of something", correct: false },
    ],
    explanation:
      "'End up' means to be in a situation you didn't plan or expect: 'I went to the store for milk and ended up spending $200.'",
    explanationEs:
      "'End up' significa terminar en una situación que no planeaste ni esperabas: 'Fui a la tienda por leche y terminé gastando $200.'",
  },

  // ─── Slot 2 (Unit 1, grammar) ───
  {
    id: 201,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence uses 'since' correctly with the present perfect?",
    promptEs: "¿Qué oración usa 'since' correctamente con el presente perfecto?",
    options: [
      { text: "She has worked here since 2020.", correct: true },
      { text: "She has worked here for 2020.", correct: false },
      { text: "She works here since 2020.", correct: false },
      { text: "She is working here since 2020.", correct: false },
    ],
    explanation:
      "Use 'since' with a starting point (2020) and the present perfect ('has worked') for a situation that continues now. Spanish 'desde' with the present tense does not translate word for word.",
    explanationEs:
      "Usa 'since' con un punto de inicio (2020) y el presente perfecto ('has worked') para una situación que continúa ahora. El 'desde' del español con presente no se traduce palabra por palabra.",
  },
  {
    id: 202,
    slot: 2,
    unit: 1,
    category: "grammar",
    prompt: "Which sentence correctly describes a situation that is still true?",
    promptEs: "¿Qué oración describe correctamente una situación que sigue siendo cierta?",
    options: [
      { text: "They have been married for twenty years.", correct: true },
      { text: "They are married for twenty years.", correct: false },
      { text: "They have been married since twenty years.", correct: false },
      { text: "They were married for twenty years.", correct: false },
    ],
    explanation:
      "Present perfect + 'for' + a duration describes something that started in the past and is still true. 'Were married' means the marriage is over, and 'since' needs a starting point, not a duration.",
    explanationEs:
      "Presente perfecto + 'for' + una duración describe algo que empezó en el pasado y sigue siendo cierto. 'Were married' significa que el matrimonio ya terminó, y 'since' necesita un punto de inicio, no una duración.",
  },

  // ─── Slot 3 (Unit 2, grammar) ───
  {
    id: 301,
    slot: 3,
    unit: 2,
    category: "grammar",
    prompt: "Which sentence uses the present perfect continuous correctly?",
    promptEs: "¿Qué oración usa correctamente el presente perfecto continuo?",
    options: [
      { text: "We have been waiting for your reply all week.", correct: true },
      { text: "We have been wait for your reply all week.", correct: false },
      { text: "We have waiting for your reply all week.", correct: false },
      { text: "We are been waiting for your reply all week.", correct: false },
    ],
    explanation:
      "Present perfect continuous = have/has + been + verb-ing. 'Have been waiting' is the only complete form.",
    explanationEs:
      "El presente perfecto continuo = have/has + been + verbo-ing. 'Have been waiting' es la única forma completa.",
  },
  {
    id: 302,
    slot: 3,
    unit: 2,
    category: "grammar",
    prompt: "Choose the correct present perfect continuous question:",
    promptEs: "Elige la pregunta correcta en presente perfecto continuo:",
    options: [
      { text: "How long have you been working here?", correct: true },
      { text: "How long you have been working here?", correct: false },
      { text: "How long have you been work here?", correct: false },
      { text: "How long are you been working here?", correct: false },
    ],
    explanation:
      "In questions, 'have' moves before the subject: How long + have + you + been + verb-ing?",
    explanationEs:
      "En las preguntas, 'have' va antes del sujeto: How long + have + you + been + verbo-ing?",
  },

  // ─── Slot 4 (Unit 2, vocabulary) ───
  {
    id: 401,
    slot: 4,
    unit: 2,
    category: "vocabulary",
    prompt: "What does 'put off' mean in business English?",
    promptEs: "¿Qué significa 'put off' en inglés de negocios?",
    options: [
      { text: "to delay something to a later time", correct: true },
      { text: "to switch off a machine", correct: false },
      { text: "to place something on a desk", correct: false },
      { text: "to remove your jacket", correct: false },
    ],
    explanation:
      "'Put off' means to postpone: 'We had to put off the launch until next quarter.' It is the everyday way to say 'postpone' in meetings.",
    explanationEs:
      "'Put off' significa posponer: 'We had to put off the launch until next quarter.' Es la forma cotidiana de decir 'postpone' en las juntas.",
  },
  {
    id: 402,
    slot: 4,
    unit: 2,
    category: "vocabulary",
    prompt: "What does 'take over' mean at work?",
    promptEs: "¿Qué significa 'take over' en el trabajo?",
    options: [
      { text: "to assume responsibility for something", correct: true },
      { text: "to finish a task early", correct: false },
      { text: "to quit a job suddenly", correct: false },
      { text: "to give a task to someone else", correct: false },
    ],
    explanation:
      "'Take over' means to assume control or responsibility: 'Sarah will take over the project while John is on leave.'",
    explanationEs:
      "'Take over' significa asumir el control o la responsabilidad de algo: 'Sarah will take over the project while John is on leave.'",
  },

  // ─── Slot 5 (Unit 3, grammar) ───
  {
    id: 501,
    slot: 5,
    unit: 3,
    category: "grammar",
    prompt: "Which first conditional sentence is correct?",
    promptEs: "¿Qué oración del primer condicional es correcta?",
    options: [
      { text: "If you miss the train, you'll have to wait an hour.", correct: true },
      { text: "If you will miss the train, you'll have to wait an hour.", correct: false },
      { text: "If you would miss the train, you'll have to wait an hour.", correct: false },
      { text: "If you miss the train, you had to wait an hour.", correct: false },
    ],
    explanation:
      "First conditional = If + present simple, will ('ll) + base verb. The if-clause never takes 'will' or 'would'.",
    explanationEs:
      "Primer condicional = If + presente simple, will ('ll) + verbo base. La cláusula 'if' nunca lleva 'will' ni 'would'.",
  },
  {
    id: 502,
    slot: 5,
    unit: 3,
    category: "grammar",
    prompt: "Which sentence is correct when the 'if' clause comes second?",
    promptEs: "¿Qué oración es correcta cuando la cláusula 'if' va al final?",
    options: [
      { text: "She will call us if her flight is delayed.", correct: true },
      { text: "She will call us if her flight will be delayed.", correct: false },
      { text: "She calls us if her flight will be delayed.", correct: false },
      { text: "She would call us if her flight will be delayed.", correct: false },
    ],
    explanation:
      "The order can change, but the rule stays the same: present simple after 'if' ('is delayed') and 'will' in the result clause.",
    explanationEs:
      "El orden puede cambiar, pero la regla es la misma: presente simple después de 'if' ('is delayed') y 'will' en la cláusula del resultado.",
  },

  // ─── Slot 6 (Unit 3, vocabulary) ───
  {
    id: 601,
    slot: 6,
    unit: 3,
    category: "vocabulary",
    prompt: "Which sentence uses the correct hotel phrasal verb?",
    promptEs: "¿Qué oración usa el phrasal verb de hotel correcto?",
    options: [
      { text: "We need to check in at the hotel before 3 PM.", correct: true },
      { text: "We need to check on at the hotel before 3 PM.", correct: false },
      { text: "We need to check up at the hotel before 3 PM.", correct: false },
      { text: "We need to check over at the hotel before 3 PM.", correct: false },
    ],
    explanation:
      "'Check in' means to register when you arrive at a hotel or airport. Its opposite is 'check out', when you leave the hotel.",
    explanationEs:
      "'Check in' significa registrarte al llegar a un hotel o aeropuerto. Lo opuesto es 'check out', cuando dejas el hotel.",
  },
  {
    id: 602,
    slot: 6,
    unit: 3,
    category: "vocabulary",
    prompt: "Which sentence uses 'drop off' correctly?",
    promptEs: "¿Qué oración usa 'drop off' correctamente?",
    options: [
      { text: "Can you drop me off at the hotel?", correct: true },
      { text: "Can you drop off me at the hotel?", correct: false },
      { text: "Can you drop me out at the hotel?", correct: false },
      { text: "Can you drop me down at the hotel?", correct: false },
    ],
    explanation:
      "'Drop off' means to leave someone at a place in your car. With a pronoun, the pronoun goes in the middle: 'drop me off', never 'drop off me'.",
    explanationEs:
      "'Drop off' significa dejar a alguien en un lugar con tu carro. Con un pronombre, el pronombre va en medio: 'drop me off', nunca 'drop off me'.",
  },

  // ─── Slot 7 (Unit 4, translation) ───
  {
    id: 701,
    slot: 7,
    unit: 4,
    category: "translation",
    prompt:
      'How do you say "¿Te importaría ayudarme a mover unas cajas el domingo?" in polite English?',
    promptEs: 'Traduce al inglés cortés: "¿Te importaría ayudarme a mover unas cajas el domingo?"',
    options: [
      { text: "Would you mind helping me move some boxes on Sunday?", correct: true },
      { text: "Would you mind to help me move some boxes on Sunday?", correct: false },
      { text: "Do you mind help me move some boxes on Sunday?", correct: false },
      { text: "Can you to help me move some boxes on Sunday?", correct: false },
    ],
    explanation:
      "'Would you mind' is the polite request formula for '¿Te importaría?', and it is always followed by verb-ing: 'Would you mind helping...?'",
    explanationEs:
      "'Would you mind' es la fórmula cortés para '¿Te importaría?', y siempre va seguida de verbo-ing: 'Would you mind helping...?'",
  },
  {
    id: 702,
    slot: 7,
    unit: 4,
    category: "translation",
    prompt: 'How do you say "¿Sería posible cambiarlo al domingo?" in polite English?',
    promptEs: 'Traduce al inglés cortés: "¿Sería posible cambiarlo al domingo?"',
    options: [
      { text: "Would it be possible to push it to Sunday?", correct: true },
      { text: "Would be possible to push it to Sunday?", correct: false },
      { text: "Is possible push it to Sunday?", correct: false },
      { text: "It would be possible push it to Sunday?", correct: false },
    ],
    explanation:
      "'Would it be possible to...?' is the most diplomatic way to request a change. English always needs the subject 'it', which Spanish leaves out.",
    explanationEs:
      "'Would it be possible to...?' es la forma más diplomática de pedir un cambio. El inglés siempre necesita el sujeto 'it', que el español omite.",
  },

  // ─── Slot 8 (Unit 4, grammar) ───
  {
    id: 801,
    slot: 8,
    unit: 4,
    category: "grammar",
    prompt: "Which second conditional sentence is correct?",
    promptEs: "¿Qué oración del segundo condicional es correcta?",
    options: [
      { text: "If I had more time, I would travel more.", correct: true },
      { text: "If I would have more time, I would travel more.", correct: false },
      { text: "If I have more time, I would travel more.", correct: false },
      { text: "If I had more time, I will travel more.", correct: false },
    ],
    explanation:
      "Second conditional = If + past simple, would + base verb. Never put 'would' in the if-clause.",
    explanationEs:
      "Segundo condicional = If + pasado simple, would + verbo base. Nunca pongas 'would' en la cláusula 'if'.",
  },
  {
    id: 802,
    slot: 8,
    unit: 4,
    category: "grammar",
    prompt: "Choose the correct hypothetical question:",
    promptEs: "Elige la pregunta hipotética correcta:",
    options: [
      { text: "What would you do if you won the lottery?", correct: true },
      { text: "What would you do if you would win the lottery?", correct: false },
      { text: "What would you do if you will win the lottery?", correct: false },
      { text: "What will you do if you would win the lottery?", correct: false },
    ],
    explanation:
      "Hypothetical questions follow the second conditional: 'would' in the main clause and the past simple ('won') after 'if'.",
    explanationEs:
      "Las preguntas hipotéticas siguen el segundo condicional: 'would' en la cláusula principal y pasado simple ('won') después de 'if'.",
  },

  // ─── Slot 9 (Unit 5, grammar) ───
  {
    id: 901,
    slot: 9,
    unit: 5,
    category: "grammar",
    prompt: "Which sentence orders the two past events correctly?",
    promptEs: "¿Qué oración ordena correctamente los dos eventos pasados?",
    options: [
      { text: "After I had finished my work, I went home.", correct: true },
      { text: "After I had finished my work, I had gone home.", correct: false },
      { text: "After I have finished my work, I went home.", correct: false },
      { text: "After I finished my work, I had gone home.", correct: false },
    ],
    explanation:
      "The past perfect ('had finished') marks the EARLIER event. The later event ('went home') stays in the past simple.",
    explanationEs:
      "El pasado perfecto ('had finished') marca el evento ANTERIOR. El evento posterior ('went home') se queda en pasado simple.",
  },
  {
    id: 902,
    slot: 9,
    unit: 5,
    category: "grammar",
    prompt: "Choose the correct past perfect sentence about an earlier experience:",
    promptEs: "Elige la oración correcta en pasado perfecto sobre una experiencia anterior:",
    options: [
      { text: "She had never seen the ocean before that trip.", correct: true },
      { text: "She has never seen the ocean before that trip.", correct: false },
      { text: "She had never saw the ocean before that trip.", correct: false },
      { text: "She was never seeing the ocean before that trip.", correct: false },
    ],
    explanation:
      "Past perfect = had + past participle ('seen', not 'saw'). Use it for experiences up to a point in the past ('before that trip').",
    explanationEs:
      "Pasado perfecto = had + participio ('seen', no 'saw'). Úsalo para experiencias hasta un punto en el pasado ('before that trip').",
  },

  // ─── Slot 10 (Unit 5, grammar) ───
  {
    id: 1001,
    slot: 10,
    unit: 5,
    category: "grammar",
    prompt: 'She said, "I am tired." How do you report it correctly?',
    promptEs: 'Ella dijo: "I am tired." ¿Cómo lo reportas correctamente?',
    options: [
      { text: "She said she was tired.", correct: true },
      { text: "She said me she was tired.", correct: false },
      { text: "She told she was tired.", correct: false },
      { text: "She said she will be tired.", correct: false },
    ],
    explanation:
      "In reported speech, the present 'am' shifts back to 'was'. 'Say' takes no person after it ('said she...'), but 'tell' needs one ('told me she...').",
    explanationEs:
      "En el discurso indirecto, el presente 'am' cambia a 'was'. 'Say' no lleva a la persona después ('said she...'), pero 'tell' sí la necesita ('told me she...').",
  },
  {
    id: 1002,
    slot: 10,
    unit: 5,
    category: "grammar",
    prompt: 'He asked, "Where do you live?" Which report is correct?',
    promptEs: 'Él preguntó: "Where do you live?" ¿Cuál reporte es correcto?',
    options: [
      { text: "He asked me where I lived.", correct: true },
      { text: "He asked me where do I live.", correct: false },
      { text: "He asked me where did I live.", correct: false },
      { text: "He said me where I lived.", correct: false },
    ],
    explanation:
      "Reported questions use statement word order (subject + verb: 'where I lived') with no 'do/did', and the tense shifts back.",
    explanationEs:
      "Las preguntas reportadas usan el orden de una afirmación (sujeto + verbo: 'where I lived') sin 'do/did', y el tiempo verbal retrocede.",
  },

  // ─── Slot 11 (Unit 6, grammar) ───
  {
    id: 1101,
    slot: 11,
    unit: 6,
    category: "grammar",
    prompt: "Which third conditional sentence is correct?",
    promptEs: "¿Qué oración del tercer condicional es correcta?",
    options: [
      { text: "If she had told me, I would have helped.", correct: true },
      { text: "If she would have told me, I would have helped.", correct: false },
      { text: "If she told me, I would have help.", correct: false },
      { text: "If she had told me, I would helped.", correct: false },
    ],
    explanation:
      "Third conditional = If + had + past participle, would have + past participle. 'Would have' never goes in the if-clause.",
    explanationEs:
      "Tercer condicional = If + had + participio, would have + participio. 'Would have' nunca va en la cláusula 'if'.",
  },
  {
    id: 1102,
    slot: 11,
    unit: 6,
    category: "grammar",
    prompt: "Choose the correct sentence about an imagined past:",
    promptEs: "Elige la oración correcta sobre un pasado imaginado:",
    options: [
      {
        text: "We would have won the contract if we had submitted the bid on time.",
        correct: true,
      },
      {
        text: "We would have won the contract if we would have submitted the bid on time.",
        correct: false,
      },
      {
        text: "We will have won the contract if we had submitted the bid on time.",
        correct: false,
      },
      { text: "We would won the contract if we had submitted the bid on time.", correct: false },
    ],
    explanation:
      "Even when the if-clause comes second, the pattern holds: 'would have won' in the result and 'had submitted' after 'if'.",
    explanationEs:
      "Aunque la cláusula 'if' vaya al final, el patrón se mantiene: 'would have won' en el resultado y 'had submitted' después de 'if'.",
  },

  // ─── Slot 12 (Unit 6, vocabulary) ───
  {
    id: 1201,
    slot: 12,
    unit: 6,
    category: "vocabulary",
    prompt: "Which is the most diplomatic way to concede a point?",
    promptEs: "¿Cuál es la forma más diplomática de conceder un punto?",
    options: [
      {
        text: "You may be right about the budget, but the timeline still concerns me.",
        correct: true,
      },
      { text: "I am agree about the budget, but not about the timeline.", correct: false },
      { text: "The budget is fine. The timeline is bad.", correct: false },
      {
        text: "You are right about the budget and completely wrong about the timeline.",
        correct: false,
      },
    ],
    explanation:
      "'You may be right about X, but...' accepts part of the other person's argument before adding your concern. It keeps the conversation open.",
    explanationEs:
      "'You may be right about X, but...' acepta parte del argumento de la otra persona antes de agregar tu preocupación. Mantiene la conversación abierta.",
  },
  {
    id: 1202,
    slot: 12,
    unit: 6,
    category: "vocabulary",
    prompt: "Which is the most polite way to soften your opinion?",
    promptEs: "¿Cuál es la forma más cortés de suavizar tu opinión?",
    options: [
      { text: "I might be wrong, but I think we're underestimating the timeline.", correct: true },
      { text: "You are underestimating the timeline.", correct: false },
      { text: "Obviously, we are underestimating the timeline.", correct: false },
      {
        text: "I am completely sure that everyone here is underestimating the timeline.",
        correct: false,
      },
    ],
    explanation:
      "'I might be wrong, but...' softens your opinion and invites discussion. 'Obviously' and 'I am completely sure' sound arrogant in a professional debate.",
    explanationEs:
      "'I might be wrong, but...' suaviza tu opinión e invita a la conversación. 'Obviously' y 'I am completely sure' suenan arrogantes en un debate profesional.",
  },

  // ─── Slot 13 (Unit 7, grammar) ───
  {
    id: 1301,
    slot: 13,
    unit: 7,
    category: "grammar",
    prompt: "Choose the correct passive voice with 'ought to':",
    promptEs: "Elige la voz pasiva correcta con 'ought to':",
    options: [
      { text: "These symptoms ought to be evaluated by a professional.", correct: true },
      { text: "These symptoms ought to evaluate by a professional.", correct: false },
      { text: "These symptoms ought be evaluated by a professional.", correct: false },
      { text: "These symptoms ought to been evaluated by a professional.", correct: false },
    ],
    explanation:
      "Modal passive = modal + be + past participle. With 'ought to', keep the 'to': 'ought to be evaluated'.",
    explanationEs:
      "Pasiva con modal = modal + be + participio. Con 'ought to', conserva el 'to': 'ought to be evaluated'.",
  },
  {
    id: 1302,
    slot: 13,
    unit: 7,
    category: "grammar",
    prompt: "Which sentence uses the passive voice with 'should' correctly?",
    promptEs: "¿Qué oración usa correctamente la voz pasiva con 'should'?",
    options: [
      { text: "Your blood pressure should be checked every month.", correct: true },
      { text: "Your blood pressure should check every month.", correct: false },
      { text: "Your blood pressure should be check every month.", correct: false },
      { text: "Your blood pressure should being checked every month.", correct: false },
    ],
    explanation:
      "Blood pressure cannot check anything — someone checks it. That is the passive: should + be + past participle ('checked').",
    explanationEs:
      "La presión arterial no puede revisar nada — alguien la revisa. Eso es voz pasiva: should + be + participio ('checked').",
  },

  // ─── Slot 14 (Unit 7, vocabulary) ───
  {
    id: 1401,
    slot: 14,
    unit: 7,
    category: "vocabulary",
    prompt: 'Which English word means "receta" (from the doctor)?',
    promptEs: '¿Qué palabra en inglés significa "receta" (del doctor)?',
    options: [
      { text: "prescription", correct: true },
      { text: "recipe", correct: false },
      { text: "receipt", correct: false },
      { text: "recept", correct: false },
    ],
    explanation:
      "A doctor's 'receta' is a 'prescription'. 'Recipe' is a false friend: it is for cooking. A 'receipt' is the ticket you get when you pay.",
    explanationEs:
      "La receta del doctor es 'prescription'. 'Recipe' es un falso amigo: es para cocinar. 'Receipt' es el ticket que te dan cuando pagas.",
  },
  {
    id: 1402,
    slot: 14,
    unit: 7,
    category: "vocabulary",
    prompt: 'Which English word means "embarazada"?',
    promptEs: '¿Qué palabra en inglés significa "embarazada"?',
    options: [
      { text: "pregnant", correct: true },
      { text: "embarrassed", correct: false },
      { text: "embarrassing", correct: false },
      { text: "ashamed", correct: false },
    ],
    explanation:
      "'Embarazada' = 'pregnant'. 'Embarrassed' is a false friend: it means feeling shame. If you tell a doctor 'I'm embarrassed', they will think you feel ashamed, not that you are expecting a baby.",
    explanationEs:
      "'Embarazada' = 'pregnant'. 'Embarrassed' es un falso amigo: significa sentir vergüenza. Si le dices 'I'm embarrassed' a un doctor, entenderá que sientes vergüenza, no que esperas un bebé.",
  },

  // ─── Slot 15 (Unit 8, grammar) ───
  {
    id: 1501,
    slot: 15,
    unit: 8,
    category: "grammar",
    prompt: "Which sentence uses the correct relative pronoun?",
    promptEs: "¿Qué oración usa el pronombre relativo correcto?",
    options: [
      { text: "The shirt that I bought has a stain.", correct: true },
      { text: "The shirt who I bought has a stain.", correct: false },
      { text: "The shirt whose I bought has a stain.", correct: false },
      { text: "The shirt where I bought has a stain.", correct: false },
    ],
    explanation:
      "Use 'that' or 'which' for things. 'Who' is only for people, 'whose' shows possession, and 'where' refers to places.",
    explanationEs:
      "Usa 'that' o 'which' para cosas. 'Who' es solo para personas, 'whose' muestra posesión y 'where' se refiere a lugares.",
  },
  {
    id: 1502,
    slot: 15,
    unit: 8,
    category: "grammar",
    prompt: "Choose the sentence with the correct relative word:",
    promptEs: "Elige la oración con la palabra relativa correcta:",
    options: [
      { text: "The store where I bought this is having a sale.", correct: true },
      { text: "The store which I bought this is having a sale.", correct: false },
      { text: "The store who I bought this is having a sale.", correct: false },
      { text: "The store whose I bought this is having a sale.", correct: false },
    ],
    explanation:
      "Use 'where' for places: 'the store where I bought this'. 'Which' would need a preposition ('the store at which...'), and 'who' is only for people.",
    explanationEs:
      "Usa 'where' para lugares: 'the store where I bought this'. 'Which' necesitaría una preposición ('the store at which...'), y 'who' es solo para personas.",
  },

  // ─── Slot 16 (Unit 8, grammar) ───
  {
    id: 1601,
    slot: 16,
    unit: 8,
    category: "grammar",
    prompt: "Which sentence uses 'would prefer' correctly?",
    promptEs: "¿Qué oración usa 'would prefer' correctamente?",
    options: [
      { text: "I'd prefer to wait for the manager.", correct: true },
      { text: "I'd prefer wait for the manager.", correct: false },
      { text: "I'd prefer to waiting for the manager.", correct: false },
      { text: "I'd prefer for wait the manager.", correct: false },
    ],
    explanation:
      "'Would prefer' takes 'to' + base verb: 'I'd prefer to wait'. Compare it with 'would rather', which takes the base verb with no 'to'.",
    explanationEs:
      "'Would prefer' lleva 'to' + verbo base: 'I'd prefer to wait'. Compáralo con 'would rather', que lleva el verbo base sin 'to'.",
  },
  {
    id: 1602,
    slot: 16,
    unit: 8,
    category: "grammar",
    prompt: "Which sentence compares two options correctly with 'would rather'?",
    promptEs: "¿Qué oración compara correctamente dos opciones con 'would rather'?",
    options: [
      { text: "I'd rather pay with a credit card than with cash.", correct: true },
      { text: "I'd rather to pay with a credit card than with cash.", correct: false },
      { text: "I'd rather pay with a credit card more than cash.", correct: false },
      { text: "I'd rather paying with a credit card than cash.", correct: false },
    ],
    explanation:
      "'Would rather' + base verb + 'than' compares two options. Never add 'to' or 'more'.",
    explanationEs:
      "'Would rather' + verbo base + 'than' compara dos opciones. Nunca agregues 'to' ni 'more'.",
  },

  // ─── Slot 17 (Unit 9, grammar) ───
  {
    id: 1701,
    slot: 17,
    unit: 9,
    category: "grammar",
    prompt: "Which sentence correctly wishes for a different present?",
    promptEs: "¿Qué oración expresa correctamente un deseo sobre un presente diferente?",
    options: [
      { text: "She wishes she lived closer to her family.", correct: true },
      { text: "She wishes she lives closer to her family.", correct: false },
      { text: "She wishes she will live closer to her family.", correct: false },
      { text: "She wishes she would live closer to her family.", correct: false },
    ],
    explanation:
      "For present wishes, use 'wish' + past simple ('lived'). The past form shows that the situation is not real right now.",
    explanationEs:
      "Para deseos sobre el presente, usa 'wish' + pasado simple ('lived'). La forma en pasado muestra que la situación no es real ahora mismo.",
  },
  {
    id: 1702,
    slot: 17,
    unit: 9,
    category: "grammar",
    prompt: "Choose the correct wish about someone else's annoying habit:",
    promptEs: "Elige el deseo correcto sobre un hábito molesto de otra persona:",
    options: [
      { text: "I wish my neighbors wouldn't play music so late.", correct: true },
      { text: "I wish my neighbors don't play music so late.", correct: false },
      { text: "I wish my neighbors won't play music so late.", correct: false },
      { text: "I wish my neighbors not to play music so late.", correct: false },
    ],
    explanation:
      "To complain about another person's habit, use 'wish' + would/wouldn't + base verb.",
    explanationEs:
      "Para quejarte del hábito de otra persona, usa 'wish' + would/wouldn't + verbo base.",
  },

  // ─── Slot 18 (Unit 9, translation) ───
  {
    id: 1801,
    slot: 18,
    unit: 9,
    category: "translation",
    prompt: 'How do you say "No deberías haberle dicho eso" in English?',
    promptEs: 'Traduce: "No deberías haberle dicho eso"',
    options: [
      { text: "You shouldn't have said that to her.", correct: true },
      { text: "You shouldn't said that to her.", correct: false },
      { text: "You shouldn't have say that to her.", correct: false },
      { text: "You don't should have said that to her.", correct: false },
    ],
    explanation:
      "To criticize a past action, use shouldn't have + past participle ('said'). In speech it often sounds like 'shouldn't've'.",
    explanationEs:
      "Para criticar una acción pasada, usa shouldn't have + participio ('said'). Al hablar, suele sonar como 'shouldn't've'.",
  },
  {
    id: 1802,
    slot: 18,
    unit: 9,
    category: "translation",
    prompt: 'How do you say "Ojalá no hubiéramos perdido el contacto" in English?',
    promptEs: 'Traduce: "Ojalá no hubiéramos perdido el contacto"',
    options: [
      { text: "I wish we hadn't lost touch.", correct: true },
      { text: "I wish we didn't lose touch.", correct: false },
      { text: "I hope we hadn't lost touch.", correct: false },
      { text: "I wish we haven't lost touch.", correct: false },
    ],
    explanation:
      "A past regret = wish + past perfect ('hadn't lost'). 'Hope' is for things that are still possible, so it cannot express a regret.",
    explanationEs:
      "Un arrepentimiento del pasado = wish + pasado perfecto ('hadn't lost'). 'Hope' es para cosas que todavía son posibles, así que no expresa arrepentimiento.",
  },

  // ─── Slot 19 (Unit 10, grammar) ───
  {
    id: 1901,
    slot: 19,
    unit: 10,
    category: "grammar",
    prompt: "Which negative deduction about the past is correct?",
    promptEs: "¿Qué deducción negativa sobre el pasado es correcta?",
    options: [
      { text: "They can't have arrived yet — the train was delayed.", correct: true },
      { text: "They can't arrived yet — the train was delayed.", correct: false },
      { text: "They can't have arrive yet — the train was delayed.", correct: false },
      { text: "They can't has arrived yet — the train was delayed.", correct: false },
    ],
    explanation:
      "Past deduction = modal + have + past participle. 'Can't have arrived' means you are almost sure it did not happen.",
    explanationEs:
      "Deducción en pasado = modal + have + participio. 'Can't have arrived' significa que estás casi seguro de que no pasó.",
  },
  {
    id: 1902,
    slot: 19,
    unit: 10,
    category: "grammar",
    prompt: "Choose the correct sentence about a possible past event:",
    promptEs: "Elige la oración correcta sobre un posible evento pasado:",
    options: [
      { text: "He might have forgotten about our meeting.", correct: true },
      { text: "He might forgot about our meeting.", correct: false },
      { text: "He might has forgotten about our meeting.", correct: false },
      { text: "He might have forget about our meeting.", correct: false },
    ],
    explanation:
      "'Might have' + past participle gives a possible explanation for the past. It is always 'have' (never 'has') plus the participle 'forgotten'.",
    explanationEs:
      "'Might have' + participio da una posible explicación del pasado. Siempre es 'have' (nunca 'has') más el participio 'forgotten'.",
  },

  // ─── Slot 20 (Unit 10, vocabulary) ───
  {
    id: 2001,
    slot: 20,
    unit: 10,
    category: "vocabulary",
    prompt: "Which modal expresses the HIGHEST confidence that something is NOT true?",
    promptEs: "¿Qué modal expresa la MAYOR confianza de que algo NO es cierto?",
    options: [
      { text: "can't", correct: true },
      { text: "might not", correct: false },
      { text: "may not", correct: false },
      { text: "shouldn't", correct: false },
    ],
    explanation:
      "'Can't' = about 95% sure something is NOT true: 'It can't be him.' 'Might not' and 'may not' only express doubt.",
    explanationEs:
      "'Can't' = alrededor de 95% seguro de que algo NO es cierto: 'It can't be him.' 'Might not' y 'may not' solo expresan duda.",
  },
  {
    id: 2002,
    slot: 20,
    unit: 10,
    category: "vocabulary",
    prompt: 'Which modal shows LOW certainty (about 40%) in "It ___ be him"?',
    promptEs: '¿Qué modal muestra POCA certeza (alrededor de 40%) en "It ___ be him"?',
    options: [
      { text: "might", correct: true },
      { text: "must", correct: false },
      { text: "can't", correct: false },
      { text: "will", correct: false },
    ],
    explanation:
      "On the certainty scale, 'must' and 'can't' express about 95% confidence, while 'might' expresses about 40%. 'Will' sounds like a fact, not a guess.",
    explanationEs:
      "En la escala de certeza, 'must' y 'can't' expresan alrededor de 95% de confianza, mientras que 'might' expresa alrededor de 40%. 'Will' suena a un hecho, no a una suposición.",
  },
];
