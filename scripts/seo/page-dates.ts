/**
 * Writes src/data/page-dates.json: the real published / modified date of every content page.
 *
 * Read by the sitemap (astro.config.mjs), the lesson schema (LessonArticleSchema.astro), the
 * resource schema and llms.txt. Before this file the sitemap sent hard-coded dates and the
 * resource pages claimed they were published on the day of the last build. Google ignores
 * lastmod once it stops matching reality.
 *
 * Dates come from git history, so this only runs where the full history exists. Vercel clones
 * a shallow copy and uses the committed JSON. `npm run build` runs it locally (prebuild step),
 * so a content change and its date land in the same commit.
 *
 * Rules:
 *   published  first commit that added the page's source (blog: frontmatter publishDate)
 *   modified   last commit that changed it, ignoring mass edits (blog: frontmatter lastmod)
 *   A page's source is its .astro file plus the data files only it uses.
 *
 * Usage: npx tsx scripts/seo/page-dates.ts
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { topics, topicRoute } from "../../src/data/conversation/index";
import { courseRoute, courses, lessonRoute } from "../../src/data/masterclass/index";
import { roles, roleRoute } from "../../src/data/collocations/index";
import { routeFor, type TKey } from "../../src/lib/i18n";

const ROOT = path.resolve(import.meta.dirname, "../..");
const OUT = path.join(ROOT, "src/data/page-dates.json");
/** A commit that modifies more files than this is a sitewide sweep, not a content update. */
const MASS_EDIT = 25;
/** A data file imported by more pages than this is shared plumbing, not page content. */
const SHARED_IMPORT = 4;

const git = (...args: string[]) =>
  execFileSync("git", ["-c", "core.quotepath=off", ...args], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });

if (git("rev-parse", "--is-shallow-repository").trim() === "true") {
  console.log("page-dates: shallow clone, keeping the committed src/data/page-dates.json");
  process.exit(0);
}

type Dates = { published: string; modified: string };

// --- 1. Dates per source file, walking history newest to oldest and following renames ---
const fileDates = new Map<string, Dates>();
const currentName = new Map<string, string>(); // older path -> today's path
const log = git(
  "log",
  "--format=@%cs",
  "--name-status",
  "-M80%",
  "--",
  "src/pages",
  "src/content",
  "src/data",
);
for (const block of log.split(/^@/m).slice(1)) {
  const [date, ...rows] = block.split(/\r?\n/).filter(Boolean);
  const changes = rows.map((r) => r.split("\t"));
  const massEdit = changes.filter(([s]) => !s.startsWith("A")).length > MASS_EDIT;
  for (const [status, first, second] of changes) {
    if (status.startsWith("D")) continue;
    const here = second ?? first;
    const name = currentName.get(here) ?? here;
    if (second) currentName.set(first, name);
    const known = fileDates.get(name);
    const pureRename = status === "R100";
    if (!known) {
      fileDates.set(name, { published: date, modified: massEdit || pureRename ? "" : date });
    } else {
      known.published = date;
      if (!known.modified && !massEdit && !pureRename) known.modified = date;
    }
  }
}
// Edits not committed yet carry today's date.
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" });
const dirty = git(
  "status",
  "--porcelain",
  "--untracked-files=all",
  "--",
  "src/pages",
  "src/content",
  "src/data",
)
  .split(/\r?\n/)
  .filter(Boolean)
  .map((l) => l.slice(3).replace(/^"|"$/g, "").split(" -> ").pop() as string)
  .filter((f) => f !== "src/data/page-dates.json");
for (const file of dirty) {
  const known = fileDates.get(file);
  if (!known) fileDates.set(file, { published: today, modified: today });
  else if (dirty.length <= MASS_EDIT) known.modified = today;
}

// --- 2. Routes and the files behind them ---
const sources = new Map<string, string[]>();
const walk = (dir: string): string[] =>
  readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`],
  );

const staticPages = ["src/pages/en", "src/pages/es"]
  .flatMap(walk)
  .filter((f) => f.endsWith(".astro") && !/\[|\/_/.test(f));
const importsOf = new Map<string, string[]>();
const importCount = new Map<string, number>();
for (const file of staticPages) {
  const text = readFileSync(path.join(ROOT, file), "utf8");
  const data = [...text.matchAll(/from\s+["'](?:@data|@\/data|~\/data)\/([^"']+)["']/g)]
    .map((m) => `src/data/${m[1]}`)
    .flatMap((p) => [p, `${p}.ts`, `${p}/index.ts`, `${p}.json`])
    .filter((p) => /\.\w+$/.test(p) && existsSync(path.join(ROOT, p)));
  importsOf.set(file, [...new Set(data)]);
  for (const d of importsOf.get(file)!) importCount.set(d, (importCount.get(d) ?? 0) + 1);
}
for (const file of staticPages) {
  const route = file.replace(/^src\/pages/, "").replace(/(\/index)?\.astro$/, "/");
  const own = importsOf.get(file)!.filter((d) => importCount.get(d)! <= SHARED_IMPORT);
  sources.set(route, [file, ...own]);
}
const langs = ["en", "es"] as const;
for (const file of walk("src/data/free").filter(
  (f) => f.endsWith(".json") && !f.endsWith("schema.json"),
)) {
  const slug = path.basename(file, ".json");
  for (const lang of langs) sources.set(routeFor[lang][`resources/${slug}` as TKey], [file]);
}
const conversationFiles = walk("src/data/conversation");
const masterclassFiles = walk("src/data/masterclass");
for (const lang of langs) {
  for (const topic of topics)
    sources.set(
      topicRoute(topic, lang),
      conversationFiles.filter((f) => path.basename(f).split(".")[0] === topic.id),
    );
  for (const role of roles)
    sources.set(roleRoute(role, lang), [`src/data/collocations/roles/${role.id}.ts`]);
  for (const course of courses) {
    sources.set(
      courseRoute(course, lang),
      masterclassFiles.filter((f) => f.startsWith(`src/data/masterclass/${course.id}/`)),
    );
    for (const lesson of course.lessons)
      sources.set(
        lessonRoute(course, lesson, lang),
        masterclassFiles.filter((f) => f === `src/data/masterclass/${course.id}/${lesson.id}.ts`),
      );
  }
}

// --- 3. Combine ---
const result: Record<string, Dates> = {};
const missing: string[] = [];
for (const [route, files] of sources) {
  const dates = files.map((f) => fileDates.get(f)).filter((d): d is Dates => Boolean(d));
  if (dates.length === 0) {
    missing.push(`${route} (${files.join(", ") || "no source file matched"})`);
    continue;
  }
  const published = dates.map((d) => d.published).sort()[0];
  const modified = dates
    .map((d) => d.modified || d.published)
    .sort()
    .pop()!;
  result[route] = { published, modified };
}
const day = (v: unknown) => (v instanceof Date ? v.toISOString() : String(v)).slice(0, 10);
for (const lang of langs)
  for (const file of walk(`src/content/blog/${lang}`).filter((f) => /\.mdx?$/.test(f))) {
    const { data } = matter(readFileSync(path.join(ROOT, file), "utf8"));
    if (data.publish === false) continue;
    if (!data.publishDate) throw new Error(`page-dates: ${file} has no publishDate`);
    const published = day(data.publishDate);
    const modified = data.lastmod && day(data.lastmod) > published ? day(data.lastmod) : published;
    const slug = path.basename(file).replace(/\.mdx?$/, "");
    result[`/${lang}/blog/${slug}/`] = { published, modified };
  }

if (missing.length) {
  console.error(
    `page-dates: no git history for ${missing.length} page(s):\n  ${missing.join("\n  ")}`,
  );
  process.exit(1);
}
const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
const json = JSON.stringify(sorted, null, 2) + "\n";
const before = existsSync(OUT) ? readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") : "";
if (json !== before) writeFileSync(OUT, json);
console.log(
  `page-dates: ${Object.keys(sorted).length} pages, ${json === before ? "unchanged" : "updated"}`,
);
