// Builds the contact-page preview (EN + es-MX) as standalone pages.
// Usage (from the repository root): node docs/branding/tools/build-contact.mjs
// Output: docs/branding/previews/contact-en.html and contact-es.html.
// Review artefacts: nothing imports them, nothing ships. The live contact form is untouched.
//
// Order follows the live page (src/pages/{en,es}/contact.astro): the heading, then contact
// information beside the form (src/components/sections/ContactInfo.astro and
// src/components/forms/Contact.astro), then the closing band every page gets from
// src/data/footer/{en,es}.ts. Field labels, hints and validation messages are the live form's own.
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
  read("docs/branding/previews/preview-contact.css");

const T = {
  en: {
    lang: "en",
    file: "contact-en.html",
    other: ["Español", "contact-es.html", "ES"],
    ribbon:
      "Preview for approval. Not the live contact page. Labels and messages are the live form’s own; the form states at the end are pictures and nothing is sent.",
    nav: ["Coaching", "For companies", "About Robert", "Free courses", "Blog"],
    footNav: ["Coaching", "For companies", "Free courses", "Blog", "Privacy"],
    call: "Book a free call",
    bookLong: "Book your free 30-minute call",
    menu: "Menu",
    sub: "New York English",
    h1: "Let's Talk About Your English Goals",
    lead: "Whether you have a question or you're ready to start — I respond within 24 hours.",
    infoH: "Contact Information",
    infoP: "Reach me via this form or WhatsApp.",
    wa: "WhatsApp Me",
    tz: "Time Zone: Guadalajara, Mexico (UTC–6)",
    formLabel: "Contact form",
    name: "Name",
    email: "Email",
    phone: "Phone",
    phoneHelp: "Optional, include country code for WhatsApp",
    message: "Message",
    messageHelp: "Tell me about your communication goals and needs",
    terms: ["I agree to the ", "Terms of Use", " and ", "Privacy Policy", ""],
    submit: "Submit",
    submitting: "Submitting...",
    sendingMsg: "Sending your message...",
    errName: "Please enter a valid name (minimum 2 characters)",
    errEmail: "Please enter a valid email address",
    errMessage: "Please enter a message (minimum 10 characters)",
    errTerms: "Please agree to the terms of use and privacy policy",
    errNet: "Submission failed due to a network error. Please check connection.",
    sentH: "Thank You!",
    sentP: "I've received your message and will be in touch soon.",
    // New text: the live form has no summary, no "still here" line and no retry label.
    summary: "There are 4 problems with your message.",
    kept: "Your message is still here.",
    retry: "Try again",
    sampleMsg:
      "I present to our leadership team in the United States in March and I would like help preparing for it.",
    shortMsg: "Hello",
    finalH: "You already lead. Now sound like it — in English.",
    finalP:
      "Book a free 30-minute call. I'll identify the specific gaps between your current English and the executive presence your role demands.",
    foot: "© 2027 New York English Teacher · Guadalajara",
    statesH: "Every state of the form",
    statesLead:
      "What a visitor sees when something is missing, while the message is sent, when it works and when it fails. The form keeps what was typed and offers one way forward.",
    s: ["Fields with errors", "Sending", "Sent", "Request failed"],
  },
  es: {
    lang: "es-MX",
    file: "contact-es.html",
    other: ["English", "contact-en.html", "EN"],
    ribbon:
      "Vista previa para aprobación. No es la página de contacto en producción. Las etiquetas y los mensajes son los del formulario actual; los estados al final son imágenes y no se envía nada.",
    nav: ["Coaching", "Para empresas", "Sobre Robert", "Cursos gratis", "Blog"],
    footNav: ["Coaching", "Para empresas", "Cursos gratis", "Blog", "Privacidad"],
    call: "Agenda tu llamada sin costo",
    bookLong: "Agenda tu llamada sin costo",
    menu: "Menú",
    sub: "New York English",
    h1: "Contáctame",
    lead: "Si tu inglés pudiera hablar… ¿sería merecedor de un ascenso?",
    infoH: "Información de contacto",
    infoP: "Contáctame mediante este formulario o por WhatsApp.",
    wa: "Contáctame por WhatsApp",
    tz: "Zona horaria: Guadalajara, México (UTC–6)",
    formLabel: "Formulario de contacto",
    name: "Nombre",
    email: "Correo electrónico",
    phone: "Teléfono",
    phoneHelp: "Opcional, incluye código de país para WhatsApp",
    message: "Mensaje",
    messageHelp: "Cuéntame sobre tus objetivos y necesidades de comunicación",
    terms: ["Acepto los ", "Términos de Uso", " y la ", "Política de Privacidad", ""],
    submit: "Enviar",
    submitting: "Enviando...",
    sendingMsg: "Enviando tu mensaje...",
    errName: "Ingresa un nombre válido (mínimo 2 caracteres)",
    errEmail: "Ingresa una dirección de correo válida",
    errMessage: "Ingresa un mensaje (mínimo 10 caracteres)",
    errTerms: "Acepta los términos de uso y la política de privacidad",
    errNet: "Error de red al enviar. Verifica tu conexión.",
    sentH: "¡Gracias!",
    sentP: "He recibido tu mensaje y me pondré en contacto pronto.",
    // Texto nuevo: el formulario actual no tiene resumen, ni aviso de datos conservados, ni botón de reintento.
    summary: "Hay 4 problemas con tu mensaje.",
    kept: "Tu mensaje sigue aquí.",
    retry: "Intentar de nuevo",
    sampleMsg:
      "En marzo presento ante el equipo directivo en Estados Unidos y me gustaría preparar esa presentación contigo.",
    shortMsg: "Hola",
    finalH: "Ya lideras. Ahora suena así — en inglés.",
    finalP:
      "Agenda una llamada de 30 minutos sin costo. Identificaré las brechas específicas entre tu inglés actual y la presencia ejecutiva que tu rol exige.",
    foot: "© 2027 New York English Teacher · Guadalajara",
    statesH: "Todos los estados del formulario",
    statesLead:
      "Lo que ve un visitante cuando falta algo, mientras se envía el mensaje, cuando funciona y cuando falla. El formulario conserva lo escrito y ofrece un solo camino para seguir.",
    s: ["Campos con errores", "Enviando", "Enviado", "Falló la solicitud"],
  },
};

const arrow = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const ic = {
  ok: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>`,
  err: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5 5.3 15A7.5 7.5 0 1 1 8.6 18.4L4 19.5Z"/></svg>`,
};

// mode: blank (as on the page), invalid, sending, failed. The sent state replaces the form.
const form = (t, mode, id) => {
  const bad = mode === "invalid";
  const busy = mode === "sending";
  const filled = busy || mode === "failed";
  const dis = busy ? " disabled" : "";
  const err = (key, msg) =>
    bad ? `<p class="bk2-field__msg" id="${key}e${id}">${ic.err}${msg}</p>` : "";
  const inv = (key, extra = "") =>
    bad
      ? ` aria-invalid="true" aria-describedby="${key}e${id}${extra}"`
      : extra
        ? ` aria-describedby="${extra.trim()}"`
        : "";
  const cls = bad ? " bk2-field--error" : "";
  return `<form class="bk2-form pvt-form" novalidate onsubmit="return false" aria-label="${t.formLabel}">
  ${bad ? `<div class="bk2-error-summary" role="alert">${ic.err}<p>${t.summary}</p></div>` : ""}
  ${mode === "failed" ? `<div class="bk2-callout" data-tone="error" role="alert">${ic.err}<div><strong>${t.errNet}</strong> ${t.kept}</div></div>` : ""}
  <div class="pvt-two">
    <div class="bk2-field${cls}"><label for="name${id}">${t.name}</label><input id="name${id}" name="name" type="text" autocomplete="name" required value="${filled ? "Ana Torres" : ""}"${inv("name")}${dis} />${err("name", t.errName)}</div>
    <div class="bk2-field${cls}"><label for="email${id}">${t.email}</label><input id="email${id}" name="email" type="email" autocomplete="email" required value="${bad ? "ana@empresa" : filled ? "ana@empresa.com" : ""}"${inv("email")}${dis} />${err("email", t.errEmail)}</div>
  </div>
  <div class="bk2-field"><label for="phone${id}">${t.phone}</label><input id="phone${id}" name="phone" type="tel" autocomplete="tel" value="${filled || bad ? "+52 33 5555 0142" : ""}" aria-describedby="phoneh${id}"${dis} /><p class="bk2-field__help" id="phoneh${id}">${t.phoneHelp}</p></div>
  <div class="bk2-field${cls}"><label for="message${id}">${t.message}</label><textarea id="message${id}" name="message" rows="5" required${inv("message", ` messageh${id}`)}${dis}>${bad ? t.shortMsg : filled ? t.sampleMsg : ""}</textarea>${bad ? err("message", t.errMessage) : ""}<p class="bk2-field__help" id="messageh${id}">${t.messageHelp}</p></div>
  <div class="pvt-terms"><label class="bk2-check"><input type="checkbox" name="terms" required${filled ? " checked" : ""}${inv("terms")}${dis} /><span>${t.terms[0]}<a href="#">${t.terms[1]}</a>${t.terms[2]}<a href="#">${t.terms[3]}</a>${t.terms[4]}</span></label>${err("terms", t.errTerms)}</div>
  <div class="pv-actions">${busy ? `<button class="bk2-btn bk2-btn--primary" type="button" aria-busy="true" disabled><span class="bk2-spin" aria-hidden="true"></span>${t.submitting}</button><p class="pvt-status" role="status">${t.sendingMsg}</p>` : `<button class="bk2-btn bk2-btn--primary" type="submit">${mode === "failed" ? t.retry : t.submit} ${arrow}</button>`}</div>
</form>`;
};

const panel = (label, body) =>
  `<div class="pv-panel"><p class="pv-panel__label">${label}</p><div class="pv-panel__body">${body}</div></div>`;

const page = (t) => `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="robots" content="noindex" /><title>${t.h1} · preview</title><style>${css}</style></head>
<body><div class="bk2 pv">
<p class="pv-ribbon">${t.ribbon} <a href="${t.other[1]}">${t.other[0]}</a></p>
<header class="bk2-site-head pv-head"><div class="bk2-site-head__in">
  <img src="../homepage/logo-capture.png" alt="New York English" />
  <nav aria-label="Primary">${t.nav.map((n) => `<a href="#">${n}</a>`).join("")}</nav>
  <div class="bk2-site-head__right"><a class="bk2-lang" href="${t.other[1]}" aria-label="${t.other[0]}"><span class="pv-wide">${t.other[0]}</span><span class="pv-narrow">${t.other[2]}</span></a><a class="bk2-btn bk2-btn--primary bk2-btn--small" href="#">${t.call}</a><button class="bk2-menu-btn pv-narrow" type="button" aria-expanded="false" aria-label="${t.menu}"><span></span><span></span><span></span></button></div>
</div></header>

<main>
<section class="pvt-main"><div class="pv-wrap pvt-grid">
  <div class="pvt-intro">
    <div class="pv-who"><img src="${IMG}/about/me-blue-shirt.jpg" alt="Robert Cushman" width="56" height="56" /><p><b>Robert Cushman</b>${t.sub}</p></div>
    <h1 class="bk2-h1 pvt-h1">${t.h1}</h1>
    <p class="bk2-lead">${t.lead}</p>
    <div class="pvt-info">
      <h2 class="bk2-h3">${t.infoH}</h2>
      <p>${t.infoP}</p>
      <a class="bk2-btn bk2-btn--secondary" href="#">${ic.chat}${t.wa}</a>
      <ul class="pvt-ways"><li>${ic.pin}<span>${t.tz}</span></li><li>${ic.cal}<a href="#">${t.bookLong}</a></li></ul>
    </div>
  </div>
  <div class="pv-card pvt-formcard">${form(t, "blank", "a" + t.lang)}</div>
</div></section>

<section class="bk2-band bk2-band--inverse pvt-final"><div class="pv-wrap">
  <h2 class="bk2-h2">${t.finalH}</h2><p class="bk2-lead">${t.finalP}</p>
  <a class="bk2-btn bk2-btn--gold" href="#">${t.bookLong} ${arrow}</a>
</div></section>
</main>

<footer class="bk2-site-foot"><span class="bk2-site-foot__mark">New York English</span><nav aria-label="Footer">${t.footNav.map((n) => `<a href="#">${n}</a>`).join("")}</nav><a class="bk2-btn bk2-btn--gold bk2-btn--small" href="#">${t.call}</a><p>${t.foot}</p></footer>

<section class="pv-states pvt-states"><div class="pv-wrap">
  <h2 class="bk2-h3">${t.statesH}</h2><p class="bk2-lead">${t.statesLead}</p>
  <div class="pv-states__grid">
    ${panel(t.s[0], form(t, "invalid", "b" + t.lang))}
    ${panel(t.s[1], form(t, "sending", "c" + t.lang))}
    ${panel(t.s[2], `<div class="bk2-confirm" role="status">${ic.ok}<p class="bk2-h3">${t.sentH}</p><p>${t.sentP}</p></div>`)}
    ${panel(t.s[3], form(t, "failed", "d" + t.lang))}
  </div>
</div></section>
</div></body></html>`;

fs.mkdirSync(path.join(root, "docs/branding/previews"), { recursive: true });
for (const k of ["en", "es"])
  fs.writeFileSync(path.join(root, "docs/branding/previews", T[k].file), page(T[k]));
console.log("contact previews written");
