// Builds the coaching service page preview (EN + es-MX) as standalone pages.
// Usage (from the repository root): node docs/branding/tools/build-coaching.mjs
// Output: docs/branding/previews/coaching-en.html and coaching-es.html.
// Review artefacts: nothing imports them, nothing ships. The live pages are untouched.
//
// Source page: src/pages/en/services/executive-english.astro and
// src/pages/es/servicios/ingles-para-ejecutivos.astro (tkey services/executive-english).
// Section order is the live page's: hero, challenge, how it works, featured testimonial,
// also available, related links, closing call to action, questions.
// The words are the live page's own, with three kinds of change, each marked below:
//   [call]  every name for the free first call is now "free 30-minute call" /
//           "llamada de 30 minutos sin costo";
//   [case]  headings and labels are in sentence case;
//   [added] the hero has a button (the live hero has none) and the photo has a caption.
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
  read("docs/branding/previews/preview-coaching.css");

const T = {
  en: {
    lang: "en",
    file: "coaching-en.html",
    other: ["Español", "coaching-es.html", "ES"],
    title: "Executive English coaching",
    ribbon:
      "Preview for approval. Not the live page. The words are the current page’s own; only the design is new.",
    nav: ["Coaching", "For companies", "About Robert", "Free courses", "Blog"],
    footNav: ["Coaching", "For companies", "Free courses", "Blog", "Privacy"],
    call: "Book a free call",
    book: "Book your free 30-minute call", // [call]
    eyebrow: "Executive English",
    h1: ["Your strategy is strong.", "Your English isn’t keeping up."],
    lead: "Executive coaching for leaders who need their English to match their authority.",
    photoAlt: "Robert Cushman, English coach",
    photoCap: "Your coach · Guadalajara", // [added]
    painsH: "Does this sound familiar?", // [case]
    pains: [
      "You hesitate in high-stakes presentations—not because you don’t know the answer, but because you can’t find the right words fast enough.",
      "Your ideas land differently in English than they do in your head.",
      "Your team hears your strategy. Your global stakeholders hear your accent.",
    ],
    quiz: ["Discover your Executive Communication Score in 60 seconds.", "Start the quiz"], // [case]
    howH: "How it works", // [case]
    steps: [
      // [call] live: "A short intro call."
      ["We talk first.", "A free 30-minute call. Your role, goals, fit—no pressure, no pitch."],
      [
        "I build your plan.",
        "From your level, industry, and pressure moments. Custom sessions, not off-the-shelf.",
      ],
      [
        "You practice under pressure.",
        "Pitches, negotiations, client calls. Feedback on tone, pronunciation, those tiny signals that make “fluent” turn commanding. Mess up with me, not when it counts.",
      ],
      [
        "I refine as you grow.",
        "Communication sharpens? I adjust—new challenges, scenarios, targets. Evolves with your career.",
      ],
    ],
    storyH: "Client success story", // [case]
    quote:
      "Being a founder means constantly pitching, persuading, and leading. Robert’s coaching gave me the language tools—and the confidence—to do it all in English. It’s made a real difference in pitching deals and connecting with my team",
    who: ["Hugo Blum", "CEO, 100 Ladrillos"],
    alsoE: "Also available", // [case]
    alsoH: "Professional English is more than high-stakes moments",
    also: [
      "Boardroom presentations and investor meetings matter — but so does every interaction that surrounds them. The small talk before a client call that sets the tone. The meeting where you’re following along but not quite contributing at the level you want. The networking lunch where the conversation moves fast and everyone else seems comfortable.",
      "Strong professional English operates at both levels: the obvious high-stakes moments <em>and</em> the everyday communication that builds trust, rapport, and professional presence over time. For teams focused on that second layer — ongoing fluency across meetings, networking, and real business interaction — I offer a more flexible coaching format with no fixed timeline and no performance assessment requirement.",
      "It’s a different fit from the Executive Communication Program: less structured, more adaptable, and designed for steady improvement rather than a defined transformation milestone.",
    ],
    alsoGo: "Explore flexible coaching options",
    related: [
      "Preparing for a major presentation or talk? Explore Public Speaking English coaching",
    ],
    finalH: "You already lead. Now sound like it — in English.",
    // [call] live: "Book a private strategy session. 30 minutes: I'll spot the gaps…"
    finalLead:
      "Book your free 30-minute call: I’ll spot the gaps between your English and the executive presence your role demands.",
    // [call] live: "In Your Free Session, We Will:"
    expectH: "On your free 30-minute call, we will:",
    expect: [
      "Assess your current communication style and executive presence",
      "Identify key scenarios where stronger communication will drive results",
      "Create a roadmap for developing your leadership voice",
    ],
    faqH: "Frequently asked questions", // [case]
    faqs: [
      [
        "How is executive English coaching different from regular English classes?",
        "Executive coaching focuses on high-stakes communication — boardroom presentations, investor pitches, and cross-cultural negotiations. We don’t teach grammar rules. We train you to perform under pressure in the situations that actually determine your career trajectory.",
      ],
      [
        "What level of English do I need to start executive coaching?",
        "You need at least intermediate English (B1+). Our executive clients can already hold conversations but struggle to command authority, persuade stakeholders, or communicate strategic vision with the precision their role demands.",
      ],
      [
        "How quickly will I see improvement in my executive communication?",
        "Most executives notice measurable improvement within 3-5 sessions. We focus on your highest-impact scenarios first — the specific meetings, presentations, or negotiations where better English will drive immediate business results.",
      ],
      [
        "Can you help me prepare for a specific board presentation or investor meeting?",
        "Absolutely. Many clients come to us with a high-stakes event 2-4 weeks away. We do intensive preparation — refining your script, practicing Q&amp;A responses, and building the vocal authority that makes your message land with impact.",
      ],
      [
        "Do you offer corporate packages for executive teams?",
        "Yes. We offer group coaching for C-suite teams and senior leadership. Corporate packages include team assessments, customized training plans, and progress tracking. We can also issue Mexican corporate invoices (facturas).",
      ],
    ],
    foot: "© 2027 New York English Teacher · Guadalajara",
  },
  es: {
    lang: "es-MX",
    file: "coaching-es.html",
    other: ["English", "coaching-en.html", "EN"],
    title: "Coaching de inglés para ejecutivos",
    ribbon:
      "Vista previa para aprobación. No es la página en producción. El texto es el de la página actual; solo cambia el diseño.",
    nav: ["Coaching", "Para empresas", "Sobre Robert", "Cursos gratis", "Blog"],
    footNav: ["Coaching", "Para empresas", "Cursos gratis", "Blog", "Privacidad"],
    call: "Agenda tu llamada sin costo",
    book: "Agenda tu llamada sin costo", // [call]
    eyebrow: "Inglés para ejecutivos",
    h1: ["Tu estrategia es sólida.", "Tu inglés no está a la altura."],
    lead: "Coaching ejecutivo para líderes que necesitan que su inglés esté a la altura de su autoridad.",
    photoAlt: "Robert Cushman, coach de inglés",
    photoCap: "Tu coach · Guadalajara", // [added]
    painsH: "¿Enfrentas estos desafíos?", // [case]
    pains: [
      "Dudas en presentaciones de alto impacto—no porque no sepas la respuesta, sino porque no encuentras las palabras correctas lo suficientemente rápido.",
      "Tus ideas aterrizan diferente en inglés que en tu cabeza.",
      "Tu equipo escucha tu estrategia. Tus stakeholders globales escuchan tu acento.",
    ],
    quiz: [
      "¿Quieres saber exactamente dónde están tus brechas de comunicación ejecutiva?",
      "Toma la evaluación gratuita de 90 segundos",
    ],
    howH: "Cómo funciona",
    steps: [
      // [call] live: "Una llamada introductoria corta."
      [
        "Primero hablamos.",
        "Una llamada de 30 minutos sin costo. Tu rol, objetivos, compatibilidad—sin presión, sin discurso de ventas.",
      ],
      [
        "Construyo tu plan.",
        "Desde tu nivel, industria y momentos de presión. Sesiones personalizadas, no prefabricadas.",
      ],
      [
        "Practicas bajo presión.",
        "Pitches, negociaciones, llamadas con clientes. Retroalimentación sobre tono, pronunciación y esas señales sutiles que convierten “fluido” en contundente. Comete errores conmigo, no cuando cuenta.",
      ],
      [
        "Refino conforme creces.",
        "¿Tu comunicación mejora? Yo ajusto—nuevos desafíos, escenarios, metas. Evoluciona con tu carrera.",
      ],
    ],
    // The live Spanish page shows this label in English ("Client Success Story"): it is
    // hard-coded in FeaturedTestimonial.astro. Translated here; listed in the report.
    storyH: "Historia de éxito de un cliente",
    quote:
      "Ser fundador significa estar constantemente presentando, persuadiendo y liderando. El coaching de Robert me dio las herramientas lingüísticas —y la confianza— para hacerlo todo en inglés. Ha marcado una verdadera diferencia en la presentación de acuerdos y la conexión con mi equipo",
    who: ["Hugo Blum", "CEO, 100 Ladrillos"],
    alsoE: "También disponible", // [case]
    alsoH: "El inglés profesional va más allá de los momentos de alta presión",
    also: [
      "Las presentaciones en sala de juntas y las reuniones con inversionistas importan — pero también importa todo lo que las rodea. El small talk antes de una llamada con un cliente que define el tono. La reunión en la que estás siguiendo la conversación pero no participas al nivel que quisieras. El almuerzo de networking donde la conversación avanza rápido y todos los demás parecen cómodos.",
      "El inglés profesional sólido opera en ambos niveles: los momentos de alta presión más evidentes <em>y</em> la comunicación cotidiana que construye confianza, rapport y presencia profesional a lo largo del tiempo. Para equipos enfocados en esa segunda capa — fluidez continua en reuniones, networking e interacción real de negocios — ofrezco un formato de coaching más flexible, sin plazos fijos y sin requisitos de evaluación de desempeño.",
      "Es un ajuste diferente al Programa de Comunicación Ejecutiva: menos estructurado, más adaptable, y diseñado para la mejora constante en lugar de un hito de transformación definido.",
    ],
    alsoGo: "Explorar opciones de coaching flexible",
    related: [
      "Lenguaje ejecutivo para líderes de operaciones",
      "Cómo prepararse para una entrevista con empresa americana",
    ],
    finalH: "Ya lideras. Ahora suena así — en inglés.",
    // [call] live: "Reserva una sesión estratégica privada. 30 minutos: identificaré las brechas…"
    finalLead:
      "Agenda tu llamada de 30 minutos sin costo: identificaré las brechas entre tu inglés y la presencia ejecutiva que tu rol exige.",
    // [call] live: "En Tu Sesión Gratuita, Haremos:"
    expectH: "En tu llamada de 30 minutos sin costo vamos a:",
    expect: [
      "Evaluar tu estilo de liderazgo actual y presencia ejecutiva",
      "Identificar oportunidades para aumentar tu impacto en comunicaciones estratégicas",
      "Crear una hoja de ruta para desarrollar tu voz de liderazgo global",
    ],
    faqH: "Preguntas frecuentes", // [case]
    faqs: [
      [
        "¿En qué se diferencia el coaching de inglés ejecutivo de las clases regulares?",
        "El coaching ejecutivo se enfoca en comunicación de alto impacto — presentaciones en sala de juntas, pitches a inversionistas y negociaciones interculturales. No enseñamos reglas gramaticales. Te entrenamos para actuar bajo presión en las situaciones que realmente determinan tu trayectoria profesional.",
      ],
      [
        "¿Qué nivel de inglés necesito para iniciar el coaching ejecutivo?",
        "Necesitas al menos inglés intermedio (B1+). Nuestros clientes ejecutivos ya pueden sostener conversaciones pero les cuesta proyectar autoridad, persuadir a stakeholders o comunicar su visión estratégica con la precisión que su puesto exige.",
      ],
      [
        "¿Qué tan rápido veré mejoras en mi comunicación ejecutiva?",
        "La mayoría de los ejecutivos notan una mejora medible en 3-5 sesiones. Nos enfocamos primero en tus escenarios de mayor impacto — las reuniones, presentaciones o negociaciones específicas donde un mejor inglés generará resultados de negocio inmediatos.",
      ],
      [
        "¿Pueden ayudarme a prepararme para una presentación o reunión con inversionistas?",
        "Por supuesto. Muchos clientes llegan con un evento importante a 2-4 semanas de distancia. Hacemos preparación intensiva — refinamos tu guión, practicamos respuestas a preguntas, y desarrollamos la autoridad vocal que hace que tu mensaje impacte.",
      ],
      [
        "¿Ofrecen paquetes corporativos para equipos ejecutivos?",
        "Sí. Ofrecemos coaching grupal para equipos de alta dirección y liderazgo. Los paquetes corporativos incluyen evaluaciones de equipo, planes de capacitación personalizados y seguimiento de progreso. También podemos emitir facturas corporativas mexicanas.",
      ],
    ],
    foot: "© 2027 New York English Teacher · Guadalajara",
  },
};

const arrow = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const check = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>`;
const info = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`;
const go = (label) => `<a class="bk2-go" href="#">${label} ${arrow}</a>`;

const page = (t) => `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex" /><title>${t.title} · preview</title><style>${css}</style></head>
<body><div class="bk2 pv">
<p class="pv-ribbon">${t.ribbon} <a href="${t.other[1]}">${t.other[0]}</a></p>
<header class="bk2-site-head pv-head"><div class="bk2-site-head__in">
  <img src="../homepage/logo-capture.png" alt="New York English" />
  <nav aria-label="Primary">${t.nav.map((n, i) => `<a href="#"${i === 0 ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
  <div class="bk2-site-head__right"><a class="bk2-lang" href="${t.other[1]}" aria-label="${t.other[0]}"><span class="pv-wide">${t.other[0]}</span><span class="pv-narrow">${t.other[2]}</span></a><a class="bk2-btn bk2-btn--primary bk2-btn--small pv-wide" href="#">${t.call}</a><button class="bk2-menu-btn pv-narrow" type="button" aria-expanded="false" aria-label="Menu"><span></span><span></span><span></span></button></div>
</div></header>

<main class="pvc">
<section class="pvc-hero"><div class="pv-wrap pvc-hero__grid">
  <div>
    <p class="bk2-eyebrow">${t.eyebrow}</p>
    <h1 class="pvc-h1"><span>${t.h1[0]}</span><span>${t.h1[1]}</span></h1>
    <p class="bk2-lead">${t.lead}</p>
    <p class="pvc-hero__cta"><a class="bk2-btn bk2-btn--primary" href="#">${t.book} ${arrow}</a></p>
  </div>
  <figure class="pvc-photo"><img src="${IMG}/about/me-blue-shirt.jpg" alt="${t.photoAlt}" width="900" height="1200" /><figcaption><b>Robert Cushman</b>${t.photoCap}</figcaption></figure>
</div></section>

<section class="bk2-band"><div class="pv-wrap pvc-split">
  <h2 class="bk2-h2 pvc-h2">${t.painsH}</h2>
  <div>
    <ul class="pvc-pains">${t.pains.map((p) => `<li><p>${p}</p></li>`).join("")}</ul>
    <div class="bk2-callout pvc-quiz" data-tone="info">${info}<div><p>${t.quiz[0]}</p>${go(t.quiz[1])}</div></div>
  </div>
</div></section>

<section class="bk2-band bk2-band--tint"><div class="pv-wrap">
  <h2 class="bk2-h2 pvc-h2">${t.howH}</h2>
  <ol class="pvc-steps">${t.steps.map(([h, p]) => `<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join("")}</ol>
</div></section>

<section class="bk2-band"><div class="pv-wrap"><div class="pvc-story">
  <h2 class="bk2-eyebrow">${t.storyH}</h2>
  <figure class="bk2-quote"><blockquote>“${t.quote}”</blockquote><figcaption><img src="${IMG}/testimonials/hugob-testimonial.jpg" alt="" width="56" height="56" /><span><b>${t.who[0]}</b>${t.who[1]}</span></figcaption></figure>
</div></div></section>

<section class="bk2-band bk2-band--lavender pvc-also"><div class="pv-wrap">
  <div class="pvc-split">
    <div class="pvc-also__head"><p class="bk2-eyebrow">${t.alsoE}</p><h2 class="bk2-h3 pvc-h2">${t.alsoH}</h2></div>
    <div class="pvc-also__body pvc-measure">${t.also.map((p) => `<p>${p}</p>`).join("")}${go(t.alsoGo)}</div>
  </div>
  <p class="pvc-related">${t.related.map(go).join("")}</p>
</div></section>

<section class="bk2-band bk2-band--inverse pvc-final"><div class="pv-wrap pvc-split pvc-split--end">
  <div>
    <h2>${t.finalH}</h2>
    <p class="bk2-lead">${t.finalLead}</p>
    <p class="pvc-final__cta"><a class="bk2-btn bk2-btn--gold" href="#">${t.book} ${arrow}</a></p>
  </div>
  <div class="pvc-expect"><h3>${t.expectH}</h3><ul>${t.expect.map((x) => `<li>${check}<span>${x}</span></li>`).join("")}</ul></div>
</div></section>

<section class="bk2-band pvc-faq"><div class="pv-wrap pvc-split pvc-split--faq">
  <h2 class="bk2-h2 pvc-h2">${t.faqH}</h2>
  <div class="bk2-faq">${t.faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
</div></section>
</main>

<footer class="bk2-site-foot pvc-foot"><span class="bk2-site-foot__mark">New York English</span><nav aria-label="Footer">${t.footNav.map((n) => `<a href="#">${n}</a>`).join("")}</nav><a class="bk2-btn bk2-btn--gold bk2-btn--small" href="#">${t.call}</a><p>${t.foot}</p></footer>
</div></body></html>`;

fs.mkdirSync(path.join(root, "docs/branding/previews"), { recursive: true });
for (const k of ["en", "es"])
  fs.writeFileSync(path.join(root, "docs/branding/previews", T[k].file), page(T[k]));
console.log("coaching previews written");
