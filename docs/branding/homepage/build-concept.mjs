// Generates the Direction A homepage concept pages (EN + es-MX) as standalone HTML.
// Usage: node home-concept.mjs <outDir>
// They are review artefacts under docs/: nothing imports them and nothing ships.
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
const IMG = "../../../src/assets/images";

const c = {
  en: {
    lang: "en",
    other: ["Español", "concept-es.html"],
    ribbon:
      "Concept for approval — not the live homepage. Every figure, name and quotation is taken from the current site. Nothing here is built into the website.",
    nav: ["Coaching", "For companies", "About Robert", "Free courses", "Blog"],
    book: "/en/book/",
    navCta: "Book a diagnostic",
    eyebrow: "Private English coaching for senior professionals",
    h1: ["You’re a leader in Spanish.", "Sound like one in English."],
    sub: "Board meeting on Thursday? We work on it Wednesday. I build every session from your own meetings, presentations and negotiations, so you rehearse the real thing before it counts.",
    cta: "Book your free 30-minute diagnostic",
    micro: ["Free, with no obligation", "One-on-one, with me", "Online, by Google Meet"],
    photoAlt: "Robert Cushman, English coach",
    photoCap: ["Robert Cushman", "Your coach · Guadalajara"],
    cardLabel: "What we rehearse",
    cardWho: "Board member",
    cardQ:
      "“At current burn, you have nine months of runway. How do you respond?”",
    cardFoot: "From the free master class Drive the Decision",
    proofLead: "Leaders I’ve coached work at",
    proofCos: "Driscoll’s, Continental, Sanmina and CEVA Logistics",
    proofLink: ["Read their stories", "/en/testimonials/"],
    demoEyebrow: "The difference",
    demoH2: "Your English is correct. Under pressure, correct isn’t enough.",
    demoLead:
      "You know the answer. In Spanish it comes out in order, with the conclusion first. In English, with a board member waiting, it comes out like this.",
    weakTag: "What comes out",
    strongTag: "What we build",
    weak: "Yeah, the burn has been higher than we expected and we’re looking at different ways to extend runway, we have some ideas around cost reduction and there are a few customer conversations that might help…",
    strong: [
      ["Reframe", "Nine months is the floor, not the plan."],
      ["Structure", "We have three levers active right now."],
      ["Target", "The plan is 18 months of runway by end of Q4."],
    ],
    demoNote:
      "An illustrative example from my course material, not a client’s words. Same facts, same vocabulary. What changes is the order, and who is leading the conversation.",
    demoLink: [
      "Try this scenario yourself, free",
      "/en/course/drive-the-decision/board-meeting-burn-rate/",
    ],
    howEyebrow: "How we work",
    howH2: "Every session starts from your calendar, not from a textbook.",
    steps: [
      [
        "Bring what’s coming",
        "A board update, a client negotiation, an interview, a difficult email. Whatever is next for you is the material.",
      ],
      [
        "Rehearse it with me",
        "You say it out loud. I stop you where the message loses force and we rebuild it: structure, word choice, pronunciation, tone.",
      ],
      [
        "Walk in prepared",
        "You leave with the phrases and the structure you’ll actually use, already practiced under pressure.",
      ],
    ],
    whoH3: "Who you’ll work with",
    who: "I’m not a career English teacher. I led IT at Praxair/Linde: more than 100 global projects in a company of 26,000 people across 42 countries. I’ve sat in the meetings you’re preparing for. Today I live in Guadalajara and coach one professional at a time.",
    whoLink: ["More about me", "/en/about/"],
    voicesEyebrow: "In their words",
    voicesH2: "What changes for the people I coach.",
    voices: [
      [
        "I moved from feeling hesitant in senior-level discussions to speaking with assurance in top-management meetings and presenting complex updates with clarity and persuasion.",
        "Hugo Lopez",
        "Testing & EPM Manager, Continental",
        "hugo-l",
      ],
      [
        "Coaching with Robert helped me become much more confident and natural when speaking English — especially with U.S. clients.",
        "Andres Guzman Rubio",
        "COO – Mexico, Driscoll’s",
        "andres",
      ],
      [
        "I’m more strategic and persuasive in interviews, presentations, and cross-border meetings — especially in high-stakes situations.",
        "Andrea Oliveira",
        "Director of Business Development, CEVA Logistics",
        "andrea",
      ],
    ],
    voicesLink: ["All client stories", "/en/testimonials/"],
    offerEyebrow: "Private coaching",
    offerH2: "A clear price. A first conversation that costs nothing.",
    offerLead:
      "In 30 minutes we look at the professional situation that matters most to you and where your English gets in the way. You’ll know whether coaching is the right fit. If it isn’t, I’ll tell you.",
    price: ["500 MXN", "per 60-minute private session"],
    plan: [
      "Executive plan: 6,000 MXN",
      "12 sessions built around your role, your industry and what’s ahead of you.",
    ],
    offerList: [
      "One-on-one, with me",
      "Online, by Google Meet",
      "The diagnostic is free, with no obligation",
    ],
    corpEyebrow: "For companies",
    corpH3: "Evaluating this for your management team?",
    corp: "The 12-week corporate program is a different thing: individual preparation, a presentation delivered in English to your leadership group, an initial and a final assessment, written monthly assessments and a consolidated report for HR. 600 MXN per session per participant, invoiced with a Mexican factura.",
    corpLink: ["See the corporate program", "/en/services/corporate-package/"],
    eeStatus: "In development",
    eeH2: "Practice the conversations that shape your career.",
    eeLead:
      "Executive English is a separate practice product I’m building: short, realistic workplace conversations with four colleagues who don’t make it easy. It isn’t available yet.",
    cast: [
      ["Dana Mitchell", "Director of Operations"],
      ["Marco Ruiz", "Purchasing"],
      ["Priya Nair", "Communications"],
      ["Ben Carter", "Sales"],
    ],
    castNote:
      "Dana, Marco, Priya and Ben are fictional, illustrated colleagues.",
    freeH3: "Not ready to talk yet?",
    free: [
      [
        "Benchmark your English",
        "A short self-assessment with a score.",
        "/en/assessments/",
      ],
      [
        "13 free courses",
        "From first steps to executive master classes.",
        "/en/courses/",
      ],
      [
        "Practical articles",
        "English for the moments that matter.",
        "/en/blog/",
      ],
    ],
    faqH2: "Before we talk",
    faqs: [
      [
        "What does coaching cost?",
        "500 MXN per 60-minute private session, or 6,000 MXN for the 12-session executive plan. The first 30-minute diagnostic is free.",
      ],
      [
        "What happens in the 30-minute diagnostic?",
        "We talk about your role and the situation that matters most to you right now, and where your English gets in the way. You’ll know whether private coaching is the right fit. No cost and no obligation.",
      ],
      [
        "How is this different from English classes?",
        "There is no textbook. Your own emails, slides and meeting agendas are the material, and we rehearse the situations you actually face.",
      ],
      [
        "Do you work with teams?",
        "Yes. Private coaching is one-on-one. For management teams there is a structured 12-week corporate program with assessments and a report for HR.",
      ],
      ["Where do the sessions happen?", "Online, by Google Meet."],
    ],
    faqLink: ["More questions", "/en/faqs/"],
    finalH2: "You already lead. Now sound like it — in English.",
    finalSub:
      "Thirty minutes, free. We find the situation that matters most and decide whether I’m the right coach for it.",
    foot: "Footer unchanged in content; restyled as on the pilot pages.",
  },
  es: {
    lang: "es-MX",
    other: ["English", "concept-en.html"],
    ribbon:
      "Concepto para aprobación: no es la página de inicio en producción. Cada cifra, nombre y testimonio viene del sitio actual. Nada de esto está integrado al sitio.",
    nav: ["Coaching", "Para empresas", "Sobre Robert", "Cursos gratis", "Blog"],
    book: "/es/reservar/",
    navCta: "Reserva tu diagnóstico",
    eyebrow: "Coaching privado de inglés para líderes y profesionales",
    h1: ["Lideras en español.", "Que se note también en inglés."],
    sub: "¿Tienes junta de consejo el jueves? La trabajamos el miércoles. Construyo cada sesión con tus propias juntas, presentaciones y negociaciones, para que ensayes lo real antes de que cuente.",
    cta: "Reserva tu diagnóstico gratuito de 30 minutos",
    micro: ["Sin costo y sin compromiso", "Uno a uno, conmigo", "En línea, por Google Meet"],
    photoAlt: "Robert Cushman, coach de inglés",
    photoCap: ["Robert Cushman", "Tu coach · Guadalajara"],
    cardLabel: "Lo que ensayamos",
    cardWho: "Integrante del consejo",
    cardQ:
      "“At current burn, you have nine months of runway. How do you respond?”",
    cardFoot: "De la clase magistral gratuita Dirige la Decisión",
    proofLead: "He trabajado con líderes de",
    proofCos: "Driscoll’s, Continental, Sanmina y CEVA Logistics",
    proofLink: ["Lee sus historias", "/es/testimonios/"],
    demoEyebrow: "La diferencia",
    demoH2: "Tu inglés es correcto. Bajo presión, eso no alcanza.",
    demoLead:
      "Sabes la respuesta. En español te sale en orden, con la conclusión primero. En inglés, con un miembro del consejo esperando, te sale así.",
    weakTag: "Lo que sale",
    strongTag: "Lo que construimos",
    weak: "Yeah, the burn has been higher than we expected and we’re looking at different ways to extend runway, we have some ideas around cost reduction and there are a few customer conversations that might help…",
    strong: [
      ["Reencuadre", "Nine months is the floor, not the plan."],
      ["Estructura", "We have three levers active right now."],
      ["Meta", "The plan is 18 months of runway by end of Q4."],
    ],
    demoNote:
      "Es un ejemplo ilustrativo de mi material de curso, no las palabras de un cliente. Los mismos datos y el mismo vocabulario. Lo que cambia es el orden, y quién dirige la conversación.",
    demoLink: [
      "Practica este escenario, gratis",
      "/es/curso/dirige-la-decision/junta-directiva-burn-rate/",
    ],
    howEyebrow: "Cómo trabajamos",
    howH2: "Cada sesión parte de tu agenda, no de un libro de texto.",
    steps: [
      [
        "Trae lo que viene",
        "Un reporte al consejo, una negociación con un cliente, una entrevista, un correo difícil. Lo que sigue en tu agenda es el material.",
      ],
      [
        "Ensáyalo conmigo",
        "Lo dices en voz alta. Te detengo donde el mensaje pierde fuerza y lo reconstruimos: estructura, palabras, pronunciación y tono.",
      ],
      [
        "Llega con todo ensayado",
        "Sales con las frases y la estructura que de verdad vas a usar, ya practicadas bajo presión.",
      ],
    ],
    whoH3: "Con quién vas a trabajar",
    who: "No soy maestro de inglés de carrera. Dirigí TI en Praxair/Linde: más de 100 proyectos globales en una empresa de 26,000 personas en 42 países. He estado en las juntas para las que te estás preparando. Hoy vivo en Guadalajara y trabajo con un profesional a la vez.",
    whoLink: ["Más sobre mí", "/es/about/"],
    voicesEyebrow: "En sus palabras",
    voicesH2: "Lo que cambia para quienes trabajan conmigo.",
    voices: [
      [
        "Pasé de sentirme inseguro en conversaciones de alto nivel a hablar con seguridad en reuniones de alta dirección y presentar actualizaciones complejas con claridad y persuasión.",
        "Hugo Lopez",
        "Gerente de Testing y EPM, Continental",
        "hugo-l",
      ],
      [
        "El coaching con Robert me ayudó a sentirme mucho más seguro y natural al hablar inglés, especialmente con clientes estadounidenses.",
        "Andres Guzman Rubio",
        "COO – México, Driscoll’s",
        "andres",
      ],
      [
        "Soy más estratégica y persuasiva en entrevistas, presentaciones y reuniones transfronterizas, especialmente en situaciones de alto riesgo.",
        "Andrea Oliveira",
        "Directora de Desarrollo de Negocios, CEVA Logistics",
        "andrea",
      ],
    ],
    voicesLink: ["Todas las historias", "/es/testimonios/"],
    offerEyebrow: "Coaching privado",
    offerH2: "Un precio claro. Una primera conversación que no cuesta nada.",
    offerLead:
      "En 30 minutos revisamos la situación profesional que más te importa y en qué parte tu inglés te está frenando. Sabrás si el coaching es adecuado para ti. Si no lo es, te lo digo.",
    price: ["500 MXN", "por sesión privada de 60 minutos"],
    plan: [
      "Plan ejecutivo: 6,000 MXN",
      "12 sesiones construidas alrededor de tu puesto, tu industria y lo que viene.",
    ],
    offerList: [
      "Uno a uno, conmigo",
      "En línea, por Google Meet",
      "El diagnóstico es gratuito y sin compromiso",
    ],
    corpEyebrow: "Para empresas",
    corpH3: "¿Lo estás evaluando para tu equipo directivo?",
    corp: "El programa corporativo de 12 semanas es otra cosa: preparación individual, una presentación en inglés frente al grupo de liderazgo, evaluación inicial y final, evaluaciones mensuales por escrito y un reporte consolidado para RH. 600 MXN por sesión por participante, con factura mexicana.",
    corpLink: [
      "Ver el programa corporativo",
      "/es/servicios/paquete-corporativo/",
    ],
    eeStatus: "En desarrollo",
    eeH2: "Practica las conversaciones que definen tu carrera.",
    eeLead:
      "Executive English es un producto de práctica aparte que estoy construyendo: conversaciones de trabajo cortas y realistas con cuatro colegas que no te la ponen fácil. Todavía no está disponible.",
    cast: [
      ["Dana Mitchell", "Directora de Operaciones"],
      ["Marco Ruiz", "Compras"],
      ["Priya Nair", "Comunicación"],
      ["Ben Carter", "Ventas"],
    ],
    castNote: "Dana, Marco, Priya y Ben son colegas ficticios e ilustrados.",
    freeH3: "¿Todavía no es momento de platicar?",
    free: [
      [
        "Mide tu inglés",
        "Una autoevaluación breve, con puntaje.",
        "/es/assessments/",
      ],
      [
        "13 cursos gratuitos",
        "De los primeros pasos a clases magistrales ejecutivas.",
        "/es/cursos/",
      ],
      [
        "Artículos prácticos",
        "Inglés para los momentos que importan.",
        "/es/blog/",
      ],
    ],
    faqH2: "Antes de platicar",
    faqs: [
      [
        "¿Cuánto cuesta el coaching?",
        "500 MXN por sesión privada de 60 minutos, o 6,000 MXN por el plan ejecutivo de 12 sesiones. El primer diagnóstico de 30 minutos es gratuito.",
      ],
      [
        "¿Qué pasa en el diagnóstico de 30 minutos?",
        "Platicamos de tu puesto y de la situación que más te importa ahora, y de en qué parte tu inglés te está frenando. Sabrás si el coaching privado es adecuado para ti. Sin costo y sin compromiso.",
      ],
      [
        "¿En qué se diferencia de unas clases de inglés?",
        "No hay libro de texto. Tus propios correos, presentaciones y agendas son el material, y ensayamos las situaciones que de verdad enfrentas.",
      ],
      [
        "¿Trabajas con equipos?",
        "Sí. El coaching privado es uno a uno. Para equipos directivos hay un programa corporativo estructurado de 12 semanas, con evaluaciones y un reporte para RH.",
      ],
      ["¿Dónde son las sesiones?", "En línea, por Google Meet."],
    ],
    faqLink: ["Más preguntas", "/es/faqs/"],
    finalH2: "Ya lideras. Ahora que se note en inglés.",
    finalSub:
      "Treinta minutos, sin costo. Encontramos la situación que más importa y decidimos si soy el coach indicado.",
    foot: "El pie de página conserva su contenido; cambia de estilo como en las páginas piloto.",
  },
};

const arrow =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const css = `
@font-face{font-family:"Plus Jakarta Sans";font-style:normal;font-weight:200 800;font-display:swap;src:url("../../../public/fonts/plus-jakarta-sans-latin-wght-normal.woff2") format("woff2")}
html{scroll-behavior:smooth}body{margin:0}
.hp *{box-sizing:border-box}
:where(.hp) :is(h1,h2,h3,p,ul,ol,figure,blockquote){margin:0;padding:0}
:where(.hp) :is(ul,ol){list-style:none}
.hp a{color:var(--bk2-link);text-decoration-thickness:1px;text-underline-offset:.2em}
.hp-wrap{max-width:1240px;margin:0 auto;padding:0 clamp(1.25rem,4vw,3rem)}
.hp-ribbon{background:var(--bk2-gold-100);color:#5a3b00;font-size:.8125rem;line-height:1.45;padding:.6rem 1.25rem;text-align:center;border-bottom:1px solid #f0d9a3}
.hp-ribbon a{color:#5a3b00;font-weight:700}
.hp-head{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--bk2-line)}
.hp-head__in{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;height:4.5rem}
.hp-head img{height:2.5rem;width:auto;display:block}
.hp-nav{display:none;gap:1.75rem}
.hp-nav a{color:var(--bk2-navy-900);text-decoration:none;font-weight:600;font-size:.9375rem}
.hp-nav a:hover{color:var(--bk2-blue-600)}
.hp-head__right{display:flex;align-items:center;gap:.75rem}
.hp-lang{font-size:.8125rem;font-weight:700;color:var(--bk2-navy-900)!important;text-decoration:none;border:1px solid var(--bk2-line-strong);border-radius:999px;padding:.4rem .8rem}
.hp-btn{display:inline-flex;align-items:center;justify-content:center;gap:.6rem;min-height:3.25rem;padding:.85rem 1.6rem;border-radius:999px;font-weight:700;font-size:1.0625rem;line-height:1.2;text-decoration:none;text-align:center;transition:background-color .16s,transform .16s}
.hp-btn--primary{background:var(--bk2-blue-600);color:#fff!important}
.hp-btn--primary:hover{background:var(--bk2-blue-700)}
.hp-btn--gold{background:var(--bk2-gold-500);color:var(--bk2-navy-900)!important}
.hp-btn--gold:hover{background:#ffb83d}
.hp-btn--small{min-height:2.75rem;padding:.55rem 1.1rem;font-size:.9375rem}
.hp-btn:focus-visible,.hp a:focus-visible,.hp summary:focus-visible{outline:3px solid var(--bk2-focus);outline-offset:3px}
.hp-eyebrow{font-size:.8125rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--bk2-blue-700)}
.hp-h2{font-size:var(--bk2-size-h2);line-height:1.14;letter-spacing:-.022em;font-weight:750;color:var(--bk2-navy-900);max-width:22ch;text-wrap:balance}
.hp-lead{font-size:var(--bk2-size-lead);line-height:1.55;color:var(--bk2-ink);max-width:38rem}
.hp-more{display:inline-flex;align-items:center;gap:.45rem;font-weight:700;text-decoration:none}
.hp-more:hover{text-decoration:underline}
.hp-band{padding:clamp(3.5rem,8vw,6.5rem) 0}
.hp-band--tint{background:var(--bk2-ice)}
.hp-band--lav{background:var(--bk2-lavender)}
.hp-band--navy{background:var(--bk2-navy-900);color:#c3cee6}
.hp-band--navy .hp-h2,.hp-band--navy h3{color:#fff}
.hp-band--navy .hp-eyebrow{color:var(--bk2-blue-300)}
.hp-stack>*+*{margin-top:1.25rem}

/* 1. Hero */
.hp-hero{padding:clamp(1.75rem,5vw,4.5rem) 0 clamp(2.5rem,6vw,5rem);background:linear-gradient(180deg,#fff 0%,var(--bk2-ice) 100%)}
.hp-hero__grid{display:grid;gap:2rem}
.hp-h1{font-size:clamp(2.25rem,1.35rem + 4.1vw,4.5rem);line-height:1.04;letter-spacing:-.035em;font-weight:800;color:var(--bk2-navy-900);margin-top:.9rem!important}
.hp-h1 span{display:block}
.hp-h1 span+span{color:var(--bk2-blue-600)}
.hp-hero .hp-lead{margin-top:1.25rem}
.hp-hero__cta{margin-top:1.75rem}
.hp-hero__cta .hp-btn{width:100%}
.hp-micro{display:flex;flex-wrap:wrap;gap:.35rem 1.1rem;margin-top:1rem!important;font-size:.9375rem;color:var(--bk2-slate)}
.hp-micro li{display:flex;align-items:center;gap:.45rem}
.hp-micro li::before{content:"";width:.4rem;height:.4rem;border-radius:50%;background:var(--bk2-gold-500)}
.hp-visual{position:relative;max-width:30rem;margin:0 auto;width:100%}
.hp-photo{position:relative;border-radius:22px;overflow:hidden;aspect-ratio:4/4.2;background:var(--bk2-blue-100)}
.hp-photo img{width:100%;height:100%;object-fit:cover;object-position:50% 12%;display:block}
.hp-photo figcaption{position:absolute;left:1rem;top:1rem;background:rgba(16,28,56,.88);color:#fff;border-radius:12px;padding:.5rem .8rem;font-size:.8125rem;line-height:1.35}
.hp-photo figcaption b{display:block;font-size:.9375rem}
.hp-card{position:relative;margin:-2.25rem .75rem 0 1.5rem;background:#fff;border:1px solid var(--bk2-line);border-left:4px solid var(--bk2-gold-500);border-radius:14px;padding:1.1rem 1.25rem;box-shadow:0 18px 40px -18px rgba(16,28,56,.35)}
.hp-card__label{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--bk2-gold-700)}
.hp-card__who{font-size:.8125rem;color:var(--bk2-slate);margin-top:.5rem!important}
.hp-card__q{font-size:1.125rem;line-height:1.35;font-weight:700;color:var(--bk2-navy-900);margin-top:.15rem!important}
.hp-card__foot{font-size:.75rem;color:var(--bk2-slate);margin-top:.6rem!important}

/* 2. Proof strip */
.hp-proof{display:flex;align-items:center;gap:.9rem;margin-top:1.75rem;padding-top:1.25rem;border-top:1px solid var(--bk2-line-strong);max-width:36rem}
.hp-proof__in{display:flex;flex-wrap:wrap;align-items:center;gap:.9rem 1.5rem}
.hp-faces{display:flex;flex:none}
.hp-faces img{width:2.75rem;height:2.75rem;border-radius:50%;border:2px solid #fff;object-fit:cover;margin-left:-.6rem;background:var(--bk2-blue-100)}
.hp-faces img:first-child{margin-left:0}
.hp-proof p{font-size:.9375rem;line-height:1.45;color:var(--bk2-ink)}.hp-proof a{font-weight:700;white-space:nowrap}
.hp-proof b{color:var(--bk2-navy-900)}

/* 3. Demonstration */
.hp-demo{display:grid;gap:1rem;margin-top:2.25rem}
.hp-say{border-radius:14px;padding:1.4rem 1.5rem}
.hp-say__tag{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.hp-say--weak{background:#fff;border:1px dashed var(--bk2-line-strong)}
.hp-say--weak .hp-say__tag{color:var(--bk2-slate)}
.hp-say--weak p.hp-say__text{font-size:1.0625rem;line-height:1.6;color:var(--bk2-slate);margin-top:.7rem;font-style:italic}
.hp-say--strong{background:var(--bk2-navy-900);color:#fff}
.hp-say--strong .hp-say__tag{color:var(--bk2-gold-500)}
.hp-say--strong li{display:grid;grid-template-columns:6.5rem 1fr;gap:.75rem;align-items:baseline;padding:.7rem 0;border-top:1px solid rgba(255,255,255,.14)}
.hp-say--strong li:first-child{border-top:0;margin-top:.3rem}
.hp-say--strong li span{font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--bk2-blue-300)}
.hp-say--strong li b{font-size:1.1875rem;line-height:1.35;font-weight:700}
.hp-demo__note{font-size:.9375rem;color:var(--bk2-slate);max-width:44rem;margin-top:1.25rem!important}

/* 4. How */
.hp-how{display:grid;gap:2.5rem;margin-top:2.5rem}
.hp-steps{display:grid;gap:0;counter-reset:s}
.hp-steps li{counter-increment:s;display:grid;grid-template-columns:3rem 1fr;gap:1rem;padding:1.4rem 0;border-top:1px solid var(--bk2-line-strong)}
.hp-steps li::before{content:counter(s);font-size:1.75rem;font-weight:800;color:var(--bk2-blue-600);line-height:1}
.hp-steps h3{font-size:1.25rem;color:var(--bk2-navy-900);line-height:1.25}
.hp-steps p{margin-top:.35rem;color:var(--bk2-ink)}
.hp-who{background:#fff;border:1px solid var(--bk2-line);border-radius:22px;padding:1.75rem;align-self:start}
.hp-who h3{font-size:.8125rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bk2-blue-700)}
.hp-who p{margin-top:.8rem;font-size:1.0625rem;line-height:1.65;color:var(--bk2-ink)}
.hp-who .hp-more{margin-top:1rem}

/* 5. Voices */
.hp-voices{display:grid;gap:1.25rem;margin-top:2.5rem}
.hp-voice{display:flex;flex-direction:column;gap:1.25rem;background:#fff;border:1px solid var(--bk2-line);border-radius:22px;padding:1.75rem}
.hp-voice blockquote{font-size:1.125rem;line-height:1.55;color:var(--bk2-navy-900);font-weight:500}
.hp-voice footer{display:flex;align-items:center;gap:.8rem;margin-top:auto}
.hp-voice img{width:3rem;height:3rem;border-radius:50%;object-fit:cover}
.hp-voice b{display:block;color:var(--bk2-navy-900);font-size:.9375rem}
.hp-voice span{font-size:.8125rem;color:var(--bk2-slate)}
.hp-voice--lead{justify-content:center}.hp-voice--lead footer{margin-top:0}.hp-voice--lead blockquote{font-size:clamp(1.25rem,1rem + 1vw,1.625rem);line-height:1.4;font-weight:600}
.hp-row{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.5rem;margin-top:2rem}

/* 6. Offer */
.hp-offer{display:grid;gap:2rem}
.hp-price{background:#fff;color:var(--bk2-ink);border-radius:22px;padding:2rem}
.hp-price__n{font-size:3rem;font-weight:800;letter-spacing:-.03em;color:var(--bk2-navy-900);line-height:1}
.hp-price__u{color:var(--bk2-slate);margin-top:.35rem!important}
.hp-price__plan{margin-top:1.25rem!important;padding-top:1.25rem;border-top:1px solid var(--bk2-line)}
.hp-price__plan b{display:block;font-size:1.1875rem;color:var(--bk2-navy-900)}
.hp-price ul{margin-top:1.1rem;display:grid;gap:.45rem;font-size:.9375rem}
.hp-price li{display:flex;gap:.55rem;align-items:baseline}
.hp-price li::before{content:"";flex:none;width:.45rem;height:.45rem;border-radius:50%;background:var(--bk2-green-500);transform:translateY(-.1rem)}
.hp-price .hp-btn{width:100%;margin-top:1.5rem}
.hp-corp{margin-top:3rem;padding-top:2.25rem;border-top:1px solid rgba(255,255,255,.16);display:grid;gap:1.25rem}
.hp-corp h3{font-size:1.5rem;line-height:1.2;margin-top:.5rem}
.hp-corp p{max-width:46rem}
.hp-corp a.hp-more{color:#fff}

/* 7. Executive English + free */
.hp-status{display:inline-flex;align-items:center;gap:.45rem;font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--bk2-gold-700);background:var(--bk2-gold-100);border-radius:999px;padding:.3rem .75rem}
.hp-status::before{content:"";width:.45rem;height:.45rem;border-radius:50%;background:var(--bk2-gold-500)}
.hp-ee{display:grid;gap:2rem;align-items:center}
.hp-cast{display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem;align-items:start}
.hp-cast figure{text-align:center}
.hp-cast__p{aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#fff,var(--bk2-blue-100))}
.hp-cast__p img{width:100%;height:100%;object-fit:cover;object-position:50% 4%;display:block}
.hp-cast b{display:block;font-size:.8125rem;color:var(--bk2-navy-900);margin-top:.5rem;line-height:1.2}
.hp-cast span{font-size:.75rem;color:var(--bk2-slate);line-height:1.25;display:block}
.hp-castnote{font-size:.8125rem;color:var(--bk2-slate);margin-top:.9rem!important}
.hp-free{margin-top:3.5rem;padding-top:2.25rem;border-top:1px solid var(--bk2-line-strong)}
.hp-free h3{font-size:1.25rem;color:var(--bk2-navy-900)}
.hp-free ul{display:grid;gap:0;margin-top:1rem}
.hp-free a{display:grid;grid-template-columns:1fr auto;gap:.2rem 1rem;align-items:center;padding:1rem 0;border-top:1px solid var(--bk2-line-strong);text-decoration:none;color:var(--bk2-navy-900)}
.hp-free a b{font-size:1.0625rem}
.hp-free a span{grid-column:1;font-size:.9375rem;color:var(--bk2-slate)}
.hp-free a svg{grid-row:1/3;grid-column:2;color:var(--bk2-blue-600)}

/* 8. FAQ + final */
.hp-faq{display:grid;gap:2rem}
.hp-faq details{border-top:1px solid var(--bk2-line-strong);padding:1.1rem 0}
.hp-faq details:last-of-type{border-bottom:1px solid var(--bk2-line-strong)}
.hp-faq summary{cursor:pointer;list-style:none;font-weight:700;font-size:1.125rem;color:var(--bk2-navy-900);display:flex;justify-content:space-between;gap:1rem}
.hp-faq summary::-webkit-details-marker{display:none}
.hp-faq summary::after{content:"+";font-size:1.5rem;line-height:1;color:var(--bk2-blue-600);font-weight:500}
.hp-faq details[open] summary::after{content:"–"}
.hp-faq details p{margin-top:.7rem;max-width:42rem}
.hp-final{text-align:center}
.hp-final .hp-h2{max-width:20ch;margin:0 auto;font-size:clamp(2rem,1.4rem + 2.6vw,3.25rem)}
.hp-final p{max-width:34rem;margin:1.1rem auto 0;font-size:var(--bk2-size-lead)}
.hp-final .hp-btn{margin-top:2rem}
.hp-foot{background:#0b1429;color:#8fa0c4;font-size:.8125rem;text-align:center;padding:1.5rem 1.25rem}

@media (min-width:720px){
  .hp-hero__cta .hp-btn{width:auto}
  .hp-demo{grid-template-columns:1fr 1.15fr}
  .hp-voices{grid-template-columns:1fr 1fr}
  .hp-voice--lead{grid-column:1/-1}
  .hp-free ul{grid-template-columns:repeat(3,1fr);gap:0 2rem}
  .hp-corp{grid-template-columns:1fr auto;align-items:end}
}
@media (min-width:960px){
  .hp-nav{display:flex}
  .hp-hero__grid{grid-template-columns:7fr 5fr;gap:4rem;align-items:center}
  .hp-visual{margin:0 0 0 auto}
  .hp-card{margin:-4.5rem 2.5rem 0 -3.5rem}
  .hp-how{grid-template-columns:7fr 5fr;gap:4rem}
  .hp-voices{grid-template-columns:1.25fr 1fr;grid-template-rows:auto auto}
  .hp-voice--lead{grid-column:1;grid-row:1/3}
  .hp-offer{grid-template-columns:7fr 5fr;gap:4rem;align-items:center}
  .hp-ee{grid-template-columns:5fr 7fr;gap:4rem}
  .hp-faq{grid-template-columns:4fr 8fr;gap:4rem}
}
@media (max-width:719px){.hp-head .hp-btn{display:none}}.hp-menu{display:grid;gap:5px;width:2.75rem;height:2.75rem;place-content:center;border:1px solid var(--bk2-line-strong);border-radius:12px}.hp-menu i{display:block;width:1.15rem;height:2px;background:var(--bk2-navy-900);border-radius:2px}@media (min-width:960px){.hp-menu{display:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.hp-btn{transition:none}}
`;

const page = (t) => `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Homepage concept — Direction A (${t.lang})</title>
<link rel="stylesheet" href="../../../src/styles/brand-v2/brand-v2.css" />
<style>${css}</style>
</head>
<body>
<div class="bk2 hp">
<p class="hp-ribbon">${t.ribbon} <a href="${t.other[1]}">${t.other[0]}</a></p>
<header class="hp-head"><div class="hp-wrap hp-head__in">
  <img src="logo-capture.png" alt="New York English Teacher" />
  <nav class="hp-nav" aria-label="Primary">${t.nav.map((n) => `<a href="#">${n}</a>`).join("")}</nav>
  <div class="hp-head__right"><a class="hp-lang" href="${t.other[1]}">${t.other[0]}</a><a class="hp-btn hp-btn--primary hp-btn--small" href="${t.book}">${t.navCta}</a><span class="hp-menu" role="img" aria-label="Menu"><i></i><i></i><i></i></span></div>
</div></header>

<main>
<section class="hp-hero"><div class="hp-wrap hp-hero__grid">
  <div>
    <p class="hp-eyebrow">${t.eyebrow}</p>
    <h1 class="hp-h1"><span>${t.h1[0]}</span><span>${t.h1[1]}</span></h1>
    <p class="hp-lead">${t.sub}</p>
    <p class="hp-hero__cta"><a class="hp-btn hp-btn--primary" href="${t.book}">${t.cta} ${arrow}</a></p>
    <ul class="hp-micro">${t.micro.map((m) => `<li>${m}</li>`).join("")}</ul>
    <div class="hp-proof"><div class="hp-faces">${["andres", "hugo-l", "karla", "andrea"].map((a) => `<img src="${IMG}/testimonials/${a}-testimonial.jpg" alt="" />`).join("")}</div><p>${t.proofLead} <b>${t.proofCos}</b>. <a href="${t.proofLink[1]}">${t.proofLink[0]}</a></p></div>
  </div>
  <div class="hp-visual">
    <figure class="hp-photo"><img src="${IMG}/about/me-blue-shirt.jpg" alt="${t.photoAlt}" /><figcaption><b>${t.photoCap[0]}</b>${t.photoCap[1]}</figcaption></figure>
    <div class="hp-card"><p class="hp-card__label">${t.cardLabel}</p><p class="hp-card__who">${t.cardWho}</p><p class="hp-card__q" lang="en">${t.cardQ}</p><p class="hp-card__foot">${t.cardFoot}</p></div>
  </div>
</div></section>



<section class="hp-band"><div class="hp-wrap">
  <div class="hp-stack"><p class="hp-eyebrow">${t.demoEyebrow}</p><h2 class="hp-h2">${t.demoH2}</h2><p class="hp-lead">${t.demoLead}</p></div>
  <div class="hp-demo">
    <div class="hp-say hp-say--weak"><p class="hp-say__tag">${t.weakTag}</p><p class="hp-say__text" lang="en">“${t.weak}”</p></div>
    <div class="hp-say hp-say--strong"><p class="hp-say__tag">${t.strongTag}</p><ul lang="en">${t.strong.map(([l, s]) => `<li><span lang="${t.lang}">${l}</span><b>${s}</b></li>`).join("")}</ul></div>
  </div>
  <p class="hp-demo__note">${t.demoNote}</p>
  <p class="hp-row"><a class="hp-more" href="${t.demoLink[1]}">${t.demoLink[0]} ${arrow}</a></p>
</div></section>

<section class="hp-band hp-band--tint"><div class="hp-wrap">
  <div class="hp-stack"><p class="hp-eyebrow">${t.howEyebrow}</p><h2 class="hp-h2">${t.howH2}</h2></div>
  <div class="hp-how">
    <ol class="hp-steps">${t.steps.map(([h, p]) => `<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join("")}</ol>
    <aside class="hp-who"><h3>${t.whoH3}</h3><p>${t.who}</p><a class="hp-more" href="${t.whoLink[1]}">${t.whoLink[0]} ${arrow}</a></aside>
  </div>
</div></section>

<section class="hp-band"><div class="hp-wrap">
  <div class="hp-stack"><p class="hp-eyebrow">${t.voicesEyebrow}</p><h2 class="hp-h2">${t.voicesH2}</h2></div>
  <div class="hp-voices">${t.voices
    .map(
      ([q, n, r, a], i) =>
        `<figure class="hp-voice${i === 0 ? " hp-voice--lead" : ""}"><blockquote>“${q}”</blockquote><footer><img src="${IMG}/testimonials/${a}-testimonial.jpg" alt="" /><div><b>${n}</b><span>${r}</span></div></footer></figure>`,
    )
    .join("")}</div>
  <p class="hp-row"><a class="hp-btn hp-btn--primary" href="${t.book}">${t.cta} ${arrow}</a><a class="hp-more" href="${t.voicesLink[1]}">${t.voicesLink[0]} ${arrow}</a></p>
</div></section>

<section class="hp-band hp-band--navy"><div class="hp-wrap">
  <div class="hp-offer">
    <div class="hp-stack"><p class="hp-eyebrow">${t.offerEyebrow}</p><h2 class="hp-h2">${t.offerH2}</h2><p class="hp-lead" style="color:#c3cee6">${t.offerLead}</p></div>
    <div class="hp-price"><p class="hp-price__n">${t.price[0]}</p><p class="hp-price__u">${t.price[1]}</p><p class="hp-price__plan"><b>${t.plan[0]}</b>${t.plan[1]}</p><ul>${t.offerList.map((o) => `<li>${o}</li>`).join("")}</ul><a class="hp-btn hp-btn--gold" href="${t.book}">${t.navCta}</a></div>
  </div>
  <div class="hp-corp"><div><p class="hp-eyebrow">${t.corpEyebrow}</p><h3>${t.corpH3}</h3><p style="margin-top:.75rem">${t.corp}</p></div><a class="hp-more" href="${t.corpLink[1]}">${t.corpLink[0]} ${arrow}</a></div>
</div></section>

<section class="hp-band hp-band--lav"><div class="hp-wrap">
  <div class="hp-ee">
    <div class="hp-stack"><p><span class="hp-status">Executive English · ${t.eeStatus}</span></p><h2 class="hp-h2">${t.eeH2}</h2><p class="hp-lead">${t.eeLead}</p></div>
    <div><div class="hp-cast">${["dana", "marco", "priya", "ben"].map((id, i) => `<figure><div class="hp-cast__p"><img src="${IMG}/brand-v2/characters/${id}.webp" alt="" /></div><figcaption><b>${t.cast[i][0]}</b><span>${t.cast[i][1]}</span></figcaption></figure>`).join("")}</div><p class="hp-castnote">${t.castNote}</p></div>
  </div>
  <div class="hp-free"><h3>${t.freeH3}</h3><ul>${t.free.map(([h, p, u]) => `<li><a href="${u}"><b>${h}</b><span>${p}</span>${arrow}</a></li>`).join("")}</ul></div>
</div></section>

<section class="hp-band"><div class="hp-wrap hp-faq">
  <div class="hp-stack"><h2 class="hp-h2">${t.faqH2}</h2></div>
  <div>${t.faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}<p class="hp-row"><a class="hp-more" href="${t.faqLink[1]}">${t.faqLink[0]} ${arrow}</a></p></div>
</div></section>

<section class="hp-band hp-band--navy hp-final"><div class="hp-wrap">
  <h2 class="hp-h2">${t.finalH2}</h2><p>${t.finalSub}</p>
  <a class="hp-btn hp-btn--gold" href="${t.book}">${t.cta} ${arrow}</a>
</div></section>
</main>
<p class="hp-foot">${t.foot}</p>
</div>
</body>
</html>
`;

for (const k of ["en", "es"])
  fs.writeFileSync(path.join(out, `concept-${k}.html`), page(c[k]));
console.log("written");
