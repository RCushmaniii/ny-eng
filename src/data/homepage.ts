/**
 * Homepage copy, English and Mexican Spanish. Wording approved by Robert on 2026-12-21.
 * Quotations are complete sentences from the published testimonials (src/data/testimonials.ts and
 * testimonials-es.ts, src/data/testimonials/). Prices also live in ProfessionalServiceSchema.astro.
 */
export const homepage = {
  en: {
    eyebrow: "Personalized business English coaching",
    h1: ["You’re a leader in Spanish.", "Sound like one in English."],
    sub: [
      "Express your expertise in English with the same clarity and confidence you have in Spanish.",
      "I’ll help you prepare for the meetings, presentations and conversations that matter most to your career.",
    ],
    micro: ["30 minutes", "One-on-one", "Online", "No obligation"],
    proofLead: "Professionals I’ve coached include leaders from companies such as",
    proofCompanies: "Driscoll’s, Continental, Sanmina and CEVA Logistics",
    proofLink: {
      text: "Read their stories",
      href: "/en/testimonials/",
    },
    photoAlt: "Robert Cushman, English coach",
    photoName: "Robert Cushman",
    photoRole: "Your coach · Guadalajara",
    card: {
      label: "Real English. Real situations.",
      title: "Your next conversation matters.",
      body: "A presentation. An important meeting. A difficult conversation.",
      close: "Let’s make sure you’re ready for it.",
    },
    demo: {
      eyebrow: "The difference",
      title: "It’s not just what you say. It’s how you say it.",
      lead: "You know your subject. Sometimes the hard part is finding the words for it in English.",
      weakTag: "A less structured response",
      weak: "Well, I’ll follow up today, and there’s an issue with the project. We’re still waiting for final approval, so it’s on hold, and I’ll send you an update on Friday.",
      strongTag: "A clearer, more confident response",
      strong:
        "The project is on hold pending final approval. I’ll follow up today and send you an update on Friday.",
      note: "Illustrative example, not a client’s words. Same facts, same commitments. What changes is the structure, and with it the clarity and confidence of the message.",
    },
    how: {
      eyebrow: "How we work",
      title: "Every session starts from your calendar, not from a textbook.",
      steps: [
        {
          title: "Bring a real situation.",
          text: "An upcoming meeting, presentation, interview or professional challenge.",
        },
        {
          title: "Practice it with me.",
          text: "Together, we refine your message, vocabulary, pronunciation and delivery.",
        },
        {
          title: "Walk in with confidence.",
          text: "You’re prepared to communicate clearly when it matters most.",
        },
      ],
    },
    who: {
      title: "Business experience meets English coaching.",
      paragraphs: [
        "Before becoming an English coach, I worked in corporate IT at Praxair/Linde, progressing from software development to senior IT management.",
        "I understand the demands of international business, the importance of communicating clearly and the challenges professionals face when working across cultures.",
        "Today, I bring that experience into personalized English coaching, helping professionals communicate their expertise with greater clarity, confidence and authority.",
      ],
      link: {
        text: "More about me",
        href: "/en/about/",
      },
    },
    voices: {
      eyebrow: "In their words",
      title: "What changes for the people I coach.",
      link: {
        text: "All client stories",
        href: "/en/testimonials/",
      },
      items: [
        {
          quote:
            "Under his guidance, I moved from feeling hesitant in senior-level discussions to speaking with assurance in top-management meetings and presenting complex updates with clarity and persuasion.",
          name: "Hugo López",
          role: "Senior Program Manager, Continental",
          photo: "hugo-l",
        },
        {
          quote:
            "Coaching with Robert helped me become much more confident and natural when speaking English — especially with U.S. clients.",
          name: "Andrés Guzmán Rubio",
          role: "COO – Mexico, Driscoll’s",
          photo: "andres",
        },
        {
          quote:
            "Robert’s coaching helped me elevate how I communicate with senior executives across North America.",
          name: "Andrea Oliveira",
          role: "Director of Business Development, CEVA Logistics",
          photo: "andrea",
        },
      ],
    },
    offer: {
      eyebrow: "Private coaching",
      title: "Personalized coaching. Clear pricing.",
      lead: "We start with a free 30-minute call. We talk about your goals and the situations where English matters most in your work, and you’ll know whether coaching is the right fit for you.",
      price: "500 MXN",
      unit: "per 60-minute private session",
      plan: "Executive plan: 6,000 MXN",
      planText:
        "12 sessions that give you continuity and a structured plan built around your role and your goals.",
      list: [
        "One-on-one, with me",
        "Online via Google Meet",
        "The first call is free, with no obligation",
      ],
    },
    corporate: {
      eyebrow: "For companies",
      title: "Evaluating this for your management team?",
      text: "The corporate program is designed specifically for teams: 12 weeks of individual preparation, a presentation delivered in English to your leadership group, an initial and a final assessment, written monthly assessments and a consolidated report for HR. 600 MXN per session per participant, invoiced with a Mexican factura.",
      link: {
        text: "See the corporate program",
        href: "/en/services/corporate-package/",
      },
    },
    free: {
      title: "Prefer to explore first?",
      items: [
        {
          title: "Benchmark your English",
          text: "A short self-assessment with a score.",
          href: "/en/assessments/",
        },
        {
          title: "13 free courses",
          text: "From first steps to executive master classes.",
          href: "/en/courses/",
        },
        {
          title: "Practical articles",
          text: "English for the moments that matter.",
          href: "/en/blog/",
        },
      ],
    },
    faqTitle: "Before we talk",
    faqLink: {
      text: "More questions",
      href: "/en/faqs/",
    },
    final: {
      title: "Your experience deserves to be heard.",
      text: "Let’s talk about your professional goals and how I can help you communicate more confidently in English.",
    },
  },
  es: {
    eyebrow: "Coaching personalizado de inglés para profesionales",
    h1: ["Lideras en español.", "Que se note también en inglés."],
    sub: [
      "Comunica tu experiencia en inglés con la misma claridad y confianza con la que te expresas en español.",
      "Te ayudo a prepararte para las juntas, presentaciones y conversaciones más importantes de tu carrera.",
    ],
    micro: ["30 minutos", "Atención personalizada", "En línea", "Sin compromiso"],
    proofLead: "Entre mis clientes hay líderes que trabajan en empresas como",
    proofCompanies: "Driscoll’s, Continental, Sanmina y CEVA Logistics",
    proofLink: {
      text: "Lee sus historias",
      href: "/es/testimonios/",
    },
    photoAlt: "Robert Cushman, coach de inglés",
    photoName: "Robert Cushman",
    photoRole: "Tu coach · Guadalajara",
    card: {
      label: "Inglés para situaciones reales",
      title: "Tu próxima conversación importa.",
      body: "Una presentación. Una junta importante. Una conversación difícil.",
      close: "Vamos a prepararte para ese momento.",
    },
    demo: {
      eyebrow: "La diferencia",
      title: "No se trata solo de lo que dices, sino de cómo lo comunicas.",
      lead: "Conoces tu tema. A veces lo difícil es encontrar las palabras en inglés para decirlo.",
      weakTag: "Una respuesta menos estructurada",
      weak: "Well, I’ll follow up today, and there’s an issue with the project. We’re still waiting for final approval, so it’s on hold, and I’ll send you an update on Friday.",
      strongTag: "Una respuesta más clara y segura",
      strong:
        "The project is on hold pending final approval. I’ll follow up today and send you an update on Friday.",
      note: "Ejemplo ilustrativo, no son palabras de un cliente. Los mismos hechos y los mismos compromisos. Lo que cambia es la estructura y, con ella, la claridad y la seguridad del mensaje.",
    },
    how: {
      eyebrow: "Cómo trabajamos",
      title: "Cada sesión parte de tu agenda, no de un libro de texto.",
      steps: [
        {
          title: "Trae una situación real.",
          text: "Una junta, presentación, entrevista o reto profesional que tengas próximamente.",
        },
        {
          title: "Practica conmigo.",
          text: "Juntos mejoramos tu mensaje, vocabulario, pronunciación y forma de expresarte.",
        },
        {
          title: "Llega con confianza.",
          text: "Comunica tus ideas con claridad cuando más importa.",
        },
      ],
    },
    who: {
      title: "Experiencia empresarial y coaching de inglés.",
      paragraphs: [
        "Antes de dedicarme al coaching de inglés, trabajé en tecnologías de la información en Praxair/Linde, donde pasé del desarrollo de software a puestos directivos de TI.",
        "Conozco las exigencias del mundo empresarial internacional, la importancia de comunicarte con claridad y los retos de trabajar con personas de diferentes culturas.",
        "Hoy combino esa experiencia con el coaching personalizado de inglés para ayudarte a comunicar tus conocimientos e ideas con mayor claridad, confianza y autoridad.",
      ],
      link: {
        text: "Más sobre mí",
        href: "/es/about/",
      },
    },
    voices: {
      eyebrow: "En sus palabras",
      title: "Lo que cambia para quienes trabajan conmigo.",
      link: {
        text: "Todas las historias",
        href: "/es/testimonios/",
      },
      items: [
        {
          quote:
            "Bajo su guía, pasé de sentirme inseguro en conversaciones de alto nivel a hablar con seguridad en reuniones de alta dirección y presentar actualizaciones complejas con claridad y persuasión.",
          name: "Hugo López",
          role: "Gerente Senior de Programas, Continental",
          photo: "hugo-l",
        },
        {
          quote:
            "El coaching con Robert me ayudó a sentirme mucho más seguro y natural al hablar inglés, especialmente con clientes estadounidenses.",
          name: "Andrés Guzmán Rubio",
          role: "COO – México, Driscoll’s",
          photo: "andres",
        },
        {
          quote:
            "El coaching de Robert me ayudó a elevar cómo me comunico con ejecutivos senior en Norteamérica.",
          name: "Andrea Oliveira",
          role: "Directora de Desarrollo de Negocios, CEVA Logistics",
          photo: "andrea",
        },
      ],
    },
    offer: {
      eyebrow: "Coaching privado",
      title: "Coaching personalizado, con precios claros.",
      lead: "Empezamos con una llamada de 30 minutos sin costo. Platicamos sobre tus metas y las situaciones en las que más necesitas comunicarte en inglés. Al final, sabrás si el coaching es para ti.",
      price: "500 MXN",
      unit: "por sesión privada de 60 minutos",
      plan: "Plan ejecutivo: 6,000 MXN",
      planText:
        "12 sesiones que te dan continuidad y un plan estructurado alrededor de tu puesto y tus metas.",
      list: [
        "Uno a uno, conmigo",
        "En línea por Google Meet",
        "La primera llamada es sin costo y sin compromiso",
      ],
    },
    corporate: {
      eyebrow: "Para empresas",
      title: "¿Buscas coaching para tu equipo directivo?",
      text: "El programa corporativo está diseñado específicamente para equipos: 12 semanas de preparación individual, una presentación en inglés ante la alta dirección de tu empresa, evaluación inicial y final, evaluaciones mensuales por escrito y un reporte consolidado para RH. 600 MXN por sesión por participante, con factura (CFDI).",
      link: {
        text: "Ver el programa corporativo",
        href: "/es/servicios/paquete-corporativo/",
      },
    },
    free: {
      title: "¿Prefieres explorar a tu ritmo?",
      items: [
        {
          title: "Mide tu inglés",
          text: "Una autoevaluación breve, con puntaje.",
          href: "/es/assessments/",
        },
        {
          title: "13 cursos gratuitos",
          text: "De los primeros pasos a clases magistrales ejecutivas.",
          href: "/es/cursos/",
        },
        {
          title: "Artículos prácticos",
          text: "Inglés para los momentos que importan.",
          href: "/es/blog/",
        },
      ],
    },
    faqTitle: "Antes de platicar",
    faqLink: {
      text: "Más preguntas",
      href: "/es/faqs/",
    },
    final: {
      title: "Tu experiencia merece ser escuchada.",
      text: "Platiquemos sobre tus metas profesionales y cómo puedo ayudarte a comunicarte con mayor confianza en inglés.",
    },
  },
} as const;
