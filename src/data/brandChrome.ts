/**
 * Header and footer copy for the pages on Brand Kit 2.1 (src/layouts/BrandLayout.astro).
 * The free first call has one name per language: change it here, not on a page.
 */
export const bookingCta = {
  en: { href: "/en/book/", long: "Book your free 30-minute call", short: "Book a free call" },
  es: {
    href: "/es/reservar/",
    long: "Agenda tu llamada sin costo",
    short: "Agenda tu llamada sin costo",
  },
} as const;

export const brandNav = {
  en: [
    { name: "Coaching", href: "/en/services/" },
    { name: "For companies", href: "/en/services/corporate-package/" },
    { name: "About Robert", href: "/en/about/" },
    { name: "Free courses", href: "/en/courses/" },
    { name: "Blog", href: "/en/blog/" },
  ],
  es: [
    { name: "Coaching", href: "/es/servicios/" },
    { name: "Para empresas", href: "/es/servicios/paquete-corporativo/" },
    { name: "Sobre Robert", href: "/es/about/" },
    { name: "Cursos gratis", href: "/es/cursos/" },
    { name: "Blog", href: "/es/blog/" },
  ],
} as const;

export const brandUi = {
  en: {
    home: "New York English, home",
    primary: "Primary",
    menu: "Menu",
    language: "Español",
    languageShort: "ES",
    skip: "Skip to content",
    testimonials: { name: "Client Stories", href: "/en/testimonials/" },
    legal: "Legal",
  },
  es: {
    home: "New York English, inicio",
    primary: "Principal",
    menu: "Menú",
    language: "English",
    languageShort: "EN",
    skip: "Saltar al contenido",
    testimonials: { name: "Historias de Clientes", href: "/es/testimonios/" },
    legal: "Legal",
  },
} as const;
