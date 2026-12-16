# Ahrefs lessons

What each Ahrefs report turned out to mean for nyenglishteacher.com. Read this before acting on an
Ahrefs alert, and add to it every time one is worked. Newest report at the bottom of the log.

## Before acting on any Ahrefs issue

1. **Check the crawl date against the last deploy.** Audits run about weekly (Dec 8, Dec 15). A fix
   deployed after the crawl still shows as an error until the next one.
2. **Test the live site:** `node scripts/seo/live-check.mjs` checks every sitemap page for status,
   response time, Article schema with dates, and internal links. Add `--page` and a full URL
   for one page.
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
| Orphan page | **Real.** The one error-level issue, and it sat for weeks on a sales page. Ahrefs missed 3 existing links, but Google had never crawled the page either. | Link new pages from the footer, a hub or related posts in the same PR. Two or more links in. |
| Article page missing Article schema / dates | **Real.** Lessons carried no Article node. | Automatic now: `LessonArticleSchema.astro` covers any new lesson. Exams and drills are skipped on purpose. |
| Structured data has Google rich results error | **Real.** A `ProfessionalService` node without an address. | Reference the Organization node (`#org`) as provider. |
| Inconsistent AI training bot policy | **Real, set in Cloudflare, not in the repo.** Robert chose Allow on 2026-12-15. | After any change in that Cloudflare dialog, re-read the live robots.txt: saving rewrites it from every setting. |
| Changed pages not submitted to IndexNow | **Real but minor.** | `node scripts/seo/indexnow-submit.mjs --since YYYY-MM-DD` after a content deploy. |
| Slow page | **Mostly noise.** Count swings from 1 to 38 between crawls with no site change. | Compare with Search Console Crawl stats. Act only if Google's average passes 500 ms. |
| Product page missing Product schema | **Wrong.** Ahrefs' page classifier labels free lessons as products. | Never add Product schema to them: it would claim something is for sale. |
| Page has only one dofollow internal link | **Artifact** of the 200-page crawl limit. | Check with `live-check.mjs`. |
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
