// Builds the Brand Kit 2.1 component gallery as one standalone page.
// Usage (from the repository root): node docs/branding/tools/build-gallery.mjs
// Output: docs/branding/gallery/index.html. A review artefact: nothing imports it, nothing ships.
//
// It inlines the two real stylesheets (foundations.css and brand-v2.css), so every existing part
// is shown with production CSS. Parts that do not exist yet are styled in gallery-new.css, written
// with the same `bk2-` naming so they can move into brand-v2.css unchanged once approved.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const FONT = "../../../public/fonts/plus-jakarta-sans-latin-wght-normal.woff2";
const IMG = "../../../src/assets/images";

const foundations = read("src/styles/brand-v2/foundations.css").replace(
  /url\("\/fonts\/[^"]+"\)/,
  `url("${FONT}")`,
);
const kit = read("src/styles/brand-v2/brand-v2.css");
const fresh = read("docs/branding/gallery/gallery-new.css");

// ── Contrast ────────────────────────────────────────────────────────────────
const lum = (hex) => {
  const c = hex
    .replace("#", "")
    .match(/../g)
    .map((h) => parseInt(h, 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return ((x + 0.05) / (y + 0.05)).toFixed(1);
};

const colours = [
  ["New York Blue", "#1749d3", "Primary actions, links, the accent line of a headline", "#ffffff"],
  ["Blue, pressed", "#1239ad", "Hover and pressed state of the primary action", "#ffffff"],
  ["Interactive Blue", "#356bff", "Fills and large type only, never small text", "#ffffff"],
  ["Midnight Navy", "#101c38", "Headings, inverse bands, the footer", "#ffffff"],
  ["Ink", "#33405a", "Body text", "#ffffff"],
  ["Slate", "#526078", "Secondary text and captions", "#ffffff"],
  [
    "Executive Gold",
    "#f5a623",
    "One highlight per screen: a rule, a dot, a single button",
    "#101c38",
  ],
  ["Gold text", "#8a5a00", "Gold-family text on white", "#ffffff"],
  ["Ice Blue", "#eff4ff", "Tinted bands", "#101c38"],
  ["Soft Lavender", "#f2f0ff", "Learning and preview bands", "#101c38"],
  ["Success", "#0b7559", "Success text and icons", "#ffffff"],
  ["Error", "#c0321f", "Error text, borders and icons", "#ffffff"],
];

// ── Copy ────────────────────────────────────────────────────────────────────
const T = {
  en: {
    tag: "English",
    lang: "en",
    nav: ["Coaching", "For companies", "About Robert", "Free courses", "Blog"],
    other: "Español",
    call: "Book a free call",
    callLong: "Book your free 30-minute call",
    secondary: "See how coaching works",
    explore: "Explore the free courses",
    sending: "Sending…",
    more: "Read their stories",
    name: "Full name",
    namePh: "Your name",
    email: "Work email",
    emailErr: "Enter an email address like name@company.com.",
    goal: "What would you like to work on?",
    goalOpts: ["Meetings and presentations", "Interviews", "Negotiations", "Something else"],
    notes: "Tell me about the situation (optional)",
    notesHelp: "A sentence or two is enough.",
    wa: "Send me a WhatsApp reminder the day before",
    summary: "There is 1 problem with your details.",
    disabled: "Not available",
    steps: ["Date", "Time", "Your details"],
    month: "January 2027",
    dows: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    slotsTitle: "Thursday, January 14",
    tz: "Times shown in Guadalajara time",
    taken: "Taken",
    noneTitle: "No openings that day.",
    noneBody: "Choose another date, or see the next available day.",
    noneBtn: "Next available day",
    loading: "Checking the calendar…",
    okTitle: "You’re booked.",
    okBody:
      "Thursday, January 14 at 10:30 AM. A confirmation with the Google Meet link is on its way to your inbox.",
    okBtn: "Add to my calendar",
    failTitle: "That didn’t go through.",
    failBody:
      "Your details are still here. Nothing was booked. Try again, or send me a message instead.",
    failBtn: "Try again",
    failAlt: "Send a message",
    takenTitle: "Someone just took that time.",
    takenBody: "Here are the times still open that day.",
    info: "Bring a real situation to the call: a meeting, a presentation or an interview you have coming up.",
    success: "Message sent. I’ll reply within one working day.",
    warning: "You have unsaved answers on this page.",
    error: "We couldn’t load the available times. Check your connection and try again.",
    status: "In development",
    quote:
      "Coaching with Robert helped me become much more confident and natural when speaking English—especially with U.S. clients.",
    who: ["Andres Guzman Rubio", "COO – Mexico, Driscoll’s"],
    priceEyebrow: "Private coaching",
    price: ["500 MXN", "per 60-minute private session"],
    plan: ["Executive plan: 6,000 MXN", "12 sessions with continuity and a structured plan."],
    cardEyebrow: "For professionals",
    cardTitle: "Executive English coaching",
    cardBody:
      "One-on-one preparation for the meetings, presentations and conversations on your calendar.",
    cardLink: "See the coaching",
    faq: [
      [
        "What happens on the free 30-minute call?",
        "We talk about your role, your goals and the situations where English matters most to you right now.",
      ],
      ["Where do the sessions happen?", "Online, by Google Meet."],
    ],
    th: ["", "Private coaching", "Corporate program"],
    rows: [
      ["Format", "One-on-one", "Individual sessions for each manager"],
      ["Length", "60 minutes", "12 weeks"],
      ["Report", "Session notes", "Monthly assessments for HR"],
    ],
    q: "Which reply is clearer?",
    opts: [
      "The project is on hold pending final approval.",
      "Well, there’s an issue, we’re waiting, so it’s on hold.",
    ],
    correct: "Correct. The main point comes first.",
    wrong: "Not quite. The main point arrives last.",
    progress: "Question 3 of 10",
    listen: "Listen",
    playing: "Playing",
    score: ["8 / 10", "Strong result", "You can move on to the next unit."],
    retake: "Try again",
    next: "Next unit",
    prev: "Previous",
    nextP: "Next",
    dialogTitle: "Leave the exam?",
    dialogBody: "Your answers on this attempt will not be kept.",
    stay: "Stay",
    leave: "Leave",
    stress: "Personalized business English coaching for senior professionals",
    stressH: "Prepare for the meetings that matter most to your career",
    footer: ["Coaching", "For companies", "Free courses", "Blog", "Privacy"],
    menu: "Menu",
    chat: "Chat",
  },
  es: {
    tag: "Español (México)",
    lang: "es-MX",
    nav: ["Coaching", "Para empresas", "Sobre Robert", "Cursos gratis", "Blog"],
    other: "English",
    call: "Agenda tu llamada sin costo",
    callLong: "Agenda tu llamada sin costo",
    secondary: "Conoce cómo funciona el coaching",
    explore: "Explora los cursos gratuitos",
    sending: "Enviando…",
    more: "Lee sus historias",
    name: "Nombre completo",
    namePh: "Tu nombre",
    email: "Correo de trabajo",
    emailErr: "Escribe un correo como nombre@empresa.com.",
    goal: "¿En qué te gustaría trabajar?",
    goalOpts: ["Juntas y presentaciones", "Entrevistas", "Negociaciones", "Otra cosa"],
    notes: "Cuéntame sobre la situación (opcional)",
    notesHelp: "Con una o dos frases basta.",
    wa: "Mándame un recordatorio por WhatsApp un día antes",
    summary: "Hay 1 problema con tus datos.",
    disabled: "No disponible",
    steps: ["Fecha", "Hora", "Tus datos"],
    month: "Enero de 2027",
    dows: ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"],
    slotsTitle: "Jueves 14 de enero",
    tz: "Horarios en hora de Guadalajara",
    taken: "Ocupado",
    noneTitle: "No hay horarios ese día.",
    noneBody: "Elige otra fecha o ve al siguiente día disponible.",
    noneBtn: "Siguiente día disponible",
    loading: "Consultando el calendario…",
    okTitle: "Tu llamada quedó agendada.",
    okBody:
      "Jueves 14 de enero a las 10:30 a. m. Te llegará un correo de confirmación con la liga de Google Meet.",
    okBtn: "Agregar a mi calendario",
    failTitle: "No se pudo completar.",
    failBody: "Tus datos siguen aquí. No se agendó nada. Inténtalo de nuevo o mándame un mensaje.",
    failBtn: "Intentar de nuevo",
    failAlt: "Mandar un mensaje",
    takenTitle: "Alguien acaba de tomar ese horario.",
    takenBody: "Estos son los horarios que siguen disponibles ese día.",
    info: "Trae una situación real a la llamada: una junta, una presentación o una entrevista que tengas en puerta.",
    success: "Mensaje enviado. Te respondo en un día hábil.",
    warning: "Tienes respuestas sin guardar en esta página.",
    error: "No pudimos cargar los horarios disponibles. Revisa tu conexión e inténtalo de nuevo.",
    status: "En desarrollo",
    quote:
      "El coaching con Robert me ayudó a sentirme mucho más seguro y natural al hablar inglés, especialmente con clientes estadounidenses.",
    who: ["Andres Guzman Rubio", "COO – México, Driscoll’s"],
    priceEyebrow: "Coaching privado",
    price: ["500 MXN", "por sesión privada de 60 minutos"],
    plan: ["Plan ejecutivo: 6,000 MXN", "12 sesiones con continuidad y un plan estructurado."],
    cardEyebrow: "Para profesionales",
    cardTitle: "Coaching de inglés ejecutivo",
    cardBody:
      "Preparación uno a uno para las juntas, presentaciones y conversaciones que tienes en la agenda.",
    cardLink: "Ver el coaching",
    faq: [
      [
        "¿Qué pasa en la llamada de 30 minutos sin costo?",
        "Platicamos sobre tu puesto, tus metas y las situaciones donde hoy más necesitas el inglés.",
      ],
      ["¿Dónde son las sesiones?", "En línea, por Google Meet."],
    ],
    th: ["", "Coaching privado", "Programa corporativo"],
    rows: [
      ["Formato", "Uno a uno", "Sesiones individuales para cada gerente"],
      ["Duración", "60 minutos", "12 semanas"],
      ["Reporte", "Notas de sesión", "Evaluaciones mensuales para RH"],
    ],
    q: "¿Cuál respuesta es más clara?",
    opts: [
      "The project is on hold pending final approval.",
      "Well, there’s an issue, we’re waiting, so it’s on hold.",
    ],
    correct: "Correcto. La idea principal va primero.",
    wrong: "Todavía no. La idea principal llega al final.",
    progress: "Pregunta 3 de 10",
    listen: "Escuchar",
    playing: "Reproduciendo",
    score: ["8 / 10", "Muy buen resultado", "Puedes pasar a la siguiente unidad."],
    retake: "Intentar de nuevo",
    next: "Siguiente unidad",
    prev: "Anterior",
    nextP: "Siguiente",
    dialogTitle: "¿Salir del examen?",
    dialogBody: "Las respuestas de este intento no se guardarán.",
    stay: "Quedarme",
    leave: "Salir",
    stress:
      "Coaching personalizado de inglés de negocios para profesionales con alta responsabilidad",
    stressH: "Prepárate para las juntas más importantes de tu carrera",
    footer: ["Coaching", "Para empresas", "Cursos gratis", "Blog", "Privacidad"],
    menu: "Menú",
    chat: "Chat",
  },
};

// ── Small helpers ───────────────────────────────────────────────────────────
const arrow = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const icon = {
  info: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
  success: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>`,
  warning: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 19h18L12 4Z"/><path d="M12 10v4M12 16.5h.01"/></svg>`,
  error: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>`,
};
const pair = (fn) =>
  `<div class="g-pair">${["en", "es"]
    .map(
      (k) =>
        `<div class="g-col" lang="${T[k].lang}"><p class="g-lang">${T[k].tag}</p>${fn(T[k], k)}</div>`,
    )
    .join("")}</div>`;
const block = (id, title, note, body, isNew) =>
  `<section class="g-block" id="${id}"><header class="g-block__head"><h2>${title}${isNew ? ' <span class="g-new">New part</span>' : ""}</h2><p>${note}</p></header>${body}</section>`;
const state = (label, html) =>
  `<div class="g-state"><p class="g-state__l">${label}</p>${html}</div>`;

// ── Parts ───────────────────────────────────────────────────────────────────
const header = (t) => `
<div class="g-scroll" tabindex="0" role="group" aria-label="Desktop header"><div class="bk2-site-head"><div class="bk2-site-head__in">
  <img src="../homepage/logo-capture.png" alt="New York English" />
  <nav aria-label="Primary">${t.nav.map((n, i) => `<a href="#"${i === 0 ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
  <div class="bk2-site-head__right"><a class="bk2-lang" href="#">${t.other}</a><a class="bk2-btn bk2-btn--primary bk2-btn--small" href="#">${t.call}</a></div>
</div></div></div>`;

const phone = (t, open) => `
<div class="g-phone"><div class="bk2-site-head bk2-site-head--phone"><div class="bk2-site-head__in">
  <img src="../homepage/logo-capture.png" alt="New York English" />
  <div class="bk2-site-head__right"><a class="bk2-lang" href="#" aria-label="${t.other}">${t.lang === "en" ? "ES" : "EN"}</a><button class="bk2-menu-btn" type="button" aria-expanded="${open}" aria-label="${t.menu}"><span></span><span></span><span></span></button></div>
</div></div>
${
  open
    ? `<nav class="bk2-menu" aria-label="${t.menu}">${t.nav.map((n) => `<a href="#">${n}${arrow}</a>`).join("")}<a class="bk2-btn bk2-btn--primary" href="#">${t.callLong} ${arrow}</a></nav>`
    : `<div class="g-phone__body"><p class="bk2-eyebrow">${t.priceEyebrow}</p><p class="bk2-h3">${t.stressH}</p></div><button class="bk2-chat-btn" type="button" aria-label="${t.chat}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/></svg></button>`
}</div>`;

const buttons = (t) => `
<div class="g-row">
  ${state("Primary", `<a class="bk2-btn bk2-btn--primary" href="#">${t.callLong} ${arrow}</a>`)}
  ${state("Hover", `<a class="bk2-btn bk2-btn--primary g-hover" href="#">${t.callLong} ${arrow}</a>`)}
  ${state("Keyboard focus", `<a class="bk2-btn bk2-btn--primary g-focus" href="#">${t.callLong} ${arrow}</a>`)}
  ${state("Loading", `<button class="bk2-btn bk2-btn--primary" type="button" aria-busy="true" disabled><span class="bk2-spin" aria-hidden="true"></span>${t.sending}</button>`)}
  ${state("Disabled", `<button class="bk2-btn bk2-btn--primary" type="button" disabled>${t.disabled}</button>`)}
</div>
<div class="g-row">
  ${state("Secondary", `<a class="bk2-btn bk2-btn--secondary" href="#">${t.secondary}</a>`)}
  ${state("Gold, on navy only", `<span class="g-navy"><a class="bk2-btn bk2-btn--gold" href="#">${t.callLong} ${arrow}</a></span>`)}
  ${state("Compact, header", `<a class="bk2-btn bk2-btn--primary bk2-btn--small" href="#">${t.call}</a>`)}
  ${state("Text link", `<a class="bk2-go" href="#">${t.more} ${arrow}</a>`)}
</div>`;

const form = (t) => `
<form class="bk2-form" novalidate onsubmit="return false">
  <div class="bk2-error-summary" role="alert">${icon.error}<p>${t.summary}</p></div>
  <div class="bk2-field"><label for="n-${t.lang}">${t.name}</label><input id="n-${t.lang}" type="text" placeholder="${t.namePh}" autocomplete="name" /></div>
  <div class="bk2-field bk2-field--error"><label for="e-${t.lang}">${t.email}</label><input id="e-${t.lang}" type="email" value="hugo@continental" aria-invalid="true" aria-describedby="ee-${t.lang}" /><p class="bk2-field__msg" id="ee-${t.lang}">${icon.error}${t.emailErr}</p></div>
  <div class="bk2-field"><label for="g-${t.lang}">${t.goal}</label><select id="g-${t.lang}">${t.goalOpts.map((o) => `<option>${o}</option>`).join("")}</select></div>
  <div class="bk2-field"><label for="t-${t.lang}">${t.notes}</label><textarea id="t-${t.lang}" rows="3" aria-describedby="th-${t.lang}"></textarea><p class="bk2-field__help" id="th-${t.lang}">${t.notesHelp}</p></div>
  <label class="bk2-check"><input type="checkbox" checked /><span>${t.wa}</span></label>
  <div class="bk2-field"><label for="d-${t.lang}">${t.name}</label><input id="d-${t.lang}" type="text" value="${t.disabled}" disabled /></div>
  <button class="bk2-btn bk2-btn--primary" type="submit">${t.callLong} ${arrow}</button>
</form>`;

const stepper = (t, at) =>
  `<ol class="bk2-steps">${t.steps.map((s, i) => `<li${i < at ? ' data-state="done"' : i === at ? ' aria-current="step"' : ""}><span>${i < at ? "✓" : i + 1}</span>${s}</li>`).join("")}</ol>`;

const calendar = (t) => {
  // January 2027 starts on a Friday.
  const cells = Array.from({ length: 4 }, () => `<span></span>`);
  for (let d = 1; d <= 31; d++) {
    const dow = (4 + d - 1) % 7;
    const weekend = dow >= 5;
    const past = d < 6;
    const cls = d === 14 ? ' aria-pressed="true"' : "";
    cells.push(
      weekend || past
        ? `<button type="button" disabled>${d}</button>`
        : `<button type="button"${cls}>${d}</button>`,
    );
  }
  return `<div class="bk2-cal"><div class="bk2-cal__head"><button type="button" aria-label="${t.prev}" disabled>‹</button><p>${t.month}</p><button type="button" aria-label="${t.nextP}">›</button></div><div class="bk2-cal__grid">${t.dows.map((d) => `<b>${d}</b>`).join("")}${cells.join("")}</div></div>`;
};

const slots = (t) =>
  `<div class="bk2-slots"><p class="bk2-slots__title">${t.slotsTitle}</p><div class="bk2-slots__grid">${["9:00", "9:30", "10:00", "10:30", "11:00", "4:00"].map((s, i) => (i === 1 ? `<button type="button" disabled>${s}<small>${t.taken}</small></button>` : `<button type="button"${i === 3 ? ' aria-pressed="true"' : ""}>${s}</button>`)).join("")}</div><p class="bk2-slots__tz">${t.tz}</p></div>`;

const booking = (t) => `
${state("Step 1 of 3: date", stepper(t, 0) + calendar(t))}
${state("Step 2 of 3: time", stepper(t, 1) + slots(t))}
${state("Loading", `<div class="bk2-skel" role="status"><span class="bk2-spin" aria-hidden="true"></span>${t.loading}</div>`)}
${state("No openings", `<div class="bk2-empty"><p class="bk2-h4">${t.noneTitle}</p><p>${t.noneBody}</p><button class="bk2-btn bk2-btn--secondary" type="button">${t.noneBtn}</button></div>`)}
${state("Time just taken", `<div class="bk2-callout" data-tone="warning">${icon.warning}<div><strong>${t.takenTitle}</strong> ${t.takenBody}</div></div>`)}
${state("Request failed", `<div class="bk2-callout" data-tone="error">${icon.error}<div><strong>${t.failTitle}</strong> ${t.failBody}<p class="g-actions"><button class="bk2-btn bk2-btn--primary bk2-btn--small" type="button">${t.failBtn}</button> <a class="bk2-go" href="#">${t.failAlt}</a></p></div></div>`)}
${state("Confirmed", `<div class="bk2-confirm">${icon.success}<p class="bk2-h3">${t.okTitle}</p><p>${t.okBody}</p><a class="bk2-btn bk2-btn--secondary" href="#">${t.okBtn}</a></div>`)}`;

const callouts = (t) =>
  ["info", "success", "warning", "error"]
    .map((k) => `<div class="bk2-callout" data-tone="${k}">${icon[k]}<div>${t[k]}</div></div>`)
    .join("") + `<p><span class="bk2-status">${t.status}</span></p>`;

const cards = (t) => `
<article class="bk2-card"><p class="bk2-eyebrow">${t.cardEyebrow}</p><h3 class="bk2-h3">${t.cardTitle}</h3><p>${t.cardBody}</p><a class="bk2-go" href="#">${t.cardLink} ${arrow}</a></article>
<figure class="bk2-quote"><blockquote>“${t.quote}”</blockquote><figcaption><img src="${IMG}/testimonials/andres-testimonial.jpg" alt="" width="56" height="56" /><span><b>${t.who[0]}</b>${t.who[1]}</span></figcaption></figure>
<div class="bk2-price"><p class="bk2-eyebrow">${t.priceEyebrow}</p><p class="bk2-price__n">${t.price[0]}</p><p class="bk2-price__u">${t.price[1]}</p><hr /><p class="bk2-price__plan"><b>${t.plan[0]}</b>${t.plan[1]}</p><a class="bk2-btn bk2-btn--gold" href="#">${t.callLong} ${arrow}</a></div>`;

const reading = (t) => `
<div class="bk2-faq">${t.faq.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
<div class="bk2-tablewrap"><table class="bk2-table"><thead><tr>${t.th.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>
<nav class="bk2-pages" aria-label="Pagination"><a href="#" aria-label="${t.prev}">‹</a><a href="#">1</a><a href="#" aria-current="page">2</a><a href="#">3</a><span>…</span><a href="#">8</a><a href="#" aria-label="${t.nextP}">›</a></nav>
<div class="bk2-dialog" role="dialog" aria-modal="true" aria-labelledby="dl-${t.lang}"><p class="bk2-h4" id="dl-${t.lang}">${t.dialogTitle}</p><p>${t.dialogBody}</p><p class="g-actions"><button class="bk2-btn bk2-btn--primary bk2-btn--small" type="button">${t.stay}</button><button class="bk2-btn bk2-btn--secondary bk2-btn--small" type="button">${t.leave}</button></p></div>`;

const choice = (t, sel, res) =>
  `<fieldset class="bk2-choice"><legend>${t.q}</legend>${t.opts.map((o, i) => `<label${res && i === 0 ? ' data-result="correct"' : res && i === sel ? ' data-result="wrong"' : ""}><input type="radio" name="q${t.lang}${sel}${res}"${i === sel ? " checked" : ""}${res ? " disabled" : ""} /><span lang="en">${o}</span></label>`).join("")}</fieldset>`;

const learning = (t) => `
${state("Progress", `<div class="bk2-progress"><p>${t.progress}</p><div role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-valuenow="3"><span style="width:30%"></span></div></div>`)}
${state("Choice, nothing selected", choice(t, -1, 0))}
${state("Choice, selected", choice(t, 0, 0))}
${state("Answered correctly", choice(t, 0, 1) + `<div class="bk2-callout" data-tone="success">${icon.success}<div>${t.correct}</div></div>`)}
${state("Answered incorrectly", choice(t, 1, 1) + `<div class="bk2-callout" data-tone="error">${icon.error}<div>${t.wrong}</div></div>`)}
${state("Audio", `<p class="g-actions"><button class="bk2-audio" type="button"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${t.listen}</button> <button class="bk2-audio" type="button" aria-pressed="true"><span class="bk2-audio__bars" aria-hidden="true"><i></i><i></i><i></i></span>${t.playing}</button></p>`)}
${state("Exam result", `<div class="bk2-result"><p class="bk2-result__n">${t.score[0]}</p><p class="bk2-h4">${t.score[1]}</p><p>${t.score[2]}</p><p class="g-actions"><a class="bk2-btn bk2-btn--primary bk2-btn--small" href="#">${t.next} ${arrow}</a><button class="bk2-btn bk2-btn--secondary bk2-btn--small" type="button">${t.retake}</button></p></div>`)}`;

const type = (t) => `
<p class="bk2-eyebrow">${t.stress}</p>
<p class="bk2-h1">${t.stressH}</p>
<p class="bk2-h2">${t.stressH}</p>
<p class="bk2-h3">${t.cardTitle}</p>
<p class="bk2-h4">${t.noneTitle}</p>
<p class="bk2-lead">${t.cardBody}</p>
<p>${t.info} <a href="#">${t.more}</a>.</p>`;

const footer = (t) =>
  `<div class="bk2-site-foot"><span class="bk2-site-foot__mark">New York English</span><nav aria-label="Footer">${t.footer.map((f) => `<a href="#">${f}</a>`).join("")}</nav><a class="bk2-btn bk2-btn--gold bk2-btn--small" href="#">${t.call}</a><p>© 2027 New York English Teacher · Guadalajara</p></div>`;

// ── Page ────────────────────────────────────────────────────────────────────
const sections = [
  [
    "colour",
    "Colour",
    "Twelve colours, each with one job. The ratio is text against its background; 4.5 is the minimum for body text.",
    `<div class="g-swatches">${colours.map(([n, h, role, on]) => `<div class="g-sw"><div class="g-sw__chip" style="background:${h};color:${on}">${ratio(h, on)}<small>${Number(ratio(h, on)) >= 4.5 ? "passes" : "large type and fills only"}</small></div><p><b>${n}</b><code>${h}</code>${role}</p></div>`).join("")}</div>`,
    false,
  ],
  [
    "type",
    "Typography",
    "Plus Jakarta Sans throughout. The Spanish column is the long-text stress case.",
    pair(type),
    false,
  ],
  [
    "buttons",
    "Buttons and links",
    "One primary action per screen. Gold is reserved for navy backgrounds. Loading and compact sizes are new.",
    pair(buttons),
    false,
  ],
  [
    "header",
    "Header",
    "One full-width header for the whole site. The floating bar of the pilot is retired.",
    `<div class="g-stack">${["en", "es"].map((k) => `<div lang="${T[k].lang}"><p class="g-lang">${T[k].tag}</p>${header(T[k])}</div>`).join("")}</div>`,
    true,
  ],
  [
    "phone",
    "Phone header, menu and chat button",
    "The chat button sits clear of the primary action and is hidden while the menu is open.",
    pair(
      (t) =>
        `<div class="g-row g-row--top">${state("Closed", phone(t, false))}${state("Menu open", phone(t, true))}</div>`,
    ),
    true,
  ],
  [
    "cards",
    "Cards, testimonial and pricing",
    "Real names, real photograph, published prices.",
    pair(cards),
    true,
  ],
  [
    "feedback",
    "Messages and status",
    "Four tones. Colour is never the only signal: each has an icon and plain words.",
    pair(callouts),
    false,
  ],
  [
    "reading",
    "Questions, table, pagination and dialog",
    "The accordion is the existing part; table, pagination and dialog are new.",
    pair(reading),
    true,
  ],
  [
    "forms",
    "Form controls",
    "Labels above fields, 16px text so phones do not zoom, errors in words beside the field and summarised at the top.",
    pair(form),
    true,
  ],
  [
    "booking",
    "Booking",
    "Every state the booking journey can reach, including the ones that go wrong.",
    pair(booking),
    true,
  ],
  [
    "learning",
    "Learning controls",
    "Quiz, exam and lesson controls. English examples stay in English on Spanish pages.",
    pair(learning),
    true,
  ],
  [
    "footer",
    "Footer",
    "Navy, with one gold action.",
    `<div class="g-stack">${["en", "es"].map((k) => `<div lang="${T[k].lang}"><p class="g-lang">${T[k].tag}</p>${footer(T[k])}</div>`).join("")}</div>`,
    true,
  ],
];

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex" /><title>Brand Kit 2.1 component gallery</title>
<style>${foundations}\n${kit}\n${fresh}</style></head>
<body><div class="bk2 g">
<header class="g-top"><p class="bk2-eyebrow">Brand Kit 2.1 · internal review</p><h1 class="bk2-h2">Component gallery</h1>
<p class="bk2-lead">Every building block of the marketing website, in English and Mexican Spanish. Existing parts use the production stylesheet. Parts marked “New part” are proposed here and move into the stylesheet once approved.</p>
<nav class="g-toc" aria-label="Sections">${sections.map(([id, t]) => `<a href="#${id}">${t}</a>`).join("")}</nav></header>
${sections.map((s) => block(...s)).join("\n")}
</div></body></html>`;

fs.writeFileSync(path.join(root, "docs/branding/gallery/index.html"), html);
console.log("gallery written:", (html.length / 1024).toFixed(0), "kB");
