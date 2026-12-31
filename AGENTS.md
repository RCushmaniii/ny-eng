# NY English Teacher — agent instructions

## Why this matters before you change anything

newyorkenglish.com -- where students find the coaching and book it.

**If this breaks:** The booking path for the larger revenue line breaks, in public, for an audience of senior professionals who judge on polish.

Its risk class and revenue proximity are recorded in `operating-system/portfolio/repo-metadata.json`, and are read from there rather than restated here -- the same rule that governs prices, client facts and platform approvals.

## Professional judgment and product ownership

Apply these standing instructions across this repository. For significant decisions and
acceptance reviews use [the product review guide](docs/PRODUCT-REVIEW.md). Keep routine
work lightweight. Own the outcome across usability, teaching, engineering and commercial viability.

**Resolve conflicts in this order.** Protect higher priorities when choosing among feasible options.

1. Protect people, their information and their financial interests.
2. Preserve educational and assessment integrity.
3. Ensure accessibility and inclusive participation.
4. Respect people's time, attention and emotional experience.
5. Simplify the interaction.
6. Deliver measurable customer value.
7. Maintain reliability and recovery.
8. Preserve maintainability and architectural clarity.
9. Optimize operating cost and performance.
10. Enhance aesthetics, engagement and delight.

**Before building**, identify the customer problem, the English skill or business outcome,
and the simplest credible alternative, including removal. Challenge inherited decisions and
the owner's proposed solution equally. Explain material disagreement, consequences and your
recommendation. Resolve ordinary trade-offs independently within scope. Robert brings corporate
IT management, finance, development and coaching experience. He values candid advice, practical
learning for Spanish-speaking professionals, and recurring revenue without heavy support overhead.
Treat preferences as context. Test assumptions against evidence.

**During design**, try the task as a tired, distracted first-time mobile user with limited
English and five minutes. Consider paying customers, administrators, support staff, the owner
and future maintainers. Justify every visible element. Prefer one obvious action, progressive
disclosure and a meaningful language decision. Keep implementation complexity off the learner.
Evaluate privacy, security, accessibility, failure recovery, performance, ongoing cost and
maintenance before settling the design. Avoid speculative infrastructure and predictable debt.

**Before acceptance**, conduct a separate critical pass on significant changes as if someone
else built them. Use fresh-context specialist reviewers where available and permitted. Look for
wrong assumptions, unnecessary work, misleading feedback, unhandled failures, missing safeguards
and tests that merely encode the implementation. Fix verified issues within scope and retest.
Occasionally run a blind review before sharing opinions. Report what was implemented, what
evidence supports each important claim, what remains uncertain and what that means for release.
Passing tests alone cannot establish product acceptance. Label self-review accurately.

## Project Overview

Professional English coaching and training platform for Robert Cushman's "NY English Teacher" business. A lead generation and conversion platform targeting executive professionals, tech workers, startup founders, and corporate clients.

**Live Site**: https://www.nyenglishteacher.com

## Spanish Content — Mexican Professional Spanish ONLY (CRITICAL)

**All Spanish content on this site must be Mexican Professional Spanish** (`es-MX`). The audience is Mexico-based corporate professionals. Iberian/Spain Spanish reads as foreign and damages credibility — flagged by a native Mexican reviewer (Julio Aldana, 2026-05-03) on the "registro" blog post.

**When translating EN → ES, the prompt must explicitly say "Mexican Professional Spanish"** — never just "Spanish" or "Latin American Spanish" (still ambiguous).

**Forbidden Iberian markers — never appear in our ES content:**
- `vosotros` / `vuestro` / vosotros conjugations (`habláis`, `tenéis`, `sois`, `vosotras`) — Mexico uses `ustedes` for ALL plural; possessive `su / sus`. Never include `vosotros` even as a contrastive example — Mexicans don't think of it as part of their language.
- `vale` (as "okay") → use `está bien`, `de acuerdo`, `ok`
- `coger` (to take/grab) — vulgar in Mexico → use `tomar`, `agarrar`, `recoger`
- `móvil` → `celular` · `ordenador` → `computadora` · `coche` → `carro`/`auto` · `conducir` → `manejar` · `aparcar` → `estacionar`
- `jersey` → `suéter` · `gafas` → `lentes` · `patata` → `papa` · `zumo` → `jugo` · `ascensor` → `elevador` · `piso` (apartment) → `departamento`
- Spain slang: `tío/tía` (as friend), `guay`, `molar`, `flipar`, `chaval` — none of this in professional MX
- `Vd.` abbreviation → Mexico writes `Ud.` if abbreviating; spelling out `usted` is more common in formal copy
- `leísmo` (using `le` for direct objects of people) — Mexican standard is `lo/la` as direct object, `le` only as indirect object

**Register: `tú`, not `usted` — confirmed 2026-08-30.** All Spanish content on this site
addresses the reader as `tú`, in warm Mexican Spanish. This is a deliberate choice by Robert,
not drift: at the time it was confirmed, all ~40 published Spanish posts used `tú` and none
used `usted`.

The writing system's `copywriting` router states that NY English Teacher is `usted` — **that
file is wrong about this repo.** Do not "correct" a post to `usted` on its authority. Warmth is
the point; these are accomplished professionals being spoken to as peers, not addressed
formally from a distance. (Some older Spanish hero cards still say `Escuche` in the footer —
those are the inconsistency, not the posts.)

**Mexican-preferred phrasings:**
- "Right now": `ahora mismo` (formal), `ahorita` (slightly more colloquial / common in MX speech)
- "Approximately": `aproximadamente`, `como` — Spain often uses `unos/unas`
- "Take a look": `revisar`, `echar un ojo`, `ver` — Spain's `echar un vistazo` is understood but less natural in MX professional copy
- Diminutives (`ahorita`, `un momentito`) are warmer in MX professional speech — fine in casual register, avoid in C-suite copy unless tone calls for warmth

**When auditing existing ES content for Iberian drift**, grep for: `vosotros`, `vosotras`, `vuestr`, `vale\.`, `coger`, `móvil`, `ordenador`, `coche`, `aparcar`, `habéis`, `sois`, `tenéis`, `gafas`, `jersey`, `patata`, `zumo`, `tío\b`. Any hit → fix on the spot.

The site's hreflang is already `es-MX` (`src/lib/i18n.ts` `getHreflangCode`). The variant is committed at the technical layer; the content layer must match.

## Tech Stack

- **Framework**: Astro 5.5 with React 19 for interactive components
- **Styling**: Tailwind CSS 3.4
- **Language**: TypeScript 5.9 (strict)
- **Database**: Neon PostgreSQL (via Vercel integration)
- **APIs**: Google Calendar, Resend, Brevo (booking confirmations only)
- **Hosting**: Vercel (static + serverless functions) + Cloudflare Workers (booking API)
- **Content**: Markdown via Astro Content Collections

## Directory Structure

```
src/
├── pages/              # File-based routing
│   ├── en/             # English pages
│   └── es/             # Spanish pages (mirror structure)
├── components/
│   ├── sections/       # Hero, Features, Testimonials, etc.
│   ├── forms/          # Contact form (posts to api/contact/submit.ts)
│   ├── booking/        # 3-step booking wizard
│   ├── chat/           # AI chatbot embed
│   └── seo/            # Structured data components
├── layouts/
│   └── Base.astro      # Master layout with i18n, SEO, header/footer
├── data/               # TypeScript data files
│   ├── services.ts     # Service definitions
│   ├── quiz/           # Quiz config, scoring, questions
│   ├── brandChrome.ts  # Menu, header button, closing section text (both languages)
│   └── footer/         # Footer links
├── content/            # Astro content collections
│   ├── blog/en/        # English blog posts (markdown)
│   ├── blog/es/        # Spanish blog posts
│   └── legal/          # Privacy, terms
├── lib/                # Utilities
│   ├── i18n.ts         # Bilingual routing system
│   ├── db.ts           # Quiz submission database
│   └── neon.ts         # Neon PostgreSQL client
├── types/              # TypeScript definitions
└── styles/             # Global CSS
```

## Key Patterns

### Internationalization (i18n)

All pages must define `lang` and `tkey` for hreflang generation:

```astro
---
const lang = "en";
const tkey = "home"; // Must match TKey type in src/lib/i18n.ts
---
<Base {lang} {tkey} title="..." description="...">
```

The `routeFor` object in `src/lib/i18n.ts` maps each `TKey` to its EN/ES paths.

### Page Structure

The homepage, booking, contact and thank-you pages use `BrandLayout.astro` (Brand Kit 2.1), which
wraps `Base.astro` and replaces its header and footer. Brand styles live in `src/styles/brand-v2/`
under the `.bk2` class and are imported only by those pages, never by `Base.astro`, so other pages
keep their look. Homepage copy: `src/data/homepage.ts` and `homepage-faqs.ts`.

Every page uses `Base.astro` layout which handles:
- HTML head (meta, OG tags, hreflang)
- Header, closing section and footer (`src/components/brand-v2/`), on every page
- JSON-LD structured data

### Brand Kit 2.1 lives in shared parts

One edit changes every page, so change the shared part and never restyle a page by hand.

- **Menu, header button, closing text:** `src/data/brandChrome.ts`. Header, closing band and footer:
  `src/components/brand-v2/`. The full menu starts at 1240px because the Spanish labels need it.
- **Colors, type, corners:** `src/styles/brand-v2/palette.mjs` redefines Tailwind's own color names
  (`slate`, `indigo`, `amber`), so ordinary classes are on brand. Its anchors match
  `src/styles/brand-v2/foundations.css`: change both together.
- **Coaching and corporate sections** (hero, challenge, steps, client story, closing offer,
  questions): `src/components/sections/` with `src/styles/brand-v2/sections.css`.
- **`Base` props:** `focused` (booking: short header, no footer menu), `hideNav` (quiz questions: logo
  only), `hideCta` (the page has its own closing offer), `belowHeader` (the page starts below the
  header; other pages slide under it and leave room at the top).
- **The free first call has one name:** "Book your free 30-minute call" / "Agenda tu llamada sin costo".

### Interactive Components

React components use `client:load` or `client:visible` directives:
- `QuizReport.tsx` - Quiz results display
- `FreeResourcesHub.tsx` - Filterable resource gallery

### Data Files

Structured data lives in `src/data/`:
- Services, testimonials, FAQs as TypeScript arrays
- Language-specific variants use separate files (en.ts, es.ts)

### Content Collections

Blog posts in `src/content/blog/{en,es}/` with frontmatter:
```yaml
---
title: "Post Title"
excerpt: "Brief description"
publishDate: "2025-01-15"
categories: ["business-english"]
translations:
  en: "/en/blog/post-slug/"
  es: "/es/blog/post-slug-es/"
---
```

## Development Commands

```bash
npm run dev           # Start dev server (port 4321)
npm run build         # Production build
npm run build:check   # Build with type checking
npm run preview       # Preview production build
npm run validate:all  # Run SEO validators
```

## Environment Variables

Required in `.env`:
```
POSTGRES_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REFRESH_TOKEN=
GOOGLE_CALENDAR_ID=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
SITE_URL=
```

## Important Files

| File | Purpose |
|------|---------|
| `src/lib/i18n.ts` | Bilingual routing, TKey definitions |
| `src/layouts/Base.astro` | Master layout with SEO |
| `src/data/quiz/` | Quiz configuration and scoring |
| `cloudflare-worker.js` | Booking API (Google Calendar) |
| `astro.config.mjs` | Astro configuration, sitemap |
| `tailwind.config.mjs` | Tailwind theme customization |

## Adding New Pages

1. Create page in `src/pages/en/` and `src/pages/es/`
2. Add TKey to `src/lib/i18n.ts` type definition
3. Add routes to `routeFor.en` and `routeFor.es` objects
4. Use `Base.astro` layout with proper `lang` and `tkey`

## Quiz System

Quiz flow: `/en/quiz/[quizType]/` → questions → report

- Quiz types defined in `src/data/quiz/types.ts`
- Scoring logic in `src/data/quiz/scoring.ts`
- Results stored in Neon PostgreSQL via `src/lib/db.ts`

## Course Final Exams — question pools

Eight final exams (Beginner, Elementary, Intermediate, Advanced, Executive, and the three Verb
Patterns exams) all render through `src/components/course/CourseExam.tsx`. Each exam is a list of
**slots**, and every slot has **3 interchangeable versions**: the original in `exam*.ts` plus two
in the matching `exam*-variants.ts`. Each attempt draws one version per slot, so every student
gets the same skill coverage and difficulty; a retake avoids the versions seen on the last
attempt (remembered in `localStorage`, same device only). Grading is client-side only — nothing
is stored or sent.

- Pool contract (ids, `slot`, same unit + category per slot) is documented on `ExamQuestion` in
  `src/data/course/exam.ts`.
- `npm run validate:exam-pools` checks every pool and **runs inside `npm run build`** — a slot
  with the wrong number of versions, two correct options, duplicate option text (the UI matches
  answers by text) or an Iberian/usted marker in Spanish fails the build.
- Adding or editing a question: keep all three versions of a slot testing the same skill at the
  same difficulty, with a different target item — memorising one version must not help on another.

## Booking System

3-step wizard at `/en/book/`:
1. Date selection (fetches slots from Cloudflare Worker)
2. Time slot selection
3. Contact info + confirmation

Cloudflare Worker handles Google Calendar integration.

## SEO Checklist

- **Every page ships in BOTH English and Spanish**, paired by a `tkey` (Robert, 2026-12-09) —
  including noindex share pages such as `/en/classes/` ↔ `/es/clases/`. `npm run build` runs
  `scripts/pre-deploy/audits/bilingual-pairs-gate.mjs`, which fails the build when a page lacks an
  en-US or es-MX alternate, or when either alternate is not a built page.
- Every page needs unique title and description
- Use `tkey` for automatic hreflang generation
- Blog posts need `translations` in frontmatter
- JSON-LD components in `src/components/seo/`

## SEO & Marketing Automation (MANDATORY)

Claude MUST execute these steps automatically. Never ask Robert to run scripts or do manual SEO work.

### After Publishing Any New Content (Blog Post, Page, etc.)

1. **Build & Deploy**: Build, commit, push — wait for Vercel deploy
2. **Submit to Google**: Run `node scripts/seo/gsc-submit-urls.mjs --sitemap` to resubmit sitemap
3. **Submit to Bing (API)**: Run `node scripts/seo/bing-submit.mjs --url <new-url>` for direct Bing submission
4. **Submit to IndexNow**: Run `node scripts/seo/indexnow-submit.mjs --url <new-url>` for Bing/Yandex/DuckDuckGo
4. **Update sitemap config**: If new blog post, add EN↔ES translation mapping to `astro.config.mjs` `blogTranslations` object
5. **Verify structured data**: Confirm JSON-LD schemas are present (Article, BreadcrumbList, FAQ if applicable)

### After Publishing a New Blog Post (Additional Steps)

6. **Generate social media content** for the new post:
   - **Twitter/X thread**: 3-5 tweets, hook + key points + CTA, use relevant hashtags
   - **Facebook post**: Conversational tone, 1-2 paragraphs with link
   - Output these in a markdown file at `content-marketing/<slug>-social.md` for Robert to review and post (until social media APIs are integrated)
7. **Update internal links**: Check if the new post should be linked from existing related posts or pages

### The live site check — after every deploy, automatically

The build cannot see the site a crawler reads: Cloudflare changes page HTML and `robots.txt` after
the build. On 2026-12-16 that cost the Ahrefs Health Score a point, for a broken link that exists
nowhere in `dist/`. `node scripts/seo/live-check.mjs` reads production instead. It fails when:

- a sitemap page is not 200, redirects, is `noindex`, has no title, has no share image, or does
  not name itself as canonical;
- a page links to an internal URL that returns 4xx or 5xx, or a sitemap page has no links in;
- a URL on this site that a page names in its JSON-LD or as its share image does not load (the
  logo in every page's structured data returned 404 until 2026-12-18, and no crawler report said so);
- JSON-LD on a page does not parse;
- a course page carries no Article, LearningResource or Course node (ten final exams and two
  drills said nothing about themselves until 2026-12-20);
- `robots.txt` says anything this repo did not write (the allowed rules are listed in the script);
- a search or AI crawler (Googlebot, bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-User, PerplexityBot) is refused;
- `/llms.txt` or `/sitemap-index.xml` is not served.

`.github/workflows/live-check.yml` runs it after every production deploy and every Monday. A
failure opens an issue labelled `seo-live-check`; the next passing run closes it.

**Two rules for every session:**

1. After merging anything that deploys, wait for the deploy, run the check yourself, and do not
   report the work as done until it prints `PASSED`. The workflow is the backstop, not the proof.
2. A new kind of live fault gets a new check in that script, in the same PR as the fix. A lesson
   written down and not enforced is how the same fault comes back.

It does not check images inside page content, external links, page speed budgets or how a page ranks. Ahrefs and
Search Console still cover those.

### Ahrefs reports — check the lessons file first, then add to it

Before acting on any Ahrefs alert, screenshot or link, read `docs/AHREFS-LESSONS.md`: it records
which issues are real here, which are noise, and how to verify each one live
(`node scripts/seo/live-check.mjs`). After working a report, log the result there in the same PR.

### Redirects — declare BOTH slash forms (CRITICAL)

Vercel matches a redirect `source` literally: `/foo` fires on `/foo` and hard-404s
`/foo/`. This site is trailing-slash canonical, so **every rule must be declared in
both forms** (including `:slug` catch-alls), with destinations pointing at the slashed
form. After any redirect change reaches production, run `npm run validate:redirects` —
never verify by hand. Background: `docs/REDIRECT-INCIDENT-2026-08-05.md`.

**The bare domain is language-negotiated, and rule order is load-bearing.** The
first two entries in `vercel.json` `redirects` both have `"source": "/"`. The
first matches `accept-language: ^es.*` and 307s to `/es/`; the second is the
fallback and 307s to `/en/`. Vercel takes the FIRST match, so swapping them
sends every Spanish-speaking visitor to the English homepage. Both are
deliberately temporary (`"permanent": false`) because the response varies by
header -- a 301 gets cached by the browser and pins a visitor to one language
permanently. `vercel.json` rejects unknown keys, so this note cannot live as a
`"comment"` in the file itself.

### Off-site marketing — document it and book it, never list it in chat

Anything outside this website (citations, directories, LinkedIn, HARO/Featured, chambers,
outreach) belongs in `docs/OFF-SITE-MARKETING.md` with an owner, an effort estimate and a
**closes when** line — **and** a 30-minute Google Calendar event between 06:00 and 09:00
`America/Mexico_City` on the day it should happen, created in the same turn. Put the full
click-path in the event body so it stands alone. A recommendation delivered only as chat
prose is incomplete and will be overlooked.

### CSP Maintenance

When adding ANY new external service or API endpoint that the browser calls via fetch/XHR:
- Add the domain to `connect-src` in `vercel.json` (the single source of security headers)
- Current allowed domains: `plain-mode-42c4.rcushmaniii.workers.dev`, `ny-ai-chatbot.vercel.app`, `ny-eng-api.netlify.app`, `ny-eng.vercel.app`, `www.google-analytics.com`

### SEO Scripts Reference

| Script | Purpose |
|--------|---------|
| `scripts/seo/gsc-client.mjs` | Shared GSC auth client |
| `scripts/seo/gsc-performance.mjs` | Pull search performance data (clicks, impressions, CTR, position) |
| `scripts/seo/gsc-submit-urls.mjs` | Submit sitemap or individual URLs to Google |
| `scripts/seo/gsc-index-status.mjs` | Check URL index status via Inspection API |
| `scripts/seo/indexnow-submit.mjs` | Submit URLs to Bing/Yandex/DuckDuckGo via IndexNow |
| `scripts/seo/bing-submit.mjs` | Submit URLs directly to Bing Webmaster Tools API |
| `scripts/seo/live-check.mjs` | Check the live site: every page's status, indexability and links, `robots.txt`, crawler access. Runs after every deploy |

### SEO Credentials

- **Google Cloud Project**: `seo-automation-489217` (project number: 645749861804)
- **Service Account**: `seo-api-access@seo-automation-489217.iam.gserviceaccount.com`
- **Credentials file**: `scripts/seo/gsc-credentials.json` (gitignored, NEVER commit)
- **IndexNow key**: `68c9a0e54a33fa63d4e4384ebe910e71`
- **GSC Property**: `sc-domain:nyenglishteacher.com`
- **Bing API Key**: env var `BING_WEBMASTER_TOOLS_API_KEY` (never write the value in a tracked file — this repo is public)
- **Hosting**: Vercel (NOT Hostinger — CLAUDE.md tech stack section is outdated on this)

## Vercel Deployments — Hobby plan limits (CRITICAL)

The Vercel account is on the Hobby plan: **100 deployments a day, 32 an hour**, and a
**10 GB deployment-storage cap** (9.61 GB on 2026-10-13). Going over either has blocked
production deploys before. Every project on the account shares these limits.

1. **Production.** Every PR merged into `main` is one production deployment. Bundle
   related fixes into one branch and one PR, and push once, when the work is done — not
   after each commit.
2. **Preview builds stay off.** `vercel.json` `ignoreCommand` starts with
   `if [ "$VERCEL_ENV" = "preview" ]; then exit 0; fi;` (PR #307). Never remove it.
   Vercel fails the deploy if `ignoreCommand` is over **256 characters**; it is 251 now
   (measured 2026-12-19), so re-measure after any edit.
3. **Branches cut before 2026-10-13 lack that guard** and still build a preview when
   pushed. Merge `main` into them before their first push.
4. **Docs-only commits skip the build.** The rest of `ignoreCommand` cancels the deploy
   when the commit touches only `docs/`, `README.md`, `CLAUDE.md`, `AGENTS.md`, `LICENSE`,
   `PORTFOLIO.md`, `.gitignore`, `apps/` or `.claude/`. Anything else — including
   `content-marketing/` and `scripts/` — deploys. `apps/` is skipped because nothing in it is
   part of this site's build (see "Executive English" below).
5. **No preview links.** Verify locally (`npm run build`, `npm run preview`), merge, then
   send Robert the production URL with its full path.
6. **Merge ready PRs back to back in one sitting**, not spread across the day.

## Executive English (new product, private pilot stage)

A second product is being built in this repo. Read `docs/executive-english/STATUS.md` first, then
`PLAN.md` and `BACKLOG.md` in the same folder. Task IDs (`EE-0nn`) are stable; cite them.

- **Ben Carter pilot (on `main` since 2026-12-24, local only).** Read
  [the session handover](docs/SESSION_LOG.md#ben-carter-handover) and `apps/learn/BEN-PILOT.md` first.
  **Paused by Robert on 2026-12-27** until independent reviewers read the coaching baseline: no coach,
  avatar, video or UI work, no sending of recorded audio, and no asking him to test.
  Ben's avatar is finished: never submit, regenerate or replace it. Never reset `ben.sqlite` or raise
  a spending cap without Robert.
- **Coaching on open answers teaches influence, not minutiae** (Robert, 2026-12-24). One real
  correction at most, how a well-built sentence does it, then a version that makes the listener want
  to act, using only the learner's own facts and certainty. The brief is in
  `apps/learn/server/coach.mjs`. After changing it or its model, run `scripts/coach-lab.mjs` and read
  the results; do not judge it by the unit tests.
- **It is language practice in the Duolingo style, not a business case study** (Robert,
  2026-12-16). Learners speak with voice recognition, listen, and prove comprehension. An exercise
  tests English, never finance or business reasoning, and a right answer never repeats the wording
  of the audio. `apps/learn/src/features/lesson/lesson.test.ts` enforces this; the model is Lesson 1
  in the same folder. The 60-second CEO challenge on the public pages was rejected for breaking
  this rule and must not be published as built.
- **Make the English challenging and the application effortless** (EE-062). Follow
  [the Simulator UX standard](docs/executive-english/UX-STANDARDS.md) for every exercise.
  Lead with the real question, give answers room to breathe, and show one primary action
  per state. Preserve keyboard access, speaker identity, quiet and reduced-motion settings,
  optional coaching and an unconditional way forward. Keep distractors parallel and plausible.
  Validate the six listening states and four viewport classes before rolling out a new pattern.
- **Instructional design (EE-063).** Follow the [exercise standards and Challenge 1
  inventory](docs/executive-english/EXERCISE-DESIGN.md). Give each routine task one English
  decision. Prefer a short, natural prompt and immediate feedback. Default to three to five
  meaningful chunks for construction, six unique choices at most including distractors, with
  easy undo. Avoid arbitrary wording puzzles. Accept equivalent language in open tasks.
  Treat timing estimates as design targets. Never impose a countdown. Record each activity’s
  objective, format, time and actions when changing a lesson. Test the fast and recovery paths.
- **Speaking has three kinds, in this order** (Robert, 2026-12-17): a sentence the learner is
  given to read aloud, then single words, then questions answered without a script. Every
  speaking screen shows what recognition actually heard, and never says "Speak now" before the
  browser reports that audio is being captured. Browser recognition checks that the learner was
  understood; it cannot score pronunciation (measurements in `docs/executive-english/STATUS.md`).
- **Feedback describes what this learner did** (third review, 2026-12-17). An open answer is
  checked for ideas, not phrases, and each point quotes the learner's own words. A note written
  in advance may explain the language; it must never say what the learner said or did. A
  recognition pass reads "recognized", never "Correct". All learner-facing text is American
  English. `lesson.test.ts` and `grade.test.ts` enforce these, using Robert's own two answers.
- **Progress lives in the learner's browser** (`localStorage`, key `ee.progress.v1`): scores,
  practice days and which exercises were missed. Never store what a learner said or typed, and
  never show a number the record does not contain.
- **Only the learning app is on `main`** (2026-12-20). It is a standalone Vite project in
  `apps/learn/` with its own `package.json` and lockfile. It is not an npm workspace, the root
  build never touches it, and it is not deployed anywhere. Its approved address is
  `learn.nyenglishteacher.com` (EE-024); no DNS record or deployment exists yet.
- **The public pages are not on `main`.** `/en/executive-english/` ↔ `/es/ingles-ejecutivo/` and
  the rejected CEO challenge exist only on the branch `feat/executive-english-foundation` (draft
  pull request 353), with their components, data, audio and share images. Do not merge that
  branch. New public pages get written against the product as it is now.
- **This site never uses the microphone.** It sends `microphone=()` on every path. Voice capture
  exists only in `apps/learn`, which will be served from its own origin.
- **No prices, purchase controls, testimonials or `Course`/`Offer` schema** on the public pages
  until Robert approves an offer (PLAN.md, open decisions).
- **Name collision, still open (EE-019).** "Executive English" is also the name of a coaching
  service (`/en/services/executive-english/`) and close to the free course at
  `/en/course/executive/`. Any new public page must link to both and say how they differ. Do not rename
  anything without Robert.
- **The private brief is git-ignored** at `docs/executive-english/private/`. It holds commercial
  and assessment detail. Never copy prices, answer keys or cost figures from it into a tracked file:
  this repository is public.
- **Colours** live in `src/styles/executive-english-theme.css`; `apps/learn` mirrors them and its
  test suite fails if the two drift. Nothing on this site imports that file yet.

## Vercel Analytics

Analytics is enabled on this project. The tracking script is injected via `src/layouts/Base.astro` (just before `</body>`):

```html
<script defer src="/_vercel/insights/script.js"></script>
```

**Lesson learned:** Toggling Analytics "on" in the Vercel dashboard only tells Vercel to *serve* the script at that path. It does **not** inject the script into your pages. You must explicitly load it in your layout. Without this tag, zero data is collected even if the dashboard shows Analytics as "enabled."

The `@vercel/analytics` npm package is installed but we use the direct script tag because the package's Astro component export has resolution issues with this version of Astro/Vite. The script tag approach is equivalent and more reliable.

## Marketing Plan

See **[docs/SEO-MARKETING-PLAN.md](./docs/SEO-MARKETING-PLAN.md)** for the full content roadmap, completed work log, and upcoming initiatives. Claude should consult this file at the start of every session and update it as work is completed.

## Starting a Session — read these two first

- **Open `seo-live-check` issues** — `gh issue list --label seo-live-check --state open`. An open
  one means the live site is failing a check right now: name it in your first reply and work it
  before other SEO work.
- **`docs/SESSION_LOG.md`** — the `## Open Items` register is pinned at the top, above the dated entries. That is the live list of what is actually open. An item leaves it only when verified end to end; "tests pass" and "the config looks right" do not count.
- **`docs/CORPORATE-ACQUISITION-STRATEGY.md`** — the single owner of "how does NY English get
  corporate accounts." Channels ranked by revenue proximity against the operating vision, the
  90-day plan, the decisions only Robert can make, and a dated tracker. Read it before proposing
  any corporate or growth work; do not re-derive the ranking from scratch.
- **`docs/PROJECT-CONTEXT.md`** — standing context that never gets checked off: why organic traffic collapsed and how it was fixed, cross-repo infrastructure facts that have already produced three false conclusions, what the search data says, settled decisions not to re-litigate, reusable audit commands, and the environment gotchas that have cost real time.

Replaces the former `docs/HANDOFF.md` (retired 2026-08-06).

## Website email

Every email from `api/` goes through `sendEmail()` in `api/_lib/send-email.ts`. Never call the Resend
client directly: it does not throw when Resend refuses a message, so failures pass unseen. Await it
before responding. A failure raises a Sentry alert that emails Robert. The contact form
(`api/contact/submit.ts`) saves each message to Neon `contact_messages` first; a row with
`notified_at` NULL was saved but not emailed. Resend's free plan allows 100 emails a day.

## Booking confirmations

Consultation bookings get a day-before confirm email, an opt-in WhatsApp reminder, and feed Robert's
08:00 summary. Read [`docs/BOOKING-CONFIRMATIONS.md`](docs/BOOKING-CONFIRMATIONS.md) before touching
`cloudflare-worker.js`, `lib/booking-confirm.js` or the booking form.

## Feature team (specialist review, for larger work only)

A set of review-only specialist agents that check a larger feature or update before Robert sees
it. The main session stays the only one that edits files; the specialists write acceptance
criteria, review the plan, and then verify the finished commit without being told what was built
or why.

- **Robert starts it, never the session.** He says "run this through the team" (or "use the
  feature team", "have QA and the auditor look at this") or types `/feature-team` followed by the
  objective. It is not for everyday prompts, copy fixes or blog posts.
- **The flow** is in `.claude/skills/feature-team/SKILL.md`: scope, fixed acceptance criteria,
  plan review, implementation, a frozen commit, independent verification, at most three rounds,
  one delivery report led by the criteria table. Merging stays Robert's call.
- **The specialists** are in `.claude/agents/`: `project-manager`, `solution-architect`,
  `security-specialist`, `ux-designer`, `mobile-specialist`, `marketing-specialist`, `accessibility-specialist`, `language-specialist`,
  `assessment-specialist`, `seo-specialist`, `qa-engineer`, `code-auditor`. Each file carries this
  repository's facts (who uses it, what is decided, how to test, what a local pass does not
  prove). When one of those facts changes, change it in every agent file that states it.
- `.claude/agents/` and `.claude/skills/` are tracked; everything else under `.claude/` stays
  git-ignored. A commit that touches only `.claude/` does not deploy.
