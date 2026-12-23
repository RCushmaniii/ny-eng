#!/usr/bin/env node
/**
 * Checks every sitemap page on the LIVE site for the things Ahrefs Site Audit reports:
 * status, server response time, Article schema with dates, and internal links pointing in.
 * It also follows every internal link that leaves the sitemap (PDFs, paginated lists, anything
 * Cloudflare rewrites into the page) and every URL on this site that a page names in its
 * JSON-LD (logo, images, author page) or as its share image, and reports the ones that do not
 * resolve. The first is
 * what Ahrefs calls "Page has links to broken page". No crawler report shows the second: the
 * logo named on every page returned 404 from the day it was written until 2026-12-18. Paths that robots.txt disallows are skipped,
 * because a crawler never requests them.
 * Ahrefs crawls weekly and may predate the last deploy. This checks all now.
 *
 * It also checks what search engines and AI crawlers need and the build cannot see, because
 * Cloudflare changes pages and robots.txt after the build: every sitemap page is indexable, has
 * a title and names itself as canonical; robots.txt says only what this repo wrote; search and
 * AI crawlers get a 200; llms.txt and the sitemap index are served.
 *
 * Usage: node scripts/seo/live-check.mjs [--page https://www.nyenglishteacher.com/en/some-page/]
 * Read-only. Run it after a deploy has finished, not during one. Exits 1 on any fault listed
 * above, and on a course page whose structured data does not say what the page is. Response
 * time and a lesson without Article dates are reported and never fail the run.
 * .github/workflows/live-check.yml runs it after every production deploy and every Monday.
 */
const SITE = "https://www.nyenglishteacher.com";
const pageArg = process.argv.indexOf("--page");
const target = pageArg > -1 ? new URL(process.argv[pageArg + 1]).pathname : null;

const sitemap = await fetch(`${SITE}/sitemap-0.xml`);
if (!sitemap.ok) throw new Error(`Sitemap returned HTTP ${sitemap.status}`);
const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const inlinks = new Map(urls.map((u) => [new URL(u).pathname, new Set()]));
const pages = [];

// robots.txt has one group (User-agent: *), so every Disallow line applies to every crawler.
const robots = await fetch(`${SITE}/robots.txt`);
if (!robots.ok) throw new Error(`robots.txt returned HTTP ${robots.status}`);
const robotsText = await robots.text();
const disallowed = [...robotsText.matchAll(/^Disallow:[ \t]*(\S+)/gim)].map((m) => m[1]);

// The whole crawl policy of this site. Search, AI training and AI agents are all allowed
// (Robert, 2026-12-15). Any other rule in the live file was not written by this repo: saving
// Cloudflare's "AI Crawler and Agent access policies" dialog rewrites robots.txt.
// To block a path on purpose, add it here and to public/robots.txt in the same commit.
const ALLOWED_DISALLOWS = ["/cdn-cgi/"];
const robotsFaults = [
  ...ALLOWED_DISALLOWS.filter((rule) => !disallowed.includes(rule)).map(
    (rule) => `"Disallow: ${rule}" is missing`,
  ),
  ...disallowed
    .filter((rule) => !ALLOWED_DISALLOWS.includes(rule))
    .map((rule) => `unexpected "Disallow: ${rule}"`),
];
if (!robotsText.includes(`Sitemap: ${SITE}/sitemap-index.xml`))
  robotsFaults.push("the Sitemap line is missing");

// Crawlers Robert has chosen to allow. Each must get the page, not a block or a challenge.
const CRAWLERS = [
  "Googlebot",
  "bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
];
// Files a crawler asks for by name. Each must be served.
const FIXED_FILES = ["/llms.txt", "/sitemap-index.xml"];
const offSitemap = new Map(); // internal path that is not a sitemap page -> first page linking to it

function readSchema(html, path) {
  const result = { article: false, described: false, broken: 0 };
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    // A URL on this site, named in structured data. Templates such as {search_term} are skipped.
    if (typeof node === "string" && node.startsWith(`${SITE}/`) && !node.includes("{")) {
      const to = new URL(node).pathname;
      if (!inlinks.has(to) && !offSitemap.has(to)) offSitemap.set(to, `${path} in JSON-LD`);
    }
    if (!node || typeof node !== "object") return;
    const types = [node["@type"]].flat();
    if (
      types.some((t) => /Article|BlogPosting/.test(t ?? "")) &&
      node.datePublished &&
      node.dateModified
    )
      result.article = true;
    // A node that says what this page is, beyond the site-wide Organization and WebSite nodes.
    if (types.some((t) => /Article|BlogPosting|LearningResource|Course|Quiz/.test(t ?? "")))
      result.described = true;
    Object.values(node).forEach(visit);
  };
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      visit(JSON.parse(m[1]));
    } catch {
      result.broken++; // counted, printed below, and fails the run
    }
  }
  return result;
}

const queue = [...urls];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let url = queue.pop(); url; url = queue.pop()) {
      const path = new URL(url).pathname;
      const start = performance.now();
      const res = await fetch(url);
      const ms = Math.round(performance.now() - start);
      const html = await res.text();
      const robotsMeta = html.match(/<meta[^>]+name="robots"[^>]*>/i)?.[0] ?? "";
      const canonical =
        html.match(/<link[^>]+rel="canonical"[^>]*>/i)?.[0].match(/href="([^"]+)"/)?.[1] ?? "";
      // The share image is what a link to this page shows in a chat or a feed.
      const shareImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? "";
      if (shareImage.startsWith(`${SITE}/`)) {
        const to = new URL(shareImage).pathname;
        if (!offSitemap.has(to)) offSitemap.set(to, `${path} as og:image`);
      }
      const faults = [];
      if (!shareImage) faults.push("no share image");
      if (res.redirected) faults.push("redirects");
      if (/noindex/i.test(robotsMeta + (res.headers.get("x-robots-tag") ?? "")))
        faults.push("noindex");
      if (canonical !== url) faults.push(`canonical is "${canonical}"`);
      if (!(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim())
        faults.push("no title");
      pages.push({ path, status: res.status, ms, faults, ...readSchema(html, path) });
      for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
        const href = tag.match(/href="([^"]+)"/)?.[1];
        if (!href || /rel="[^"]*nofollow/.test(tag) || !URL.canParse(href, url)) continue;
        const to = new URL(href, url);
        if (to.origin !== SITE) continue;
        if (to.pathname !== path) inlinks.get(to.pathname)?.add(path);
        if (!inlinks.has(to.pathname) && !offSitemap.has(to.pathname))
          offSitemap.set(to.pathname, path);
      }
    }
  }),
);

const linked = [...offSitemap].filter(([p]) => !disallowed.some((rule) => p.startsWith(rule)));
const skipped = offSitemap.size - linked.length;
const deadLinks = [];
const linkQueue = [...linked];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let item = linkQueue.pop(); item; item = linkQueue.pop()) {
      const [to, from] = item;
      const res = await fetch(SITE + to, { redirect: "manual" });
      await res.body?.cancel(); // the status is enough; do not download PDFs
      if (res.status >= 400) deadLinks.push(`${to} (HTTP ${res.status}, linked from ${from})`);
    }
  }),
);

const refused = [];
for (const bot of CRAWLERS) {
  const res = await fetch(`${SITE}/en/`, {
    headers: { "user-agent": `Mozilla/5.0 (compatible; ${bot}/1.0)` },
  });
  await res.body?.cancel();
  if (res.status !== 200) refused.push(`${bot} (HTTP ${res.status})`);
}
const notServed = [];
for (const file of FIXED_FILES) {
  const res = await fetch(SITE + file);
  await res.body?.cancel();
  if (res.status !== 200) notServed.push(`${file} (HTTP ${res.status})`);
}
// Every icon the pages name must be a readable image. Three were corrupt until 2026-12-22: a
// text-encoding pass had replaced their first byte, so browsers dropped them and said nothing.
const badIcons = [];
const home = await (await fetch(`${SITE}/en/`)).text();
for (const [tag] of home.matchAll(/<link\b[^>]*rel="(?:apple-touch-)?icon"[^>]*>/g)) {
  const href = tag.match(/href="([^"]+)"/)?.[1];
  if (!href) continue;
  const res = await fetch(new URL(href, SITE));
  const head = Buffer.from(await res.arrayBuffer()).subarray(0, 4).toString("hex");
  if (res.status !== 200 || !["89504e47", "00000100"].includes(head))
    badIcons.push(`${href} (HTTP ${res.status}, starts ${head})`);
}
const unindexable = pages.filter((p) => p.faults.length);

const ms = pages.map((p) => p.ms).sort((a, b) => a - b);
const at = (q) => ms[Math.min(ms.length - 1, Math.floor(ms.length * q))];
const bad = pages.filter((p) => p.status !== 200 || p.broken);
const orphans = [...inlinks].filter(([, from]) => from.size === 0).map(([p]) => p);
const lessons = pages.filter((p) => /^\/(en\/course|es\/curso)\/[^/]+\/[^/]+\//.test(p.path));
const noArticle = lessons
  .filter((p) => !p.article)
  .map((p) => p.path)
  .sort();

console.log(`Pages: ${pages.length}`);
console.log(`Response time (ms): median ${at(0.5)}, 95th percentile ${at(0.95)}, max ${ms.at(-1)}`);
console.log(`Over 500 ms: ${ms.filter((n) => n > 500).length}`);
console.log(`Not 200 or broken JSON-LD: ${bad.length}`, bad.map((p) => p.path).join(" "));
console.log(`No internal links in: ${orphans.length}`, orphans.join(" "));
console.log(
  `Internal URLs outside the sitemap (linked, in JSON-LD, or share image): ${linked.length} checked, ${skipped} skipped (robots.txt), ${deadLinks.length} broken`,
);
for (const line of deadLinks.sort()) console.log(`  ${line}`);
console.log(`Sitemap pages with an indexing or sharing fault: ${unindexable.length}`);
for (const p of unindexable) console.log(`  ${p.path}: ${p.faults.join(", ")}`);
console.log(
  `robots.txt: ${robotsFaults.length ? robotsFaults.join("; ") : "as written in this repo"}`,
);
console.log(`Crawlers refused (${CRAWLERS.length} tried): ${refused.length}`, refused.join(" "));
console.log(`Files not served: ${notServed.length}`, notServed.join(" "));
console.log(`Icons that are not readable images: ${badIcons.length}`, badIcons.join(" "));
console.log(
  `Lessons with Article + dates: ${lessons.length - noArticle.length} of ${lessons.length}`,
);
console.log(`Lessons without (exams and drills are expected here):\n  ${noArticle.join("\n  ")}`);
// Twelve exams and drills carried only the site-wide nodes until 2026-12-20, and Ahrefs counted
// one of them. A course page has to say what it is.
const undescribed = pages
  .filter((p) => /^\/(en\/course|es\/curso)\//.test(p.path) && !p.described)
  .map((p) => p.path)
  .sort();
console.log(
  `Course pages with no Article, LearningResource or Course schema: ${undescribed.length}`,
  undescribed.join(" "),
);
if (target) {
  const page = pages.find((p) => p.path === target);
  if (!page) throw new Error(`${target} is not in the sitemap`);
  console.log(`\n${target}`, page, `internal links in: ${inlinks.get(target).size}`);
}
const failures =
  bad.length +
  orphans.length +
  deadLinks.length +
  unindexable.length +
  undescribed.length +
  robotsFaults.length +
  refused.length +
  notServed.length +
  badIcons.length;
console.log(failures ? `\nFAILED: ${failures} fault(s) above.` : "\nPASSED.");
process.exitCode = failures ? 1 : 0;
