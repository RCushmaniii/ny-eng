# SEO & Marketing Plan — NY English Teacher

> Last updated: 2026-03-31
> Status: Active
> Owner: Claude (execution) + Robert (approval & creative direction)

> **Corporate acquisition has its own plan:** `docs/CORPORATE-ACQUISITION-STRATEGY.md`
> (2026-09-01). The buyer-intent content cluster it calls for is tracked there, not here.

## Content Roadmap — Long-Tail Blog Posts

Target: Bilingual (EN + ES) posts targeting low-competition, high-intent keywords.
Each post links to a specific service page to drive conversions.

| # | Status | Title (EN) | Target Keyword | Service Page | Notes |
|---|--------|-----------|----------------|-------------|-------|
| 1 | ✅ Written | English for Daily Standups: What to Say | "english phrases for daily standup meetings" | Tech English | Needs hero image: `daily-standup-english.jpg` |
| 2 | ✅ Written | English for Customs & Cross-Border Freight | "english vocabulary for customs freight shipping" | Logistics English | Needs hero image: `customs-freight-english.jpg` |
| 3 | ✅ Written | Ace Your US Company Interview from Mexico | "job interview english american company tips" | Interview Prep | Needs hero image: `us-interview-prep.jpg` |
| 4 | ✅ Written | Slack English: Write Like a Pro, Not a Bot | "professional slack messages in english" | Tech English | Needs hero image: `slack-english-pro.webp` |
| 5 | ⬜ Planned | Present to US Clients on Zoom with Confidence | "present to american clients on zoom" | High-Stakes English | |
| 6 | ⬜ Planned | Pitch Your Startup in English to US VCs | "pitch startup english to investors" | Startup Founders | |
| 7 | ⬜ Planned | Close Deals in English: Technical Sales Phrases | "english technical sales closing deals" | Technical Sales | |
| 8 | ⬜ Planned | Mexico vs. US Work Culture: A Communication Guide | "mexico us cross cultural communication work" | Executive English | Link magnet potential |
| 9 | ⬜ Planned | Performance Reviews in English: A Manager's Guide | "give performance review english phrases" | Executive English | |
| 10 | ⬜ Planned | Ask for a Raise in English: Scripts & Phrases | "ask for raise english phrases" | Executive English | |

## Completed SEO Work

### 2026-12-16 — Article: Room 405 and 79 Other English–Spanish Quirks
- [x] EN + ES article from Robert's class: 80 differences in ten tables, audio on every English phrase, four FAQs, linked from two older posts per language.
- [x] Facebook and X posts, plus a brief for a content generator: `content-marketing/room-405-english-spanish-quirks-social.md`.
- Wrap a four-column comparison table in `<div class="quirk-table">` and it becomes readable rows on a phone (`global.css`).

### 2026-12-15 — Ahrefs audit fixes, AI discoverability, speed
- [x] Real dates: `scripts/seo/page-dates.ts` derives published/modified from git history into `src/data/page-dates.json` (runs in prebuild, commit the JSON). The sitemap had hard-coded dates and the resource pages used the build date.
- [x] Article schema with dates on 290 course lessons (`LessonArticleSchema.astro`, rendered by `Base.astro`); breadcrumbs for the eight course families that lacked them; resource pages are now Article + LearningResource.
- [x] `llms.txt` and `llms-full.txt` generated from site data. The hand-written ones placed the business in New York and linked social accounts that do not exist or belong to someone else.
- [x] Local service posts: provider is the Organization node (fixes "missing address" rich-result errors on three posts).
- [x] Footer links to the six service pages and the Guadalajara corporate page, from every page, both languages.
- [x] 21 PDFs send a `Link: rel="canonical"` header pointing at their web page.
- [x] Speed: correct fonts preloaded, reveal script deferred, blog hero image no longer lazy-loaded, homepage headline visible at first paint.
- [x] IndexNow and Bing scripts submitted URLs without the trailing slash (non-canonical); fixed. `indexnow-submit.mjs --since YYYY-MM-DD` submits only changed pages.
- Decided against: Product schema on free lessons (Ahrefs misclassifies them) and a disavow file for the SEOExpress spam links.

**Index coverage baseline, 2026-12-15 (URL Inspection API, all 586 sitemap URLs):** 335 indexed (57%), 196 crawled but not indexed, 34 discovered and never crawled, 18 unknown to Google, 3 noindex.

### 2026-04-27 — Corporate Lead Magnet: "The Corporate English Training Audit"
- [x] Built bilingual (EN + ES) lead magnet flow targeting HR managers and corporate decision-makers researching English training providers
- [x] Two delivery formats: PDF (`/downloads/Corporate_English_Audit_{EN,ES}.pdf`) + video (Vercel Blob) — recipient picks preferred format
- [x] Vercel serverless endpoint `api/corporate-guide/download.ts` — Neon insert + Resend dual-send (admin notification + branded delivery email) with `delivered_at` tracking
- [x] Branded delivery email: dual-CTA layout (PDF / video), three-bullet "what's inside" preview, dedicated "next step" booking CTA → `/{en/book,es/reservar}/`
- [x] Form-based capture: `LeadMagnetForm.astro` (full form) + `LeadMagnetCallout.astro` (compact teaser) embedded on `/en/for-hr-managers/`, `/en/services/corporate-package/` and ES mirrors
- [x] Bug fix: `await Promise.all(emailPromises)` before `res.json()` — Vercel was killing the function before Resend completed, leaving `delivered_at` null
- [x] CSP fix: added `*.public.blob.vercel-storage.com` to `media-src` so the video plays on the page itself
- [x] Sentry SDK config (`sentry.client.config.mjs`): filter browser-extension noise (`removeHighlight`, `tapAt`, `onLoad`, SVG `className.indexOf`, duplicate-identifier syntax errors) so the inbox surfaces real bugs only
- [x] Neon table: `corporate_guide_leads` with UTM tracking, source page, referrer, user agent

### 2026-04-16 — Post-Launch Bug Fixes + Capstone Upload (v2.1.0)
- [x] Fixed FinalShiftCard text invisible on unit-10 after hard refresh (CSS cascade layer issue — `.site-container p { color: inherit }` overrode Tailwind `text-*`; fixed with base color + `!important` modifiers)
- [x] Rebuilt capstone upload: switched from `fetch` POST to `@vercel/blob/client` `upload()` — bypasses Vercel's 4.5 MB serverless body limit; files go browser→CDN directly
- [x] Added upload progress bar to CapstoneUploadForm
- [x] Lowered file size limit to 25 MB with clearer hint text ("A 90-second recording is typically under 5 MB")
- [x] CSP hardening: added Sentry ingest, Cloudflare Insights, `*.public.blob.vercel-storage.com`, `vercel.com` (blob API), `worker-src blob:` for Sentry web worker
- [x] Installed Sentry error monitoring (org: cushlabsai, project: ny-eng)
- [x] Fixed Clerk `ERR_NAME_NOT_RESOLVED` causing React hydration error #418 on every page — moved ClerkProvider to `(auth)` route group in ny-ai-chatbot so public routes no longer load Clerk

### 2026-03-04 — Foundation Sprint
- [x] Google Search Console API integration (5 scripts)
- [x] IndexNow protocol setup (Bing/Yandex/DuckDuckGo)
- [x] Bing Webmaster Tools verification + API integration
- [x] Sitemap submitted to Google + Bing
- [x] All 53 URLs submitted via IndexNow
- [x] All URLs submitted via Bing Webmaster API
- [x] Old WordPress sitemaps cleaned up from GSC
- [x] CSP fix: contact form (formspree.io)
- [x] CSP fix: quiz submissions (ny-eng.vercel.app)
- [x] Fixed 20 meta descriptions (too long → under 160 chars)
- [x] Fixed 8 blog post titles (too long → under 60 chars)
- [x] Fixed 2 broken category links (5 blog posts)
- [x] Added redirects for broken category URLs
- [x] Internal cross-links added to all 16 EN blog posts
- [x] Internal cross-links added to all 17 ES blog posts
- [x] Structured data verified live (FAQ, Article, Breadcrumb, Organization, etc.)
- [x] SEO automation workflow added to CLAUDE.md

## SEO Automation Checklist (Per New Post)

Claude executes these automatically after every publish:
1. Build, commit, push
2. Wait for Vercel deploy
3. Submit sitemap to Google (`node scripts/seo/gsc-submit-urls.mjs --sitemap`)
4. Submit new URL to Bing (`node scripts/seo/bing-submit.mjs --url <url>`)
5. Submit new URL to IndexNow (`node scripts/seo/indexnow-submit.mjs --url <url>`)
6. Update `astro.config.mjs` blog translation mappings
7. Generate social media content (LinkedIn, Twitter, Facebook)
8. Verify structured data on new page

## Service Pages Without Blog Support

These service pages need blog posts driving traffic to them:

| Service Page | Status | Blog Posts Linking |
|-------------|--------|-------------------|
| `/en/services/technical-sales-english/` | ⬜ No blog support | Post #7 planned |
| `/en/services/logistics-english/` | ✅ Post #2 written | Post #2 |
| `/en/services/interview-prep/` | ✅ Post #3 written | Post #3 |
| `/en/services/startup-founders/` | ⬜ Weak support | Post #6 planned |
| `/en/services/medical-english/` | ⬜ No blog support | Need to plan |
| `/en/services/public-speaking-english/` | ⬜ No blog support | Need to plan |

## Bing API Credentials

- **API Key**: `756a56664bea4d73b3486fd0d44b5fc8`
- **Submit URL**: `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlBatch?apikey=<key>`
- **Script**: `scripts/seo/bing-submit.mjs`

## Backlink Content Strategy

Linkable asset posts designed to attract backlinks from ESL blogs, nearshoring publications, HR platforms, and business media.

| # | Status | Title (EN) | Backlink Target | Approach |
|---|--------|-----------|-----------------|----------|
| B1 | ⬜ NotebookLM | The State of English in Mexico's Tech Industry: 2026 Report | HR blogs, nearshoring pubs, Mexican tech media | Needs real data: EF EPI, CSOFT, nearshoring stats |
| B2 | ✅ Written | Mexico vs. US Workplace Communication: The Complete Guide | Cross-cultural training sites, relocation blogs | Published 2026-03-30 |
| B3 | ✅ Written | 50 English Words Mexican Professionals Mispronounce | ESL blogs, language learning sites, Reddit | Reference content — shareable, bookmarkable |
| B4 | ✅ Written | The Nearshoring English Gap: How Miscommunication Costs $1.2T | Business media, nearshoring consultancies | Published 2026-03-31, EN + ES |
| B5 | ⬜ NotebookLM | English Proficiency by Industry in Mexico: Sector Rankings | Industry associations, talent acquisition blogs | Needs benchmarking data: EF EPI, IMCO, Deloitte |
| B6 | ⬜ Planned | The Executive English Assessment Framework (Free Tool) | HR departments, executive coaching blogs | Interactive framework — pairs with quiz system |

### NotebookLM Research Sources (for B1, B4, B5)

Feed these into NotebookLM to generate unique data insights:
- EF English Proficiency Index (annual reports, Mexico section)
- Nearshore Americas industry reports
- Deloitte/KPMG nearshoring studies (Mexico talent landscape)
- IMCO labor market reports
- CSOFT International language services reports
- Manpower Group Mexico talent shortage surveys
- Mexican Association of HR Directors (AMEDIRH) data

## Completed SEO Work — 2026-03-29

- [x] Hardened blog SEO validator (requires seo.title when title>60, seo.description when excerpt>160)
- [x] Fixed 22 indexable pages not in sitemap (added noindex to meme portfolio role pages)
- [x] Fixed ES blog index description (47 chars → 134 chars)
- [x] Fixed ES negotiation script description (108 chars → 152 chars)
- [x] Removed stale test-widget.html
- [x] Fixed Python audit script Unicode crash on Windows
- [x] Published B3: 50 English Words Mexican Professionals Mispronounce (EN + ES)

## Completed Course Builds

### Course #1 — Beginner: "First Steps Into English" ✅
- Free course targeting A0-A1 Spanish speakers
- EN + ES mirror pages with hreflang
- CTA: book strategy session

### Course #2 — Intermediate: "Building Fluency" ✅
- Free course targeting B1-B2 Spanish speakers
- 10 units + final exam, EN + ES mirrors
- Modal-driven, sentence-construction-focused
- CTA: book strategy session

### Course #3 — Advanced: "Speak with Confidence" ✅ — shipped 2026-04-13
- Free course targeting B2-C1 Spanish speakers
- 10 units × 3 sections + 20-question final exam
- EN (`/en/course/advanced/`) + ES (`/es/curso/avanzado/`) mirrors with full hreflang
- 5 reusable React components: `WordPairLab`, `ErrorSpotter`, `SentenceTransformer`, `MinimalPairDrill`, `WordBuilder`
- Azure Neural TTS throughout: `en-US-AvaNeural` (English), `es-MX-DaliaNeural` (Spanish)
- Speaking task stubbed as strategy-session CTA at end of exam

### Course #4 — Executive: "Communicate Like a Leader" ✅ — shipped 2026-04-16
- Free (Phase 1) course targeting C1-C2 executives, founders, senior professionals
- **The productized version of Robert's 1-on-1 executive coaching** — drill-based, speaking-first
- 10 units × 3 sections + recorded capstone presentation (90-sec exec update)
- EN (`/en/course/executive/`) + ES (`/es/curso/ejecutivo/`) mirrors with full hreflang
- **8 new drill components**: `VerbUpgradeLab`, `WeakStrongElite`, `StructuredResponseBuilder`, `ConnectorDrill`, `StoryBuilder`, `ImpromptuScenario`, `RapidRepeat`, `FinalShiftCard`
- Reused from Advanced: `AudioButton`, `SentenceTransformer`
- Azure Neural TTS on every English content element
- **Pedagogy**: Weak → Strong → Elite (C2) tier, named frameworks (Cause→Action→Outcome, Problem→Impact→Solution→Recommendation, Context→Tension→Insight→Action→Outcome), Rapid Repeat memory anchors, Final Shift transformation cards
- **Capstone funnel**: recorded presentation → email (48hr personal feedback) OR strategy session (the conversion event)
- **~130+ individual drills** across: verb precision, filler elimination, structured responses, connectors, storytelling, impromptu frameworks, tone control, meetings, feedback, negotiation
- **Pre-publish audit**: content quality review (duplicate drill removal, unique coaching notes), Mexican Spanish translation audit (standardized Perspectiva, fixed reflexive verbs, fixed non-standard vocabulary), SEO metadata audit (120-155 char descriptions, <60 char titles)
- **Phase 2 planned**: Stripe paywall, recommended bundle: course + strategy session at $299
- Full plan: `docs/EXECUTIVE-COURSE-PLAN.md`

### Shipped 2026-11-23 — collocations by job, Conversation Briefings, and three data-driven master classes
- **"The Right Words for the Job"** (Robert's artifact): general collocations reference + drill under Verb Patterns (PR #319), then seven job-role versions — logistics, finance, IT managers, software developers, doctors, surgeons, salon owners — at `/en/course/verb-patterns/collocations/<role>/` (PR #320). Role content lives in `src/data/collocations/roles/`.
- **Conversation Briefings** (`/en/course/conversation/`, `/es/curso/conversacion/`, PR #320): five vocabulary pages — American politics (Robert's artifact), Catholicism, Protestant Christianity, American suburbs, professional networking. Content in `src/data/conversation/`.
- **Three master classes on one shared lesson engine**, ten lessons each, EN + ES:
  - Speak to Persuade (`/en/course/persuasive-speaking/`) — Aristotle's triangle, built from Robert's "Observe, Infer, Narrate" class deck and its six pictures.
  - Disagree Without Damage (`/en/course/productive-conflict/`) — peer conflict, de-escalation, debate. Deliberately does not re-teach the Executive Pushback frameworks.
  - Writing Better (`/en/course/business-writing/`) — Robert's writing artifact, rewritten from academic to business examples.
- **How to add a course or lesson:** a lesson is one file in `src/data/masterclass/<course>/` in the block format defined in `src/data/masterclass/types.ts`; register it in `src/data/masterclass/index.ts` and add its tkey to `src/lib/i18n.ts`. One component renders every block, so no page code is needed.
- **Not yet done:** none of the new Spanish, and neither religion briefing, has had a human read. No audio on the new courses (the older courses have Azure TTS on every phrase).

## Future Initiatives

- [ ] Social media API integration (LinkedIn, Twitter/X, Facebook)
- [ ] Automated social media content generation on publish
- [ ] Bing Webmaster performance data pull script
- [x] Google Business Profile — active, spam reviews removed 2026-03-29 (see [GMB-LOG.md](./GMB-LOG.md))
- [x] Backlink content strategy (see above)
- [ ] Backlink outreach execution (guest posts, HARO, broken link building)
- [ ] Microsoft Clarity integration (free heatmaps/session recording)
- [ ] Template this SEO solution for other CushLabs repos
