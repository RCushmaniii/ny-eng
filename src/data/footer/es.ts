import type { ConnectItem } from "@components/Footer.astro";
import { routes } from "@utils/paths";
import { serviciosEs } from "@data/services";
import { footerCourseLinks } from "@data/courseLinks";
import { whatsappBookingHref } from "../whatsappBooking";

export const footerContentEs = (siteConfig: { companyName: string }) => {
  const currentYear = new Date().getFullYear();
  return {
    logoLink: routes.es.home,
    tagline: "Coaching privado de inglés para líderes que no se conforman con ser fluidos.",
    sections: {
      about: {
        // Service pages, linked from every page. See the note in en.ts.
        title: "Coaching",
        links: [
          { name: "Quién Soy", href: routes.es.about },
          ...serviciosEs.map((s) => ({ name: s.title, href: s.link })),
          {
            name: "Inglés para Empresas en Guadalajara",
            href: "/es/ingles-para-empresas-guadalajara/",
          },
        ],
      },
      courses: {
        title: "Cursos Gratuitos",
        links: footerCourseLinks("es"),
      },
      resources: {
        title: "Recursos",
        links: [
          {
            name: "Guías Ejecutivas",
            href: routes.es.recursos ?? "/es/recursos/",
          },
          { name: "Preguntas Frecuentes", href: "/es/faqs/" },
          { name: "Prueba mi Chat de Práctica con IA", href: "/es/chat/" },
          { name: "Blog", href: routes.es.blog },
          { name: "Evaluación de Referencia", href: "/es/assessments/" },
          // Not /es/quiz/: vercel.json 308s the hub to the IT-services landing.
          { name: "Quiz de Comunicación", href: "/es/quiz/it-services/" },
          { name: "Memes Ejecutivos", href: "/es/meme-portfolio/all/" },
          { name: "Mapa del Sitio", href: "/es/indice-del-sitio/" },
        ],
      },
      connect: {
        title: "Contacto",
        items: [
          {
            type: "link",
            name: "WhatsApp Directo",
            href: "https://wa.link/pk4f97",
            target: "_blank",
            rel: "noopener noreferrer",
          },
          { type: "link", name: "Agendar una Consulta", href: "/es/reservar/" },
          { type: "link", name: "Envíame un Email", href: routes.es.contact },
        ] as ConnectItem[],
      },
    },
    legalMenu: [
      { name: "Mapa del Sitio", href: "/es/indice-del-sitio/" },
      { name: "Política de Privacidad", href: routes.es.legal.privacy },
      { name: "Términos de Servicio", href: routes.es.legal.terms },
      { name: "Política de Cancelación", href: routes.es.legal.cancellation },
    ],
    copyrightText: `© ${currentYear} ${siteConfig.companyName}. Todos los derechos reservados.`,
    defaultFooterCta: {
      title: "Ya lideras. Ahora suena así — en inglés.",
      description:
        "Reserva una sesión estratégica privada. En 30 minutos, identificaré las brechas específicas entre tu inglés actual y la presencia ejecutiva que tu rol exige.",
      hideCta: false,
      // Spanish visitors book on WhatsApp (Robert, 2026-10-06): the Flow is
      // faster on a phone than the web calendar. English keeps /en/book/.
      button: {
        text: "Agendar por WhatsApp",
        link: whatsappBookingHref("es"),
        target: "_blank",
      },
    },
  };
};
