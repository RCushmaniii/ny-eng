#!/usr/bin/env node
/**
 * Checks every sitemap page on the LIVE site for the things Ahrefs Site Audit reports:
 * status, server response time, Article schema with dates, and internal links pointing in.
 * It also follows every internal link that leaves the sitemap (PDFs, paginated lists, anything
 * Cloudflare rewrites into the page) and reports the ones that do not resolve, which is what
 * Ahrefs calls "Page has links to broken page". Paths that robots.txt disallows are skipped,
 * because a crawler never requests them.
 * Ahrefs crawls weekly and may predate the last deploy. This checks all now.
 *
 * Usage: node scripts/seo/live-check.mjs [--page https://www.nyenglishteacher.com/en/some-page/]
 * Read-only. Run it after a deploy has finished, not during one. Exits 1 if a page is not 200,
 * has broken JSON-LD, has no internal links, or links to an internal URL that returns 4xx or 5xx.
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
const disallowed = [...(await robots.text()).matchAll(/^Disallow:[ \t]*(\S+)/gim)].map((m) => m[1]);
const offSitemap = new Map(); // internal path that is not a sitemap page -> first page linking to it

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
  `Linked internal URLs outside the sitemap: ${linked.length} checked, ${skipped} skipped (robots.txt), ${deadLinks.length} broken`,
);
for (const line of deadLinks.sort()) console.log(`  ${line}`);
console.log(
  `Lessons with Article + dates: ${lessons.length - noArticle.length} of ${lessons.length}`,
);
console.log(`Lessons without (exams and drills are expected here):\n  ${noArticle.join("\n  ")}`);
if (target) {
  const page = pages.find((p) => p.path === target);
  if (!page) throw new Error(`${target} is not in the sitemap`);
  console.log(`\n${target}`, page, `internal links in: ${inlinks.get(target).size}`);
}
process.exitCode = bad.length || orphans.length || deadLinks.length ? 1 : 0;
