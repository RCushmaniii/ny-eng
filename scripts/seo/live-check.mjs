#!/usr/bin/env node
/**
 * Checks every sitemap page on the LIVE site for the things Ahrefs Site Audit reports:
 * status, server response time, Article schema with dates, and internal links pointing in.
 * Ahrefs crawls about 200 pages, weekly, and may predate the last deploy. This checks all now.
 *
 * Usage: node scripts/seo/live-check.mjs [--page https://www.nyenglishteacher.com/en/some-page/]
 * Read-only. Exits 1 if a page is not 200, has broken JSON-LD, or has no internal links.
 */
const SITE = "https://www.nyenglishteacher.com";
const pageArg = process.argv.indexOf("--page");
const target = pageArg > -1 ? new URL(process.argv[pageArg + 1]).pathname : null;

const sitemap = await fetch(`${SITE}/sitemap-0.xml`);
if (!sitemap.ok) throw new Error(`Sitemap returned HTTP ${sitemap.status}`);
const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const inlinks = new Map(urls.map((u) => [new URL(u).pathname, new Set()]));
const pages = [];

function readSchema(html) {
  const result = { article: false, broken: 0 };
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== "object") return;
    const types = [node["@type"]].flat();
    if (
      types.some((t) => /Article|BlogPosting/.test(t ?? "")) &&
      node.datePublished &&
      node.dateModified
    )
      result.article = true;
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
      pages.push({ path, status: res.status, ms, ...readSchema(html) });
      for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
        const href = tag.match(/href="([^"]+)"/)?.[1];
        if (!href || /rel="[^"]*nofollow/.test(tag) || !URL.canParse(href, url)) continue;
        const to = new URL(href, url);
        if (to.origin === SITE && to.pathname !== path) inlinks.get(to.pathname)?.add(path);
      }
    }
  }),
);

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
  `Lessons with Article + dates: ${lessons.length - noArticle.length} of ${lessons.length}`,
);
console.log(`Lessons without (exams and drills are expected here):\n  ${noArticle.join("\n  ")}`);
if (target) {
  const page = pages.find((p) => p.path === target);
  if (!page) throw new Error(`${target} is not in the sitemap`);
  console.log(`\n${target}`, page, `internal links in: ${inlinks.get(target).size}`);
}
process.exitCode = bad.length || orphans.length ? 1 : 0;
