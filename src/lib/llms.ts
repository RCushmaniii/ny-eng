/**
 * Builds /llms.txt and /llms-full.txt from the site's own data.
 *
 * The two files used to be written by hand in public/ and had drifted: they placed the
 * business in New York, linked a LinkedIn and an X page that do not exist and an Instagram
 * account owned by someone else, and knew nothing about the free courses. Every line below
 * comes from the same data the pages render, so it cannot disagree with them.
 */
import { getCollection, type CollectionEntry } from "astro:content";
import { siteConfig } from "@data/config.ts";
import { services } from "@data/services";
import { faqLists } from "@data/faqs";
import {
  briefingLinks,
  collocationsHub,
  conversationHub,
  coursesHub,
  levelCourseLinks,
  masterclassLinks,
  roleLinks,
  type CourseLink,
} from "@data/courseLinks";
import { routeFor, type TKey } from "./i18n";

const SITE = siteConfig.siteUrl.replace(/\/$/, "");
const link = (name: string, href: string, note?: string) =>
  `- [${name}](${SITE}${href})${note ? `: ${note}` : ""}`;
const courseLine = (c: CourseLink) => link(c.name, c.href, c.description);
const section = (title: string, lines: string[]) => [`## ${title}`, "", ...lines, ""].join("\n");

type FreeAsset = {
  en?: { title: string; subtitle?: string };
  content?: { en?: { title: string; subtitle?: string } };
};
const resources = Object.entries(
  import.meta.glob<FreeAsset>("/src/data/free/*.json", { eager: true, import: "default" }),
)
  .filter(([file]) => !file.endsWith("schema.json"))
  .map(([file, data]) => {
    const en = data.en ?? data.content?.en;
    const slug = file.split("/").pop()!.replace(".json", "");
    if (!en?.title) throw new Error(`llms.txt: ${file} has no English title`);
    return { name: en.title, href: routeFor.en[`resources/${slug}` as TKey], note: en.subtitle };
  });

const header = `# New York English Teacher

> Private business English coaching by Robert Cushman for executives and professionals in Mexico and Latin America, plus a free library of online English courses written for Spanish speakers.

- Also known as: NY English Teacher
- Based in: ${siteConfig.Socials.Location}. Coaching is online.
- Site languages: English (${SITE}/en/) and Mexican Spanish (${SITE}/es/)
- Email: ${siteConfig.Socials.Email}
- Facebook: ${siteConfig.Socials.Facebook}
`;

const servicesSection = () =>
  section("Coaching services", [
    ...services.map((s) => link(s.title, s.link, s.description)),
    link("Corporate English program", routeFor.en["services/corporate-package"]),
    link(
      "Corporate English training in Guadalajara",
      routeFor.en["corporate/english-for-companies"],
    ),
    link("For HR managers", routeFor.en["corporate/for-hr"]),
  ]);

const keyPages = () =>
  section("Key pages", [
    link("About Robert Cushman", "/en/about/"),
    link("Client testimonials", "/en/testimonials/"),
    link("Frequently asked questions", "/en/faqs/"),
    link("Book a free consultation", "/en/book/"),
    link("Contact", "/en/contact/"),
  ]);

const courses = (full: boolean) =>
  section("Free English courses (no sign-up)", [
    courseLine(coursesHub("en")),
    ...levelCourseLinks("en").map(courseLine),
    ...masterclassLinks("en").map(courseLine),
    courseLine(conversationHub("en")),
    ...(full ? briefingLinks("en").map(courseLine) : []),
    courseLine(collocationsHub("en")),
    ...(full ? roleLinks("en").map(courseLine) : []),
  ]);

const faq = () =>
  section(
    "Frequently asked questions",
    faqLists.comprehensive.faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
  );

async function posts(lang: "en" | "es") {
  type Post = CollectionEntry<"blog">;
  const all: Post[] = await getCollection(
    "blog",
    (p: Post) => p.id.startsWith(`${lang}/`) && p.data.publish !== false,
  );
  const slug = (p: Post) =>
    p.id
      .split("/")
      .pop()!
      .replace(/\.mdx?$/, "");
  return all
    .sort((a: Post, b: Post) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
    .map((p: Post) => link(p.data.title, `/${lang}/blog/${slug(p)}/`, p.data.excerpt));
}

const text = (body: string) =>
  new Response(body.trimEnd() + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function llmsTxt() {
  return text(
    [
      header,
      servicesSection(),
      courses(false),
      section("Free guides", [
        link("All free guides", "/en/resources/"),
        ...resources.map((r) => link(r.name, r.href)),
      ]),
      section("Articles", [link("All articles", "/en/blog/"), ...(await posts("en")).slice(0, 12)]),
      keyPages(),
      section("Optional", [link("Full version of this file", "/llms-full.txt")]),
    ].join("\n"),
  );
}

export async function llmsFullTxt() {
  return text(
    [
      header,
      servicesSection(),
      courses(true),
      section(
        "Free guides",
        resources.map((r) => link(r.name, r.href, r.note)),
      ),
      section("Articles in English", await posts("en")),
      section("Articles in Mexican Spanish", await posts("es")),
      faq(),
      keyPages(),
    ].join("\n"),
  );
}
