// Builds the corporate-program preview (EN + es-MX) as standalone pages.
// Usage (from the repository root): node docs/branding/tools/build-corporate.mjs
// Output: docs/branding/previews/corporate-en.html and corporate-es.html.
// Review artefacts: nothing imports them, nothing ships. The live pages are untouched.
//
// Section order and wording follow the live pages
// (src/pages/en/services/corporate-package.astro and src/pages/es/servicios/paquete-corporativo.astro).
// The one wording change is the name of the free first call. The FAQ is read from
// src/data/service-faqs.ts so it cannot drift from the published answers.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const FONT = "../../../public/fonts/plus-jakarta-sans-latin-wght-normal.woff2";
const IMG = "../../../src/assets/images";
const css =
  read("src/styles/brand-v2/foundations.css").replace(/url\("\/fonts\/[^"]+"\)/, `url("${FONT}")`) +
  read("src/styles/brand-v2/brand-v2.css") +
  read("docs/branding/gallery/gallery-new.css") +
  read("docs/branding/previews/preview.css") +
  read("docs/branding/previews/preview-corporate.css");

// The published FAQ, taken from the data file the live page reads.
const faqs = (() => {
  const src = read("src/data/service-faqs.ts");
  const at = src.indexOf('"corporate-package": {');
  if (at < 0) throw new Error("corporate-package FAQ block not found in src/data/service-faqs.ts");
  const open = src.indexOf("{", at);
  let depth = 0;
  let quote = "";
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
    } else if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === "{") depth++;
    else if (c === "}" && --depth === 0)
      return new Function(`return (${src.slice(open, i + 1)})`)();
  }
  throw new Error("corporate-package FAQ block is not closed");
})();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const T = {
  en: {
    lang: "en",
    file: "corporate-en.html",
    other: ["Español", "corporate-es.html", "ES"],
    ribbon:
      "Preview for approval. Not the live corporate page. Words, prices and quotations are the live page’s own; the form states at the end are pictures and nothing is sent.",
    nav: ["Coaching", "For companies", "About Robert", "Free courses", "Blog"],
    footNav: ["Coaching", "For companies", "Free courses", "Blog", "Privacy"],
    call: "Book a free call",
    bookLong: "Book your free 30-minute call",
    menu: "Menu",
    title: "12-Week Corporate English for Leadership Teams",
    h1: ["Your managers already speak English.", "The challenge starts when the meeting matters."],
    heroLead:
      "A 12-week program so your leadership team can present, field unexpected questions and defend a recommendation in English — in front of North American clients, colleagues and international leadership — with the same authority they already carry in Spanish.",
    photoAlt: "Robert Cushman, English coach",
    photoCap: ["Robert Cushman", "New York English"],
    rosterNote:
      "This program was delivered to the management team at Terramar Brands. Leaders at these companies have worked with me one to one.",
    clients: [
      "Driscoll's",
      "Continental",
      "Sanmina Corporation",
      "CEVA Logistics",
      "Terramar Brands",
      "Grupo Kopar",
      "Smarttie",
      "100 Ladrillos",
    ],
    quotes: [
      [
        "Coaching with Robert helped me become much more confident and natural when speaking English—especially with U.S. clients.",
        "Andres Guzman Rubio",
        "COO – Mexico, Driscoll's",
        "andres",
      ],
      [
        "Under his guidance, I moved from feeling hesitant in senior-level discussions to speaking with assurance in top-management meetings and presenting complex updates with clarity and persuasion.",
        "Hugo Lopez",
        "Testing &amp; EPM Manager, Continental",
        "hugo-l",
      ],
      [
        "I lead meetings more confidently, communicate more clearly with international partners, and get better results across the board.",
        "Alberto Escobar USA",
        "COO, Terramar Brands",
        "alberto",
      ],
    ],
    problemH:
      "The problem isn't English knowledge. It's English performance under professional pressure.",
    points: [
      "Your team's English works in email and on the routine call. It changes when a question arrives that nobody anticipated, when a position has to be held, or when the conversation speeds up: the answer simplifies, the idea loses its nuance, and the person sounds less experienced than they actually are.",
      "In front of a client in the United States or Canada the cost is direct. The same manager who projects judgment and authority in Spanish can sound less decisive, less senior and less informed — not for lack of capability, but because the language costs them response speed at the exact moment they need it.",
      "An English course trains the knowledge, not the moment. You can pass any exam and still not be able to defend a recommendation in English with five people waiting on the answer.",
    ],
    quiz: ["Take the Executive Communication Assessment — 60 seconds.", "Start the Quiz"],
    offer: [
      "Not ready to book a free 30-minute call yet?",
      "Download The Corporate English Training Audit first — 7 questions to ask before you invest.",
      "See the free guide",
    ],
    programH: "How the Program Works",
    programLead:
      "12 weeks across 3 phases. 1-on-1 sessions with a New York coach, built on the meetings, calls and presentations your team already has on the calendar — and a real performance test at the end.",
    phases: [
      [
        "Weeks 1–8",
        "Phase 1 — Individual Assessment &amp; Preparation",
        "Each participant works privately with Robert. Weeks 1–2 establish an honest baseline of how their English changes as the pressure rises. Weeks 3–8 are targeted rehearsal on their real situations: their meetings, their calls with North American clients, the presentation already on their calendar, and the uncomfortable questions any of those can produce.",
        "8–12 sessions per participant",
        "4,800 – 7,200 MXN",
      ],
      [
        "Weeks 9–10",
        "Phase 2 — Performance in Front of the Leadership Team",
        "Each participant presents in English to the full leadership group and fields questions live — often for the first time. There is no option to switch back to Spanish, the same as in the real meeting. The pressure is deliberate, and it is the point: it is the only way to train the moment a course never touches.",
        "1–2 group sessions",
        "600 – 1,200 MXN per participant",
      ],
      [
        "Weeks 11–12",
        "Phase 3 — Lessons Learned &amp; Final Assessment",
        "Individual debrief sessions with direct, honest feedback on what held under pressure and what did not. A final assessment measures progress against the Week 1–2 baseline. Each participant receives a written roadmap. The company receives a consolidated progress report.",
        "2–3 sessions per participant",
        "1,200 – 1,800 MXN",
      ],
    ],
    reviewsH: "What the Formal Reviews Include",
    reviewsLead:
      "This is what separates the structured program from flexible ongoing coaching. Three formal deliverables per participant, plus a company-level report.",
    doc: {
      aria: "Sample format of the Initial Student Profile",
      conf: "Confidential",
      kind: "Initial Student Profile",
      items: [
        "1. Current English level and observable patterns",
        "2. Job role, responsibilities and team context",
        "3. Job-related goals and high-stakes moments",
        "4. Priority focus areas — Phases 1–3",
      ],
      foot: ["Baseline — session 1–2", "Re-measured in week 12"],
      cap: "Sample format. Each participant receives their own in writing after session 1–2, and the Phase 3 final assessment is measured against it.",
    },
    deliverables: [
      {
        when: "Delivered after Session 1–2",
        h: "Initial Student Profile",
        intro:
          "A written baseline document for each participant, produced after the first session. Covers:",
        items: [
          "Current English level and observable communication patterns",
          "Job role, responsibilities, and team context",
          "Job-related English goals and high-stakes communication moments",
          "Priority focus areas for Phases 1–3",
        ],
        note: "This document is the program baseline. Phase 3 measures progress against it.",
      },
      {
        when: "Delivered monthly throughout the program",
        h: "Monthly Assessments",
        intro: "One assessment per participant per month. Each covers five areas:",
        items: [
          "<strong>Ongoing gaps</strong> — the specific communication patterns still showing up that matter most",
          "<strong>Level of effort</strong> — preparation quality and practice outside of sessions, assessed honestly",
          "<strong>Enthusiasm and engagement</strong> during sessions",
          "<strong>In-session performance</strong> — fluency, clarity, confidence under pressure",
          "<strong>Updated priority areas</strong> based on recent work",
        ],
        note: "Sessions are never AI-recorded. All assessment content comes from Robert's direct observation.",
      },
      {
        when: "Delivered at program close — per participant",
        h: "Written Individual Roadmap",
        intro: "A personalized written document for each participant covering:",
        items: [
          "Progress measured against the initial baseline",
          "Remaining priority gaps and how to address them",
          "Recommended focus areas and practice approaches for continued development",
          "Honest summary of where they stand after the program",
        ],
      },
      {
        when: "Delivered at program close — for the company",
        h: "Consolidated Company Report",
        intro: "A summary-level document for HR and executive review covering:",
        items: [
          "Team-level progress and collective patterns observed",
          "Notable achievements and breakthroughs across the group",
          "Recommendations for continued team development",
          "Overview of program outcomes against original goals",
        ],
        note: "Individual performance details are kept in the personal roadmap documents, not the company report.",
      },
    ],
    investH: "Investment",
    price: ["600 MXN", "per session per participant.", "Mexican facturas issued monthly."],
    tableLabel: "Investment by scenario",
    th: ["Scenario", "Per participant (MXN)", "Team of 5 (MXN)"],
    rows: [
      ["Conservative (12 sessions)", "7,200", "≈ 36,000"],
      ["Moderate (14–15 sessions)", "8,400–9,000", "≈ 42,000–45,000"],
      ["Intensive (17 sessions)", "10,200", "≈ 51,000"],
    ],
    tableNote:
      "Total varies because schedules vary — not every participant attends every possible session. USD pricing available for international companies.",
    covers: [
      "What the corporate rate covers that individual coaching does not.",
      "My private 1-on-1 coaching is 500 MXN per session and that is exactly what it is: the session. The 600 MXN corporate rate adds the group presentation session in front of the leadership team, the initial assessment and the final one measured against that baseline, written monthly assessments, each participant's individual roadmap, and the consolidated report for HR and executive review. If what your team needs is sessions without that measurement and reporting layer, individual coaching is the right call and it costs less.",
    ],
    commit: [
      "Results depend on individual commitment.",
      "The program is designed to create breakthroughs — but breakthroughs require preparation between sessions, honest engagement with feedback, and the willingness to perform under pressure. Participants who prepare seriously typically see significant performance gains. Those who attend but don't prepare will see limited results.",
    ],
    voiceEyebrow: "From a Recent Client",
    voiceH: "What HR Leadership Says",
    voice: [
      "From Capable to Confident: A Leadership Team Owns English",
      "We had managers with solid English skills who still hesitated to use English in meetings. This program changed that. The personalized coaching and peer review made it real—and the results were significant.",
      "José Antonio López Monroy",
      "HR Director, Terramar Brands Corporativo",
    ],
    evalH: "How companies evaluate this",
    evalLead:
      "Most of the companies I work with were referred by someone already in a session. This is what the evaluation usually looks like from your side.",
    evals: [
      [
        "A demo class, and you sit in on it",
        "Before any commitment, one of your people takes a real session and you watch it. Not a sales call and not a sample lesson built for the demo — an actual session on that person's actual work. You will see the coaching, the correction style, and how your colleague responds to it, and you can decide from there.",
      ],
      [
        "Invoicing your finance team can process",
        "I invoice under a Mexican RFC and issue facturas monthly against the sessions actually delivered. USD invoicing is available for companies billing outside Mexico. If your procurement team needs the tax details before a vendor can be opened, ask and I will send them.",
      ],
      [
        "The price does not change with headcount",
        "There is no volume discount, and I would rather say so early than discover it matters at the end. Every session is built for one person's role and their next real pressure moment, so five participants is five separate preparations rather than one lesson delivered five times. The rate reflects that.",
      ],
    ],
    outH: "What This Program Produces",
    out: [
      {
        h: "For Each Participant",
        intro:
          'The goal is not "more confidence" in the abstract. It is observable performance: by the end of the program, each participant can do these things in English.',
        items: [
          "Present an idea with structure and get to the point, without padding",
          "Field a question they did not anticipate without losing the thread or dropping the register",
          "Explain and defend a recommendation to someone who disagrees",
          "Hold a direct conversation with a client in the United States or Canada, with no intermediary",
          "Deliver a problem or bad news without softening it into ambiguity",
          "Respond in real time, without translating every sentence in their head",
          "A written roadmap for continued development after the program",
        ],
      },
      {
        h: "For the Company",
        items: [
          "A leadership team that can represent the company in English without anyone having to translate, sit in, or rescue the conversation",
          'Less dependence on the one person on the team who "speaks good English" for every meeting that matters',
          "A consolidated progress report for HR and executive review",
          "The beginning of a culture shift — from avoiding English to preparing for it",
          "An unexpected side effect: peers see each other differently, which changes dynamics in real meetings",
        ],
      },
    ],
    guide: {
      id: "download-the-guide",
      eyebrow: "Free Guide for HR Managers",
      h: "Download The Corporate English Training Audit",
      sub: "7 questions to ask before you invest in any English training program for your team. A practical guide for HR leaders, Learning &amp; Development managers, and executives.",
      bullets: [
        "The warning signs that reveal a generic program",
        "How to define and measure success before signing a contract",
        "What a serious provider should deliver from day one",
      ],
      formH: "Send the guide to my inbox",
      formSub:
        "Both the PDF and a short video version. I will email them to you directly. No spam, no aggressive sales sequences.",
      name: "Name",
      email: "Work email",
      company: "Company",
      submit: "Send the guide to my inbox",
      sending: "Sending...",
      okH: "Done — check your inbox",
      okBody:
        "I just sent you the guide. It should arrive in under a minute. If you don't see it, check your spam or promotions folder.",
      errAll: "Please fill in all fields with valid information.",
      errNet: "Network error. Check your connection and try again.",
      // New text: the live form shows one general message and no per-field ones.
      errName: "Enter your name.",
      errEmail: "Enter an email address like name@company.com.",
      errCompany: "Enter your company.",
      kept: "Your details are still here.",
      retry: "Try again",
      sample: "Empresa Ejemplo",
    },
    cta: {
      eyebrow: "Corporate Programs",
      h: "Ready to build a management team that leads in English?",
      body: "This program requires a free 30-minute call to scope for your group size, schedule, and goals. Robert is a native New Yorker who has coached senior executives and leadership teams across Mexico for over a decade. He responds within 24 hours.",
      wa: "Contact Robert on WhatsApp",
      expectH: "In Your Free 30-Minute Call, We Will:",
      expect: [
        "Identify the specific situations where your team's English loses authority",
        "Scope the program for your group size, schedule, and industry context",
        "Define what a successful outcome looks like for your team",
      ],
    },
    faqH: "Frequently Asked Questions",
    faqs: faqs.en,
    links: [
      [
        "Corporate English training",
        "Is this program not quite what you need?",
        "This is the structured 12-week program. If you are still comparing English training options for your company in Guadalajara, there is a page that lays them out side by side.",
        "See all corporate options",
      ],
      [
        "For HR Managers",
        "Are you evaluating this program for your team?",
        "Need the business case, the full detail on the formal deliverables HR receives, and what you take to leadership? There's a page built for the internal evaluation, covering the questions that usually come up before this moves forward.",
        "See the HR manager page",
      ],
      [
        "Also Available",
        "Need something more flexible, without the formal assessment structure?",
        "Some teams aren't ready for a structured sprint — or don't need the reporting layer. For companies that want ongoing, immersive English coaching focused on meetings, small talk, presentations, and everyday professional communication, I offer a flexible alternative with no fixed timeline and no HR documentation.",
        "Explore flexible ongoing coaching",
      ],
    ],
    foot: "© 2027 New York English Teacher · Guadalajara",
    statesH: "Every state of the guide form",
    statesLead:
      "What a visitor sees when something is missing, while the request is sent, when it works and when it fails. The form keeps what was typed and offers one way forward.",
    s: ["Fields with errors", "Sending", "Sent", "Request failed"],
  },
  es: {
    lang: "es-MX",
    file: "corporate-es.html",
    other: ["English", "corporate-en.html", "EN"],
    ribbon:
      "Vista previa para aprobación. No es la página corporativa en producción. Los textos, precios y citas son los de la página actual; los estados del formulario al final son imágenes y no se envía nada.",
    nav: ["Coaching", "Para empresas", "Sobre Robert", "Cursos gratis", "Blog"],
    footNav: ["Coaching", "Para empresas", "Cursos gratis", "Blog", "Privacidad"],
    call: "Agenda tu llamada sin costo",
    bookLong: "Agenda tu llamada sin costo",
    menu: "Menú",
    title: "Inglés Corporativo de 12 Semanas para Equipos Directivos",
    h1: ["Tus gerentes ya hablan inglés.", "El reto empieza cuando la junta importa."],
    heroLead:
      "Programa de 12 semanas para que tu equipo directivo presente, responda preguntas inesperadas y defienda una recomendación en inglés — frente a clientes de Norteamérica, colegas y liderazgo internacional — con la misma autoridad que ya tiene en español.",
    photoAlt: "Robert Cushman, coach de inglés",
    photoCap: ["Robert Cushman", "New York English"],
    rosterNote:
      "Este programa se entregó al equipo de gerentes de Terramar Brands. Líderes de estas empresas han trabajado conmigo uno a uno.",
    clients: [
      "Driscoll's",
      "Continental",
      "Sanmina Corporation",
      "CEVA Logistics",
      "Terramar Brands",
      "Grupo Kopar",
      "Smarttie",
      "100 Ladrillos",
    ],
    quotes: [
      [
        "El coaching con Robert me ayudó a sentirme mucho más seguro y natural al hablar inglés, especialmente con clientes estadounidenses.",
        "Andres Guzman Rubio",
        "COO – México, Driscoll's",
        "andres",
      ],
      [
        "Bajo su guía, pasé de sentirme inseguro en conversaciones de alto nivel a hablar con seguridad en reuniones de alta dirección y presentar actualizaciones complejas con claridad y persuasión.",
        "Hugo Lopez",
        "Gerente Senior de Programas, Continental",
        "hugo-l",
      ],
      [
        "Dirijo reuniones con más confianza, me comunico más claramente con socios internacionales y obtengo mejores resultados en general.",
        "Alberto Escobar USA",
        "COO, Terramar Brands",
        "alberto",
      ],
    ],
    problemH:
      "El problema no es el conocimiento del inglés. Es el desempeño en inglés bajo presión profesional.",
    points: [
      "El inglés de tu equipo funciona en el correo y en la llamada de rutina. Cambia cuando llega una pregunta que nadie anticipó, cuando hay que sostener una postura o cuando la conversación se acelera: la respuesta se simplifica, la idea pierde matiz y la persona suena menos experimentada de lo que realmente es.",
      "Frente a un cliente de Estados Unidos o Canadá el costo es directo. El mismo gerente que en español proyecta criterio y autoridad puede sonar menos decidido, menos senior y menos informado — no por falta de capacidad, sino porque el idioma le quita velocidad de respuesta en el momento exacto en que la necesita.",
      "Un curso de inglés entrena el conocimiento, no el momento. Se puede aprobar cualquier examen y seguir sin poder defender una recomendación en inglés cuando hay cinco personas esperando la respuesta.",
    ],
    quiz: [
      "Realiza la Evaluación de Comunicación Ejecutiva — 60 segundos.",
      "Iniciar la Evaluación",
    ],
    offer: [
      "¿Todavía no estás listo para agendar?",
      "Descarga primero La Guía de Evaluación Corporativa — 7 preguntas que debes hacer antes de invertir.",
      "Ver la guía gratuita",
    ],
    programH: "Cómo Funciona el Programa",
    programLead:
      "12 semanas en 3 fases. Sesiones 1-a-1 con un coach neoyorquino, construidas sobre las juntas, llamadas y presentaciones que tu equipo ya tiene en la agenda — y una prueba real de desempeño al final.",
    phases: [
      [
        "Semanas 1–8",
        "Fase 1 — Evaluación Individual y Preparación",
        "Cada participante trabaja en privado con Robert. Las semanas 1–2 establecen una línea base honesta de cómo cambia su inglés cuando sube la presión. Las semanas 3–8 son ensayo dirigido sobre sus situaciones reales: sus juntas, sus llamadas con clientes de Norteamérica, la presentación que ya trae en la agenda, y las preguntas incómodas que puede recibir en cualquiera de ellas.",
        "8–12 sesiones por participante",
        "4,800 – 7,200 MXN",
      ],
      [
        "Semanas 9–10",
        "Fase 2 — Desempeño frente al Equipo Directivo",
        "Cada participante presenta en inglés frente al grupo directivo completo y responde preguntas en vivo — muchas veces por primera vez. No hay opción de cambiar al español, igual que en la junta real. La presión es deliberada y es el punto: es la única forma de entrenar el momento que un curso no toca.",
        "1–2 sesiones grupales",
        "600 – 1,200 MXN por participante",
      ],
      [
        "Semanas 11–12",
        "Fase 3 — Lecciones Aprendidas y Evaluación Final",
        "Sesiones individuales de debrief con retroalimentación directa y honesta sobre lo que se sostuvo bajo presión y lo que se cayó. Una evaluación final mide el progreso contra la línea base de las semanas 1–2. Cada participante recibe un plan de ruta escrito. La empresa recibe un reporte de progreso consolidado.",
        "2–3 sesiones por participante",
        "1,200 – 1,800 MXN",
      ],
    ],
    reviewsH: "Qué Incluyen las Revisiones Formales",
    reviewsLead:
      "Esto es lo que separa al programa estructurado del coaching flexible. Tres entregables formales por participante, más un reporte a nivel empresa.",
    doc: {
      aria: "Ejemplo del formato del Perfil Inicial del Participante",
      conf: "Confidencial",
      kind: "Perfil Inicial del Participante",
      items: [
        "1. Nivel actual de inglés y patrones observables",
        "2. Puesto, responsabilidades y contexto de equipo",
        "3. Objetivos ligados al puesto y momentos críticos",
        "4. Áreas de enfoque prioritarias — Fases 1–3",
      ],
      foot: ["Línea base — sesión 1–2", "Se mide de nuevo en la semana 12"],
      cap: "Ejemplo del formato. Cada participante recibe el suyo por escrito tras la sesión 1–2, y la evaluación final de la Fase 3 se mide contra él.",
    },
    deliverables: [
      {
        when: "Se entrega tras la sesión 1–2",
        h: "Perfil Inicial del Participante",
        intro:
          "Un documento escrito de línea base para cada participante, elaborado después de la primera sesión. Cubre:",
        items: [
          "Nivel actual de inglés y patrones de comunicación observables",
          "Puesto, responsabilidades y contexto de equipo",
          "Objetivos de inglés ligados al puesto y sus momentos de comunicación críticos",
          "Áreas de enfoque prioritarias para las Fases 1–3",
        ],
        note: "Este documento es la línea base del programa. La Fase 3 mide el progreso contra él.",
      },
      {
        when: "Se entrega cada mes durante el programa",
        h: "Evaluaciones Mensuales",
        intro: "Una evaluación por participante por mes. Cada una cubre cinco áreas:",
        items: [
          "<strong>Brechas vigentes</strong> — los patrones de comunicación que siguen apareciendo y que más importan",
          "<strong>Nivel de esfuerzo</strong> — calidad de la preparación y práctica fuera de sesión, evaluada con honestidad",
          "<strong>Entusiasmo y participación</strong> durante las sesiones",
          "<strong>Desempeño en sesión</strong> — fluidez, claridad y seguridad bajo presión",
          "<strong>Prioridades actualizadas</strong> con base en el trabajo reciente",
        ],
        note: "Las sesiones nunca se graban con IA. Todo el contenido de evaluación proviene de la observación directa de Robert.",
      },
      {
        when: "Al cierre del programa — por participante",
        h: "Hoja de Ruta Individual Escrita",
        intro: "Un documento personalizado para cada participante que cubre:",
        items: [
          "Progreso medido contra la línea base inicial",
          "Brechas prioritarias restantes y cómo trabajarlas",
          "Áreas de enfoque y formas de práctica recomendadas para seguir avanzando",
          "Un resumen honesto de dónde queda esa persona al terminar el programa",
        ],
      },
      {
        when: "Al cierre del programa — para la empresa",
        h: "Reporte Consolidado para la Empresa",
        intro: "Un documento a nivel resumen para revisión de RH y dirección, que cubre:",
        items: [
          "Progreso del equipo y patrones colectivos observados",
          "Logros y avances destacados en el grupo",
          "Recomendaciones para el desarrollo continuo del equipo",
          "Panorama de los resultados del programa contra los objetivos originales",
        ],
        note: "El detalle de desempeño individual se queda en las hojas de ruta personales, no en el reporte de la empresa.",
      },
    ],
    investH: "Inversión",
    price: ["600 MXN", "por sesión por participante.", "Facturas mexicanas emitidas mensualmente."],
    tableLabel: "Inversión por escenario",
    th: ["Escenario", "Por participante (MXN)", "Equipo de 5 (MXN)"],
    rows: [
      ["Conservador (12 sesiones)", "7,200", "≈ 36,000"],
      ["Moderado (14–15 sesiones)", "8,400–9,000", "≈ 42,000–45,000"],
      ["Intensivo (17 sesiones)", "10,200", "≈ 51,000"],
    ],
    tableNote:
      "El total varía porque las agendas varían — no todos los participantes asisten a todas las sesiones posibles. Precios en USD disponibles para empresas internacionales.",
    covers: [
      "Qué incluye la tarifa corporativa que el coaching individual no incluye.",
      "Mi coaching privado 1-a-1 cuesta 500 MXN por sesión y es exactamente eso: la sesión. La tarifa corporativa de 600 MXN agrega la sesión de presentación frente al grupo de liderazgo, la evaluación inicial y la final contra esa línea base, las evaluaciones mensuales por escrito, la hoja de ruta individual de cada participante y el reporte consolidado para RH y dirección. Si lo que tu equipo necesita son sesiones sueltas sin esa capa de medición y reporteo, el coaching individual es la opción correcta y cuesta menos.",
    ],
    commit: [
      "Los resultados dependen del compromiso individual.",
      "El programa está diseñado para crear avances — pero los avances requieren preparación entre sesiones, participación honesta con la retroalimentación y disposición a actuar bajo presión. Los participantes que se preparan seriamente típicamente ven ganancias de desempeño significativas. Los que asisten pero no se preparan verán resultados limitados.",
    ],
    voiceEyebrow: "De un cliente reciente",
    voiceH: "Lo que dice Recursos Humanos",
    voice: [
      "De capaz a seguro: un equipo de liderazgo se apropia del inglés",
      "Teníamos gerentes con un buen nivel de inglés que aún dudaban en usarlo en las juntas. Este programa cambió eso. El coaching personalizado y la retroalimentación entre pares lo hicieron real, y los resultados fueron significativos.",
      "José Antonio López Monroy",
      "Director de Recursos Humanos, Terramar Brands Corporativo",
    ],
    evalH: "Cómo lo evalúan las empresas",
    evalLead:
      "La mayoría de las empresas con las que trabajo llegaron por recomendación de alguien que ya estaba en sesiones. Así se ve la evaluación desde tu lado.",
    evals: [
      [
        "Una clase demo, y tú la observas",
        "Antes de cualquier compromiso, alguien de tu equipo toma una sesión real y tú la observas. No es una llamada de ventas ni una clase de muestra armada para el demo: es una sesión sobre el trabajo real de esa persona. Vas a ver el coaching, el estilo de corrección y cómo responde tu colega, y decides desde ahí.",
      ],
      [
        "Facturación que tu área de finanzas puede procesar",
        "Facturo con RFC mexicano y emito facturas mensuales por las sesiones efectivamente impartidas. También hay facturación en dólares para empresas que facturan fuera de México. Si compras o proveeduría necesita los datos fiscales para dar de alta al proveedor, pídelos y te los mando.",
      ],
      [
        "El precio no baja por volumen",
        "No hay descuento por volumen, y prefiero decirlo desde el principio en lugar de que aparezca al final. Cada sesión se construye para el puesto de una persona y su próximo momento de presión real, así que cinco participantes son cinco preparaciones distintas, no una clase repetida cinco veces. La tarifa refleja eso.",
      ],
    ],
    outH: "Qué Produce Este Programa",
    out: [
      {
        h: "Para Cada Participante",
        intro:
          'El objetivo no es "más seguridad" en abstracto. Es desempeño observable: al cerrar el programa, cada participante puede hacer estas cosas en inglés.',
        items: [
          "Presentar una idea con estructura y llegar al punto, sin rodeos ni relleno",
          "Responder una pregunta que no anticipó sin perder el hilo ni bajar el registro",
          "Explicar y defender una recomendación frente a alguien que no está de acuerdo",
          "Sostener una conversación directa con un cliente de Estados Unidos o Canadá, sin intermediario",
          "Comunicar un problema o una mala noticia sin suavizarla hasta volverla ambigua",
          "Responder en tiempo real, sin traducir cada frase en la cabeza",
          "Un plan de ruta escrito para seguir desarrollándose después del programa",
        ],
      },
      {
        h: "Para la Empresa",
        items: [
          "Un equipo directivo que puede representar a la empresa en inglés sin que nadie tenga que traducir, acompañar o rescatar la conversación",
          'Menos dependencia de la única persona del equipo que "sí habla bien inglés" para cada junta que importa',
          "Un reporte de progreso consolidado para RH y revisión ejecutiva",
          "El inicio de un cambio cultural — de evitar el inglés a prepararse para él",
          "Un efecto secundario inesperado: los pares se ven mutuamente con nuevos ojos, cambiando la dinámica en las reuniones reales",
        ],
      },
    ],
    guide: {
      id: "descargar-guia",
      eyebrow: "Guía Gratuita para Responsables de RH",
      h: "Descarga La Guía de Evaluación para Capacitación de Inglés Corporativo",
      sub: "7 preguntas que debes hacer antes de invertir en cualquier programa de inglés para tu equipo. Una guía práctica para líderes de Recursos Humanos, responsables de Capacitación y Desarrollo, y ejecutivos.",
      bullets: [
        "Las señales de alerta que revelan un programa genérico",
        "Cómo definir y medir el éxito antes de firmar un contrato",
        "Qué debe entregar un proveedor serio desde el día uno",
      ],
      formH: "Recibe la guía por correo",
      formSub:
        "El PDF y una versión en video corta. Te los envío directamente a tu correo. Sin spam, sin secuencias de ventas agresivas.",
      name: "Nombre",
      email: "Correo de trabajo",
      company: "Empresa",
      submit: "Enviar la guía a mi correo",
      sending: "Enviando...",
      okH: "Listo — revisa tu correo",
      okBody:
        "Te acabo de enviar la guía. Debería llegar en menos de un minuto. Si no la ves, revisa tu carpeta de spam o promociones.",
      errAll: "Por favor completa todos los campos con información válida.",
      errNet: "Error de red. Verifica tu conexión e intenta de nuevo.",
      // Texto nuevo: el formulario actual muestra un solo mensaje general.
      errName: "Escribe tu nombre.",
      errEmail: "Escribe un correo como nombre@empresa.com.",
      errCompany: "Escribe el nombre de tu empresa.",
      kept: "Tus datos siguen aquí.",
      retry: "Intentar de nuevo",
      sample: "Empresa Ejemplo",
    },
    cta: {
      eyebrow: "Programas Corporativos",
      h: "¿Listo para construir un equipo directivo que lidere en inglés?",
      body: "Este programa requiere una llamada de 30 minutos sin costo para definir el alcance según el tamaño de tu grupo, agenda y objetivos. Robert es neoyorquino de nacimiento y lleva más de una década entrenando ejecutivos y equipos directivos en todo México. Responde en 24 horas.",
      wa: "Contactar a Robert por WhatsApp",
      expectH: "En Tu Llamada de 30 Minutos sin Costo:",
      expect: [
        "Identificaremos en qué situaciones concretas el inglés de tu equipo pierde autoridad",
        "Definiremos el alcance del programa para tu tamaño de grupo, agenda y contexto de industria",
        "Estableceremos cómo se ve un resultado exitoso para tu equipo",
      ],
    },
    faqH: "Preguntas Frecuentes",
    faqs: faqs.es,
    links: [
      [
        "Inglés para empresas",
        "¿Este programa no es lo que buscas?",
        "Este es el programa estructurado de 12 semanas. Si todavía estás viendo opciones de capacitación de inglés para tu empresa en Guadalajara, hay una página que las compara.",
        "Ver todas las opciones para empresas",
      ],
      [
        "Para Responsables de RH",
        "¿Estás evaluando este programa para tu equipo?",
        "¿Necesitas el argumento de negocio, el detalle de los entregables formales que recibe RH y lo que vas a presentar a tu dirección? Hay una página dedicada a la evaluación interna, con las preguntas que suelen aparecer antes de avanzar.",
        "Ver la página para responsables de RH",
      ],
      [
        "También Disponible",
        "¿Necesitas algo más flexible, sin la estructura de evaluación formal?",
        "Algunos equipos no están listos para un sprint estructurado — o simplemente no necesitan la capa de reporteo. Para empresas que quieren coaching continuo e inmersivo enfocado en reuniones, small talk, presentaciones y comunicación profesional cotidiana, ofrezco una alternativa flexible sin plazos fijos ni documentación para RH.",
        "Explorar coaching continuo flexible",
      ],
    ],
    foot: "© 2027 New York English Teacher · Guadalajara",
    statesH: "Todos los estados del formulario de la guía",
    statesLead:
      "Lo que ve un visitante cuando falta algo, mientras se envía la solicitud, cuando funciona y cuando falla. El formulario conserva lo escrito y ofrece un solo camino para seguir.",
    s: ["Campos con errores", "Enviando", "Enviado", "Falló la solicitud"],
  },
};

const arrow = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const down = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>`;
const check = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
const ic = {
  ok: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>`,
  err: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>`,
};

const face = (k) => `${IMG}/testimonials/${k}-testimonial.jpg`;
const list = (items) =>
  `<ul class="pvk-list">${items.map((x) => `<li><span>${x}</span></li>`).join("")}</ul>`;
const checks = (items) =>
  `<ul class="bk2-outcomes">${items.map((x) => `<li>${check}<span>${x}</span></li>`).join("")}</ul>`;

const deliverable = (d) =>
  `<div class="pvk-deliv"><p class="bk2-eyebrow">${d.when}</p><h3 class="bk2-h3">${d.h}</h3><p>${d.intro}</p>${list(d.items)}${d.note ? `<p class="pvk-note">${d.note}</p>` : ""}</div>`;

const docMock = (t) => {
  const bars = ["lms", "lm", "lls", "lm"];
  const w = { l: "l", m: "m", s: "s" };
  return `<figure class="pvk-docfig"><div class="pvk-doc"><div class="pvk-doc__page" role="img" aria-label="${t.doc.aria}">
    <p class="pvk-doc__top"><b>New York English</b><span>${t.doc.conf}</span></p>
    <p class="pvk-doc__kind">${t.doc.kind}</p><i data-w="title"></i><i data-w="sub"></i>
    ${t.doc.items.map((x, i) => `<p class="pvk-doc__item">${x}</p>${[...bars[i]].map((b, j) => `<i${j ? ` data-w="${w[b]}"` : ""}></i>`).join("")}`).join("")}
    <p class="pvk-doc__foot"><span>${t.doc.foot[0]}</span><span>${t.doc.foot[1]}</span></p>
  </div></div><figcaption class="bk2-caption">${t.doc.cap}</figcaption></figure>`;
};

// mode: blank (as on the page), invalid, sending, failed. The sent state replaces the form.
const guideForm = (t, mode, id) => {
  const g = t.guide;
  const bad = mode === "invalid";
  const busy = mode === "sending";
  const filled = busy || mode === "failed";
  const dis = busy ? " disabled" : "";
  const field = (key, label, type, auto, value, badValue, msg) =>
    `<div class="bk2-field${bad ? " bk2-field--error" : ""}"><label for="${key}${id}">${label}</label><input id="${key}${id}" name="${key}" type="${type}" autocomplete="${auto}" required value="${bad ? badValue : filled ? value : ""}"${bad ? ` aria-invalid="true" aria-describedby="${key}e${id}"` : ""}${dis} />${bad ? `<p class="bk2-field__msg" id="${key}e${id}">${ic.err}${msg}</p>` : ""}</div>`;
  return `<form class="bk2-form pvk-form" novalidate onsubmit="return false">
  ${bad ? `<div class="bk2-error-summary" role="alert">${ic.err}<p>${g.errAll}</p></div>` : ""}
  ${mode === "failed" ? `<div class="bk2-callout" data-tone="error" role="alert">${ic.err}<div><strong>${g.errNet}</strong> ${g.kept}</div></div>` : ""}
  ${field("name", g.name, "text", "name", "Ana Torres", "", g.errName)}
  ${field("email", g.email, "email", "email", "ana@empresa.com", "ana@empresa", g.errEmail)}
  ${field("company", g.company, "text", "organization", g.sample, "", g.errCompany)}
  ${busy ? `<button class="bk2-btn bk2-btn--primary" type="button" aria-busy="true" disabled><span class="bk2-spin" aria-hidden="true"></span>${g.sending}</button>` : `<button class="bk2-btn bk2-btn--primary" type="submit">${mode === "failed" ? g.retry : g.submit}</button>`}
</form>`;
};
const formHead = (t) => `<h3 class="bk2-h4">${t.guide.formH}</h3><p>${t.guide.formSub}</p>`;

const panel = (label, body) =>
  `<div class="pv-panel"><p class="pv-panel__label">${label}</p><div class="pv-panel__body">${body}</div></div>`;

const page = (t) => `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex" /><title>${t.title} · preview</title><style>${css}</style></head>
<body><div class="bk2 pv">
<p class="pv-ribbon">${t.ribbon} <a href="${t.other[1]}">${t.other[0]}</a></p>
<header class="bk2-site-head pv-head"><div class="bk2-site-head__in">
  <img src="../homepage/logo-capture.png" alt="New York English" />
  <nav aria-label="Primary">${t.nav.map((n, i) => `<a href="#"${i === 1 ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
  <div class="bk2-site-head__right"><a class="bk2-lang" href="${t.other[1]}" aria-label="${t.other[0]}"><span class="pv-wide">${t.other[0]}</span><span class="pv-narrow">${t.other[2]}</span></a><a class="bk2-btn bk2-btn--primary bk2-btn--small" href="#">${t.call}</a><button class="bk2-menu-btn pv-narrow" type="button" aria-expanded="false" aria-label="${t.menu}"><span></span><span></span><span></span></button></div>
</div></header>

<main>
<section class="pvk-hero"><div class="pv-wrap pvk-hero__grid">
  <div>
    <h1 class="bk2-h1 pvk-h1"><span>${t.h1[0]}</span><span>${t.h1[1]}</span></h1>
    <p class="bk2-lead">${t.heroLead}</p>
    <p class="pvk-hero__cta"><a class="bk2-btn bk2-btn--primary" href="#">${t.bookLong} ${arrow}</a></p>
  </div>
  <figure class="pvk-photo"><img src="${IMG}/about/me-blue-shirt.jpg" alt="${t.photoAlt}" /><figcaption><b>${t.photoCap[0]}</b>${t.photoCap[1]}</figcaption></figure>
</div></section>

<section class="bk2-band bk2-band--tight"><div class="pv-wrap">
  <p class="pvk-roster__note">${t.rosterNote}</p>
  <ul class="pvk-names">${t.clients.map((c) => `<li>${c}</li>`).join("")}</ul>
  <div class="pvk-grid3">${t.quotes.map((q) => `<figure class="bk2-quote"><blockquote>“${q[0]}”</blockquote><figcaption><img src="${face(q[3])}" alt="" width="56" height="56" /><span><b>${q[1]}</b>${q[2]}</span></figcaption></figure>`).join("")}</div>
</div></section>

<section class="bk2-band bk2-band--ruled"><div class="pv-wrap">
  <div class="pvk-split">
    <div><h2 class="bk2-h2">${t.problemH}</h2><p class="pvk-quiz">${t.quiz[0]} <a class="bk2-go" href="#">${t.quiz[1]} ${arrow}</a></p></div>
    <ul class="pvk-points">${t.points.map((p) => `<li>${p}</li>`).join("")}</ul>
  </div>
  <div class="pvk-offer"><div><p class="bk2-eyebrow">${t.offer[0]}</p><p class="bk2-h4">${t.offer[1]}</p></div><a class="bk2-go" href="#${t.guide.id}">${t.offer[2]} ${down}</a></div>
</div></section>

<section class="bk2-band bk2-band--tint"><div class="pv-wrap">
  <div class="pvk-head pvk-stack"><h2 class="bk2-h2">${t.programH}</h2><p class="bk2-lead">${t.programLead}</p></div>
  <div class="pvk-grid3">${t.phases.map((p) => `<div class="pvk-phase"><p class="bk2-eyebrow">${p[0]}</p><h3 class="bk2-h3">${p[1]}</h3><p>${p[2]}</p><p class="pvk-phase__foot"><b>${p[3]}</b>${p[4]}</p></div>`).join("")}</div>
</div></section>

<section class="bk2-band"><div class="pv-wrap">
  <div class="pvk-head pvk-stack"><h2 class="bk2-h2">${t.reviewsH}</h2><p class="bk2-lead">${t.reviewsLead}</p></div>
  <div class="pvk-first">${docMock(t)}${deliverable(t.deliverables[0])}</div>
  <div class="pvk-grid3">${t.deliverables.slice(1).map(deliverable).join("")}</div>
</div></section>

<section class="bk2-band bk2-band--tint pvk-invest"><div class="pv-wrap">
  <div class="pvk-split">
    <div><h2 class="bk2-h2">${t.investH}</h2><div class="bk2-price"><p class="bk2-price__n">${t.price[0]}</p><p class="bk2-price__u">${t.price[1]}</p><hr /><p>${t.price[2]}</p></div></div>
    <div><div class="bk2-tablewrap" role="region" aria-label="${t.tableLabel}" tabindex="0"><table class="bk2-table pvk-table"><thead><tr>${t.th.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div><p class="pvk-tablenote">${t.tableNote}</p></div>
  </div>
  <div class="pvk-terms"><p class="pvk-term"><strong>${t.covers[0]}</strong>${t.covers[1]}</p><p class="pvk-term pvk-term--warn"><strong>${t.commit[0]}</strong>${t.commit[1]}</p></div>
</div></section>

<section class="bk2-band pvk-voice"><div class="pv-wrap pvk-split">
  <div class="pvk-stack"><p class="bk2-eyebrow">${t.voiceEyebrow}</p><h2 class="bk2-h2">${t.voiceH}</h2></div>
  <figure class="bk2-quote"><h3 class="bk2-h3">${t.voice[0]}</h3><blockquote>“${t.voice[1]}”</blockquote><figcaption><img src="${face("jose-antonio-lopez")}" alt="" width="56" height="56" /><span><b>${t.voice[2]}</b>${t.voice[3]}</span></figcaption></figure>
</div></section>

<section class="bk2-band bk2-band--tint"><div class="pv-wrap pvk-split">
  <div class="pvk-stack"><h2 class="bk2-h2">${t.evalH}</h2><p class="bk2-lead">${t.evalLead}</p></div>
  <ol class="pvk-evals">${t.evals.map((e) => `<li><div><h3 class="bk2-h3">${e[0]}</h3><p>${e[1]}</p></div></li>`).join("")}</ol>
</div></section>

<section class="bk2-band"><div class="pv-wrap">
  <div class="pvk-head"><h2 class="bk2-h2">${t.outH}</h2></div>
  <div class="pvk-outcomes">${t.out.map((o) => `<div><h3 class="bk2-h3">${o.h}</h3>${o.intro ? `<p class="bk2-small">${o.intro}</p>` : ""}${checks(o.items)}</div>`).join("")}</div>
</div></section>

<section class="bk2-band bk2-band--lavender pvk-guide" id="${t.guide.id}"><div class="pv-wrap pvk-split pvk-split--even">
  <div class="pvk-stack"><p class="bk2-eyebrow">${t.guide.eyebrow}</p><h2 class="bk2-h2">${t.guide.h}</h2><p class="bk2-lead">${t.guide.sub}</p>${list(t.guide.bullets)}</div>
  <div class="pv-card pvk-formcard">${formHead(t)}${guideForm(t, "blank", "a" + t.lang)}</div>
</div></section>

<section class="bk2-band bk2-band--inverse pvk-cta"><div class="pv-wrap pvk-split pvk-split--wide">
  <div class="pvk-stack"><p class="bk2-eyebrow">${t.cta.eyebrow}</p><h2 class="bk2-h2">${t.cta.h}</h2><p class="bk2-lead">${t.cta.body}</p>
    <p class="pvk-cta__actions"><a class="bk2-btn bk2-btn--gold" href="#">${t.bookLong} ${arrow}</a><a class="bk2-go" href="#">${t.cta.wa} ${arrow}</a></p></div>
  <div class="pvk-expect"><h3 class="bk2-h4">${t.cta.expectH}</h3><ul>${t.cta.expect.map((x) => `<li>${check}<span>${x}</span></li>`).join("")}</ul></div>
</div></section>

<section class="bk2-band pvk-faq"><div class="pv-wrap pvk-split">
  <h2 class="bk2-h2">${t.faqH}</h2>
  <div class="bk2-faq">${t.faqs.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join("")}</div>
</div></section>

<section class="bk2-band bk2-band--tight bk2-band--tint"><div class="pv-wrap">
  <div class="pvk-grid3 pvk-links">${t.links.map((l) => `<div class="pvk-link"><p class="bk2-eyebrow">${l[0]}</p><h2 class="bk2-h4">${l[1]}</h2><p>${l[2]}</p><a class="bk2-go" href="#">${l[3]} ${arrow}</a></div>`).join("")}</div>
</div></section>
</main>

<footer class="bk2-site-foot"><span class="bk2-site-foot__mark">New York English</span><nav aria-label="Footer">${t.footNav.map((n) => `<a href="#">${n}</a>`).join("")}</nav><a class="bk2-btn bk2-btn--gold bk2-btn--small" href="#">${t.call}</a><p>${t.foot}</p></footer>

<section class="pv-states pvk-states"><div class="pv-wrap">
  <h2 class="bk2-h3">${t.statesH}</h2><p class="bk2-lead">${t.statesLead}</p>
  <div class="pv-states__grid">
    ${panel(t.s[0], formHead(t) + guideForm(t, "invalid", "b" + t.lang))}
    ${panel(t.s[1], formHead(t) + guideForm(t, "sending", "c" + t.lang))}
    ${panel(t.s[2], `<div class="bk2-confirm" role="status">${ic.ok}<p class="bk2-h3">${t.guide.okH}</p><p>${t.guide.okBody}</p></div>`)}
    ${panel(t.s[3], formHead(t) + guideForm(t, "failed", "d" + t.lang))}
  </div>
</div></section>
</div></body></html>`;

fs.mkdirSync(path.join(root, "docs/branding/previews"), { recursive: true });
for (const k of ["en", "es"])
  fs.writeFileSync(path.join(root, "docs/branding/previews", T[k].file), page(T[k]));
console.log("corporate previews written");
