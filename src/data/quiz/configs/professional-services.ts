import type { QuizConfig } from "../types";

export const professionalServicesConfig: QuizConfig = {
  quizId: "professional-services",

  en: {
    title: "Professional Communication Confidence Assessment",
    subtitle:
      "Six questions for doctors, lawyers and consultants who work in English. Get your score, your two focus areas and practical advice to start with.",

    questions: [
      {
        id: 1,
        category: "clarity",
        question:
          "When advising on high-stakes matters, how confident are you that your English conveys exactly the nuance you intend?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Fully confident—I control tone, detail, and precision perfectly.",
          },
          {
            index: 1,
            score: 6,
            label: "Mostly confident—I get facts right but worry I lose subtle nuance.",
          },
          {
            index: 2,
            score: 3,
            label: "Anxious—I second-guess words, fearing misunderstandings creates liability.",
          },
          {
            index: 3,
            score: 0,
            label: "Unsure—I stick to written reports to be safe.",
          },
        ],
      },
      {
        id: 2,
        category: "clarity",
        question:
          "How effectively do you translate complex professional jargon into clear, reassuring English for laypeople?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Seamlessly—I make the complex feel simple and build trust instantly.",
          },
          {
            index: 1,
            score: 6,
            label: "Functionally—They understand facts, but I struggle to sound warm.",
          },
          {
            index: 2,
            score: 3,
            label: 'Poorly—Clients look confused or ask for a "simpler version."',
          },
          {
            index: 3,
            score: 0,
            label: "I don't—I rely on written summaries or translators for heavy details.",
          },
        ],
      },
      {
        id: 3,
        category: "confidence",
        question:
          "When challenged in a live meeting in English, how effectively do you defend your position?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "It holds firm—I defend my position calmly and persuasively in English.",
          },
          {
            index: 1,
            score: 6,
            label:
              "It wavers—I sound defensive or hesitant while searching for the right English words.",
          },
          {
            index: 2,
            score: 3,
            label:
              "It drops—I struggle to push back politely in a second language, so I stay silent.",
          },
          {
            index: 3,
            score: 0,
            label: "It breaks—I defer to email to avoid saying the wrong thing in English.",
          },
        ],
      },
      {
        id: 4,
        category: "negotiation",
        question:
          "How comfortable are you delivering difficult news or discussing fees/billables in English?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Very comfortable—I can be direct yet empathetic.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Somewhat comfortable—I get the message across, but sound blunter than I intend.",
          },
          {
            index: 2,
            score: 3,
            label: "Uncomfortable—I over-apologize or soften the message too much.",
          },
          {
            index: 3,
            score: 0,
            label: "Avoidant—I hide behind email to avoid the live conversation entirely.",
          },
        ],
      },
      {
        id: 5,
        category: "real-time",
        question:
          "During high-pressure questioning (courtroom, boardroom, or consult), how do you handle unexpected, rapid-fire questions?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Effortlessly—I pivot, reframe, and answer without missing a beat.",
          },
          {
            index: 1,
            score: 6,
            label: "Competently—I answer correctly, but speak slower than usual.",
          },
          {
            index: 2,
            score: 3,
            label: "Rigidly—I need a moment to translate, creating awkward silences.",
          },
          {
            index: 3,
            score: 0,
            label: "Anxiously—I freeze up or give short answers to end the pressure.",
          },
        ],
      },
      {
        id: 6,
        category: "cultural",
        question:
          'How effectively does your professional empathy (your "bedside manner") translate into English?',
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Fully—I build deep trust and connection just as easily as in my native language.",
          },
          {
            index: 1,
            score: 6,
            label: "Mostly—I am professional and polite, but feel slightly more distant.",
          },
          {
            index: 2,
            score: 3,
            label: "It's muted—I feel \"clinical\" because I'm focused on grammar.",
          },
          {
            index: 3,
            score: 0,
            label: "It's blocked—I feel stiff, robotic, and unable to connect.",
          },
        ],
      },
    ],

    gapDefinitions: {
      clarity: {
        name: "Precision & Clarity",
        lowScoreImpact:
          "Clients and patients make decisions based on what they understood. A simple structure helps them remember what matters.",
        recommendation:
          'Practice explaining complex concepts using "signposting" language (e.g., "There are three key risks here...").',
        urgency: "high",
      },
      confidence: {
        name: "Authority & Presence",
        lowScoreImpact:
          "Good advice sometimes gets questioned. Calm, prepared wording helps you explain your reasoning.",
        recommendation:
          'Rehearse "pushback phrases" that allow you to stand your ground politely but firmly.',
        urgency: "high",
      },
      "real-time": {
        name: "Rapid-Fire Response",
        lowScoreImpact:
          "Unexpected questions are part of the job. A phrase that gives you a few seconds makes them easier to handle.",
        recommendation:
          'Use "buying time" phrases ("That\'s an important point. Let me think about it for a moment.") while you think.',
        urgency: "medium",
      },
      negotiation: {
        name: "Friction Management",
        lowScoreImpact:
          "Fees and difficult news are easier to discuss with wording you've already practiced.",
        recommendation:
          "Role-play delivering bad news or fee increases until the words feel clear, calm and kind.",
        urgency: "medium",
      },
      cultural: {
        name: "Rapport & Trust",
        lowScoreImpact:
          "People remember how they were treated as well as what they were told. A few warm phrases help.",
        recommendation:
          'Focus on "active listening" cues and small talk openers to humanize the interaction before diving into business.',
        urgency: "low",
      },
    },

    results: {
      impactTitle: "What Your Answers Suggest",
      tiers: {
        "Credibility Gap": {
          title: "Start With Your Most Common Conversations",
          description:
            "Your answers suggest that explaining your work in English still takes a lot of effort. Write simple versions of the three explanations you give most often, and practice them out loud.",
        },
        "Passive Proficiency": {
          title: "Add Warmth to Your Precision",
          description:
            "Your answers suggest you communicate the facts well. Practice the phrases that reassure people and check that they understood.",
        },
        "Executive Presence": {
          title: "Refine the Difficult Conversations",
          description:
            "Your answers suggest you combine precision and warmth in English. Keep refining how you deliver difficult news and explain complex choices.",
        },
      },
      eliteComparison: {
        title: "Five Habits of Strong Communicators",
        items: [
          "They explain the next step before the technical detail.",
          "They acknowledge a worry before they answer it.",
          "They present the options and explain their recommendation.",
          "They check understanding without sounding condescending.",
          "They say \"I don't know yet\" when it's true, and explain what happens next.",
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
    title: "Evaluación de Comunicación Profesional",
    subtitle:
      "Seis preguntas para médicos, abogados y consultores que trabajan en inglés. Recibe tu puntaje, tus dos áreas prioritarias y consejos prácticos.",

    questions: [
      {
        id: 1,
        category: "clarity",
        question:
          "Al asesorar sobre temas delicados, ¿qué tan seguro estás de que tu inglés transmite exactamente el matiz que intentas?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Totalmente seguro—controlo el tono, detalle y precisión perfectamente.",
          },
          {
            index: 1,
            score: 6,
            label: "Mayormente seguro—acierto en los hechos pero temo perder matices.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Ansioso—dudo de mis palabras, temiendo que un malentendido cree responsabilidad legal.",
          },
          {
            index: 3,
            score: 0,
            label: "Inseguro—me limito a informes escritos para estar seguro.",
          },
        ],
      },
      {
        id: 2,
        category: "clarity",
        question:
          "¿Qué tan efectivamente traduces la jerga profesional compleja a un inglés claro y tranquilizador para clientes no expertos?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Perfectamente—hago que lo complejo parezca simple y genero confianza.",
          },
          {
            index: 1,
            score: 6,
            label: "Funcionalmente—entienden los hechos, pero me cuesta sonar cálido.",
          },
          {
            index: 2,
            score: 3,
            label: 'Pobremente—los clientes parecen confundidos o piden una "versión más simple".',
          },
          {
            index: 3,
            score: 0,
            label: "No lo hago—dependo de resúmenes escritos o traductores para los detalles.",
          },
        ],
      },
      {
        id: 3,
        category: "confidence",
        question:
          "Cuando te desafían en una reunión en vivo en inglés, ¿qué tan efectivamente defiendes tu posición?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Se mantiene firme—defiendo mi postura con calma y persuasión en inglés.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Vacila—sueno defensivo o dudoso mientras busco las palabras correctas en inglés.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Cae—me cuesta contradecir educadamente en un segundo idioma, así que guardo silencio.",
          },
          {
            index: 3,
            score: 0,
            label: "Se rompe—prefiero responder por email para no equivocarme en inglés.",
          },
        ],
      },
      {
        id: 4,
        category: "negotiation",
        question:
          "¿Qué tan cómodo te sientes dando noticias difíciles o discutiendo honorarios en inglés?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Muy cómodo—puedo ser directo pero empático.",
          },
          {
            index: 1,
            score: 6,
            label: "Algo cómodo—transmito el mensaje, pero sueno más brusco de lo que quisiera.",
          },
          {
            index: 2,
            score: 3,
            label: "Incómodo—me disculpo demasiado o suavizo tanto el mensaje que se pierde.",
          },
          {
            index: 3,
            score: 0,
            label: "Evitativo—me escondo detrás del email para evitar hablar en vivo.",
          },
        ],
      },
      {
        id: 5,
        category: "real-time",
        question:
          "Durante un interrogatorio o consulta bajo presión, ¿cómo manejas preguntas rápidas e inesperadas?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Sin esfuerzo—me adapto, reencuadro y respondo sin perder el ritmo.",
          },
          {
            index: 1,
            score: 6,
            label: "Competentemente—respondo bien, pero hablo más lento de lo habitual.",
          },
          {
            index: 2,
            score: 3,
            label: "Rígidamente—necesito traducir mentalmente, creando silencios incómodos.",
          },
          {
            index: 3,
            score: 0,
            label: "Ansiosamente—me bloqueo o doy respuestas cortas para acabar la presión.",
          },
        ],
      },
      {
        id: 6,
        category: "cultural",
        question:
          '¿Qué tan efectivamente se traduce tu empatía profesional ("trato humano") al inglés?',
        answers: [
          {
            index: 0,
            score: 10,
            label: "Totalmente—genero confianza y conexión tan fácil como en mi idioma.",
          },
          {
            index: 1,
            score: 6,
            label: "Mayormente—soy profesional, pero me siento un poco más distante.",
          },
          {
            index: 2,
            score: 3,
            label: 'Apagado—me siento "clínico" porque me enfoco en la gramática.',
          },
          {
            index: 3,
            score: 0,
            label: "Bloqueado—me siento rígido, robótico e incapaz de conectar.",
          },
        ],
      },
    ],

    gapDefinitions: {
      clarity: {
        name: "Precisión y claridad",
        lowScoreImpact:
          "Tus clientes y pacientes deciden con base en lo que entendieron. Una estructura sencilla les ayuda a recordar lo importante.",
        recommendation:
          'Practica explicar conceptos complejos usando frases que marquen el orden, como "There are three key risks here..."',
        urgency: "high",
      },
      confidence: {
        name: "Autoridad y Presencia",
        lowScoreImpact:
          "A veces también se cuestiona un buen consejo. Tener frases preparadas te ayuda a explicar tu razonamiento con calma.",
        recommendation:
          'Ensaya frases en inglés para mantener tu postura con firmeza y cortesía, como "I understand your concern. Here\'s why I recommend this."',
        urgency: "high",
      },
      "real-time": {
        name: "Respuesta Rápida",
        lowScoreImpact:
          "Las preguntas inesperadas son parte del trabajo. Una frase que te dé unos segundos hace que sea más fácil responderlas.",
        recommendation:
          'Usa frases para "ganar tiempo" ("That\'s an important point. Let me think about it for a moment.") mientras piensas.',
        urgency: "medium",
      },
      negotiation: {
        name: "Manejo de Fricción",
        lowScoreImpact:
          "Es más fácil hablar de honorarios o dar noticias difíciles con frases que ya practicaste.",
        recommendation:
          "Haz role-play dando malas noticias hasta que las palabras se sientan claras, tranquilas y amables.",
        urgency: "medium",
      },
      cultural: {
        name: "Rapport y Confianza",
        lowScoreImpact:
          "Las personas recuerdan cómo las trataste, además de lo que les dijiste. Unas cuantas frases cálidas ayudan.",
        recommendation:
          'Enfócate en señales de "escucha activa" y frases de apertura para humanizar la interacción.',
        urgency: "low",
      },
    },

    results: {
      impactTitle: "Lo que sugieren tus respuestas",
      tiers: {
        "Credibility Gap": {
          title: "Empieza por tus conversaciones más frecuentes",
          description:
            "Tus respuestas sugieren que explicar tu trabajo en inglés todavía te exige mucho esfuerzo. Escribe versiones sencillas de las tres explicaciones que das más seguido y practícalas en voz alta.",
        },
        "Passive Proficiency": {
          title: "Suma calidez a tu precisión",
          description:
            "Tus respuestas sugieren que comunicas bien los datos. Practica las frases que dan tranquilidad y las que confirman que te entendieron.",
        },
        "Executive Presence": {
          title: "Afina las conversaciones difíciles",
          description:
            "Tus respuestas sugieren que combinas precisión y calidez en inglés. Sigue afinando cómo das noticias difíciles y cómo explicas decisiones complejas.",
        },
      },
      eliteComparison: {
        title: "Cinco hábitos de quienes se comunican bien",
        items: [
          "Explican el siguiente paso antes que el detalle técnico.",
          "Reconocen una preocupación antes de responderla.",
          "Presentan las opciones y explican su recomendación.",
          "Confirman que se entendió sin sonar condescendientes.",
          'Dicen "todavía no lo sé" cuando es cierto y explican qué sigue.',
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
