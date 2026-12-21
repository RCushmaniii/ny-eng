# New York English Teacher — Website Rebranding Roadmap
**Owner:** Robert Cushman · **Date:** 2026-12-20  
**Status:** Planning approved; execution is gated by page-pilot and concept approvals. No merge or deployment authorized.

## Objective

Evolve the public website into a premium coaching marketing experience and maintain practical educational content without breaking existing routes, SEO or learning functionality. Do not rebuild hundreds of pages manually. Migrate by archetype/reusable component and protect pages outside the authorized scope.

## Dependencies and phased scope

| Phase | Scope | Gate |
| --- | --- | --- |
| 0 | Confirm [Foundations](BRAND-FOUNDATIONS.md), [Marketing Kit](MARKETING-BRAND-KIT.md), [Homepage Strategy](HOMEPAGE-STRATEGY.md), [Learning placeholder](LEARNING-BRAND-KIT.md); preserve historical V2. Inventory routes, layouts, current components, analytics, asset references and baseline tests. | Confirm files and owner decisions; review working branch before edits. |
| 1 | Existing three English pilot pages: `/en/courses/`, `/en/course/drive-the-decision/`, and `/en/course/drive-the-decision/board-meeting-burn-rate/`. Refine layout, question-first mobile, scoped header/footer/chat. Once English components stabilize, its three actual Spanish counterparts (verify routes). | Six-page EN/ES pilot comparison and independent review; Robert approves direction. |
| 2 | Homepage concepts for `/en/` and `/es/`; premium personal coaching Direction A approved; design and conversion strategy per Homepage Strategy. | Robert approves actual visuals/copy before homepage code. Then scoped EN/ES implementation and verification. |
| 3 | Coaching service pages, corporate program, booking/contact and high-intent landing pages. Rank by business value, actual traffic/intent and risk. | Approve representative page archetypes and working conversion paths. |
| 4 | Course/library, master-class and scenario archetypes beyond the pilot; reuse components and content rather than rewriting all pages. | Representative visual/functional tests; content/SEO parity; approval per batch. |
| 5 | About, testimonials, assessments and resource pages. | Verified claims, accessible forms and functionality; approval per batch. |
| 6 | Blog indexes/articles, remaining public pages and final shared component adoption. | Inventory coverage, visual regression, SEO/build/performance review, final approval. |

The learning application `apps/learn` is explicitly excluded, as are production deployments, major new features, pricing changes and unauthorized marketing claims. User testing with actual professionals should be arranged by Robert; prepare a short script focusing on fit, CTA clarity and scenario comprehension. Record results only when conducted.

## Implementation method and containment

- Work in the authorized pilot branch `feat/brand-v2-three-page-pilot`; inspect working context and preserve uncommitted changes. Do not change other branches.
- Keep current brand defaults on excluded pages. Scope new styles to opt-in wrapper/page setting. The pilot report documented a prior CSS leak from a shared Astro scenario import; explicitly test that it has not returned. Maintain language mappings, navigation and component contracts.
- Keep an asset manifest (filename, source, dimensions, byte size, generation/authentic, persona, allowed use, approval status, target path). No authenticated remote asset URLs embedded in production. Use exact approved portraits, not new generated faces, and do not insert the four curriculum personas into unrelated boardroom roles.
- Keep one writer for shared components and avoid simultaneous edits of shared files; Spanish writer may work only in independent files after stable contracts. Independent reviewer roles: UX/visual, accessibility, bilingual professional language, code/containment. If those roles are unavailable, label alternative method; do not represent self-review as independent human research. Fix material defects regardless of number of review passes.
- Keep code plus docs consistent; historical `BRAND-KIT-V2.md` remains intact with a link to successor documents when the repository owner/agent integrates them.

## Verification checklist

### Visual and usability
- Comparable screenshots on initial production baseline, V2 where applicable and refined pilot. Desktop (1440px) and phone (390px), check additional sizes 320/375/768/1024/1920 as practical.
- Clear first meaningful action on mobile; no obstructive chat greeting, clipped text, broken images, overlapping header or horizontal overflow; long Spanish copy tested.
- Real customer evidence and no misleading product claims. Preserve answer-before-reveal state, valid prompt/model relationship and existing audio behavior; production speech service test or explicit verification gap.

### Technical and accessibility
- Run repository build, applicable unit/integration and lint/type checks; distinguish baseline failures from newly introduced regressions.
- Build baseline and proposed version; compare routes, normalized HTML, CSS/fonts/JS payload of excluded pages, links and intentional data differences. Guard SEO metadata, canonical, hreflang, structured data and sitemap behavior; track deliberate exceptions.
- Keyboard/focus, contrast, semantic headings/controls, reduced motion, zoom/reflow, touch targets, actual screen reader checks where possible; document limitations rather than claiming full compliance from automated checks.
- Compare real asset bytes, first-party transfer size and available mobile performance metrics on same test conditions; no unnecessary new font or JS/CSS on excluded pages. Inspect actual LCP image loading and layout stability. Track improvements as measured, not guaranteed.

### Review and approval
- Present gallery and report with original/V2/V2.1 evidence, actual tests, known limitations, scope boundaries, asset manifest and recommendations.
- No merge, deploy, rollout to excluded pages or learning changes without Robert's explicit approval. A single push/draft PR only when authorized and deployment triggers are confirmed absent. No claims of increased conversion until measured.
- At each phase define rollback/disable mechanism and retain original production defaults until the change is approved. Update architecture and decision docs whenever Robert approves a material change.

## Source record

- [Brand Kit 2.0](BRAND-KIT-V2.md) — original design and technical specification, historical.
- [Pilot gallery](v2-pilot/index.html) and [pilot report](v2-pilot/PILOT-REPORT.md) — original three-page evidence and limitations.
- Character universe Page (private ChatGPT page, owner access) and asset guide.
- Latest decision: Direction A for the premium personal coaching homepage; independent learning product identity; shared brand/character universe. Approved direction does not equal approval of rendered designs or deployments.
