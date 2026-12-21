# Template inventory

**Status: authoritative as of 2026-12-21**, measured on a clean build of this branch after the
dependency reinstall. Every built page is assigned to exactly one family by
[`tools/inventory-check.mjs`](tools/inventory-check.mjs); run it after any build:

```
node docs/branding/tools/inventory-check.mjs dist
```

It exits with an error if a page is unassigned or if English and Spanish counts differ.

## Totals

| What                                                           | Pages |
| -------------------------------------------------------------- | ----: |
| Public pages, English                                          |   356 |
| Public pages, Spanish                                          |   356 |
| **Public pages (what the bilingual gate counts)**              | **712** |
| Internal developer pages (`/dev/…`, own layout, not rebranded) |    11 |
| Print sheets (`/print/…`, own stylesheet, PDF sources)         |     4 |
| Root not-found page (`/404.html`)                              |     1 |
| **Built pages**                                                | **728** |

The 16 pages outside the two language trees are legitimate exceptions. Only the root not-found
page is in scope for the rebrand; it is handled with the utility family.

## How to read the families

- **Kind.** _Template_: one file renders every page; change it once. _Frame_: a shared shell with a
  hand-written body per page. _Hand-written_: each page is its own file.
- **Journey.** 1 private coaching (revenue), 2 corporate programs (revenue), 3 free learning
  (trust and discovery).
- **Release.** The release that migrates the family (see `ROADMAP-ASSESSMENT.md`).
- Counts are per language. Spanish mirrors English in every family.

## Commercial

### 01 Homepage — 1 page — release 1

- **Kind:** hand-written, composed of section components. English and Spanish are built
  differently today (English uses `FreeCourses`, `QuizPromotion`, `RecentPosts`; Spanish has four
  inline sections). They are rebuilt as one design.
- **Files:** `src/pages/en/index.astro`, `src/pages/es/index.astro`.
- **Addresses:** `/en/` · `/es/`
- **Journey:** 1. **Main action:** book the free 30-minute call. **Secondary:** corporate
  program, free resources.
- **Interactive:** FAQ accordion (`HomepageFAQ.tsx`).
- **Structured data to keep:** Organization, WebSite, ProfessionalService with offers, Person,
  FAQPage. The FAQPage content must match the visible questions.
- **Search:** highest-authority page; 24 body links in English today. The approved concept drops
  16 of them; no page becomes an orphan (measured).
- **Imagery:** one real portrait of Robert (hero), three client photographs. A new portrait is
  wanted; development does not wait for it.
- **Difficulty:** medium. Approved concept exists.

### 02 Coaching service pages — 12 pages — release 2

- **Kind:** 10 pages share six section components (`InnerHero`, `Challenge`,
  `MethodologySection`, `FeaturedTestimonial`, `CtaSection`, `ServiceFAQ`) with content in each
  page's frontmatter. `services/index` (164 lines) and `services/ongoing-coaching` (308 lines)
  are hand-written.
- **Addresses:** `/en/services/executive-english/` · `/es/servicios/…`
- **Journey:** 1. **Main action:** book the free call.
- **Interactive:** FAQ accordion.
- **Structured data:** `ServiceFAQ` emits FAQPage itself (56 questions across the family);
  `ongoing-coaching` carries its own Offer data. A replacement FAQ part must keep emitting it.
- **Imagery:** client photograph in the featured testimonial; no stock photography.
- **Difficulty:** medium. Six component variants restyle ten pages.

### 03 Corporate pages — 4 pages — release 2

- **Kind:** hand-written long sales pages: `services/corporate-package` (551 lines),
  `for-hr-managers` (704), `corporate-english-training-guadalajara` (249), plus the audit guide
  (`AuditGuide.astro`, data-driven).
- **Journey:** 2. **Main action:** corporate inquiry or guide download.
- **Forms:** `LeadMagnetForm.astro` (posts to `/api/corporate-guide/download`).
- **Structured data:** inline Service and Offer data in the page body, FAQPage. A body rewrite
  can delete it; nothing in the live check covers service pages yet, so a check is added in this
  release.
- **Imagery:** real comparison table, deliverables; client names only where published.
- **Difficulty:** high. Bespoke markup, a form, inline data.

### 04 Booking and contact — 3 pages — release 1

- **Kind:** `book` (`BookingPageLayout.astro` → `BookingFormSteps.astro`, 1,086 lines with an
  inline script), `contact` (`forms/Contact.astro`, Formspree), `thank-you`.
- **Addresses:** `/en/book/` · `/es/reservar/`, `/en/contact/` · `/es/contact/`,
  `/en/thank-you/` · `/es/thank-you/`
- **Journey:** 1 and 2. **Main action:** complete the booking; send the message.
- **Interactive states to design and test:** date selection, time slots, details, validation
  errors, no appointments available, loading, submitting, success, slot taken, rate limited,
  failed request and recovery, double submission.
- **Constraints:** the script finds elements by id and class; the booking API is the Cloudflare
  Worker; read `docs/BOOKING-CONFIRMATIONS.md` before touching it. Global CSS forces the old
  typeface on form controls.
- **Found during this inventory:** the booking script writes the visitor's name and email to the
  browser console on submit. Removed ahead of release 1, as its own change (pull request 360).
- **Difficulty:** high. A restyle can break booking without failing the build.

## Trust

### 05 About — 1 page — release 2

Hand-written (339 lines). Journey 1. Main action: book the free call. Needs a portrait hero and a
credentials block that follows the claims policy (no career-year totals). Difficulty: low.

### 06 Testimonials — 7 pages — release 2

Template (`TestimonialsGrid.astro`, data in `src/data/testimonials/`): index plus six industry
pages. Journey 1. Real photographs and unaltered quotations. Difficulty: low.

### 07 FAQ — 1 page — release 2

Hand-written with a segmented accordion; FAQPage data with 29 questions. Journey 1. The first-call
name is aligned here. Difficulty: low.

## Learning

### 08 Course libraries — 2 pages — release 3

`courses/index` is already in the new brand on the pilot branch; `classes/index` is a noindex
share page (308 lines). Journey 3. Inline ItemList of 13 courses and FAQPage. Difficulty: low.

### 09 Course overviews — 13 pages — release 3

- 3 master-class hubs from one template (`MasterclassHub.astro`), 1 conversation hub
  (`ConversationHub.astro`), 9 hand-written overviews (289–462 lines). The Drive the Decision
  overview is done on the pilot branch and becomes the generic overview.
- Journey 3. Main action: start the first lesson. Secondary: book the free call.
- Interactive: `CourseProgress.tsx`. Structured data: Course.
- Difficulty: medium.

### 10 Lessons, scenarios, drills and references — 148 pages — release 3

| Group                                                 | Pages | Kind                                               |
| ----------------------------------------------------- | ----: | -------------------------------------------------- |
| Leveled units and the Executive capstone              |    51 | Hand-written; 75–87% of each file is a repeated frame |
| Master-class lessons                                  |    30 | Template (`MasterclassLesson` + `LessonBlocks`)    |
| Verb Patterns lessons and diagnosis table             |    13 | Hand-written                                       |
| Past Tenses lessons, comparisons, cheat sheet, plan   |    12 | Hand-written                                       |
| Drive the Decision scenarios                          |    10 | Template (`DriveScenarioPage`); new design exists  |
| Collocations reference, drill and role pages          |    10 | Templates                                          |
| Conversation topics                                   |     8 | Template (`TopicReference`)                        |
| Executive Pushback lessons                            |     6 | Frame (`PushbackLessonLayout`)                     |
| Pushback and Drive the Decision extras                |     8 | Hand-written                                       |

- Journey 3. Main action: complete the lesson, go to the next.
- Interactive: 33 React parts in `src/components/course/` (6,745 lines, 1,161 direct colour
  classes): audio, sentence builder, self test, pronunciation drill, progress.
- Structured data: Article or LearningResource on every page (the live check enforces this).
- Imagery: illustrated colleagues are allowed here, labelled as fictional.
- Difficulty: high by volume. One shared lesson frame turns 51 hand edits into one.

### 11 Final exams — 8 pages — release 3

Frame: a short hand-written shell around `CourseExam.tsx` (635 lines). States: question, answered,
result tiers, retake. `npm run validate:exam-pools` guards the question data. Difficulty: medium.

### 12 Quiz and assessment landings — 6 pages — release 4

`assessments/index` (264 lines), `quiz/index` (1,448 lines) and four role landings (1,211–1,241
lines each, of which 714–1,235 are page-level styling). Journey 3 into 1. Main action: start the
quiz. Structured data: Quiz. Difficulty: high; the styling is rewritten, not adjusted.

### 13 Quiz question screens — 30 pages — release 4

Two route templates, noindex. States: unanswered, selected, progress, last question. Difficulty:
medium.

### 14 Quiz results and reports — 8 pages — release 4

Two route templates plus `QuizReport.tsx` and `report.css` (652 lines). Email form on results.
Main action: read the result, then book the free call. Difficulty: medium.

## Editorial and utility

### 15 Blog lists and categories — 21 pages — release 4

Templates (`PaginatedBlogLayout`, `BlogList`, category route). Journey 3. Difficulty: low.

### 16 Blog articles — 50 pages — release 4

One route file per language over Markdown. 31 of the 50 English posts contain hand-written HTML
or classes, so the article style is proven on the legal pages first. Structured data: BlogPosting,
BreadcrumbList, FAQPage where present. Main action: the related coaching or learning resource.
Difficulty: medium.

### 17 Free resource directory — 1 page — release 4

`FreeResourcesHub.tsx` with a filter. Difficulty: low.

### 18 Free resource pages — 21 pages — release 4

One React part renders the whole page body (`GenericFreeAsset.tsx`, 1,097 lines). Difficulty:
medium.

### 19 Legal — 4 pages — release 4

Markdown in near-identical wrappers. First user of the article style. Difficulty: low.

### 20 Utility — 4 pages — release 5

Site index, not-found page, and two noindex chat pages. The root `/404.html` goes with them.

### 21 Meme gallery — 11 pages — release 5

Template (`MemeGallery.astro`, `MemeLightbox.tsx`), noindex. Difficulty: low.

## Shared parts every family depends on

| Part              | File                                   | Used by                      | Note                                                                 |
| ----------------- | -------------------------------------- | ---------------------------- | -------------------------------------------------------------------- |
| Layout            | `src/layouts/Base.astro`               | all 712                      | Head, header, footer, chat button, three site-wide data nodes        |
| Header            | `src/components/Header.astro`          | all                          | 689 lines; gains a brand setting in release 1                        |
| Footer            | `src/components/Footer.astro`          | all                          | Same                                                                 |
| Chat button       | `src/components/chat/ChatLauncher.astro` | all but the chat pages     | Third-party widget sets its own inline styles                        |
| Button            | `src/components/ui/Button.astro`       | 177 files                    | Highest-leverage single part                                         |
| Inner hero        | `sections/InnerHero.astro`             | 42 files                     | Carries an inline font setting                                       |
| Service sections  | `sections/…` (five parts)              | 20–28 files each             |                                                                      |
| Lead form         | `sections/LeadMagnetForm.astro`        | 9 files                      |                                                                      |

## What blocks a simple restyle

- 16,409 direct colour classes in 362 files; the theme settings reach about 3% of them.
- 319 inline font settings in 221 files. Removed family by family, never in one sweep, so
  unmigrated pages do not change.
- 56 page files and 28 components carry their own style blocks.
- Global rules force the old typeface on inputs, selects and text areas.
- A shared template that imports brand files leaks them to every page using that template.

## Not migrated

Imported by nothing and left alone: `ThemeSwitcher.astro`, `widgets/Features2`, `Features3`,
`Steps`, `sections/SingleTestimonial`, `team/*`, `free/AssetCard`, `seo/HowToSchema`,
`hero.css`, and nine unused colour themes in `global.css`. They are deleted in release 5 after
the checks in the global "before deleting" rule.
