import type { QuizConfig } from "../types";

export const executivesConfig: QuizConfig = {
  quizId: "executives",

  en: {
    title: "Executive Communication Confidence Assessment",
    subtitle:
      "Six questions about leading meetings, presenting and negotiating in English. Get your score, your two focus areas and practical advice to start with.",

    questions: [
      {
        id: 1,
        category: "clarity",
        question:
          "When you present to senior leadership in English, how often do you need to clarify what you meant afterward?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Almost never—my message lands clearly the first time",
          },
          {
            index: 1,
            score: 6,
            label: "Occasionally—there are minor clarifications but no confusion",
          },
          {
            index: 2,
            score: 3,
            label: "Regularly—people ask follow-up questions because they didn't fully get it",
          },
          {
            index: 3,
            score: 0,
            label: "Frequently—people leave with different interpretations of the same message",
          },
        ],
      },
      {
        id: 2,
        category: "clarity",
        question:
          "When you present complex data or technical details in English, what usually happens?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "People immediately get it and often reuse my framing when they explain it to others.",
          },
          {
            index: 1,
            score: 6,
            label: "People generally understand me, but they rarely reuse my language or framing.",
          },
          {
            index: 2,
            score: 3,
            label: "Some audiences follow, while others get lost in the details or stop tracking.",
          },
          {
            index: 3,
            score: 0,
            label:
              "People ask for a “simpler version” or someone else has to reframe it in non-technical terms.",
          },
        ],
      },
      {
        id: 3,
        category: "confidence",
        question:
          "When the pressure mounts during a high-stakes meeting or presentation in English, who is controlling the pace of the conversation?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "I own the room—I remain calm in English, dictate the pace, and pivot easily under pressure.",
          },
          {
            index: 1,
            score: 6,
            label:
              "I hold my ground—I might get interrupted, but I can steer the conversation back to my agenda without language getting in the way.",
          },
          {
            index: 2,
            score: 3,
            label:
              "I get pushed around—aggressive stakeholders hijack the meeting, and I struggle to get a word in because I'm processing in a second language.",
          },
          {
            index: 3,
            score: 0,
            label:
              "I shut down—the language pressure makes me hesitate or over-explain, and my authority evaporates.",
          },
        ],
      },
      {
        id: 4,
        category: "negotiation",
        question:
          "When a strategic partner or enterprise client pushes back on terms, how do you handle the friction in English?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Seamlessly—I can be firm on the numbers while keeping the tone warm and collaborative.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Functionally—I get my point across, but I lack the nuance I have in my native language.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Hesitantly—I often agree to small concessions just to avoid a complex debate in English.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Frustratingly—I know exactly what to say in my head, but I can't find the right words in the moment.",
          },
        ],
      },
      {
        id: 5,
        category: "real-time",
        question:
          'The presentation is over, and the floor is open for Q&A. How do you handle the "off-script" moments in English?',
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Effortlessly—I actually prefer the Q&A; I can joke, pivot, and build rapport easily.",
          },
          {
            index: 1,
            score: 6,
            label:
              'Competently—I can handle the questions, but I lose a bit of the "polish" I had during the presentation.',
          },
          {
            index: 2,
            score: 3,
            label:
              "Rigidly—I feel exposed without my slides; I try to give short answers or steer back to the data.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Anxiously—I dread the Q&A; I worry I won't understand a question or won't find the right words fast enough.",
          },
        ],
      },
      {
        id: 6,
        category: "cultural",
        question:
          "Do you feel your true personality and charisma translate fully when engaging with North American stakeholders?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Fully—I can joke, use nuance, and build deep connections just as easily as I do in my native language.",
          },
          {
            index: 1,
            score: 6,
            label:
              'Mostly—I can build trust, but I struggle to show my humor or handle "small talk" naturally.',
          },
          {
            index: 2,
            score: 3,
            label:
              'It\'s Muted—I feel like a "boring version" of myself; I stick to business topics to avoid awkwardness.',
          },
          {
            index: 3,
            score: 0,
            label:
              "It's Blocked—I feel like a completely different person in English—stiff, serious, and purely transactional.",
          },
        ],
      },
    ],

    gapDefinitions: {
      clarity: {
        name: "Strategic Clarity",
        lowScoreImpact:
          "A clear structure helps people find your recommendation and focus on the decision.",
        recommendation:
          "Build a simple narrative spine for every high‑stakes conversation: context → core recommendation → 2–3 reasons → clear next step. Practice saying it out loud in under 60 seconds.",
        urgency: "high",
      },
      confidence: {
        name: "Executive Presence & Confidence",
        lowScoreImpact:
          "Under pressure, it's easy to over-explain. Short, prepared answers help your ideas come through the way you intend.",
        recommendation:
          "Rehearse short, confident responses to the five questions you find hardest. Record yourself, listen once and shorten each answer.",
        urgency: "high",
      },
      "real-time": {
        name: "Real‑Time Fluency",
        lowScoreImpact:
          "Many important exchanges aren't scripted. Practicing out loud helps you respond while you're still thinking.",
        recommendation:
          "Run short daily drills where you explain a decision, risk, or trade‑off out loud with no notes for 60–90 seconds. The goal is flow, not perfection.",
        urgency: "medium",
      },
      negotiation: {
        name: "Strategic Negotiation",
        lowScoreImpact:
          "Holding a position politely takes specific phrases, and those can be practiced.",
        recommendation:
          "Prepare 2–3 strong boundary phrases in English (for scope, price, and timeline) and practice saying them until they feel natural, not aggressive.",
        urgency: "medium",
      },
      cultural: {
        name: "Cultural Fluency & Executive Rapport",
        lowScoreImpact:
          "The moments before and after the agenda help people get to know you. A few natural openers make them easier.",
        recommendation:
          "Notice how colleagues you admire open and close meetings in English. Choose one phrase and use it in your next few calls.",
        urgency: "low",
      },
    },

    results: {
      impactTitle: "What Your Answers Suggest",
      tiers: {
        "Credibility Gap": {
          title: "Start With the Meetings That Matter Most",
          description:
            "Your answers suggest that leading in English still takes a lot of effort. Choose one recurring meeting, prepare your opening and your main recommendation, and build from there.",
        },
        "Passive Proficiency": {
          title: "You Have a Good Base to Build On",
          description:
            "Your answers suggest you can run a meeting in English and that some moments are harder than others. Practicing objections and open questions is a good next step.",
        },
        "Executive Presence": {
          title: "Refine the Details",
          description:
            "Your answers suggest you're comfortable leading in English. The next step is precision: shorter updates, firmer wording and more of your own personality.",
        },
      },
      eliteComparison: {
        title: "Five Habits of Strong Communicators",
        items: [
          "They open with the recommendation, then give the reasons.",
          "They stay calm when challenged and ask a question before they respond.",
          "They stay firm on the numbers and friendly with the person.",
          "They use the minutes before a meeting to connect with people.",
          "They let their own personality and humor come through.",
        ],
      },
      cta: {
        title: "Want to Talk Through Your Results?",
        subtext: "A free 30-minute call with me. We'll look at your two focus areas. No pressure.",
        buttonText: "Book a Free Call",
        footerText: "",
      },
    },
  },

  es: {
    title: "Evaluación de Confianza para Ejecutivos",
    subtitle:
      "Seis preguntas sobre cómo diriges juntas, presentas y negocias en inglés. Recibe tu puntaje, tus dos áreas prioritarias y consejos prácticos.",

    questions: [
      {
        id: 1,
        category: "clarity",
        question:
          "Cuando presentas ante liderazgo senior en inglés, ¿con qué frecuencia necesitas aclarar lo que quisiste decir después?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Casi nunca—mi mensaje queda claro desde la primera vez",
          },
          {
            index: 1,
            score: 6,
            label: "A veces—hay aclaraciones menores pero no confusión seria",
          },
          {
            index: 2,
            score: 3,
            label:
              "Con regularidad—las personas hacen preguntas de seguimiento porque no lo entendieron del todo",
          },
          {
            index: 3,
            score: 0,
            label:
              "Con frecuencia—las personas salen con interpretaciones distintas del mismo mensaje",
          },
        ],
      },
      {
        id: 2,
        category: "clarity",
        question:
          "¿Qué tan efectivamente traduces detalles complejos (técnicos o financieros) en narrativas simples sobre las que tus stakeholders puedan actuar?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Muy bien—las personas repiten mi marco cuando se lo explican a otros",
          },
          {
            index: 1,
            score: 6,
            label:
              "Generalmente bien—las personas entienden, pero casi nunca reutilizan mi lenguaje",
          },
          {
            index: 2,
            score: 3,
            label:
              "De forma inconsistente—algunas audiencias siguen, otras se pierden en los detalles",
          },
          {
            index: 3,
            score: 0,
            label: "Mal—piden una “versión más simple” o alguien más tiene que volver a enmarcarlo",
          },
        ],
      },
      {
        id: 3,
        category: "confidence",
        question:
          "Cuando la presión aumenta durante una reunión de alto nivel o presentación en inglés, ¿quién controla el ritmo de la conversación?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Yo domino la sala—me mantengo calmado en inglés, dicto el ritmo y me adapto fácilmente bajo presión.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Mantengo mi posición—puedo ser interrumpido, pero puedo dirigir la conversación de vuelta a mi agenda sin que el idioma se interponga.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Me empujan—los stakeholders agresivos secuestran la reunión, y lucho para meter una palabra porque estoy procesando en un segundo idioma.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Me cierro—la presión del idioma me hace dudar o sobre-explicar, y mi autoridad se evapora.",
          },
        ],
      },
      {
        id: 4,
        category: "negotiation",
        question:
          "Cuando un socio estratégico o un cliente enterprise presiona sobre alcance, precio o términos, ¿qué tan efectivamente defiendes tu posición en inglés?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Muy efectivamente—puedo mantenerme firme sin dañar la relación",
          },
          {
            index: 1,
            score: 6,
            label: "Razonablemente bien—protejo los temas clave pero cedo más de lo que quisiera",
          },
          {
            index: 2,
            score: 3,
            label:
              "De forma inconsistente—sé lo que quiero decir pero me cuesta expresarlo de forma persuasiva en el momento",
          },
          {
            index: 3,
            score: 0,
            label: "Mal—evito la confrontación directa o dependo de que otra persona intervenga",
          },
        ],
      },
      {
        id: 5,
        category: "real-time",
        question:
          "¿Qué tan confiado te sientes liderando discusiones no guionadas en inglés (Q&A, resolución de problemas en vivo, \u201Cuna última pregunta\u201D al final de la reunión)?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Muy confiado—me gustan los momentos no guionados y a menudo los convierto en oportunidades",
          },
          {
            index: 1,
            score: 6,
            label:
              "Moderadamente confiado—prefiero estructura, pero puedo manejar momentos no guionados cuando es necesario",
          },
          {
            index: 2,
            score: 3,
            label: "Inseguro—trato de volver a las diapositivas, documentos o puntos preparados",
          },
          {
            index: 3,
            score: 0,
            label: "Incómodo—evito situaciones donde puedan ponerme en el spotlight en inglés",
          },
        ],
      },
      {
        id: 6,
        category: "cultural",
        question:
          "¿Qué tan naturalmente construyes rapport con stakeholders senior norteamericanos (liderazgo senior, pares del C‑suite, grandes clientes)?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Muy naturalmente—nos movemos con fluidez entre negocio, estrategia y conversación informal",
          },
          {
            index: 1,
            score: 6,
            label: "Algo naturalmente—se genera rapport, pero sigo pensando en “decirlo bien”",
          },
          {
            index: 2,
            score: 3,
            label:
              "Ocasionalmente—tiendo a quedarme en “modo ejecutivo formal” y pierdo pequeños momentos de conexión",
          },
          {
            index: 3,
            score: 0,
            label: "Rara vez—las conversaciones se sienten rígidas o puramente transaccionales",
          },
        ],
      },
    ],

    gapDefinitions: {
      clarity: {
        name: "Claridad Estratégica",
        lowScoreImpact:
          "Una estructura clara ayuda a que los demás identifiquen tu recomendación y se concentren en la decisión.",
        recommendation:
          "Prepara una estructura sencilla: contexto → recomendación → razones → siguiente paso. Practica decirlo en menos de 60 segundos.",
        urgency: "high",
      },
      confidence: {
        name: "Presencia Ejecutiva y Confianza",
        lowScoreImpact:
          "Bajo presión es fácil explicar de más. Las respuestas breves y preparadas ayudan a que tus ideas se entiendan como quieres.",
        recommendation:
          "Ensaya respuestas cortas y seguras para las cinco preguntas que más te cuestan. Grábate, escúchate una vez y acorta cada respuesta.",
        urgency: "high",
      },
      "real-time": {
        name: "Fluidez en Tiempo Real",
        lowScoreImpact:
          "Muchos intercambios importantes no tienen guion. Practicar en voz alta te ayuda a responder mientras sigues pensando.",
        recommendation:
          "Haz ejercicios diarios donde expliques una decisión difícil en voz alta sin notas durante 90 segundos.",
        urgency: "medium",
      },
      negotiation: {
        name: "Negociación Estratégica",
        lowScoreImpact:
          "Mantener tu postura con cortesía requiere frases específicas, y esas se pueden practicar.",
        recommendation:
          "Prepara frases fuertes de límites en inglés (para alcance y precio) y practícalas hasta que se sientan naturales.",
        urgency: "medium",
      },
      cultural: {
        name: "Fluidez Cultural y Rapport Ejecutivo",
        lowScoreImpact:
          "Los momentos antes y después de la agenda ayudan a que te conozcan. Unas cuantas frases naturales para romper el hielo los hacen más fáciles.",
        recommendation:
          "Fíjate en cómo abren y cierran las juntas en inglés los colegas que admiras. Elige una frase y úsala en tus próximas llamadas.",
        urgency: "low",
      },
    },

    results: {
      impactTitle: "Lo que sugieren tus respuestas",
      tiers: {
        "Credibility Gap": {
          title: "Empieza por las juntas más importantes",
          description:
            "Tus respuestas sugieren que liderar en inglés todavía te exige mucho esfuerzo. Elige una junta recurrente, prepara tu apertura y tu recomendación principal, y avanza desde ahí.",
        },
        "Passive Proficiency": {
          title: "Tienes una buena base para avanzar",
          description:
            "Tus respuestas sugieren que puedes dirigir una junta en inglés y que algunos momentos te cuestan más que otros. Practicar objeciones y preguntas abiertas es un buen siguiente paso.",
        },
        "Executive Presence": {
          title: "Afina los detalles",
          description:
            "Tus respuestas sugieren que lideras en inglés con comodidad. El siguiente paso es la precisión: reportes más cortos, frases más firmes y más de tu propia personalidad.",
        },
      },
      eliteComparison: {
        title: "Cinco hábitos de quienes se comunican bien",
        items: [
          "Empiezan con la recomendación y luego dan las razones.",
          "Mantienen la calma cuando los cuestionan y hacen una pregunta antes de responder.",
          "Son firmes con los números y cordiales con la persona.",
          "Aprovechan los minutos antes de una junta para conectar con los demás.",
          "Dejan que se note su personalidad y su sentido del humor.",
        ],
      },
      cta: {
        title: "¿Quieres platicar sobre tus resultados?",
        subtext:
          "Una llamada gratuita de 30 minutos conmigo. Revisamos tus dos áreas prioritarias. Sin presión.",
        buttonText: "Agendar llamada gratuita",
        footerText: "",
      },
    },
  },
};
