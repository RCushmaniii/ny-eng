import type { QuizConfig } from "../types";

export const itServicesConfig: QuizConfig = {
  quizId: "it-services",

  en: {
    title: "IT Communication Confidence Assessment",
    subtitle:
      "Six questions about explaining technical work, live calls and client conversations in English. Get your score and the two areas to practice first.",

    questions: [
      {
        id: 1,
        category: "clarity",
        question:
          'How often does a misinterpretation of English requirements lead to bugs, rework, or "what I said vs. what you heard" issues?',
        answers: [
          {
            index: 0,
            score: 10,
            label: "Rarely—I capture the English nuance correctly the first time.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Occasionally—I sometimes miss the subtle meaning and need a second round of clarification.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Regularly—I often deliver what was asked, not what was needed, because the brief wasn't fully understood.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Frequently—I spend significant time fixing work because of language-based misunderstandings.",
          },
        ],
      },
      {
        id: 2,
        category: "clarity",
        question:
          'When you present demos or solutions in English, how well do you translate "Technical Complexity" into "Business Value"?',
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Seamlessly—I have the vocabulary to explain why it matters to the business, not just how it works.",
          },
          {
            index: 1,
            score: 6,
            label:
              'Functionally—I get the point across, but I rely heavily on technical jargon because it\'s "safer."',
          },
          {
            index: 2,
            score: 3,
            label:
              'Poorly—Clients get glazed eyes or ask for a "non-technical" summary because my explanation is too dense.',
          },
          {
            index: 3,
            score: 0,
            label: "I Don't—I avoid presenting in English; I let a PM or Lead translate for me.",
          },
        ],
      },
      {
        id: 3,
        category: "confidence",
        question:
          'During live troubleshooting, how often do you use the "Let me get back to you" safety net—specifically to avoid speaking under pressure?',
        answers: [
          {
            index: 0,
            score: 10,
            label: "Never—I am confident enough to troubleshoot live in English.",
          },
          {
            index: 1,
            score: 6,
            label: "Rarely—Only when the issue is genuinely complex and requires research.",
          },
          {
            index: 2,
            score: 3,
            label: "Often—I am afraid of saying the wrong thing in English, so I default to email.",
          },
          {
            index: 3,
            score: 0,
            label: "Always—I avoid live voice calls entirely to prevent being put on the spot.",
          },
        ],
      },
      {
        id: 4,
        category: "negotiation",
        question:
          "When a client pushes for scope creep, do you have the linguistic nuance to push back without sounding rude?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Yes—I can be firm and diplomatic in English, protecting my boundaries.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Inconsistently—I try to push back, but often cave because I can't find the polite words in the moment.",
          },
          {
            index: 2,
            score: 3,
            label:
              'No—I say "yes" in the meeting to avoid the awkwardness of arguing in a second language.',
          },
          {
            index: 3,
            score: 0,
            label:
              "Escalation Only—I lack the vocabulary to negotiate; I need a Manager to step in.",
          },
        ],
      },
      {
        id: 5,
        category: "real-time",
        question: "If you are forced to lead a high-stakes client meeting alone, how do you feel?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Confident—I can drive the strategic conversation and handle curveballs.",
          },
          {
            index: 1,
            score: 6,
            label: "Nervous but Capable—I can handle the agenda, but I dread the Q&A session.",
          },
          {
            index: 2,
            score: 3,
            label:
              "High Anxiety—I struggle through it, and I know the client senses my hesitation.",
          },
          {
            index: 3,
            score: 0,
            label: "Panic—I would try to reschedule to avoid handling the comms alone.",
          },
        ],
      },
      {
        id: 6,
        category: "cultural",
        question:
          'How comfortable are you with "Small Talk" and North American cultural references (sports, holidays, idioms)?',
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Very Comfortable—I act as a trusted advisor and chat about life/weekends naturally.",
          },
          {
            index: 1,
            score: 6,
            label: "Somewhat Comfortable—I try, but my conversation feels stiff or rehearsed.",
          },
          {
            index: 2,
            score: 3,
            label: 'Uncomfortable—I stick strictly to technical tickets to avoid "social English."',
          },
          {
            index: 3,
            score: 0,
            label:
              "Invisible—Clients treat me like an execution arm because I haven't built a personal connection.",
          },
        ],
      },
    ],

    gapDefinitions: {
      clarity: {
        name: "Clear Communication",
        lowScoreImpact: "Clear explanations help clients and teammates act on your technical work.",
        recommendation:
          'Practice explaining technical concepts using the "executive summary first" framework. Record yourself and refine until jargon-free.',
        urgency: "high",
      },
      confidence: {
        name: "Confident Real-Time Response",
        lowScoreImpact:
          "It's fine to need a moment. The right phrase tells people you're thinking, and it keeps you in the conversation.",
        recommendation:
          'Build a mental library of phrases for buying time gracefully: "Let me make sure I answer that precisely..." while formulating your response.',
        urgency: "high",
      },
      "real-time": {
        name: "Spontaneous Communication",
        lowScoreImpact:
          "On a live call, you solve the problem and describe it at the same time. That's a skill you can practice.",
        recommendation:
          'Practice "thinking out loud" exercises. Narrate your problem-solving process in English to build real-time fluency.',
        urgency: "medium",
      },
      negotiation: {
        name: "Negotiation & Persuasion",
        lowScoreImpact:
          "Scope and deadlines are easier to discuss when you have polite, firm wording ready.",
        recommendation:
          "Rehearse negotiation scripts until defending your position feels natural. Practice with a colleague or record yourself.",
        urgency: "medium",
      },
      cultural: {
        name: "Cultural Fluency & Rapport",
        lowScoreImpact:
          "Casual conversation helps clients get to know the person behind the tickets.",
        recommendation:
          'Prepare two casual questions for the first minutes of a call, such as "How was your weekend?" Listen to the answer and ask one follow-up question.',
        urgency: "low",
      },
    },

    results: {
      impactTitle: "What Your Answers Suggest",
      tiers: {
        "Credibility Gap": {
          title: "Make Your Technical Work Easier to Follow",
          description:
            "Your answers suggest that live conversations in English still feel difficult. Start with a 60-second explanation of one project, without jargon, and say it out loud until it feels natural.",
        },
        "Passive Proficiency": {
          title: "Speak Up a Little Earlier",
          description:
            "Your answers suggest you follow the conversation well and that joining in live takes more effort. Prepare one point before each meeting and share it in the first ten minutes.",
        },
        "Executive Presence": {
          title: "Ready for Bigger Conversations",
          description:
            "Your answers suggest you explain technical work in English comfortably. The next step is connecting it to business decisions and leading the discussion.",
        },
      },
      eliteComparison: {
        title: "Five Habits of Strong Communicators",
        items: [
          "They start with why it matters, then explain how it works.",
          "They explain a trade-off without relying on jargon.",
          "They can say no to a request and offer an alternative.",
          "They say what they know, what they don't know yet and when they'll follow up.",
          "They talk with clients as people, not only about tickets.",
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
    title: "Evaluación de Confianza para TI",
    subtitle:
      "Seis preguntas sobre cómo explicas temas técnicos y conversas con clientes en inglés. Recibe tu puntaje y las dos áreas que conviene practicar primero.",

    questions: [
      {
        id: 1,
        category: "clarity",
        question:
          '¿Con qué frecuencia una mala interpretación de los requisitos en inglés te genera bugs, retrabajo o problemas de "lo que dije vs. lo que escuchaste"?',
        answers: [
          {
            index: 0,
            score: 10,
            label: "Rara vez—Capto los matices del inglés correctamente a la primera.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Ocasionalmente—A veces pierdo el significado sutil y necesito una segunda ronda de aclaración.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Regularmente—A menudo entrego lo que se pidió, no lo que se necesitaba, porque no entendí bien el brief.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Frecuentemente—Gasto mucho tiempo arreglando trabajo debido a malentendidos de idioma.",
          },
        ],
      },
      {
        id: 2,
        category: "clarity",
        question:
          'Cuando presentas demos o soluciones en inglés, ¿qué tan bien traduces "Complejidad Técnica" en "Valor de Negocio"?',
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Sin problemas—Tengo el vocabulario para explicar por qué importa al negocio, no solo cómo funciona.",
          },
          {
            index: 1,
            score: 6,
            label:
              'Funcionalmente—Transmito el punto, pero dependo mucho de la jerga técnica porque es "más seguro".',
          },
          {
            index: 2,
            score: 3,
            label:
              'Pobremente—Los clientes se pierden o piden un resumen "no técnico" porque mi explicación es demasiado densa.',
          },
          {
            index: 3,
            score: 0,
            label: "No lo hago—Evito presentar en inglés; dejo que un PM o Líder traduzca por mí.",
          },
        ],
      },
      {
        id: 3,
        category: "confidence",
        question:
          'Durante la resolución de problemas en vivo, ¿con qué frecuencia usas la frase "Déjame volver contigo" para evitar hablar bajo presión?',
        answers: [
          {
            index: 0,
            score: 10,
            label: "Nunca—Tengo la confianza suficiente para resolver problemas en vivo en inglés.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Rara vez—Solo cuando el problema es genuinamente complejo y requiere investigación.",
          },
          {
            index: 2,
            score: 3,
            label:
              "A menudo—Tengo miedo de decir algo incorrecto, así que prefiero enviar un correo.",
          },
          {
            index: 3,
            score: 0,
            label: "Siempre—Evito las llamadas de voz para no ser puesto en aprietos.",
          },
        ],
      },
      {
        id: 4,
        category: "negotiation",
        question:
          'Cuando un cliente presiona por cambios en el alcance (scope creep), ¿tienes el matiz lingüístico para decir "no" sin sonar grosero?',
        answers: [
          {
            index: 0,
            score: 10,
            label: "Sí—Puedo ser firme y diplomático en inglés, protegiendo mis límites.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Inconsistentemente—Intento rechazar, pero a menudo cedo porque no encuentro las palabras educadas en el momento.",
          },
          {
            index: 2,
            score: 3,
            label:
              'No—Digo "sí" en la reunión para evitar la incomodidad de discutir en un segundo idioma.',
          },
          {
            index: 3,
            score: 0,
            label:
              "Solo Escalación—Me falta vocabulario para negociar; necesito que mi gerente intervenga.",
          },
        ],
      },
      {
        id: 5,
        category: "real-time",
        question:
          "Si te ves obligado a liderar una reunión importante con un cliente tú solo, ¿cómo te sientes?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Seguro—Puedo dirigir la conversación estratégica y manejar imprevistos.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Nervioso pero Capaz—Puedo con la agenda, pero me aterra la sesión de preguntas y respuestas.",
          },
          {
            index: 2,
            score: 3,
            label: "Mucha Ansiedad—Sufro durante la reunión, y sé que el cliente nota mi duda.",
          },
          {
            index: 3,
            score: 0,
            label: "Pánico—Intentaría reprogramar para evitar hablar solo con el cliente.",
          },
        ],
      },
      {
        id: 6,
        category: "cultural",
        question:
          '¿Qué tan cómodo te sientes con el "Small Talk" y las referencias culturales (deportes, días festivos)?',
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Muy cómodo—Actúo como un asesor de confianza y platico sobre la vida naturalmente.",
          },
          {
            index: 1,
            score: 6,
            label: "Algo cómodo—Lo intento, pero mi conversación se siente rígida o ensayada.",
          },
          {
            index: 2,
            score: 3,
            label: 'Incómodo—Me limito estrictamente a lo técnico para evitar el "inglés social".',
          },
          {
            index: 3,
            score: 0,
            label:
              "Invisible—Los clientes me tratan solo como un ejecutor porque no he creado una conexión personal.",
          },
        ],
      },
    ],

    gapDefinitions: {
      clarity: {
        name: "Comunicación Clara",
        lowScoreImpact:
          "Las explicaciones claras ayudan a que clientes y colegas aprovechen tu trabajo técnico.",
        recommendation:
          'Practica explicar conceptos técnicos empezando por el "resumen ejecutivo". Grábate y refina hasta eliminar la jerga.',
        urgency: "high",
      },
      confidence: {
        name: "Seguridad en Tiempo Real",
        lowScoreImpact:
          "Es normal necesitar un momento. La frase adecuada muestra que estás pensando y te mantiene en la conversación.",
        recommendation:
          'Practica frases para darte unos segundos, como "Let me make sure I answer that precisely...", mientras preparas tu respuesta.',
        urgency: "high",
      },
      "real-time": {
        name: "Comunicación Espontánea",
        lowScoreImpact:
          "En una llamada en vivo resuelves el problema y lo describes al mismo tiempo. Es una habilidad que se puede practicar.",
        recommendation:
          'Practica ejercicios de "pensar en voz alta". Narra tu proceso de solución de problemas en inglés para ganar fluidez.',
        urgency: "medium",
      },
      negotiation: {
        name: "Negociación y Persuasión",
        lowScoreImpact:
          "Es más fácil hablar de alcance y fechas cuando tienes listas frases corteses y firmes.",
        recommendation:
          "Ensaya guiones de negociación hasta que defender tus límites se sienta natural. Practica escenarios difíciles.",
        urgency: "medium",
      },
      cultural: {
        name: "Fluidez Cultural y Rapport",
        lowScoreImpact:
          "La plática informal ayuda a que los clientes conozcan a la persona detrás de los tickets.",
        recommendation:
          'Prepara dos preguntas informales para los primeros minutos de una llamada, como "How was your weekend?" Escucha la respuesta y haz una pregunta más.',
        urgency: "low",
      },
    },

    results: {
      impactTitle: "Lo que sugieren tus respuestas",
      tiers: {
        "Credibility Gap": {
          title: "Haz que tu trabajo técnico sea más fácil de seguir",
          description:
            "Tus respuestas sugieren que las conversaciones en vivo en inglés todavía te cuestan. Empieza con una explicación de 60 segundos de un proyecto, sin tecnicismos, y dila en voz alta hasta que se sienta natural.",
        },
        "Passive Proficiency": {
          title: "Participa un poco antes",
          description:
            "Tus respuestas sugieren que sigues bien la conversación y que participar en vivo te exige más esfuerzo. Prepara un punto antes de cada junta y compártelo en los primeros diez minutos.",
        },
        "Executive Presence": {
          title: "Prepárate para conversaciones más grandes",
          description:
            "Tus respuestas sugieren que explicas tu trabajo técnico en inglés con comodidad. El siguiente paso es conectarlo con las decisiones del negocio y dirigir la conversación.",
        },
      },
      eliteComparison: {
        title: "Cinco hábitos de quienes se comunican bien",
        items: [
          "Empiezan por qué importa y luego explican cómo funciona.",
          "Explican ventajas y desventajas sin depender de tecnicismos.",
          "Pueden decir que no a una solicitud y ofrecer una alternativa.",
          "Dicen lo que saben, lo que todavía no saben y cuándo darán seguimiento.",
          "Conversan con los clientes como personas, no solo sobre tickets.",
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
