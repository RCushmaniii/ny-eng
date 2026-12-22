/**
 * Homepage FAQ Data
 *
 * Single source of truth for FAQs displayed on homepage
 * Curated selection of the most important questions for first-time visitors
 */

export interface HomepageFAQ {
  question: string;
  answer: string;
}

export interface HomepageFAQData {
  en: {
    title: string;
    subtitle: string;
    faqs: HomepageFAQ[];
    ctaText: string;
    ctaLink: string;
  };
  es: {
    title: string;
    subtitle: string;
    faqs: HomepageFAQ[];
    ctaText: string;
    ctaLink: string;
  };
}

export const homepageFAQs: HomepageFAQData = {
  en: {
    title: "Before we talk",
    subtitle: "Everything you need to know before we talk",
    faqs: [
      {
        question: "What happens on the free 30-minute call?",
        answer:
          "We talk about your role, your goals and the situations where English matters most to you right now. You’ll know whether private coaching is the right fit. No cost and no obligation.",
      },
      {
        question: "What level of English do I need?",
        answer:
          "My coaching is designed for professionals who already have a foundation in English and want to communicate more naturally, clearly and confidently. You don’t need perfect English to get started. If you’re just beginning your English journey, my free courses are a great place to start.",
      },
      {
        question: "Can we work on my upcoming presentations and meetings?",
        answer:
          "Absolutely. That’s one of the advantages of personalized coaching. We can work directly on your upcoming meetings, presentations, interviews, negotiations and other professional responsibilities.",
      },
      {
        question: "Do you offer coaching for my specific industry?",
        answer:
          "I’ve worked with professionals in logistics, manufacturing, technology, agriculture, finance, medicine and other industries. Because our sessions are built around your actual professional responsibilities, the coaching adapts to your field, your goals and the situations you face.",
      },
      {
        question: "How is this different from English classes?",
        answer:
          "There is no textbook. We practice the situations you actually face, and you get feedback on your message, pronunciation and delivery.",
      },
      {
        question: "What does coaching cost?",
        answer:
          "500 MXN per 60-minute private session, or 6,000 MXN for the 12-session executive plan. The first 30-minute call is free.",
      },
      {
        question: "Do you work with teams?",
        answer:
          "Yes. Private coaching is one-on-one. For management teams there is a structured 12-week corporate program with assessments and a report for HR.",
      },
      {
        question: "Where do the sessions happen?",
        answer: "Online, via Google Meet.",
      },
    ],
    ctaText: "More questions",
    ctaLink: "/en/faqs/",
  },
  es: {
    title: "Antes de platicar",
    subtitle: "Todo lo que necesitas saber antes de platicar",
    faqs: [
      {
        question: "¿Qué pasa en la llamada de 30 minutos sin costo?",
        answer:
          "Platicamos sobre tu puesto, tus metas y las situaciones en las que hoy más necesitas el inglés. Al final, sabrás si el coaching es para ti. Sin costo y sin compromiso.",
      },
      {
        question: "¿Qué nivel de inglés necesito?",
        answer:
          "Mi coaching está diseñado para profesionales que ya tienen una base de inglés y quieren comunicarse con mayor naturalidad, claridad y confianza. No necesitas hablar inglés perfecto para empezar. Si apenas estás comenzando a aprender inglés, mis cursos gratuitos son una excelente opción para dar tus primeros pasos.",
      },
      {
        question: "¿Podemos trabajar en mis próximas presentaciones y juntas?",
        answer:
          "¡Claro! Esa es una de las ventajas del coaching personalizado. Podemos trabajar directamente en tus próximas juntas, presentaciones, entrevistas, negociaciones y otras situaciones profesionales.",
      },
      {
        question: "¿Ofreces coaching para mi industria?",
        answer:
          "He trabajado con profesionales de logística, manufactura, tecnología, agroindustria, finanzas, medicina y otros sectores. Como nuestras sesiones se enfocan en tus responsabilidades profesionales reales, el coaching se adapta a tu área, tus metas y las situaciones que enfrentas.",
      },
      {
        question: "¿En qué se diferencia de unas clases de inglés?",
        answer:
          "No hay libro de texto. Practicamos las situaciones que de verdad enfrentas, y recibes retroalimentación sobre tu mensaje, tu pronunciación y tu forma de expresarte.",
      },
      {
        question: "¿Cuánto cuesta el coaching?",
        answer:
          "500 MXN por sesión privada de 60 minutos, o 6,000 MXN por el plan ejecutivo de 12 sesiones. La primera llamada de 30 minutos es sin costo.",
      },
      {
        question: "¿Trabajas con equipos?",
        answer:
          "Sí. El coaching privado es uno a uno. Para equipos directivos hay un programa corporativo estructurado de 12 semanas, con evaluaciones y un reporte para RH.",
      },
      {
        question: "¿Dónde son las sesiones?",
        answer: "En línea, por Google Meet.",
      },
    ],
    ctaText: "Más preguntas",
    ctaLink: "/es/faqs/",
  },
};
