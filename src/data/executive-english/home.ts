/**
 * Copy for the Executive English product home:
 *   /en/executive-english/  ↔  /es/ingles-ejecutivo/
 *
 * Rules (docs/executive-english/PLAN.md and the repo's AGENTS.md):
 * - The English headline and subhead are fixed by the product brief.
 * - Private-pilot stage: NO prices, NO purchase controls, NO testimonials for
 *   this product, NO invented progress or scarcity. The pilot is an invitation
 *   through WhatsApp, an inquiry channel the site already uses.
 * - Say plainly what exists today (the free challenge), what is by invitation
 *   (a coach-led pilot) and what is still being built (the app).
 * - Spanish is Mexican Spanish addressed as "tú". Practice lines stay in
 *   English in both versions.
 * - Facts about Robert come from the career master profile, as on
 *   /en/classes/: New York, Guadalajara since 2017, developer to Senior IT
 *   Manager at a Fortune 500 company, teams in 42 countries. NEVER add a
 *   career-year total (claims-policy hard rule).
 * - The site already has a coaching service and a free course with
 *   "executive" in the name. The instructor section and the FAQ tell them
 *   apart; keep those links when editing.
 */
import type { Lang } from "./challenge";

const ROBERT_WA = "523315590572";
const wa = (message: string) => `https://wa.me/${ROBERT_WA}?text=${encodeURIComponent(message)}`;

export const paths = {
  en: {
    home: "/en/executive-english/",
    challenge: "/en/executive-english/ceo-challenge/",
    coaching: "/en/services/executive-english/",
    freeCourse: "/en/course/executive/",
    contact: "/en/contact/",
    siteHome: "/en/",
    pilot: wa("Hi Robert, I'd like to know about the Executive English pilot."),
  },
  es: {
    home: "/es/ingles-ejecutivo/",
    challenge: "/es/ingles-ejecutivo/reto-direccion/",
    coaching: "/es/servicios/ingles-para-ejecutivos/",
    freeCourse: "/es/curso/ejecutivo/",
    contact: "/es/contacto/",
    siteHome: "/es/",
    pilot: wa("Hola Robert, me interesa el piloto de Executive English."),
  },
} as const;

export interface HomeContent {
  seo: { title: string; description: string };
  breadcrumbHome: string;
  breadcrumbSelf: string;
  hero: {
    kicker: string;
    h1: string;
    lede: string;
    cta: string;
    secondary: string;
    terms: string[];
  };
  memo: { headLeft: string; headRight: string; title: string; foot: string };
  scenario: { kicker: string; h2: string; paragraphs: string[]; quoteLead: string };
  sample: {
    kicker: string;
    h2: string;
    lede: string;
    steps: Array<{ title: string; body: string }>;
    cta: string;
  };
  outcomes: {
    kicker: string;
    h2: string;
    items: Array<{ title: string; body: string }>;
    tableCaption: string;
    tableHeads: [string, string];
  };
  course: {
    kicker: string;
    h2: string;
    lede: string;
    units: Array<{ title: string; perform: string; milestone?: string }>;
    note: string;
  };
  measures: {
    kicker: string;
    h2: string;
    lede: string;
    items: Array<{ label: string; question: string; body: string }>;
  };
  instructor: {
    kicker: string;
    h2: string;
    paragraphs: string[];
    asideTitle: string;
    aside: Array<{ lead: string; link: string; href: string }>;
  };
  stages: {
    id: string;
    kicker: string;
    h2: string;
    lede: string;
    now: { pill: string; title: string; body: string; action: string };
    invite: { pill: string; title: string; body: string; action: string; actionNote: string };
    later: { pill: string; title: string; body: string };
  };
  privacy: { kicker: string; h2: string; paragraphs: string[] };
  faq: { h2: string; items: Array<{ question: string; answer: string }> };
  closing: { h2: string; lede: string; cta: string; secondary: string };
}

/** The same four contrasts in both languages: the practice itself is English. */
export const sayItBetter: Array<[string, string]> = [
  ["The numbers are bad.", "Operating costs grew seven percentage points faster than sales."],
  ["Overtime caused the increase.", "Overtime may be a factor. We'll check the figures by Friday."],
  ["We should look into it.", "Can I have your approval for a review led by Finance this week?"],
  ["We discussed about the increase.", "We discussed the increase."],
];

export const home: Record<Lang, HomeContent> = {
  en: {
    seo: {
      title: "Executive English Practice for Managers | NY English",
      description:
        "Practice the meetings, negotiations and executive briefings you lead at work. Start with the free 60-second CEO challenge. No account or microphone needed.",
    },
    breadcrumbHome: "Home",
    breadcrumbSelf: "Executive English",
    hero: {
      kicker: "Executive English · Business Manager",
      h1: "Your English should be as impressive as your expertise.",
      lede: "Practice the meetings, negotiations and executive briefings you lead at work.",
      cta: "Try the 60-second CEO challenge",
      secondary: "See what the course covers",
      terms: ["Free", "No account", "No microphone", "About 5 minutes"],
    },
    memo: {
      headLeft: "Quarterly review",
      headRight: "Fictional data",
      title: "Your first challenge",
      foot: "You have 60 seconds.",
    },
    scenario: {
      kicker: "The moment",
      h2: "You know the answer. Can you say it in 60 seconds?",
      paragraphs: [
        "You run a business unit at a contract manufacturer in Guadalajara. Last quarter, sales rose 12%, operating costs rose 19% and customer complaints doubled. Nobody knows why yet. Finance will have the breakdown on Friday.",
        "In Spanish, you'd handle it without thinking. In English, with the room waiting, the answer comes out longer, softer and later than you meant it to.",
        "It's rarely a vocabulary problem. It's a rehearsal problem: nobody gets to practice this conversation before it counts.",
        "Executive English is where you practice it. Make the recommendation, hear how it lands, and try it again.",
      ],
      quoteLead: "The CEO turns to you:",
    },
    sample: {
      kicker: "The free sample",
      h2: "Five minutes. One decision. No sign-up.",
      lede: "The 60-second CEO challenge is a short, scripted version of one lesson from the course. You speak out loud and check your own answer.",
      steps: [
        {
          title: "Hear the update",
          body: "A colleague from Finance gives you last quarter's numbers. Listen, or read the transcript.",
        },
        {
          title: "Read the figures",
          body: "Work out what the numbers prove and what they only suggest.",
        },
        {
          title: "Brief the CEO",
          body: "Sixty seconds, out loud, with a timer if you want one.",
        },
        {
          title: "Answer the follow-up",
          body: "The CEO pushes back on the approach you chose. Then you compare your answer with a model.",
        },
      ],
      cta: "Start the challenge",
    },
    outcomes: {
      kicker: "What changes",
      h2: "Four things your listener will notice",
      items: [
        {
          title: "You lead with the decision",
          body: "The request comes first. The background comes after, and only as much as the listener needs.",
        },
        {
          title: "You separate what you know from what you assume",
          body: "“Costs grew seven percentage points faster than sales” is a fact. “Overtime caused it” is a guess until Finance checks.",
        },
        {
          title: "You leave with a commitment",
          body: "An owner, an action and a date. Not “we should look into it.”",
        },
        {
          title: "You hold your position under pushback",
          body: "A senior leader challenges your recommendation, and you answer the objection instead of retreating.",
        },
      ],
      tableCaption: "The same idea, said two ways",
      tableHeads: ["Instead of", "Say"],
    },
    course: {
      kicker: "The course",
      h2: "Business Manager, in ten units",
      lede: "Each unit has two missions of about eight minutes. The first is guided practice. In the second, the facts change while you're speaking. The setting is a contract manufacturer in Guadalajara and its logistics partner, and the skills carry over to any department.",
      units: [
        {
          title: "Communicating with clarity and precision",
          perform: "Explain what changed, who owns it and when you'll update the team.",
        },
        {
          title: "Participating effectively in meetings",
          perform: "Summarize the decision and secure an owner.",
          milestone: "Milestone 1",
        },
        {
          title: "Explaining problems and identifying causes",
          perform: "Ask the two questions that confirm or rule out a supplier issue.",
        },
        {
          title: "Presenting results and interpreting data",
          perform: "Explain why costs are growing faster than sales, without guessing.",
        },
        {
          title: "Making recommendations",
          perform: "Recommend one option and get a decision by a specific time.",
          milestone: "Milestone 2",
        },
        {
          title: "Challenging ideas diplomatically",
          perform: "Push back when sales promises a date the plant hasn't confirmed.",
        },
        {
          title: "Managing difficult conversations",
          perform: "Respond to an escalation and agree on the next update.",
        },
        {
          title: "Negotiating priorities and commitments",
          perform: "Negotiate a split shipment with a customer and a carrier.",
          milestone: "Milestone 3",
        },
        {
          title: "Persuading and influencing stakeholders",
          perform: "Win support for a limited trial despite a budget objection.",
        },
        {
          title: "Delivering executive briefings",
          perform: "Defend a decision in an unfamiliar case with incomplete evidence.",
          milestone: "Milestone 4",
        },
      ],
      note: "The course is in development. The first two units will open to a small pilot group first, and the plan may change as pilot learners show me what works.",
    },
    measures: {
      kicker: "How progress works",
      h2: "Three numbers that never get mixed",
      lede: "Most apps turn practice into a score and call it your level. This one keeps three questions apart.",
      items: [
        {
          label: "Practice",
          question: "How consistently am I showing up?",
          body: "Points for finishing missions and reviews. They measure effort, and they never turn into a claim about your English.",
        },
        {
          label: "Course progress",
          question: "How far am I through this path?",
          body: "Required missions completed, out of the total. Nothing else moves it.",
        },
        {
          label: "Professional skills",
          question: "What can I do without help?",
          body: "Only your first, unassisted attempt at a new task counts. A coached retry is practice, not proof.",
        },
      ],
    },
    instructor: {
      kicker: "Who's behind it",
      h2: "Built by a coach who has sat in these meetings",
      paragraphs: [
        "I'm Robert Cushman. I'm from New York, and I've lived in Guadalajara since 2017. Before I taught English, I went from developer to Senior IT Manager at a Fortune 500 company, working with teams in 42 countries.",
        "Today I coach managers and executives in Mexico one-to-one. The company in this course is fictional. The situations are the ones I hear about every week: the update that ran too long, the deadline nobody owned, the question from the CEO that came one slide early.",
      ],
      asideTitle: "Looking for something else?",
      aside: [
        {
          lead: "One-to-one coaching built around your own calendar:",
          link: "Executive English coaching",
          href: paths.en.coaching,
        },
        {
          lead: "A free, self-paced course you can start today:",
          link: "Communicate Like a Leader",
          href: paths.en.freeCourse,
        },
      ],
    },
    stages: {
      id: "pilot",
      kicker: "Where things stand",
      h2: "An honest status report",
      lede: "Executive English is new. Here is exactly what exists today.",
      now: {
        pill: "Available now",
        title: "The 60-second CEO challenge",
        body: "Free and scripted. You check your own answer. Nothing is recorded or saved.",
        action: "Try the challenge",
      },
      invite: {
        pill: "By invitation",
        title: "A guided pilot",
        body: "Before the full course opens, I'll take a small group through these challenges myself. Write to me if you'd like to be considered, and I'll tell you what's involved.",
        action: "Ask about the pilot",
        actionNote: "Opens WhatsApp",
      },
      later: {
        pill: "In development",
        title: "The practice app",
        body: "Short missions on your phone, voice practice with feedback, and a review of your own mistakes. It isn't open yet and it doesn't have a price yet. Both will be published here first.",
      },
    },
    privacy: {
      kicker: "Your data",
      h2: "The challenge asks for nothing",
      paragraphs: [
        "No name, no email, no account. It never asks for your microphone: you speak out loud and judge your own answer. Your results disappear when you close the page.",
        "When the course adds voice practice, recording will be your choice every time, and you'll be able to practice by typing instead.",
      ],
    },
    faq: {
      h2: "Questions people ask first",
      items: [
        {
          question: "What level of English do I need?",
          answer:
            "The course is built for professionals at roughly B2 to C1: you already work in English and want to handle harder conversations. If you can follow a workplace meeting in English, you can do the guided practice.",
        },
        {
          question: "Is this a certification?",
          answer:
            "No. The course tracks what you can do in specific work conversations and awards its own milestones. It is not a CEFR certificate or an official exam, and it won't claim to be.",
        },
        {
          question: "Do I need an account or a microphone for the challenge?",
          answer:
            "No. The challenge runs in your browser without signing in, and it never requests your microphone. You answer out loud and compare with a model answer.",
        },
        {
          question: "Is the full course available now?",
          answer:
            "Not yet. Today you can take the free challenge and ask about the guided pilot. The practice app is in development.",
        },
        {
          question: "How much will it cost?",
          answer:
            "The challenge is free. The pilot and the course don't have a public price yet. When they do, it will be on this page before anyone is asked to pay.",
        },
        {
          question: "I don't work in manufacturing. Will this help me?",
          answer:
            "Yes. The first course is set in a factory and its logistics partner because the decisions are easy to picture. The skills are the same in any department: report a result, secure agreement, push back and recommend a decision.",
        },
        {
          question: "Is the practice in English or Spanish?",
          answer:
            "The practice is in English. On the Spanish version of this page, the instructions and explanations are in Spanish.",
        },
        {
          question: "How is this different from your coaching or the free course?",
          answer:
            "Coaching is one-to-one and built around your own meetings. Communicate Like a Leader is a free, self-paced course of drills. Executive English is case practice: one business situation, a decision to make and a senior leader who pushes back.",
        },
      ],
    },
    closing: {
      h2: "Sixty seconds. One recommendation.",
      lede: "Find out how your answer sounds before the meeting that matters.",
      cta: "Try the 60-second CEO challenge",
      secondary: "Ask about the pilot",
    },
  },
  es: {
    seo: {
      title: "Inglés ejecutivo: práctica para gerentes | NY English",
      description:
        "Practica en inglés las juntas, negociaciones y presentaciones ejecutivas que diriges en tu trabajo. Empieza con el reto gratuito de 60 segundos. Sin registro.",
    },
    breadcrumbHome: "Inicio",
    breadcrumbSelf: "Executive English",
    hero: {
      kicker: "Executive English · Business Manager",
      h1: "Tu inglés debería estar a la altura de tu experiencia.",
      lede: "Practica las juntas, las negociaciones y las presentaciones ejecutivas que diriges en tu trabajo.",
      cta: "Haz el reto de 60 segundos",
      secondary: "Ve qué incluye el curso",
      terms: ["Gratis", "Sin registro", "Sin micrófono", "Unos 5 minutos"],
    },
    memo: {
      headLeft: "Revisión trimestral",
      headRight: "Datos ficticios",
      title: "Tu primer reto",
      foot: "Tienes 60 segundos.",
    },
    scenario: {
      kicker: "El momento",
      h2: "Sabes la respuesta. ¿Puedes decirla en 60 segundos?",
      paragraphs: [
        "Diriges una unidad de negocio en una empresa de manufactura por contrato en Guadalajara. El trimestre pasado las ventas subieron 12%, los costos de operación subieron 19% y las quejas de clientes se duplicaron. Todavía nadie sabe por qué. Finanzas tendrá el desglose el viernes.",
        "En español lo resolverías sin pensarlo. En inglés, con toda la sala esperando, la respuesta sale más larga, más suave y más tarde de lo que querías.",
        "Casi nunca es un problema de vocabulario. Es un problema de ensayo: nadie tiene dónde practicar esta conversación antes de que cuente.",
        "Executive English es donde la practicas. Haz tu recomendación, escucha cómo suena e inténtalo otra vez.",
      ],
      quoteLead: "El CEO voltea hacia ti:",
    },
    sample: {
      kicker: "La muestra gratuita",
      h2: "Cinco minutos. Una decisión. Sin registro.",
      lede: "El reto de 60 segundos es una versión corta y guiada de una lección del curso. Hablas en voz alta y revisas tu propia respuesta.",
      steps: [
        {
          title: "Escucha el reporte",
          body: "Alguien de Finanzas te da las cifras del trimestre. Escúchalo o lee la transcripción.",
        },
        {
          title: "Lee las cifras",
          body: "Distingue lo que los números demuestran de lo que solo sugieren.",
        },
        {
          title: "Preséntale al CEO",
          body: "Sesenta segundos, en voz alta, con cronómetro si quieres.",
        },
        {
          title: "Responde la objeción",
          body: "El CEO cuestiona el enfoque que elegiste. Después comparas tu respuesta con un modelo.",
        },
      ],
      cta: "Empezar el reto",
    },
    outcomes: {
      kicker: "Lo que cambia",
      h2: "Cuatro cosas que va a notar quien te escucha",
      items: [
        {
          title: "Empiezas por la decisión",
          body: "Primero va lo que pides. El contexto va después, y solo el que tu interlocutor necesita.",
        },
        {
          title: "Separas lo que sabes de lo que supones",
          body: "“Costs grew seven percentage points faster than sales” es un hecho. “Overtime caused it” es una suposición hasta que Finanzas lo revise.",
        },
        {
          title: "Sales con un compromiso",
          body: "Un responsable, una acción y una fecha. No un “we should look into it”.",
        },
        {
          title: "Sostienes tu postura cuando te cuestionan",
          body: "Alguien de la alta dirección cuestiona tu recomendación y tú respondes la objeción en lugar de retroceder.",
        },
      ],
      tableCaption: "La misma idea, dicha de dos formas",
      tableHeads: ["En lugar de", "Di"],
    },
    course: {
      kicker: "El curso",
      h2: "Business Manager, en diez unidades",
      lede: "Cada unidad tiene dos misiones de unos ocho minutos. La primera es práctica guiada. En la segunda, los hechos cambian mientras hablas. El escenario es una empresa de manufactura por contrato en Guadalajara y su socio de logística, y las habilidades sirven en cualquier área.",
      units: [
        {
          title: "Comunicar con claridad y precisión",
          perform: "Explica qué cambió, quién es responsable y cuándo vas a informar al equipo.",
        },
        {
          title: "Participar con eficacia en las juntas",
          perform: "Resume la decisión y consigue un responsable.",
          milestone: "Hito 1",
        },
        {
          title: "Explicar problemas e identificar causas",
          perform: "Haz las dos preguntas que confirman o descartan un problema con el proveedor.",
        },
        {
          title: "Presentar resultados e interpretar datos",
          perform: "Explica por qué los costos crecen más rápido que las ventas, sin adivinar.",
        },
        {
          title: "Hacer recomendaciones",
          perform: "Recomienda una opción y consigue una decisión para una hora específica.",
          milestone: "Hito 2",
        },
        {
          title: "Cuestionar ideas con diplomacia",
          perform: "Objeta cuando ventas promete una fecha que la planta no ha confirmado.",
        },
        {
          title: "Manejar conversaciones difíciles",
          perform:
            "Responde cuando un cliente escala una queja y acuerda cuándo será la siguiente actualización.",
        },
        {
          title: "Negociar prioridades y compromisos",
          perform: "Negocia un envío parcial con un cliente y un transportista.",
          milestone: "Hito 3",
        },
        {
          title: "Persuadir e influir en quienes deciden",
          perform:
            "Consigue apoyo para una prueba limitada a pesar de una objeción de presupuesto.",
        },
        {
          title: "Dar presentaciones ejecutivas",
          perform: "Defiende una decisión en un caso desconocido y con evidencia incompleta.",
          milestone: "Hito 4",
        },
      ],
      note: "El curso está en desarrollo. Las primeras dos unidades se abrirán primero para un grupo piloto pequeño, y el plan puede cambiar según lo que me enseñen sus participantes.",
    },
    measures: {
      kicker: "Cómo se mide tu avance",
      h2: "Tres números que nunca se mezclan",
      lede: "La mayoría de las apps convierten la práctica en un puntaje y lo llaman tu nivel. Aquí son tres preguntas separadas.",
      items: [
        {
          label: "Práctica",
          question: "¿Qué tan constante soy?",
          body: "Puntos por terminar misiones y repasos. Miden tu esfuerzo y nunca se convierten en una afirmación sobre tu inglés.",
        },
        {
          label: "Avance del curso",
          question: "¿Qué tanto llevo del curso?",
          body: "Misiones obligatorias terminadas, del total. Nada más lo mueve.",
        },
        {
          label: "Habilidades profesionales",
          question: "¿Qué puedo hacer sin ayuda?",
          body: "Solo cuenta tu primer intento, sin ayuda, en una tarea nueva. Repetirla con apoyo es práctica, no prueba.",
        },
      ],
    },
    instructor: {
      kicker: "Quién está detrás",
      h2: "Creado por un coach que ha estado en esas juntas",
      paragraphs: [
        "Soy Robert Cushman. Soy de Nueva York y vivo en Guadalajara desde 2017. Antes de enseñar inglés pasé de desarrollador a Senior IT Manager en una empresa Fortune 500, trabajando con equipos en 42 países.",
        "Hoy doy coaching individual a gerentes y directivos en México. La empresa de este curso es ficticia. Las situaciones son las que escucho cada semana: el reporte que se alargó, la fecha de la que nadie se hizo responsable, la pregunta del CEO que llegó una diapositiva antes.",
      ],
      asideTitle: "¿Buscas otra cosa?",
      aside: [
        {
          lead: "Coaching individual, armado alrededor de tu propia agenda:",
          link: "Coaching de inglés para ejecutivos",
          href: paths.es.coaching,
        },
        {
          lead: "Un curso gratuito y a tu ritmo que puedes empezar hoy:",
          link: "Comunica como un líder",
          href: paths.es.freeCourse,
        },
      ],
    },
    stages: {
      id: "piloto",
      kicker: "En qué va",
      h2: "Un reporte de estatus honesto",
      lede: "Executive English es nuevo. Esto es exactamente lo que existe hoy.",
      now: {
        pill: "Disponible hoy",
        title: "El reto de 60 segundos",
        body: "Gratis y guiado. Tú revisas tu propia respuesta. No se graba ni se guarda nada.",
        action: "Hacer el reto",
      },
      invite: {
        pill: "Por invitación",
        title: "Un piloto guiado",
        body: "Antes de abrir el curso completo, voy a trabajar estos retos personalmente con un grupo pequeño. Escríbeme si te interesa y te cuento en qué consiste.",
        action: "Pregunta por el piloto",
        actionNote: "Abre WhatsApp",
      },
      later: {
        pill: "En desarrollo",
        title: "La app de práctica",
        body: "Misiones cortas en tu celular, práctica de voz con retroalimentación y un repaso de tus propios errores. Todavía no está abierta y todavía no tiene precio. Las dos cosas se publicarán primero aquí.",
      },
    },
    privacy: {
      kicker: "Tus datos",
      h2: "El reto no te pide nada",
      paragraphs: [
        "Ni nombre, ni correo, ni cuenta. Nunca te pide el micrófono: hablas en voz alta y tú evalúas tu respuesta. Tus resultados desaparecen cuando cierras la página.",
        "Cuando el curso incluya práctica de voz, grabarte será tu decisión cada vez, y también podrás practicar escribiendo.",
      ],
    },
    faq: {
      h2: "Lo primero que la gente pregunta",
      items: [
        {
          question: "¿Qué nivel de inglés necesito?",
          answer:
            "El curso está pensado para profesionales con un nivel aproximado de B2 a C1: ya trabajas en inglés y quieres manejar conversaciones más difíciles. Si puedes seguir una junta de trabajo en inglés, puedes hacer la práctica guiada.",
        },
        {
          question: "¿Es una certificación?",
          answer:
            "No. El curso registra lo que puedes hacer en conversaciones de trabajo específicas y otorga sus propios hitos. No es un certificado del MCER ni un examen oficial, y no va a decir que lo es.",
        },
        {
          question: "¿Necesito cuenta o micrófono para el reto?",
          answer:
            "No. El reto corre en tu navegador sin iniciar sesión y nunca te pide el micrófono. Respondes en voz alta y comparas con una respuesta modelo.",
        },
        {
          question: "¿Ya está disponible el curso completo?",
          answer:
            "Todavía no. Hoy puedes hacer el reto gratuito y preguntar por el piloto guiado. La app de práctica está en desarrollo.",
        },
        {
          question: "¿Cuánto va a costar?",
          answer:
            "El reto es gratis. El piloto y el curso todavía no tienen un precio público. Cuando lo tengan, estará en esta página antes de que a alguien se le pida pagar.",
        },
        {
          question: "No trabajo en manufactura. ¿Me sirve?",
          answer:
            "Sí. El primer curso ocurre en una fábrica y con su socio de logística porque las decisiones son fáciles de imaginar. Las habilidades son las mismas en cualquier área: reportar un resultado, conseguir un acuerdo, cuestionar una propuesta y recomendar una decisión.",
        },
        {
          question: "¿La práctica es en inglés o en español?",
          answer:
            "La práctica es en inglés. En esta versión de la página, las instrucciones y las explicaciones están en español.",
        },
        {
          question: "¿En qué se diferencia de tu coaching o del curso gratuito?",
          answer:
            "El coaching es individual y se arma alrededor de tus propias juntas. Comunica como un líder es un curso gratuito de ejercicios, a tu ritmo. Executive English es práctica con casos: una situación de negocio, una decisión que tomar y alguien de la alta dirección que te cuestiona.",
        },
      ],
    },
    closing: {
      h2: "Sesenta segundos. Una recomendación.",
      lede: "Descubre cómo suena tu respuesta antes de la junta que importa.",
      cta: "Haz el reto de 60 segundos",
      secondary: "Pregunta por el piloto",
    },
  },
};

/** Page-level copy for the challenge pages (the island has its own strings). */
export interface ChallengePageContent {
  seo: { title: string; description: string };
  crumbSelf: string;
  kicker: string;
  h1: string;
  lede: string;
  reader: {
    kicker: string;
    h2: string;
    intro: string;
    caseHeading: string;
    caseBody: string;
    transcriptHeading: string;
    questionsHeading: string;
    showAnswer: string;
    briefHeading: string;
    briefBody: string;
    approachesHeading: string;
    approachesIntro: string;
    ceoFollowUp: string;
    possibleAnswer: string;
    checkHeading: string;
    openingHeading: string;
  };
  about: { kicker: string; h2: string; paragraphs: string[]; cta: string; back: string };
}

export const challengePage: Record<Lang, ChallengePageContent> = {
  en: {
    seo: {
      title: "The 60-Second CEO Challenge | Executive English",
      description:
        "Sales rose 12%, costs rose 19% and complaints doubled. The CEO wants your recommendation in 60 seconds. A free English practice challenge with no sign-up.",
    },
    crumbSelf: "The 60-second CEO challenge",
    kicker: "Free sample · Executive English",
    h1: "The 60-second CEO challenge",
    lede: "Sales rose 12%, costs rose 19% and complaints doubled. The CEO wants your recommendation. Speak out loud, then check your own answer.",
    reader: {
      kicker: "Prefer to read it?",
      h2: "The whole challenge, as text",
      intro:
        "Everything in the interactive version is written out here. Answers are folded away so you can try first.",
      caseHeading: "The case",
      caseBody:
        "You manage a business unit at a fictional electronics contract manufacturer in Guadalajara. Finance can review overtime and expedited freight by Friday. You can ask for a review within the current budget, or you can ask for more resources. Explain your choice, then answer the CEO's follow-up.",
      transcriptHeading: "The Finance update",
      questionsHeading: "Three checks before you speak",
      showAnswer: "Show the answer",
      briefHeading: "The briefing",
      briefBody:
        "Speak out loud for up to 60 seconds. Lead with your request. Say what you know, what still needs checking and when you'll report back.",
      approachesHeading: "The follow-up depends on your approach",
      approachesIntro:
        "All three approaches are defensible. Each one draws a different question from the CEO.",
      ceoFollowUp: "The CEO asks:",
      possibleAnswer: "One possible answer",
      checkHeading: "Check your own briefing",
      openingHeading: "One possible opening",
    },
    about: {
      kicker: "What this is",
      h2: "A scripted sample, not the course",
      paragraphs: [
        "This challenge doesn't listen to you or score your speech. It gives you the case, the pressure and a model to compare with. Nothing you do here is recorded or saved, and it earns no course credit.",
        "The course it comes from is in development, and a small guided pilot comes first.",
      ],
      cta: "Ask about the guided pilot",
      back: "Back to Executive English",
    },
  },
  es: {
    seo: {
      title: "El reto de 60 segundos con el CEO | Executive English",
      description:
        "Las ventas subieron 12%, los costos 19% y las quejas se duplicaron. El CEO quiere tu recomendación en 60 segundos. Práctica de inglés gratuita y sin registro.",
    },
    crumbSelf: "El reto de 60 segundos",
    kicker: "Muestra gratuita · Executive English",
    h1: "El reto de 60 segundos con el CEO",
    lede: "Las ventas subieron 12%, los costos subieron 19% y las quejas se duplicaron. El CEO quiere tu recomendación. Habla en voz alta, en inglés, y después revisa tu propia respuesta.",
    reader: {
      kicker: "¿Prefieres leerlo?",
      h2: "El reto completo, en texto",
      intro:
        "Aquí está escrito todo lo que trae la versión interactiva. Las respuestas están ocultas para que lo intentes primero.",
      caseHeading: "El caso",
      caseBody:
        "Diriges una unidad de negocio en una empresa ficticia de manufactura electrónica por contrato en Guadalajara. Finanzas puede revisar el tiempo extra y los fletes urgentes para el viernes. Puedes pedir una revisión con el presupuesto actual o puedes pedir más recursos. Explica tu decisión y después responde la siguiente pregunta del CEO.",
      transcriptHeading: "El reporte de Finanzas",
      questionsHeading: "Tres revisiones antes de hablar",
      showAnswer: "Ver la respuesta",
      briefHeading: "Tu presentación",
      briefBody:
        "Habla en voz alta, en inglés, hasta por 60 segundos. Empieza por lo que pides. Di qué sabes, qué falta revisar y cuándo vas a dar el siguiente reporte.",
      approachesHeading: "La siguiente pregunta depende de tu enfoque",
      approachesIntro:
        "Los tres enfoques se pueden defender. Cada uno provoca una pregunta distinta del CEO.",
      ceoFollowUp: "El CEO pregunta:",
      possibleAnswer: "Una respuesta posible",
      checkHeading: "Revisa tu propia respuesta",
      openingHeading: "Una forma de empezar",
    },
    about: {
      kicker: "Qué es esto",
      h2: "Una muestra guiada, no el curso",
      paragraphs: [
        "Este reto no te escucha ni califica cómo hablas. Te da el caso, la presión y un modelo para comparar. Nada de lo que haces aquí se graba ni se guarda, y no cuenta como avance del curso.",
        "El curso del que sale está en desarrollo, y primero habrá un piloto guiado con un grupo pequeño.",
      ],
      cta: "Pregunta por el piloto guiado",
      back: "Volver a Executive English",
    },
  },
};
