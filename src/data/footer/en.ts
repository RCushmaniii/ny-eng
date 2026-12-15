import type { ConnectItem } from "@components/Footer.astro";
import { routes } from "@utils/paths";
import { services } from "@data/services";
import { footerCourseLinks } from "@data/courseLinks";

export const footerContentEn = (siteConfig: { companyName: string }) => {
  const currentYear = new Date().getFullYear();
  return {
    logoLink: routes.en.home,
    tagline: "Private English coaching for leaders who won't settle for fluent.",
    sections: {
      about: {
        // Service pages, linked from every page: before 2026-12-15 the footer had three links to
        // /about/ and none to a service, and Google had never crawled two of the sales pages.
        title: "Coaching",
        links: [
          { name: "About Me", href: routes.en.about },
          ...services.map((s) => ({ name: s.title, href: s.link })),
          {
            name: "Corporate English Training in Guadalajara",
            href: "/en/corporate-english-training-guadalajara/",
          },
        ],
      },
      courses: {
        title: "Free Courses",
        links: footerCourseLinks("en"),
      },
      resources: {
        title: "Resources",
        links: [
          {
            name: "Executive Guides",
            href: routes.en.resources ?? "/en/resources/",
          },
          { name: "FAQs", href: "/en/faqs/" },
          { name: "Try my AI Practice Chat", href: "/en/chat/" },
          { name: "Blog", href: routes.en.blog },
          { name: "Benchmark Assessment", href: "/en/assessments/" },
          // Not /en/quiz/: vercel.json 308s the hub to the IT-services landing.
          { name: "Communication Quiz", href: "/en/quiz/it-services/" },
          { name: "Executive Memes", href: "/en/meme-portfolio/all/" },
          { name: "Site Map", href: "/en/site-index/" },
        ],
      },
      connect: {
        title: "Connect",
        items: [
          {
            type: "link",
            name: "WhatsApp Direct",
            href: "https://wa.link/pk4f97",
            target: "_blank",
            rel: "noopener noreferrer",
          },
          { type: "link", name: "Schedule a Consultation", href: "/en/book/" },
          { type: "link", name: "Email Me", href: routes.en.contact },
        ] as ConnectItem[],
      },
    },
    legalMenu: [
      { name: "Site Map", href: "/en/site-index/" },
      { name: "Privacy Policy", href: routes.en.legal.privacy },
      { name: "Terms of Service", href: routes.en.legal.terms },
      { name: "Cancellation Policy", href: routes.en.legal.cancellation },
    ],
    copyrightText: `© ${currentYear} ${siteConfig.companyName}. All rights reserved.`,
    // Default Footer CTA in English (can be overridden by page props passed to Layout)
    defaultFooterCta: {
      title: "You already lead. Now sound like it — in English.",
      description:
        "Book a private strategy session. In 30 minutes, I'll identify the specific gaps between your current English and the executive presence your role demands.",
      hideCta: false,
      button: {
        text: "Book My Strategy Session",
        link: "/en/book/",
      },
    },
  };
};
