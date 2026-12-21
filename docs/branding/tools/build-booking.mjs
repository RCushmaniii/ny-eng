// Builds the booking-journey preview (EN + es-MX) as standalone pages.
// Usage (from the repository root): node docs/branding/tools/build-booking.mjs
// Output: docs/branding/previews/booking-en.html and booking-es.html.
// Review artefacts: nothing imports them, nothing ships. The live booking wizard is untouched.
//
// Structure follows the live page (src/components/booking/BookingPageLayout.astro): who and what
// on the left, the calendar on the right; step 1 is date and time together, step 2 is details,
// step 3 is the confirmation. Field labels are the live wizard's own.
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
  read("docs/branding/previews/preview.css");

const T = {
  en: {
    lang: "en",
    file: "booking-en.html",
    other: ["Español", "booking-es.html", "ES"],
    ribbon:
      "Preview for approval. Not the live booking page. The calendar here is a picture of each state; the live booking system is unchanged.",
    nav: ["Coaching", "For companies", "About Robert", "Free courses", "Blog"],
    call: "Book a free call",
    sub: "New York English",
    h1: "Book your free 30-minute call",
    lead: "We talk about your role, your goals and the situations where English matters most to you right now. You’ll know whether private coaching is the right fit. No cost and no obligation.",
    facts: ["30 minutes", "Google Meet video call", "One-on-one, with me"],
    steps: ["Date & time", "Details", "Booked"],
    pick: "Select a date & time",
    month: "January 2027",
    dows: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
    day: "Thursday, January 14",
    tz: "Times shown in your local time (Guadalajara)",
    taken: "Taken",
    ampm: ["AM", "PM"],
    parts: ["Morning", "Afternoon"],
    foot: ["Privacy", "Terms", "Contact", "Cancellation policy"],
    next: "Next",
    back: "Back",
    change: "Change",
    chosen: "Thursday, January 14 · 10:30 AM · 30 minutes",
    details: "Tell me about your professional goal",
    name: "Full name",
    email: "Email",
    phone: "Phone number",
    phoneHelp: "We will use it to remind you of this appointment.",
    wa: "Send me a reminder on WhatsApp the day before.",
    goal: "What would you like to work on? (optional)",
    confirm: "Confirm appointment",
    sending: "Booking your call…",
    emailErr: "Enter an email address like name@company.com.",
    nameErr: "Enter your name.",
    summary: "There are 2 problems with your details.",
    waTitle: "Book on WhatsApp",
    waBody:
      "Pick a day and time without leaving WhatsApp. It takes under a minute and the video call link arrives right in the chat.",
    waBtn: "Book on WhatsApp",
    coverTitle: "What we’ll talk about",
    coverBody:
      "Your role and the professional situation that matters most to you right now: a meeting, a presentation, an interview or a negotiation.",
    afterTitle: "After the call",
    afterBody:
      "You’ll know whether private coaching is the right fit. If it is, we agree on where to start. If it isn’t, I’ll tell you.",
    cancel: [
      "Need to cancel or reschedule? Please give at least 24 hours’ notice. See our ",
      "Cancellation Policy",
      ".",
    ],
    statesH: "Every state of the journey",
    statesLead:
      "The screens a visitor can reach, including the ones where something goes wrong. Each keeps the visitor’s details and offers one clear way forward.",
    s: {
      loading: ["Loading times", "Checking the calendar…"],
      none: [
        "No openings that day",
        "No openings that day.",
        "Choose another date, or see the next available day.",
        "Next available day",
      ],
      invalid: "Details with errors",
      submitting: "Submitting",
      takenT: [
        "Time just taken",
        "Someone just took that time.",
        "Here are the times still open that day.",
      ],
      fail: [
        "Request failed",
        "We couldn’t confirm your booking.",
        "Your details are still here. Check your email first: if a confirmation arrived, you’re booked. If not, try again, or book on WhatsApp.",
        "Try again",
      ],
      limit: [
        "Too many attempts",
        "Please wait a few minutes before trying again.",
        "Nothing was booked. You can also book on WhatsApp right now.",
      ],
      ok: [
        "Booked",
        "You’re booked.",
        "Thursday, January 14 at 10:30 AM. A confirmation with the Google Meet link is on its way to your inbox.",
        "Add to my calendar",
        "What happens next",
        [
          "You get a confirmation email now.",
          "The day before, I send a short reminder.",
          "At 10:30 AM, open the Google Meet link.",
        ],
      ],
    },
  },
  es: {
    lang: "es-MX",
    file: "booking-es.html",
    other: ["English", "booking-en.html", "EN"],
    ribbon:
      "Vista previa para aprobación. No es la página de reservas en producción. El calendario es una imagen de cada estado; el sistema de reservas no cambia.",
    nav: ["Coaching", "Para empresas", "Sobre Robert", "Cursos gratis", "Blog"],
    call: "Agenda tu llamada sin costo",
    sub: "New York English",
    h1: "Agenda tu llamada de 30 minutos sin costo",
    lead: "Platicamos sobre tu puesto, tus metas y las situaciones donde hoy más necesitas el inglés. Al final, sabrás si el coaching es para ti. Sin costo y sin compromiso.",
    facts: ["30 minutos", "Videollamada por Google Meet", "Uno a uno, conmigo"],
    steps: ["Fecha y hora", "Detalles", "Reservado"],
    pick: "Selecciona una fecha y hora",
    month: "Enero de 2027",
    dows: ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"],
    day: "Jueves 14 de enero",
    tz: "Horarios en tu hora local (Guadalajara)",
    taken: "Ocupado",
    ampm: ["a. m.", "p. m."],
    parts: ["Mañana", "Tarde"],
    foot: ["Privacidad", "Términos", "Contacto", "Política de cancelación"],
    next: "Siguiente",
    back: "Atrás",
    change: "Cambiar",
    chosen: "Jueves 14 de enero · 10:30 a. m. · 30 minutos",
    details: "Cuéntame sobre tu objetivo profesional",
    name: "Nombre completo",
    email: "Correo electrónico",
    phone: "Número de teléfono",
    phoneHelp: "Lo usaremos para recordarte esta cita.",
    wa: "Envíame un recordatorio por WhatsApp un día antes.",
    goal: "¿En qué te gustaría trabajar? (opcional)",
    confirm: "Confirmar cita",
    sending: "Agendando tu llamada…",
    emailErr: "Escribe un correo como nombre@empresa.com.",
    nameErr: "Escribe tu nombre.",
    summary: "Hay 2 problemas con tus datos.",
    waTitle: "Agenda por WhatsApp",
    waBody:
      "Elige día y hora sin salir de WhatsApp. Toma menos de un minuto y recibes el enlace de la videollamada ahí mismo.",
    waBtn: "Agendar por WhatsApp",
    coverTitle: "De qué vamos a hablar",
    coverBody:
      "Tu puesto y la situación profesional que más te importa ahora: una junta, una presentación, una entrevista o una negociación.",
    afterTitle: "Después de la llamada",
    afterBody:
      "Sabrás si el coaching privado es para ti. Si lo es, acordamos por dónde empezar. Si no lo es, te lo digo.",
    cancel: [
      "¿Necesitas cancelar o reprogramar? Avísame con al menos 24 horas de anticipación. Consulta la ",
      "Política de cancelación",
      ".",
    ],
    statesH: "Todos los estados del recorrido",
    statesLead:
      "Las pantallas a las que puede llegar un visitante, incluidas las de error. Todas conservan sus datos y ofrecen un solo camino claro para seguir.",
    s: {
      loading: ["Cargando horarios", "Consultando el calendario…"],
      none: [
        "Sin horarios ese día",
        "No hay horarios ese día.",
        "Elige otra fecha o ve al siguiente día disponible.",
        "Siguiente día disponible",
      ],
      invalid: "Datos con errores",
      submitting: "Enviando",
      takenT: [
        "Horario recién ocupado",
        "Alguien acaba de tomar ese horario.",
        "Estos son los horarios que siguen disponibles ese día.",
      ],
      fail: [
        "Falló la solicitud",
        "No pudimos confirmar tu reserva.",
        "Tus datos siguen aquí. Revisa primero tu correo: si te llegó la confirmación, tu llamada quedó agendada. Si no, inténtalo de nuevo o agenda por WhatsApp.",
        "Intentar de nuevo",
      ],
      limit: [
        "Demasiados intentos",
        "Espera unos minutos antes de intentarlo de nuevo.",
        "No se agendó nada. También puedes agendar por WhatsApp ahora mismo.",
      ],
      ok: [
        "Reservado",
        "Tu llamada quedó agendada.",
        "Jueves 14 de enero a las 10:30 a. m. Te llegará un correo de confirmación con el enlace de Google Meet.",
        "Agregar a mi calendario",
        "Qué sigue",
        [
          "Recibes un correo de confirmación ahora.",
          "Un día antes te mando un recordatorio breve.",
          "A las 10:30 a. m., abre el enlace de Google Meet.",
        ],
      ],
    },
  },
};

const arrow = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const ic = {
  ok: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>`,
  warn: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 19h18L12 4Z"/><path d="M12 10v4M12 16.5h.01"/></svg>`,
  err: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  video: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/></svg>`,
  user: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 14.500-4 16 0"/></svg>`,
};

const stepper = (t, at) =>
  `<ol class="bk2-steps">${t.steps.map((s, i) => `<li${i < at ? ' data-state="done"' : i === at ? ' aria-current="step"' : ""}><span>${i < at ? "✓" : i + 1}</span><em>${s}</em></li>`).join("")}</ol>`;

const calendar = (t, sel = 14) => {
  const cells = Array.from({ length: 4 }, () => `<span></span>`);
  for (let d = 1; d <= 31; d++) {
    const dow = (4 + d - 1) % 7;
    const off = dow >= 5 || d < 6;
    cells.push(
      `<button type="button"${off ? " disabled" : ""}${d === sel ? ' aria-pressed="true"' : ""}>${d}</button>`,
    );
  }
  return `<div class="bk2-cal"><div class="bk2-cal__head"><button type="button" aria-label="${t.back}" disabled>‹</button><p>${t.month}</p><button type="button" aria-label="${t.next}">›</button></div><div class="bk2-cal__grid">${t.dows.map((d) => `<b>${d}</b>`).join("")}${cells.join("")}</div></div>`;
};
const slots = (t, sel = 3, gone = [1]) => {
  const btn = (s, i) =>
    gone.includes(i)
      ? `<button type="button" disabled>${s} ${t.ampm[i < 5 ? 0 : 1]}<small>${t.taken}</small></button>`
      : `<button type="button"${i === sel ? ' aria-pressed="true"' : ""}>${s} ${t.ampm[i < 5 ? 0 : 1]}</button>`;
  const times = ["9:00", "9:30", "10:00", "10:30", "11:00", "4:00", "4:30"];
  return `<div class="bk2-slots"><p class="bk2-slots__title">${t.day}</p><p class="pv-part">${t.parts[0]}</p><div class="bk2-slots__grid">${times
    .slice(0, 5)
    .map(btn)
    .join("")}</div><p class="pv-part">${t.parts[1]}</p><div class="bk2-slots__grid">${times
    .slice(5)
    .map((s, i) => btn(s, i + 5))
    .join("")}</div><p class="bk2-slots__tz">${t.tz}</p></div>`;
};

const chosen = (t) =>
  `<p class="pv-chosen">${ic.clock}<span>${t.chosen}</span><a href="#">${t.change}</a></p>`;

const form = (t, mode, id) => {
  const bad = mode === "invalid";
  const busy = mode === "submitting";
  const dis = busy ? " disabled" : "";
  return `<form class="bk2-form" novalidate onsubmit="return false">
  ${bad ? `<div class="bk2-error-summary" role="alert">${ic.err}<p>${t.summary}</p></div>` : ""}
  <div class="bk2-field${bad ? " bk2-field--error" : ""}"><label for="n${id}">${t.name}</label><input id="n${id}" type="text" autocomplete="name" value="${bad ? "" : "Ana Torres"}"${bad ? ` aria-invalid="true" aria-describedby="ne${id}"` : ""}${dis} />${bad ? `<p class="bk2-field__msg" id="ne${id}">${ic.err}${t.nameErr}</p>` : ""}</div>
  <div class="bk2-field${bad ? " bk2-field--error" : ""}"><label for="e${id}">${t.email}</label><input id="e${id}" type="email" autocomplete="email" value="${bad ? "ana@empresa" : "ana@empresa.com"}"${bad ? ` aria-invalid="true" aria-describedby="ee${id}"` : ""}${dis} />${bad ? `<p class="bk2-field__msg" id="ee${id}">${ic.err}${t.emailErr}</p>` : ""}</div>
  <div class="bk2-field"><label for="p${id}">${t.phone}</label><input id="p${id}" type="tel" autocomplete="tel" value="33 5555 0142" aria-describedby="ph${id}"${dis} /><p class="bk2-field__help" id="ph${id}">${t.phoneHelp}</p></div>
  <label class="bk2-check"><input type="checkbox" checked${dis} /><span>${t.wa}</span></label>
  <div class="bk2-field"><label for="g${id}">${t.goal}</label><textarea id="g${id}" rows="3"${dis}></textarea></div>
  <div class="pv-actions"><button class="bk2-btn bk2-btn--secondary" type="button"${dis}>${t.back}</button>${busy ? `<button class="bk2-btn bk2-btn--primary" type="button" aria-busy="true" disabled><span class="bk2-spin" aria-hidden="true"></span>${t.sending}</button>` : `<button class="bk2-btn bk2-btn--primary" type="submit">${t.confirm} ${arrow}</button>`}</div>
</form>`;
};

const wa = (t) =>
  `<div class="pv-card pv-wa"><h2 class="bk2-h4">${t.waTitle}</h2><p>${t.waBody}</p><a class="bk2-btn bk2-btn--secondary" href="#">${t.waBtn}</a></div>`;

const panel = (label, body) =>
  `<div class="pv-panel"><p class="pv-panel__label">${label}</p><div class="pv-panel__body">${body}</div></div>`;

const page = (t) => `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex" /><title>${t.h1} · preview</title><style>${css}</style></head>
<body><div class="bk2 pv">
<p class="pv-ribbon">${t.ribbon} <a href="${t.other[1]}">${t.other[0]}</a></p>
<div class="bk2-site-head pv-head"><div class="bk2-site-head__in">
  <img src="../homepage/logo-capture.png" alt="New York English" />
  <nav aria-label="Primary">${t.nav.map((n) => `<a href="#">${n}</a>`).join("")}</nav>
  <div class="bk2-site-head__right"><a class="bk2-lang" href="${t.other[1]}" aria-label="${t.other[0]}"><span class="pv-wide">${t.other[0]}</span><span class="pv-narrow">${t.other[2]}</span></a><button class="bk2-menu-btn pv-narrow" type="button" aria-expanded="false" aria-label="Menu"><span></span><span></span><span></span></button></div>
</div></div>

<main class="pv-book"><div class="pv-wrap pv-book__grid">
  <div class="pv-intro">
    <div class="pv-who"><img src="${IMG}/about/me-blue-shirt.jpg" alt="Robert Cushman" width="56" height="56" /><p><b>Robert Cushman</b>${t.sub}</p></div>
    <h1 class="bk2-h2">${t.h1}</h1>
    <p class="bk2-lead">${t.lead}</p>
    <ul class="pv-facts"><li>${ic.clock}${t.facts[0]}</li><li>${ic.video}${t.facts[1]}</li><li>${ic.user}${t.facts[2]}</li></ul>
    ${t.lang === "en" ? "" : wa(t)}
  </div>
  <section class="pv-card pv-sched" aria-label="${t.pick}">
    ${stepper(t, 0)}
    <h2 class="bk2-h4">${t.pick}</h2>
    <div class="pv-sched__grid">${calendar(t)}${slots(t)}</div>
    <div class="pv-actions pv-actions--end"><button class="bk2-btn bk2-btn--primary" type="button">${t.next} ${arrow}</button></div>
    <p class="pv-cancel">${t.cancel[0]}<a href="#">${t.cancel[1]}</a>${t.cancel[2]}</p>
  </section>
  <aside class="pv-side">
    ${t.lang === "en" ? wa(t) : ""}
    <div class="pv-card"><h2 class="bk2-h4">${t.coverTitle}</h2><p>${t.coverBody}</p></div>
    <div class="pv-card"><h2 class="bk2-h4">${t.afterTitle}</h2><p>${t.afterBody}</p></div>
  </aside>
</div></main>

<section class="pv-states"><div class="pv-wrap">
  <h2 class="bk2-h3">${t.statesH}</h2><p class="bk2-lead">${t.statesLead}</p>
  <div class="pv-states__grid">
    ${panel(`2 · ${t.steps[1]}`, stepper(t, 1) + chosen(t) + `<h3 class="bk2-h4 pv-formh">${t.details}</h3>` + form(t, "ok", "a" + t.lang))}
    ${panel(t.s.invalid, stepper(t, 1) + chosen(t) + form(t, "invalid", "b" + t.lang))}
    ${panel(t.s.submitting, stepper(t, 1) + chosen(t) + form(t, "submitting", "c" + t.lang))}
    ${panel(`3 · ${t.s.ok[0]}`, stepper(t, 3) + `<div class="bk2-confirm">${ic.ok}<p class="bk2-h3">${t.s.ok[1]}</p><p>${t.s.ok[2]}</p><a class="bk2-btn bk2-btn--secondary" href="#">${t.s.ok[3]}</a></div><h3 class="bk2-h4 pv-gap">${t.s.ok[4]}</h3><ul class="pv-next">${t.s.ok[5].map((x) => `<li>${x}</li>`).join("")}</ul>`)}
    ${panel(t.s.loading[0], stepper(t, 0) + `<div class="bk2-skel" role="status"><span class="bk2-spin" aria-hidden="true"></span>${t.s.loading[1]}</div>`)}
    ${panel(t.s.none[0], stepper(t, 0) + `<div class="bk2-empty"><p class="bk2-h4">${t.s.none[1]}</p><p>${t.s.none[2]}</p><button class="bk2-btn bk2-btn--secondary" type="button">${t.s.none[3]}</button></div>`)}
    ${panel(t.s.takenT[0], stepper(t, 0) + `<div class="bk2-callout" data-tone="warning">${ic.warn}<div><strong>${t.s.takenT[1]}</strong> ${t.s.takenT[2]}</div></div>` + slots(t, -1, [1, 3]))}
    ${panel(t.s.fail[0], stepper(t, 1) + `<div class="bk2-callout" data-tone="error" role="alert">${ic.err}<div><strong>${t.s.fail[1]}</strong> ${t.s.fail[2]}<p class="pv-actions"><button class="bk2-btn bk2-btn--primary bk2-btn--small" type="button">${t.s.fail[3]}</button><a class="bk2-go" href="#">${t.waBtn}</a></p></div></div>`)}
    ${panel(t.s.limit[0], stepper(t, 1) + `<div class="bk2-callout" data-tone="warning" role="alert">${ic.warn}<div><strong>${t.s.limit[1]}</strong> ${t.s.limit[2]}<p class="pv-actions"><a class="bk2-go" href="#">${t.waBtn}</a></p></div></div>`)}
  </div>
</div></section>
<footer class="pv-minfoot"><div class="pv-wrap"><p>© 2027 New York English Teacher</p><nav aria-label="${t.foot[3]}">${t.foot.map((x) => `<a href="#">${x}</a>`).join("")}</nav></div></footer>
</div></body></html>`;

fs.mkdirSync(path.join(root, "docs/branding/previews"), { recursive: true });
for (const k of ["en", "es"])
  fs.writeFileSync(path.join(root, "docs/branding/previews", T[k].file), page(T[k]));
console.log("booking previews written");
