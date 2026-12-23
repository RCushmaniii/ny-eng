import type { QuizConfig } from "../types";

export const highStakesConfig: QuizConfig = {
  quizId: "high-stakes",

  en: {
    title: "High-Stakes Communication Confidence Assessment",
    subtitle:
      "Six questions about interviews, presentations and pressure moments in English. Get your score, your two focus areas and practical advice to start with.",

    questions: [
      {
        id: 1,
        category: "cultural",
        question:
          "Compare how you feel presenting in your native language versus presenting in English. What is the difference?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "No difference. I feel equally powerful, witty, and authoritative in both languages.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Slight Friction. I am confident in English, but I have to focus harder to find the right tone.",
          },
          {
            index: 2,
            score: 3,
            label:
              'The "Junior" Effect. I feel less senior in English because I can\'t express myself with the same nuance and speed.',
          },
          {
            index: 3,
            score: 0,
            label:
              "Imposter Syndrome. In my native language, I own the room. In English, I feel lucky just to survive the meeting.",
          },
        ],
      },
      {
        id: 2,
        category: "real-time",
        question:
          "During an interview or Q&A, someone asks a complex, unexpected question. What happens in your brain?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Direct Thought. I think and answer in English instantly without translating.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Buffering. I pause for a split second to organize my thoughts in English, then answer.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Translating. I formulate the answer in my native language first, then mentally translate it, which makes me slow to respond.",
          },
          {
            index: 3,
            score: 0,
            label:
              "The Blank Stare. The stress of the language barrier makes my mind go blank, even if I know the answer.",
          },
        ],
      },
      {
        id: 3,
        category: "clarity",
        question:
          "You need to explain a complex strategy or tell a story to a North American audience. How do you choose your words?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Precision. I use the exact right words to paint a picture, using idioms and metaphors naturally.",
          },
          {
            index: 1,
            score: 6,
            label:
              'Simplicity. I stick to "safe" business vocabulary that I know I can pronounce correctly.',
          },
          {
            index: 2,
            score: 3,
            label:
              "Dumbing it Down. I simplify my ideas so much to fit my vocabulary that I sound less intelligent than I actually am.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Avoidance. I cut the story short because I'm afraid of getting stuck in a sentence I can't finish.",
          },
        ],
      },
      {
        id: 4,
        category: "confidence",
        question:
          "You notice a stakeholder frowning or looking confused while you are speaking. What is your first thought?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              '"They disagree." I assume they are questioning my logic, so I clarify my argument.',
          },
          {
            index: 1,
            score: 6,
            label: '"Is it me?" I briefly wonder if I mispronounced something, but I keep going.',
          },
          {
            index: 2,
            score: 3,
            label:
              '"My Accent." I immediately panic that my accent is too heavy or they can\'t understand my English.',
          },
          {
            index: 3,
            score: 0,
            label:
              "\"I'm Failing.\" I assume I've lost them completely because of my language skills, and I want to stop talking.",
          },
        ],
      },
      {
        id: 5,
        category: "cultural",
        question:
          "Does your true personality—your humor, warmth, and charisma—come through when you interview or present in English?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "100%. I am the same person in English as I am in my native language.",
          },
          {
            index: 1,
            score: 6,
            label: "Mostly. I can be friendly, but I’m less likely to make jokes or use sarcasm.",
          },
          {
            index: 2,
            score: 3,
            label:
              'It’s Muted. I feel "boring" or "robotic" in English because I have to focus so much on grammar.',
          },
          {
            index: 3,
            score: 0,
            label:
              "I'm a Different Person. I feel stiff, serious, and purely transactional because I lack the linguistic range to be myself.",
          },
        ],
      },
      {
        id: 6,
        category: "real-time",
        question:
          "You realize mid-sentence that you used the wrong verb tense or mispronounced a word. How do you react?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Ignore it. Native speakers make mistakes too. I keep my flow and focus on the message.",
          },
          {
            index: 1,
            score: 6,
            label: "Quick Fix. I quickly rephrase it and move on without losing much rhythm.",
          },
          {
            index: 2,
            score: 3,
            label:
              'The Apology. I stop to say "Sorry, my English..." which draws attention to the mistake and lowers my status.',
          },
          {
            index: 3,
            score: 0,
            label:
              "The Spiral. I get stuck on the mistake, lose my train of thought, and struggle to finish the point.",
          },
        ],
      },
    ],

    gapDefinitions: {
      cultural: {
        name: "Professional Identity & Presence",
        lowScoreImpact:
          "You have nuance, humor and authority in your own language. Storytelling practice helps more of that come through in English.",
        recommendation:
          "Choose one story from your work and tell it out loud in three sentences: the situation, what you did and what changed. Repeat it until you don't need notes.",
        urgency: "high",
      },
      "real-time": {
        name: "Thinking in English",
        lowScoreImpact:
          "Translating in your head takes time you'd rather spend on the answer. Thinking out loud in English helps you rely on it less.",
        recommendation:
          "Set a timer for one minute and describe what you're doing at work, out loud and in English. If a word is missing, explain it another way and keep going.",
        urgency: "high",
      },
      clarity: {
        name: "Strategic Vocabulary",
        lowScoreImpact:
          "Having the right phrase ready lets you share the full idea instead of a simplified version.",
        recommendation:
          'Keep a short list of full phrases, such as "What I\'d recommend is..." or "Let me put that another way." Use one in your next meeting.',
        urgency: "medium",
      },
      confidence: {
        name: "Staying Steady Under Pressure",
        lowScoreImpact:
          "A frown can mean someone is thinking about your point, not your accent. Keeping your attention on the listener helps you stay steady.",
        recommendation:
          "Before you speak, write down one thing your listener needs to know. If you feel nervous, go back to that point.",
        urgency: "high",
      },
      negotiation: {
        name: "Persuasion & Defense",
        lowScoreImpact:
          "A challenge is often a request for more detail. Bridge phrases help you answer it calmly.",
        recommendation:
          'Practice two bridge phrases: "That\'s a fair question. Here\'s how I see it..." and "Let me give you an example." Say them out loud until they feel natural.',
        urgency: "medium",
      },
    },

    results: {
      impactTitle: "What Your Answers Suggest",
      tiers: {
        "Credibility Gap": {
          title: "Prepare for One Moment at a Time",
          description:
            "Your answers suggest that pressure makes English harder for you, which is common. Choose one upcoming interview or presentation and practice its first two minutes out loud.",
        },
        "Passive Proficiency": {
          title: "Bring More of Yourself Into English",
          description:
            "Your answers suggest you know what you want to say, and that pressure sometimes gets in the way. Practicing full answers out loud, without reading them, is a good next step.",
        },
        "Executive Presence": {
          title: "Keep Sharpening Your Delivery",
          description:
            "Your answers suggest you stay steady in English under pressure. Work on stories, pauses and strong closings to make your message more memorable.",
        },
      },
      eliteComparison: {
        title: "Five Habits of Strong Communicators",
        items: [
          "They prepare key ideas instead of memorizing a script.",
          "They take a short pause before they answer a hard question.",
          "They tell one specific story instead of listing qualities.",
          "They correct a mistake quickly, or let it go, and continue.",
          "They speak clearly in their own accent and keep their attention on the listener.",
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
    title: "Evaluación de Comunicación de Alto Nivel",
    subtitle:
      "Seis preguntas sobre entrevistas, presentaciones y momentos de presión en inglés. Recibe tu puntaje, tus dos áreas prioritarias y consejos prácticos.",
    questions: [
      {
        id: 1,
        category: "cultural",
        question:
          "Compara cómo te sientes al presentar en tu idioma nativo versus en inglés. ¿Cuál es la diferencia?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Sin diferencia. Me siento igual de poderoso, ingenioso y autoritario.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Ligera fricción. Tengo confianza, pero debo concentrarme más para encontrar el tono correcto.",
          },
          {
            index: 2,
            score: 3,
            label:
              'El efecto "Junior". Me siento menos senior en inglés porque no puedo expresarme con los mismos matices.',
          },
          {
            index: 3,
            score: 0,
            label:
              "Síndrome del impostor. En mi idioma domino la sala. En inglés, siento suerte si sobrevivo la reunión.",
          },
        ],
      },
      {
        id: 2,
        category: "real-time",
        question:
          "Durante una entrevista o Q&A, alguien hace una pregunta compleja e inesperada. ¿Qué pasa en tu cerebro?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Pensamiento directo. Pienso y respondo en inglés al instante sin traducir.",
          },
          {
            index: 1,
            score: 6,
            label: "Buffering. Hago una pausa de un segundo para organizar mis ideas en inglés.",
          },
          {
            index: 2,
            score: 3,
            label:
              "Traduciendo. Formulo la respuesta en mi idioma primero, luego traduzco mentalmente.",
          },
          {
            index: 3,
            score: 0,
            label:
              "La mente en blanco. El estrés de la barrera del idioma hace que mi mente se bloquee.",
          },
        ],
      },
      {
        id: 3,
        category: "clarity",
        question:
          "Necesitas explicar una estrategia compleja o contar una historia. ¿Cómo eliges tus palabras?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              "Precisión. Uso las palabras exactas para pintar una imagen, usando modismos naturalmente.",
          },
          {
            index: 1,
            score: 6,
            label:
              'Simplicidad. Me apego al vocabulario de negocios "seguro" que sé pronunciar bien.',
          },
          {
            index: 2,
            score: 3,
            label:
              "Simplificando demasiado. Simplifico tanto mis ideas que sueno menos inteligente de lo que soy.",
          },
          {
            index: 3,
            score: 0,
            label:
              "Evasión. Corto la historia porque tengo miedo de quedarme atascado en una frase.",
          },
        ],
      },
      {
        id: 4,
        category: "confidence",
        question:
          "Notas que alguien frunce el ceño o parece confundido mientras hablas. ¿Cuál es tu primer pensamiento?",
        answers: [
          {
            index: 0,
            score: 10,
            label:
              '"No están de acuerdo". Asumo que cuestionan mi lógica, así que aclaro mi argumento.',
          },
          {
            index: 1,
            score: 6,
            label: '"¿Soy yo?". Me pregunto brevemente si pronuncié mal algo, pero sigo adelante.',
          },
          {
            index: 2,
            score: 3,
            label:
              '"Mi acento". Entro en pánico pensando que mi acento es muy fuerte o no me entienden.',
          },
          {
            index: 3,
            score: 0,
            label: '"Estoy fallando". Asumo que los he perdido por completo debido a mi inglés.',
          },
        ],
      },
      {
        id: 5,
        category: "cultural",
        question:
          "¿Tu verdadera personalidad—tu humor, calidez y carisma—se transmite cuando presentas en inglés?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "100%. Soy la misma persona en inglés que en mi idioma nativo.",
          },
          {
            index: 1,
            score: 6,
            label:
              "Mayormente. Puedo ser amigable, pero es menos probable que haga bromas o use sarcasmo.",
          },
          {
            index: 2,
            score: 3,
            label:
              'Está silenciada. Me siento "aburrido" o "robótico" porque me concentro mucho en la gramática.',
          },
          {
            index: 3,
            score: 0,
            label:
              "Soy otra persona. Me siento rígido y puramente transaccional por falta de rango lingüístico.",
          },
        ],
      },
      {
        id: 6,
        category: "real-time",
        question:
          "Te das cuenta a mitad de una frase que usaste el tiempo verbal incorrecto. ¿Cómo reaccionas?",
        answers: [
          {
            index: 0,
            score: 10,
            label: "Lo ignoro. Los nativos también cometen errores. Mantengo mi flujo.",
          },
          {
            index: 1,
            score: 6,
            label: "Arreglo rápido. Lo reformulo rápidamente y sigo sin perder el ritmo.",
          },
          {
            index: 2,
            score: 3,
            label:
              'La disculpa. Me detengo para decir "Sorry, my English...", lo cual baja mi estatus.',
          },
          {
            index: 3,
            score: 0,
            label:
              "La espiral. Me quedo atascado en el error, pierdo el hilo y lucho por terminar.",
          },
        ],
      },
    ],

    gapDefinitions: {
      cultural: {
        name: "Identidad y Presencia Profesional",
        lowScoreImpact:
          "En tu idioma tienes matices, humor y autoridad. Practicar cómo contar historias ayuda a que eso también se note en inglés.",
        recommendation:
          "Elige una historia de tu trabajo y cuéntala en inglés, en voz alta y en tres frases: la situación, lo que hiciste y qué cambió. Repítela hasta que no necesites notas.",
        urgency: "high",
      },
      "real-time": {
        name: "Pensar en inglés",
        lowScoreImpact:
          "Traducir mentalmente te quita tiempo que prefieres dedicar a la respuesta. Pensar en voz alta en inglés te ayuda a depender menos de eso.",
        recommendation:
          "Pon un minuto en el cronómetro y describe en inglés, en voz alta, lo que estás haciendo en el trabajo. Si te falta una palabra, explícala de otra forma y sigue.",
        urgency: "high",
      },
      clarity: {
        name: "Vocabulario Estratégico",
        lowScoreImpact:
          "Tener lista la frase adecuada te permite compartir la idea completa y no una versión simplificada.",
        recommendation:
          'Ten una lista corta de frases completas, como "What I\'d recommend is..." o "Let me put that another way." Usa una en tu próxima junta.',
        urgency: "medium",
      },
      confidence: {
        name: "Mantener la calma bajo presión",
        lowScoreImpact:
          "Un ceño fruncido puede significar que alguien está pensando en tu idea, no en tu acento. Poner la atención en quien te escucha te ayuda a mantener la calma.",
        recommendation:
          "Antes de hablar, escribe una cosa que necesita saber quien te escucha. Si te ganan los nervios, regresa a ese punto.",
        urgency: "high",
      },
      negotiation: {
        name: "Persuasión y Defensa",
        lowScoreImpact:
          "Cuando alguien te cuestiona, muchas veces solo pide más detalle. Las frases puente te ayudan a responder con calma.",
        recommendation:
          'Practica dos frases puente: "That\'s a fair question. Here\'s how I see it..." y "Let me give you an example." Dilas en voz alta hasta que se sientan naturales.',
        urgency: "medium",
      },
    },

    results: {
      impactTitle: "Lo que sugieren tus respuestas",
      tiers: {
        "Credibility Gap": {
          title: "Prepárate para un momento a la vez",
          description:
            "Tus respuestas sugieren que la presión hace que el inglés te cueste más, y eso es muy común. Elige una entrevista o presentación próxima y practica en voz alta los primeros dos minutos.",
        },
        "Passive Proficiency": {
          title: "Lleva más de ti al inglés",
          description:
            "Tus respuestas sugieren que sabes lo que quieres decir y que a veces la presión se interpone. Practicar respuestas completas en voz alta, sin leerlas, es un buen siguiente paso.",
        },
        "Executive Presence": {
          title: "Sigue afinando tu forma de presentar",
          description:
            "Tus respuestas sugieren que mantienes la calma en inglés bajo presión. Trabaja en tus historias, tus pausas y tus cierres para que tu mensaje sea más memorable.",
        },
      },
      eliteComparison: {
        title: "Cinco hábitos de quienes se comunican bien",
        items: [
          "Preparan ideas clave en lugar de memorizar un guion.",
          "Hacen una pausa breve antes de responder una pregunta difícil.",
          "Cuentan una historia específica en lugar de enumerar cualidades.",
          "Corrigen un error rápido, o lo dejan pasar, y continúan.",
          "Hablan con claridad y con su propio acento, con la atención puesta en quien los escucha.",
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
