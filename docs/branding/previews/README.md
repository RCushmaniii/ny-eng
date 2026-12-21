# Commercial page previews

**Status: for review, 2026-12-21.** Nothing here ships. The live site and the live booking system
are unchanged. Order and scope are in [`../TEMPLATE-PREVIEW-MATRIX.md`](../TEMPLATE-PREVIEW-MATRIX.md).

## What to open

Each preview is one HTML file per language. Screenshots are in `screens/`: `NAME-1440-full.jpg`
(desktop) and `NAME-390-full.jpg` (phone). Captures of the live pages for comparison start with
`live-`.

1. Booking sequence: `booking-en.html`, `booking-es.html`
2. Private coaching page: `coaching-en.html`, `coaching-es.html`
3. Corporate program page: `corporate-en.html`, `corporate-es.html`
4. Contact: `contact-en.html`, `contact-es.html`

To rebuild them, from the repository root: `node docs/branding/tools/build-booking.mjs` (and
`build-coaching.mjs`, `build-corporate.mjs`, `build-contact.mjs`).

## The rule these previews follow

The design changes; the words do not. Every heading, paragraph, price, table cell, testimonial and
question is the live page's own. Three kinds of exception, each listed below: the free first call
has one name everywhere; states the live site has no words for needed new words; and sentences
that should be rewritten are flagged for Robert rather than changed.

## Verification

Automated check on all eleven review pages, at 320, 360, 390, 768, 1024 and 1440 pixels:

- booking-en, booking-es: pass, 60 controls each
- coaching-en, coaching-es: pass, 24 and 25 controls
- corporate-en, corporate-es: pass, 41 controls each
- contact-en, contact-es: pass, 43 controls each
- component gallery: pass, 180 controls
- homepage concept, both languages: pass, 28 controls each

A pass means: no horizontal scrolling at any of the six widths; exactly one main heading and no
skipped heading level; every image has a text alternative; every link and button has a name; every
field has a label; no duplicate ids; every error message is tied to its field; the Tab key reaches
every enabled control; every control shows a focus style.

The check found and fixed real faults on the way: the homepage concept, the booking calendar and
the gallery each scrolled sideways on a 320-pixel phone.

Not verified by anything here: a screen reader, real phones, colour contrast by measurement on
these pages (the kit's colour pairs were measured in the gallery), the widths between 390 and 768,
and how a customer reacts.

## Wording changed in every preview

Every name for the free first call ("strategy session", "discovery call", "free consultation",
"intro call", and their Spanish equivalents) became "free 30-minute call" / "llamada de 30 minutos
sin costo". Buttons read "Book your free 30-minute call" / "Agenda tu llamada sin costo".

Headings are in sentence case. The live pages mix Title Case and sentence case.

## New wording, for Robert's approval

The live site shows no written message for most failure states, so these are new.

**Booking**

- Headline and intro: "Book your free 30-minute call" with a short description of the call,
  replacing "Book Your Free Strategy Session" and the sentence about English "costing you
  opportunities".
- No openings: "No openings that day. Choose another date, or see the next available day."
- Time just taken: "Someone just took that time. Here are the times still open that day."
- Request failed: "That didn't go through. Your details are still here. Nothing was booked. Try
  again, or book on WhatsApp instead."
- Too many attempts: "Please wait a few minutes before trying again. Nothing was booked. You can
  also book on WhatsApp right now."
- Booked: "You're booked." with the date, and a three-line "What happens next".
- Field errors: "Enter your name." and "Enter an email address like name@company.com."
- Spanish versions of each are in `booking-es.html`.

**Contact and corporate guide form**

- Error summaries ("There are 4 problems with your message."), "Your message is still here.",
  "Your details are still here.", "Try again", and per-field errors on the guide form.

## Live sentences flagged, not changed

These are on the live site today. The previews keep them so the design can be judged on its own;
each needs Robert's decision before its page is migrated.

**Coaching page**

- "Your English isn't keeping up" / "Tu inglés no está a la altura", and "Your global stakeholders
  hear your accent": these talk down to the reader, against the agreed warm tone. Suggested:
  "Your strategy is strong. Your English should match it."
- "Most executives notice measurable improvement within 3-5 sessions": no source. Suggested: "Many
  clients notice a difference within the first sessions."
- The quiz takes "60 seconds" in English and "90 segundos" in Spanish.
- The questions section says "we" and offers "group coaching for C-suite teams"; the rest of the
  page is "I" and one-on-one.
- Spanish that reads as translated: "Ya lideras. Ahora suena así" (suggested "Ya eres líder. Que se
  note en inglés."), "aterrizan diferente", "Es un ajuste diferente", "almuerzo" (Mexico: "comida"),
  "guión" (now spelled "guion"), "rapport", "stakeholders".
- The Spanish page shows the English label "Client Success Story"; it is hard-coded in the shared
  component.

**Corporate page**

- "for over a decade" / "más de una década" is a career-year count, which the claims policy rules
  out. Suggested: remove the phrase.
- The closing band speaks of Robert as "he"; the rest of the page says "I".
- "identify the specific gaps" is the diagnostic framing the homepage dropped.
- Spanish calques: "debriefar", "típicamente ven ganancias", "sprint", "reporteo"; "plan de ruta"
  in one place and "hoja de ruta" in another.
- Spanish answers 1 and 6 in the questions section say something different from the English.
- A client's title differs between the English and Spanish testimonial data, and one name reads
  "Alberto Escobar USA", which looks like a data-entry error.

**Contact page**

- Spanish lead "Si tu inglés pudiera hablar… ¿sería merecedor de un ascenso?" talks down.
  Suggested: "Tengas una pregunta o quieras empezar, te respondo en 24 horas."

## Design decisions to confirm

- **Photographs.** The coaching and corporate heroes use Robert's portrait instead of the live
  pages' background images, which could not be confirmed as real photographs of his work.
- **Star ratings** on the corporate testimonials are left out.
- **The booking preview has no footer**, as on a focused booking page; the live page has the full
  footer. Either is easy.
- **Footer year** reads 2027 on the assumption the release lands in January.
