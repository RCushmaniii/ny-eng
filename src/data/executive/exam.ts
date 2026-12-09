// Final Exam: "Communicate Like a Leader" — Executive Communication Course
// 20 multiple-choice questions, 2 per unit, taken before the recorded capstone.
// Each question is the original of a slot; exam-variants.ts holds the
// interchangeable versions (see ExamQuestion in src/data/course/exam.ts).
// Options list the correct answer first; CourseExam shuffles them.

import type { ExamQuestion } from "../course/exam";
import type { ScoreTierDefinition } from "../../components/course/CourseExam";

export const examMeta = {
  passingScore: 70,
  seoTitle: "Executive Communication Final Exam | NY English Teacher",
  seoTitleEs: "Examen final de comunicación ejecutiva | NY English Teacher",
  seoDescription:
    "20 questions on executive verbs, calibrated tone, structure and the moments that test you under pressure. Score 70% to pass, then record your capstone.",
  seoDescriptionEs:
    "20 preguntas sobre verbos ejecutivos, tono calibrado, estructura y los momentos que te ponen a prueba bajo presión. Aprueba con 70% y graba tu reto final.",
  heroTitle: "Final Exam: Communicate Like a Leader",
  heroTitleEs: "Examen final: comunica como un líder",
  heroIntro:
    "Twenty questions, two from each unit, each one a real executive moment. Every question is drawn from a larger pool, so a retake is a different exam — you pass by recognizing the stronger move, not by memorizing answers. Then comes the last step: your recorded capstone.",
  heroIntroEs:
    "Veinte preguntas, dos por cada unidad, y cada una es un momento ejecutivo real. Cada pregunta sale de un banco más amplio, así que si repites el examen, será otro: apruebas reconociendo la jugada más sólida, no memorizando respuestas. Después viene el último paso: tu reto final grabado.",
  introSummary:
    "Every question puts you in a real executive moment and asks for the strongest move:",
  introSummaryEs:
    "Cada pregunta te pone en un momento ejecutivo real y te pide la respuesta más sólida:",
  completionMessage:
    "You passed. When the pressure is on, you recognize the stronger move — the precise verb, the calibrated tone, the clear structure. The final step is to say it out loud: record your 90-second capstone and send it to Robert for personal feedback.",
  completionMessageEs:
    "Aprobaste. Cuando hay presión, reconoces la jugada más sólida: el verbo preciso, el tono calibrado, la estructura clara. El paso final es decirlo en voz alta: graba tu reto final de 90 segundos y envíaselo a Robert para recibir retroalimentación personal.",
  nextStepEyebrow: "Final step",
  nextStepEyebrowEs: "Paso final",
  nextStepTitle: "Recognizing the stronger move is half of it. Now say it.",
  nextStepTitleEs: "Reconocer la mejor respuesta es la mitad. Ahora dila tú.",
  nextStepBody:
    "Record a 90-second executive update on a project you're leading, using Context → Tension → Insight → Action → Outcome. Robert listens to your recording and sends you personal feedback on what lands and what to sharpen.",
  nextStepBodyEs:
    "Graba una actualización ejecutiva de 90 segundos sobre un proyecto que lideras, con el marco Contexto → Tensión → Perspectiva → Acción → Resultado. Robert escucha tu grabación y te envía retroalimentación personal sobre lo que funciona y lo que conviene afinar.",
  nextStepCta: "Record your capstone",
  nextStepCtaEs: "Graba tu reto final",
};

export const examTiers: ScoreTierDefinition[] = [
  {
    minPercent: 90,
    tier: "Outstanding",
    tierEs: "Sobresaliente",
    color: "emerald",
    message:
      "Executive instincts. You consistently chose the move that holds a room: precise verbs, calibrated certainty, a clear structure, and composure when challenged. Now prove it out loud in the capstone.",
    messageEs:
      "Instinto ejecutivo. Elegiste una y otra vez la respuesta que sostiene una sala: verbos precisos, certeza calibrada, una estructura clara y aplomo cuando te cuestionan. Ahora demuéstralo en voz alta en el reto final.",
  },
  {
    minPercent: 70,
    tier: "Passed",
    tierEs: "Aprobado",
    color: "amber",
    message:
      "Solid command. You chose the stronger move in most of these moments. Review the units where you missed a question — those are the moments pressure will test first — then record your capstone.",
    messageEs:
      "Buen dominio. Elegiste la respuesta más sólida en la mayoría de estos momentos. Repasa las unidades donde fallaste alguna pregunta, porque ahí es donde la presión te pondrá a prueba primero, y luego graba tu reto final.",
  },
  {
    minPercent: 0,
    tier: "Keep Practicing",
    tierEs: "Sigue practicando",
    color: "rose",
    message:
      "Not yet — and that's useful information. Go back to the units where you missed questions and rehearse the drills out loud; these frameworks only become automatic with repetition. When you retake the exam, you'll get a different set of questions.",
    messageEs:
      "Todavía no, y eso también es información valiosa. Regresa a las unidades donde fallaste y practica los ejercicios en voz alta: estos marcos solo se vuelven automáticos con la repetición. Cuando repitas el examen, te tocarán otras preguntas.",
  },
];

export const examQuestions: ExamQuestion[] = [
  // ─── Unit 1: Executive Word Choice ──────────────────────────────────────
  {
    id: 1,
    unit: 1,
    category: "phrasing",
    prompt:
      "Your team reviewed the controls and compliance steps in the procurement process. Which verb replaces 'looked into' most precisely? 'We ___ the procurement process.'",
    promptEs:
      "Tu equipo revisó los controles y los pasos de cumplimiento del proceso de compras. ¿Qué verbo reemplaza 'looked into' con más precisión? 'We ___ the procurement process.'",
    options: [
      { text: "audited", correct: true },
      { text: "looked over", correct: false },
      { text: "went through", correct: false },
      { text: "checked out", correct: false },
    ],
    explanation:
      "'Audited' is the precise verb for a review of controls and compliance. 'Looked over', 'went through' and 'checked out' are generic verbs that blur what you actually did.",
    explanationEs:
      "'Audited' es el verbo preciso para una revisión de controles y cumplimiento. 'Looked over', 'went through' y 'checked out' son verbos genéricos que diluyen lo que realmente hiciste.",
  },
  {
    id: 2,
    unit: 1,
    category: "phrasing",
    prompt: "Which version of 'We looked at Q3 and figured out some issues' sounds most executive?",
    promptEs: "¿Qué versión de 'We looked at Q3 and figured out some issues' suena más ejecutiva?",
    options: [
      {
        text: "We analyzed Q3 performance and identified several operational inefficiencies.",
        correct: true,
      },
      {
        text: "We took a good look at Q3 performance and figured out a number of issues.",
        correct: false,
      },
      {
        text: "We analyzed Q3 performance and figured out some of the issues we had.",
        correct: false,
      },
      {
        text: "We went over the Q3 performance numbers carefully and found quite a few issues there.",
        correct: false,
      },
    ],
    explanation:
      "Only this version replaces both weak verbs: 'analyzed' instead of 'looked at' and 'identified' instead of 'figured out'. One generic verb is enough to soften the whole sentence.",
    explanationEs:
      "Solo esta versión reemplaza los dos verbos débiles: 'analyzed' en lugar de 'looked at' e 'identified' en lugar de 'figured out'. Basta un verbo genérico para debilitar toda la oración.",
  },

  // ─── Unit 2: Eliminating Weak Language ──────────────────────────────────
  {
    id: 3,
    unit: 2,
    category: "phrasing",
    prompt:
      "Which version of 'I think we should probably change direction' removes the filler completely?",
    promptEs:
      "¿Qué versión de 'I think we should probably change direction' elimina el relleno por completo?",
    options: [
      { text: "We should change direction.", correct: true },
      { text: "I think we should change direction.", correct: false },
      { text: "We should probably change direction.", correct: false },
      { text: "We should maybe consider changing direction.", correct: false },
    ],
    explanation:
      "'I think' and 'probably' are both filler. Removing only one still drains authority; the direct, measured version is 'We should change direction.'",
    explanationEs:
      "'I think' y 'probably' son relleno. Si quitas solo uno, la frase sigue perdiendo autoridad; la versión directa y medida es 'We should change direction.'",
  },
  {
    id: 4,
    unit: 2,
    category: "tone",
    prompt:
      "In a leadership update, you catch yourself about to say 'This is frustrating.' Which replacement sounds most in control?",
    promptEs:
      "En una actualización para el liderazgo, te das cuenta de que estás por decir 'This is frustrating.' ¿Qué reemplazo suena con más control?",
    options: [
      { text: "This is impacting performance.", correct: true },
      { text: "This is extremely frustrating for all of us.", correct: false },
      { text: "Honestly, this is really annoying.", correct: false },
      { text: "I'm kind of frustrated with this.", correct: false },
    ],
    explanation:
      "Executives describe the business consequence, not the emotion. 'This is impacting performance' tells the room what is at stake; the other options only report a feeling.",
    explanationEs:
      "Un ejecutivo describe la consecuencia de negocio, no la emoción. 'This is impacting performance' le dice a la sala qué está en juego; las otras opciones solo reportan un sentimiento.",
  },

  // ─── Unit 3: Structured Responses & Connectors ──────────────────────────
  {
    id: 5,
    unit: 3,
    category: "structure",
    prompt:
      "In a Cause → Action → Outcome update, which part is this sentence? 'We are reallocating staff and adjusting workflows to improve throughput.'",
    promptEs:
      "En una actualización con el marco Causa → Acción → Resultado, ¿qué parte es esta oración? 'We are reallocating staff and adjusting workflows to improve throughput.'",
    options: [
      { text: "Action", correct: true },
      { text: "Cause", correct: false },
      { text: "Outcome", correct: false },
      { text: "Impact", correct: false },
    ],
    explanation:
      "It describes what you are doing about the problem, so it is the Action. The Cause names what drove the problem, and the Outcome says what will result and when.",
    explanationEs:
      "Describe lo que estás haciendo frente al problema, así que es la Acción (Action). La Causa nombra lo que originó el problema y el Resultado dice qué se logrará y cuándo.",
  },
  {
    id: 6,
    unit: 3,
    category: "structure",
    prompt:
      "Which connector links these two sentences? 'Demand shifted significantly in Q3. ___, we revised the plan to prioritize high-impact initiatives.'",
    promptEs:
      "¿Qué conector une estas dos oraciones? 'Demand shifted significantly in Q3. ___, we revised the plan to prioritize high-impact initiatives.'",
    options: [
      { text: "Accordingly", correct: true },
      { text: "However", correct: false },
      { text: "Nevertheless", correct: false },
      { text: "In addition", correct: false },
    ],
    explanation:
      "The second sentence is a consequence of the first, so it needs a consequence connector: 'Accordingly'. 'However' and 'Nevertheless' signal contrast, and 'In addition' only adds a point.",
    explanationEs:
      "La segunda oración es consecuencia de la primera, así que necesita un conector de consecuencia: 'Accordingly'. 'However' y 'Nevertheless' indican contraste, e 'In addition' solo agrega un punto.",
  },

  // ─── Unit 4: Controlled Tone Under Pressure ─────────────────────────────
  {
    id: 7,
    unit: 4,
    category: "tone",
    prompt:
      "A key client escalates a delay caused by one of your suppliers. Which reply reframes without sounding defensive?",
    promptEs:
      "Un cliente clave escala un retraso causado por uno de tus proveedores. ¿Qué respuesta replantea la situación sin sonar a la defensiva?",
    options: [
      {
        text: "The issue originated with a supplier, and we are managing the impact proactively.",
        correct: true,
      },
      {
        text: "To be clear, that's not our fault — the supplier is the one who caused this delay.",
        correct: false,
      },
      {
        text: "Honestly, we did everything we could, but the supplier let all of us down.",
        correct: false,
      },
      {
        text: "The supplier dropped the ball here, not us, so please take it up with them.",
        correct: false,
      },
    ],
    explanation:
      "Never deny, never deflect. Acknowledge where the issue came from, then pivot immediately to what you are doing about it. The other replies defend or assign blame.",
    explanationEs:
      "Nunca niegues ni desvíes. Reconoce de dónde vino el problema y pasa de inmediato a lo que estás haciendo al respecto. Las otras respuestas se defienden o culpan a alguien.",
  },
  {
    id: 8,
    unit: 4,
    category: "tone",
    prompt: "Your CEO asks, 'Who is responsible for this?' Which reply is strongest?",
    promptEs:
      "Tu director general pregunta: 'Who is responsible for this?' ¿Qué respuesta es la más sólida?",
    options: [
      {
        text: "We have clarified ownership and are implementing controls to prevent recurrence.",
        correct: true,
      },
      {
        text: "Honestly, it was the execution team. They're the ones who missed it.",
        correct: false,
      },
      {
        text: "It's hard to say. A lot of different people and teams were involved in this one, honestly.",
        correct: false,
      },
      {
        text: "I'd rather not point fingers, but I can tell you it wasn't my team.",
        correct: false,
      },
    ],
    explanation:
      "Accept accountability, then pivot to prevention. Naming a culprit, staying vague or protecting your own team matches the energy of the challenge instead of redirecting it.",
    explanationEs:
      "Asume la responsabilidad y pasa a la prevención. Señalar a un culpable, quedarte en lo vago o proteger a tu equipo responde con la misma energía del cuestionamiento en lugar de redirigirla.",
  },

  // ─── Unit 5: Strategic Storytelling ─────────────────────────────────────
  {
    id: 9,
    unit: 5,
    category: "structure",
    prompt:
      "Which step of Context → Tension → Insight → Action → Outcome is this sentence? 'What this indicates is that our pricing model no longer matches how clients buy.'",
    promptEs:
      "¿Qué paso de Contexto → Tensión → Perspectiva → Acción → Resultado es esta oración? 'What this indicates is that our pricing model no longer matches how clients buy.'",
    options: [
      { text: "Insight", correct: true },
      { text: "Tension", correct: false },
      { text: "Action", correct: false },
      { text: "Outcome", correct: false },
    ],
    explanation:
      "'What this indicates is…' is the Insight stem: your interpretation of what the facts mean. Tension names what isn't working; Insight explains why it matters.",
    explanationEs:
      "'What this indicates is…' es la frase típica de la Perspectiva (Insight): tu interpretación de lo que significan los hechos. La Tensión nombra lo que no funciona; la Perspectiva explica por qué importa.",
  },
  {
    id: 10,
    unit: 5,
    category: "structure",
    prompt:
      "Context: 'Over the past month, on-time delivery fell from 96% to 88%.' Tension: 'The drop is putting two client renewals at risk.' Which sentence is the strongest Insight step?",
    promptEs:
      "Contexto: 'Over the past month, on-time delivery fell from 96% to 88%.' Tensión: 'The drop is putting two client renewals at risk.' ¿Qué oración es el paso de Perspectiva (Insight) más sólido?",
    options: [
      {
        text: "What this shows is that our routing model can't absorb peak volume.",
        correct: true,
      },
      { text: "In response, we are adding a second dispatch shift.", correct: false },
      { text: "As a result, we expect on-time delivery back above 95% by May.", correct: false },
      {
        text: "On-time delivery has been dropping steadily over the last several weeks, as I mentioned.",
        correct: false,
      },
    ],
    explanation:
      "The Insight interprets the facts — it says what they mean. The other options are an Action, an Outcome and a repeat of the Context, so the story would skip its most important step.",
    explanationEs:
      "La Perspectiva interpreta los hechos: dice qué significan. Las otras opciones son una Acción, un Resultado y una repetición del Contexto, así que la historia se saltaría su paso más importante.",
  },

  // ─── Unit 6: The Impromptu Toolkit ──────────────────────────────────────
  {
    id: 11,
    unit: 6,
    category: "structure",
    prompt:
      "Asked for a quick operations update, a manager says: 'Operations are stable overall, but fulfillment is delayed by bottlenecks in picking. We are reallocating staff to improve throughput.' Which beat of State → Issue → Action → Timeline is missing?",
    promptEs:
      "Le piden una actualización rápida de operaciones y una gerente dice: 'Operations are stable overall, but fulfillment is delayed by bottlenecks in picking. We are reallocating staff to improve throughput.' ¿Qué paso de Estado → Problema → Acción → Plazo falta?",
    options: [
      { text: "Timeline", correct: true },
      { text: "State", correct: false },
      { text: "Issue", correct: false },
      { text: "Action", correct: false },
    ],
    explanation:
      "There is no 'when'. Without a Timeline the listener can't judge urgency — close with something like 'We expect performance to stabilize within 72 hours.'",
    explanationEs:
      "No hay un 'cuándo'. Sin el Plazo (Timeline), quien escucha no puede medir la urgencia; cierra con algo como 'We expect performance to stabilize within 72 hours.'",
  },
  {
    id: 12,
    unit: 6,
    category: "structure",
    prompt:
      "A board member asks, 'Why wasn't this identified earlier?' Which reply follows Acknowledge → Explain → Action → Prevention?",
    promptEs:
      "Un miembro del consejo pregunta: 'Why wasn't this identified earlier?' ¿Qué respuesta sigue el marco Reconocer → Explicar → Acción → Prevención?",
    options: [
      {
        text: "Fair question. Reporting gaps hid it. We've fixed the root cause, and new monitoring will flag similar issues sooner.",
        correct: true,
      },
      {
        text: "Honestly, nobody could have seen this coming. The reports didn't show it at all, so it really wasn't on us or the team.",
        correct: false,
      },
      {
        text: "We didn't see it before, but we've fixed it now, and everything is back to normal.",
        correct: false,
      },
      {
        text: "That's a fair question. We'll look into it and get back to you once we know more.",
        correct: false,
      },
    ],
    explanation:
      "It acknowledges the question, explains the cause without excuses, states the action and closes with prevention. The others defend, skip prevention, or commit to nothing specific.",
    explanationEs:
      "Reconoce la pregunta, explica la causa sin excusas, dice qué se hizo y cierra con la prevención. Las demás se defienden, omiten la prevención o no se comprometen con nada concreto.",
  },

  // ─── Unit 7: High-Stakes Meetings ───────────────────────────────────────
  {
    id: 13,
    unit: 7,
    category: "phrasing",
    prompt:
      "A decision is about to be finalized, and you see a risk nobody has raised. Which line is strongest?",
    promptEs:
      "Están por cerrar una decisión y ves un riesgo que nadie ha mencionado. ¿Qué frase es la más sólida?",
    options: [
      {
        text: "Before we finalize — I need to flag a risk that hasn't been addressed.",
        correct: true,
      },
      {
        text: "Sorry, can I just say something really quick before we finish up here, if that's okay?",
        correct: false,
      },
      { text: "Wait, wait, hold on a second, everyone.", correct: false },
      { text: "Um, I think maybe there could be a small issue here?", correct: false },
    ],
    explanation:
      "Control the room — don't ask permission to speak. State your intent and link it to the decision. Apologizing, stalling or hedging gives the floor away.",
    explanationEs:
      "Toma el control de la sala: no pidas permiso para hablar. Di tu intención y conéctala con la decisión. Disculparte, titubear o matizar de más hace que pierdas la palabra.",
  },
  {
    id: 14,
    unit: 7,
    category: "tone",
    prompt:
      "Your VP wants to cut two weeks from the launch timeline. Which response disagrees without sounding defensive?",
    promptEs:
      "Tu vicepresidente quiere recortar dos semanas del calendario de lanzamiento. ¿Qué respuesta expresa desacuerdo sin sonar a la defensiva?",
    options: [
      {
        text: "I understand the urgency. My concern is quality risk, so I'd recommend a one-week buffer.",
        correct: true,
      },
      {
        text: "I don't think that'll work. Two weeks is just way too much to cut from the plan right now, honestly.",
        correct: false,
      },
      {
        text: "That's unrealistic. We already told you what the timeline needed to be.",
        correct: false,
      },
      { text: "Okay, if that's what you want, we'll try to make it happen.", correct: false },
    ],
    explanation:
      "Acknowledge → Reframe → Redirect: validate their urgency, name the specific concern, then propose a better path. Agreeing just to avoid friction is as costly as disagreeing badly.",
    explanationEs:
      "Reconocer → Reencuadrar → Redirigir: valida su urgencia, nombra tu preocupación concreta y propone un mejor camino. Aceptar solo para evitar fricción sale tan caro como discrepar mal.",
  },

  // ─── Unit 8: Feedback and Difficult Conversations ───────────────────────
  {
    id: 15,
    unit: 8,
    category: "structure",
    prompt:
      "A direct report delivered a client deck four days late. Which feedback follows Observation → Impact → Expectation?",
    promptEs:
      "Una persona de tu equipo entregó una presentación para un cliente cuatro días tarde. ¿Qué retroalimentación sigue el marco Observación → Impacto → Expectativa?",
    options: [
      {
        text: "The deck was due Friday and arrived Tuesday. It delayed the client review. Next time, flag risks 48 hours ahead.",
        correct: true,
      },
      {
        text: "You were late on this, and that's not okay. Please make sure it doesn't happen again.",
        correct: false,
      },
      {
        text: "You always seem to be late with your work lately, and people are starting to notice.",
        correct: false,
      },
      {
        text: "The deck arrived on Tuesday instead of Friday. Please try to be a lot more careful about your deadlines in the future.",
        correct: false,
      },
    ],
    explanation:
      "It names what happened, the consequence and the standard going forward. The others stay general, turn personal, or skip the impact and give a vague ask.",
    explanationEs:
      "Nombra lo que pasó, la consecuencia y el estándar a partir de ahora. Las demás se quedan en lo general, se vuelven personales o se saltan el impacto y piden algo vago.",
  },
  {
    id: 16,
    unit: 8,
    category: "tone",
    prompt:
      "Your manager tells you your last presentation lacked focus. Which response shows executive poise?",
    promptEs:
      "Tu jefe te dice que a tu última presentación le faltó enfoque. ¿Qué respuesta muestra aplomo ejecutivo?",
    options: [
      {
        text: "I appreciate you raising this. Can you help me understand the specific concern?",
        correct: true,
      },
      {
        text: "That's not fair. I had much less time to prepare than everyone else did, as you know.",
        correct: false,
      },
      { text: "I already know that. I was planning to fix it next time anyway.", correct: false },
      { text: "Fine, whatever. I'll change it for the next one.", correct: false },
    ],
    explanation:
      "Acknowledge, seek specifics, commit to action. Defending, dismissing or withdrawing tells people you can't be coached.",
    explanationEs:
      "Reconoce, pide detalles concretos y comprométete a actuar. Defenderte, minimizarlo o retirarte le dice a los demás que no se te puede dar retroalimentación.",
  },

  // ─── Unit 9: Negotiation and Driving Decisions ──────────────────────────
  {
    id: 17,
    unit: 9,
    category: "phrasing",
    prompt:
      "A prospect asks what your consulting engagement will cost. Which line anchors with the most authority?",
    promptEs:
      "Un prospecto pregunta cuánto costará tu proyecto de consultoría. ¿Qué frase ancla el precio con más autoridad?",
    options: [
      { text: "Based on the scope and timeline, the investment is $50,000.", correct: true },
      { text: "We'd like to do this for about $50K, if that works for you.", correct: false },
      { text: "Around $50K, but we can probably be flexible on that number.", correct: false },
      { text: "It depends. What number did you have in mind?", correct: false },
    ],
    explanation:
      "Anchor with specificity and justification: frame the value, then state the number. 'About', 'probably flexible' and handing them the first number all signal you'll move.",
    explanationEs:
      "Ancla con precisión y justificación: enmarca el valor y luego di la cifra. 'About', 'probably flexible' y dejar que ellos digan la primera cifra indican que vas a ceder.",
  },
  {
    id: 18,
    unit: 9,
    category: "tone",
    prompt:
      "A client asks for three extra features with no change to the deadline. Which 'no' is strongest?",
    promptEs:
      "Un cliente pide tres funciones adicionales sin cambiar la fecha de entrega. ¿Qué 'no' es el más sólido?",
    options: [
      {
        text: "I understand the ask. It would compromise quality, so here's what I'd recommend instead.",
        correct: true,
      },
      { text: "No, we can't do that. The deadline is the deadline.", correct: false },
      { text: "That won't work for us, sorry. It's just too much.", correct: false },
      {
        text: "Let me think about it for a while, and maybe we'll see what we can do for you down the line.",
        correct: false,
      },
    ],
    explanation:
      "Validate → decline with reason → redirect. A blunt refusal damages the relationship, and a vague deflection only invites more pressure.",
    explanationEs:
      "Valida → declina con una razón → redirige. Una negativa tajante daña la relación, y una evasiva vaga solo invita a que te presionen más.",
  },

  // ─── Unit 10: Your Executive Voice ──────────────────────────────────────
  {
    id: 19,
    unit: 10,
    category: "phrasing",
    prompt: "At an industry dinner, someone asks what you do. Which answer is the most precise?",
    promptEs:
      "En una cena de la industria, alguien te pregunta a qué te dedicas. ¿Qué respuesta es la más precisa?",
    options: [
      { text: "I lead operational execution across three regions.", correct: true },
      { text: "I work in operations, more or less.", correct: false },
      { text: "I'm kind of in charge of operations stuff over there.", correct: false },
      { text: "I've been doing operations for quite a while now.", correct: false },
    ],
    explanation:
      "Your self-description is your executive brand. A strong verb ('lead') and a defined scope ('three regions') make it credible; vague = forgettable.",
    explanationEs:
      "Tu forma de presentarte es tu marca ejecutiva. Un verbo fuerte ('lead') y un alcance definido ('three regions') la hacen creíble; lo vago se olvida.",
  },
  {
    id: 20,
    unit: 10,
    category: "structure",
    prompt:
      "You have 90 seconds to brief senior leadership on a project you're leading — exactly the capstone task. Which framework fits?",
    promptEs:
      "Tienes 90 segundos para informar al liderazgo senior sobre un proyecto que lideras, justo lo que pide el reto final. ¿Qué marco encaja?",
    options: [
      { text: "Context → Tension → Insight → Action → Outcome", correct: true },
      { text: "Observation → Impact → Expectation", correct: false },
      { text: "Acknowledge → Own → Action → Commitment", correct: false },
      { text: "Summary → Confirmation → Next Step → Timeline", correct: false },
    ],
    explanation:
      "A project briefing is a story: where things stand, what changed, what it means, what you're doing and what will result. The others are built for feedback, repair and closing a negotiation.",
    explanationEs:
      "Informar sobre un proyecto es contar una historia: dónde estás, qué cambió, qué significa, qué estás haciendo y qué resultará. Los otros marcos son para dar retroalimentación, reparar una relación y cerrar una negociación.",
  },
];
