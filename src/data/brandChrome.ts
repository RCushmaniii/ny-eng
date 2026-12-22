/**
 * Header, menu and footer copy for the whole site (src/layouts/Base.astro).
 * The free first call has one name per language: change it here, not on a page.
 */
export const bookingCta = {
  en: { href: "/en/book/", long: "Book your free 30-minute call", short: "Book a free call" },
  es: {
    href: "/es/reservar/",
    long: "Agenda tu llamada sin costo",
    // The header button. Spanish menu labels are long and leave no room for "sin costo".
    short: "Agenda tu llamada",
  },
} as const;

export interface NavItem {
  name: string;
  href: string;
  /** Other addresses that belong to this section. The longest match in the menu is marked. */
  section?: readonly string[];
}
export interface NavGroup {
  name: string;
  items: readonly NavItem[];
}

/** Coaching and corporate work first, then proof, then everything free under one entry. */
export const brandNav: Record<"en" | "es", readonly (NavItem | NavGroup)[]> = {
  en: [
    { name: "Coaching", href: "/en/services/" },
    {
      name: "For companies",
      href: "/en/services/corporate-package/",
      section: [
        "/en/corporate-english-training-guadalajara/",
        "/en/for-hr-managers/",
        "/en/guide/corporate-english-training-audit/",
      ],
    },
    { name: "Client stories", href: "/en/testimonials/" },
    {
      name: "Free learning",
      items: [
        { name: "Courses", href: "/en/courses/", section: ["/en/course/"] },
        { name: "Level assessments", href: "/en/assessments/", section: ["/en/quiz/"] },
        { name: "Free resources", href: "/en/resources/" },
        { name: "Blog", href: "/en/blog/", section: ["/en/category/"] },
      ],
    },
    { name: "About Robert", href: "/en/about/" },
  ],
  es: [
    { name: "Coaching", href: "/es/servicios/" },
    {
      name: "Para empresas",
      href: "/es/servicios/paquete-corporativo/",
      section: [
        "/es/ingles-para-empresas-guadalajara/",
        "/es/para-rh/",
        "/es/guia/auditoria-ingles-corporativo/",
      ],
    },
    { name: "Experiencias de clientes", href: "/es/testimonios/" },
    {
      name: "Aprende gratis",
      items: [
        { name: "Cursos", href: "/es/cursos/", section: ["/es/curso/"] },
        { name: "Evalúa tu nivel", href: "/es/assessments/", section: ["/es/quiz/"] },
        { name: "Recursos gratis", href: "/es/recursos/" },
        { name: "Blog", href: "/es/blog/", section: ["/es/categoria/"] },
      ],
    },
    { name: "Sobre Robert", href: "/es/about/" },
  ],
};

/** The invitation above the footer on pages that do not write their own. */
export const closing = {
  en: {
    title: "Your experience deserves to be heard.",
    text: "Let’s talk about your professional goals and how I can help you communicate more confidently in English.",
  },
  es: {
    title: "Tu experiencia merece ser escuchada.",
    text: "Platiquemos sobre tus metas profesionales y cómo puedo ayudarte a comunicarte con mayor confianza en inglés.",
  },
} as const;

export const brandUi = {
  en: {
    home: "New York English, home",
    primary: "Primary",
    menu: "Menu",
    language: "Español",
    languageShort: "ES",
    skip: "Skip to content",
    testimonials: { name: "Client stories", href: "/en/testimonials/" },
    legal: "Legal",
    // Read by someone on an English page who asks for Spanish in the middle of a quiz.
    quizSwitch:
      "Switching to Spanish will restart your quiz and you'll lose your current progress.\n\nDo you want to continue?",
  },
  es: {
    home: "New York English, inicio",
    primary: "Principal",
    menu: "Menú",
    language: "English",
    languageShort: "EN",
    skip: "Saltar al contenido",
    testimonials: { name: "Experiencias de clientes", href: "/es/testimonios/" },
    legal: "Legal",
    quizSwitch:
      "Cambiar a inglés reiniciará tu quiz y perderás tu progreso actual.\n\n¿Deseas continuar?",
  },
} as const;
