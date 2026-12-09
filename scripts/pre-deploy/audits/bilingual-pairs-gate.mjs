// Bilingual pairs gate — every page ships in BOTH English and Spanish.
//
// Runs after `astro build` (wired into `npm run build`). For every built page
// under dist/en and dist/es it requires:
//   1. an en-US and an es-MX <link rel="alternate" hreflang> in the head, and
//   2. both of those hrefs to resolve to a page that was actually built.
//
// A page in only one language, or a language link pointing at a page that
// does not exist, fails the build. Rule set by Robert 2026-12-09: "you need
// to have all of our pages in both languages."
//
// Redirect stubs (meta refresh) are skipped: they are not pages.

import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");
const SITE = "https://www.nyenglishteacher.com";

if (!fs.existsSync(DIST)) {
  console.error("bilingual-pairs-gate: dist/ not found — run astro build first.");
  process.exit(1);
}

const pages = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === "index.html") pages.push(full);
  }
}
for (const lang of ["en", "es"]) {
  const dir = path.join(DIST, lang);
  if (fs.existsSync(dir)) walk(dir);
}

const builtPath = (urlPath) => {
  const p = urlPath.endsWith("/") ? urlPath : `${urlPath}/`;
  return fs.existsSync(path.join(DIST, p, "index.html"));
};

const problems = [];
let checked = 0;
for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  if (/http-equiv="refresh"/i.test(html)) continue;
  checked++;
  const page =
    "/" +
    path
      .relative(DIST, file)
      .replace(/\\/g, "/")
      .replace(/index\.html$/, "");
  const alternates = {};
  for (const m of html.matchAll(/<link rel="alternate" hreflang="(en-US|es-MX)" href="([^"]+)"/g)) {
    alternates[m[1]] = m[2];
  }
  for (const lang of ["en-US", "es-MX"]) {
    const href = alternates[lang];
    if (!href) {
      problems.push(`${page} — no ${lang} alternate`);
      continue;
    }
    if (!href.startsWith(SITE)) {
      problems.push(`${page} — ${lang} alternate is off-site: ${href}`);
      continue;
    }
    const target = href.slice(SITE.length) || "/";
    if (!builtPath(target))
      problems.push(`${page} — ${lang} alternate ${target} is not a built page`);
  }
}

if (problems.length) {
  console.error(`\n❌ bilingual-pairs-gate: ${problems.length} problem(s) across ${checked} pages`);
  for (const p of problems) console.error(`   ${p}`);
  console.error(
    "\nEvery page needs a real EN and ES counterpart, paired by tkey (src/lib/i18n.ts).",
  );
  process.exit(1);
}
console.log(`✅ PASS — bilingual-pairs-gate: all ${checked} pages have built EN + ES counterparts`);
