# Ahrefs lessons

What each Ahrefs report turned out to mean for nyenglishteacher.com. Read this before acting on an
Ahrefs alert, and add to it every time one is worked. Newest report at the bottom of the log.

## Before acting on any Ahrefs issue

1. **Check the crawl date against the last deploy.** Audits run about weekly (Dec 8, Dec 15). A fix
   deployed after the crawl still shows as an error until the next one.
2. **Test the live site:** `node scripts/seo/live-check.mjs` checks every sitemap page for status,
   response time, Article schema with dates, and internal links, then follows every internal link
   that leaves the sitemap and lists the broken ones. Add `--page` and a full URL for one page.
   It also fails on a sitemap page that is `noindex`, redirected, untitled or not its own
   canonical, on any `robots.txt` rule this repo did not write, and on a refused search or AI
   crawler. It runs by itself after every production deploy and every Monday
   (`.github/workflows/live-check.yml`), and a failure opens an issue labelled `seo-live-check`.
3. **Open the list behind the count.** The columns say what was measured. "Slow page" is server
   response time on HTML, not images.
4. **Prefer Google's own number** when both exist. Search Console: Performance for traffic, Crawl
   stats for server speed, URL Inspection for indexing.

## Crawl limit

Ahrefs stopped at 200 pages because the project setting said 200, not because of the plan. The free
plan accepts up to 5,000. Set to 800 on 2026-12-16 (the site has 588 pages). Change it under
project Settings, Site Audit, Crawl settings, "Max number of internal pages". Expect issue counts to
rise on the first full crawl: it covers about three times as many pages, so compare rates, not counts.

## What each issue means here

| Ahrefs issue | Verdict | What to do |
|---|---|---|
| 404 page, 4XX page, Page has links to broken page | **Real, and one cause.** Cloudflare's email obfuscation rewrites every `mailto:` link to `/cdn-cgi/l/email-protection#…`. A crawler drops the `#` part and gets a 404. These are the only issues that lower the Health Score. | `robots.txt` disallows `/cdn-cgi/`, which is Cloudflare's own advice. Never remove that line. If Cloudflare Images is ever used, add `Allow: /cdn-cgi/image/` above it. |
| Orphan page | **Real.** The one error-level issue, and it sat for weeks on a sales page. Ahrefs missed 3 existing links, but Google had never crawled the page either. | Link new pages from the footer, a hub or related posts in the same PR. Two or more links in. |
| Article page missing Article schema / dates | **Real for lessons, noise for the rest.** Lessons carried no Article node. The 4 left on 2026-12-16 are a course home page (it has `Course`), a legal page and the two corporate guide pages (they have `FAQPage`). | Automatic now: `LessonArticleSchema.astro` covers any new lesson. Exams and drills are skipped on purpose. |
| Structured data has Google rich results error | **Real.** A `ProfessionalService` node without an address. | Reference the Organization node (`#org`) as provider. |
| Inconsistent AI training bot policy | **Real, set in Cloudflare, not in the repo.** Robert chose Allow on 2026-12-15. | After any change in that Cloudflare dialog, re-read the live robots.txt: saving rewrites it from every setting. |
| Changed pages not submitted to IndexNow | **Real but minor.** | `node scripts/seo/indexnow-submit.mjs --since YYYY-MM-DD` after a content deploy. |
| Slow page | **Mostly noise.** Count swings from 1 to 130 between crawls with no site change. | Compare with Search Console Crawl stats. Act only if Google's average passes 500 ms. |
| Product page missing Product schema | **Wrong, with one real finding behind it.** Ahrefs labels a few free course pages "Listing, Product": 11 of 169 English ones and none of the 169 Spanish ones built from the same templates. It is probably why "Machine readability" reads 60 (Ahrefs does not publish the formula). | Do not add Product schema: the pages already say what they are (Article, LearningResource or Course, with `isAccessibleForFree`), and a second, conflicting type helps no reader. A price of 0 would not be a false claim, and Google's penalty for misleading markup is loss of rich results, not ranking. Do open the list: on 2026-12-19 one flagged page had no page-level schema at all, and so did 11 others. Leave the issue on in Ahrefs: it becomes useful the day a paid product page ships. |
| Page has only one dofollow internal link | **By design.** On the full crawl, all 27 were URLs with a query string: 16 `?role=` drill links, 4 `?notes=` booking links and 7 tracked links to the HR page. Each is linked from one page and has a canonical to the page without the query. | Leave alone. A sitemap page with fewer than 2 links in is the real problem; `live-check.mjs` reports those. |
| Noindex page, Noindex follow page | **Intended.** The chat pages and the first question of each quiz (`/quiz/…/question/1/`), in both languages. | Leave alone. Investigate only if a page that should rank appears here. |
| More than three parameters in URL | **Intended.** Seven links from corporate blog posts to the HR page carry four `utm_` values, which the guide download form saves with each lead. | Leave alone: removing one loses lead attribution. |
| Date modified missing or not updated after content change | **Noise after a template change.** Ahrefs saw 7 new footer links and 23 new words on every post and expected a new `dateModified`. | Leave alone. `dateModified` changes when the article changes, never for a shared component. Faking it is a spam signal. |
| Not all pages from hreflang group were crawled | **Artifact** of the same limit. | Ignore, or raise the crawl limit. |
| 3XX redirect, redirect chain, HTTP to HTTPS | **Expected.** The bare domain redirects by browser language. | Leave alone. |
| Organic traffic 0 | **An estimate, and wrong.** Search Console shows real clicks. | Never quote it. |
| Spam backlinks (SEOExpress and similar) | **Noise.** Nofollow spam. | No disavow file. |

## Lessons

- **A clean audit is not a ranked site.** Every error here was fixable in a day, and none of them
  explains the traffic drop. That came from one page losing its ranking.
- **The real problem was outside the report.** Ahrefs listed no image issue, but the heaviest lesson
  photos were 270 to 540 KB, and blog cards loaded full-size originals. Audit page weight separately.
- **A count includes only crawled pages.** Ahrefs sees about 200 of 586, all English on this crawl.
  Spanish twins share the same faults, so fix by template, never page by page.
- **One shared cause beats many page fixes.** 63 schema warnings were one missing component.
- **Local speed scores flatter.** The local build scored 96 to 99 where production scored 87 to 92.
- **A wider crawl finds old faults, not new ones.** Raising the limit from 200 to 800 pages turned
  up a broken link that had been on the FAQ and legal pages all along.
- **The page Ahrefs reads is not the page the build writes.** Cloudflare changes the HTML on the
  way out, so a fault can exist in production and nowhere in `dist/`. Test the live site.
- **A check that someone has to remember is not a check.** The broken link sat on the site for
  months while a script that could have found it waited to be run. The live check now runs after
  every production deploy without being asked.
- **A pre-merge audit could not have caught this one.** The fault is added by Cloudflare after the
  build, so it has to be looked for on the live site, after the deploy.
- **A perfect Ahrefs score missed a broken logo on every page.** The structured data named
  `/images/logos/logo-512.png` (and the quiz pages a second file) as the organization and publisher
  logo. Neither file ever existed. Ahrefs does not fetch URLs inside JSON-LD; Search Console's Crawl
  stats listed the 404, which is where it was found. The live check now fetches them.
- **Search Console's "Not found" list is worth reading after any Ahrefs report.** Settings, Crawl
  stats, By response, Not found (404). On 2026-12-18 it also showed four old addresses
  (`/private-english-lessons/`, `/schedule-english-lessons/`, `/home/`, `/feed/`) and
  `/es/sobre-mi/`, all now redirected.
- **A wrong label can sit on top of a real gap.** "Product page missing Product schema" was the
  wrong diagnosis, but one of its 11 pages carried nothing except the site-wide nodes. Scanning
  all 338 course pages found 12 like it (the five level exams and the reflex drill, in both
  languages), and the two corporate audit guide pages had no Article node or dates.
  `LessonArticleSchema.astro` now covers all 14, and `live-check.mjs` fails on a course page
  that does not say what it is.
- **The Health Score counts errors only.** One 404 and the 10 pages linking to it took the score
  from 100 to 99. The other 600 notices and warnings that week did not move it.

## Report log

### 2026-12-15 audit (crawled before that day's deploys)

| Issue | Ahrefs | Live, after the fix |
|---|---|---|
| Orphan page | 1: `/en/corporate-english-training-guadalajara/`, 0 links in | 293 links in. No sitemap page has fewer than 2. |
| Missing Article schema and dates | 63 of 111 | 290 of 312 lessons have both. The other 22 are exams and drills. |
| Rich results error | 3 local blog posts | Provider fixed. |
| Inconsistent AI training policy | 202 | No AI blocks in robots.txt. |
| Slow page | 24 tracked (138 pages over 500 ms in the custom filter) | Two passes from Guadalajara: median 148 and 84 ms, with 1 and 0 of 586 pages over 500 ms. Googlebot's own average is 176 ms over 90 days. |

**Found outside the report, image weight per page (before, then after):** lesson with photos 1,295 KB
to 338 KB; video playbook post 657 KB to 348 KB; blog posts with cards 536 to 689 KB, now 360 to
415 KB. Cause: cards under every blog post printed the original hero file (now `CardImage.astro`),
and six lesson photos were full-size JPGs (now WebP in two sizes).

Why Ahrefs measured 500 to 1,800 ms is not known. The site was not slow for Google or from here.

Work shipped: PR #340 (schema, dates, footer links, speed) and the image-weight PR that added this file.

### 2026-12-16 audit (first crawl at the 800-page limit: 668 URLs, Health Score 99)

| Issue | Ahrefs | Verdict and result |
|---|---|---|
| 404 page, 4XX page | 1: `/cdn-cgi/l/email-protection` | Cloudflare's email obfuscation link. `robots.txt` now disallows `/cdn-cgi/`. |
| Page has links to broken page | 10: FAQs and the four legal pages, in both languages | Same cause, same fix. |
| Noindex page, Noindex follow page | 10 | Intended: 2 chat pages and 8 quiz question pages. |
| Product page missing Product schema | 11 | Wrong, as before: free lessons. |
| Article page missing Article schema | 4 | Noise: a course home page, a legal page, two guide pages. |
| Date modified not updated | 48 English blog posts | Noise: the 2026-12-15 footer change, not an article edit. |
| Changed pages not submitted to IndexNow | 589 | Every page changed with the footer. Whole sitemap submitted after this deploy. |
| Page has only one dofollow incoming internal link | 27 | By design: query-string URLs with a canonical. |
| More than three parameters in URL | 7 | Intended: tracked links to the HR page. |
| 3XX redirect, redirect chain, HTTP to HTTPS | 5, 3, 2 | Expected: the bare domain and its http and non-www forms. |
| Slow page | 1: `/es/curso/conversacion/como-ganarte-a-la-gente/` | Noise: 245 to 335 ms from Guadalajara, three tries. |

Reproduced before the fix with a crawl of the live site that follows every internal link: 659 URLs,
one 404, linked from the same 10 pages Ahrefs listed. `live-check.mjs` now runs that check, and it
failed on production before this change for exactly that link.

The score moves only when Ahrefs crawls again. A crawl started by hand works too: Site Audit, New crawl.

**Recrawl on 2026-12-18, started by hand after the deploy:** Health Score 100, 0 errors, 1,005 URLs
without errors, no 4xx responses, and "Blocked by robots.txt: 10". The date-modified and IndexNow
notices are gone. A crawl of this size takes about 40 minutes. "Slow page" rose from 1 to 130 on
this crawl while `live-check.mjs`, run during it, measured a 146 ms median and no page over 500 ms.
