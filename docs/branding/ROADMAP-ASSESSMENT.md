# Roadmap assessment — Brand Kit 2.1 against the repository

**Date:** 2026-12-20 · **Scope:** a review of [`WEBSITE-REBRANDING-ROADMAP.md`](WEBSITE-REBRANDING-ROADMAP.md)
and the four documents beside it, against what the code and the pilot actually show.
This is advice for Robert. It changes no decision in those documents.

## How the package was integrated

- `HOMEPAGE-STRATEGY.md`, `WEBSITE-REBRANDING-ROADMAP.md` and `LEARNING-BRAND-KIT.md` are the
  package text.
- `BRAND-FOUNDATIONS.md` and `MARKETING-BRAND-KIT.md` open with the package text. Below it, under
  "Implementation reference", sits the measured detail the pilot produced (contrast figures, type
  scale, the opt-in mechanism, component notes, file map). The package text wins where they differ.
- `BRAND-KIT-V2.md` is unchanged apart from the banner pointing to its successors.
- Links to the private ChatGPT library were removed. This repository is public, those links only
  open for Robert, and the same artwork is in [`character-universe/`](character-universe/ASSET-MANIFEST.md).

## Conflicts

1. **Phase order against how the site is built.** The roadmap goes homepage, then services and
   booking, then courses, then the rest. The inventory found that the brand cannot be switched on
   by changing variables: the site uses about 16,400 stock Tailwind colour classes in 362 files and
   only about 500 theme-variable classes. Each page type has to be rebuilt on the new components.
   That makes the order a question of which templates cover the most pages for the least risk, and
   the roadmap has no groundwork phase before Phase 3.
2. **The header, footer and chat restyle cannot stay an overlay.** On the pilot pages it is done
   with `body:has(.bk2)` rules that override Tailwind classes with `!important`. That is right for
   a contained pilot and wrong as the permanent state. Before Phase 3 the three shared components
   need a proper variant, or every later header edit risks breaking the overlay silently.
3. **"One visible booking action" in the header against the current header data.** The header's
   only button is "Contact", in both languages, from shared data files. Changing it changes every
   page on the site at once. It needs its own decision and cannot ride along with the homepage.
4. **Homepage before booking page.** Phase 2 ships a homepage whose every button leads to a page in
   the old design that calls the session by a different name. The booking page (Phase 3) should
   ship with the homepage.
5. **The Spanish headline.** The strategy proposes a new one; the site has a deliberate one; the
   concept offers a third. Three candidates, one decision, in `homepage/README.md`.
6. **Scenario text on the Spanish scenario page.** The approval says fixed English teaching
   examples stay in English. The live Spanish page shows the board member's question and the weak
   answer in Spanish, and the pilot kept that. The model answer is in English. Either is
   defensible; it is recorded here because it departs from the letter of the approval.

## Missing requirements

- **A measurement baseline before the homepage changes.** Bookings are not recorded anywhere a
  report can read. Without the events in `homepage/README.md` section 5 going live first, there
  will be no "before".
- **Photography.** Direction A puts Robert in the hero. The repository holds one confirmed photo
  of him, 900 px wide.
- **Form controls and long-form text.** The kit has no styles for inputs, selects or article
  prose. Booking, contact, quizzes and 50 articles per language need them.
- **Inline fonts.** 319 inline `font-family: 'Noto Sans KR'` attributes in 221 files beat any
  scoped rule. They have to be removed before those pages can take the new type.
- **React islands.** 33 course components carry about 1,160 colour classes and do not inherit the
  page scope. The roadmap does not mention them.
- **Structured data tied to markup.** `ServiceFAQ.astro` emits the FAQ schema itself; swapping the
  component drops `FAQPage` on 12 service pages unless the new one emits it too.
- **A naming decision for the free call**, applied to header, footer, FAQ and booking page.
- **Claims clean-up**: "150+" against "100+", hard-coded stars, the unlabelled sample score, the
  ROI sentence, the 30-day roadmap promise.
- **The live-site check.** After any phase that deploys, `node scripts/seo/live-check.mjs` must
  print PASSED. The roadmap's checklist does not name it.
- **A second checkout is writing to the same folders.** The main checkout holds uncommitted work
  under `docs/branding/character-universe/` and `src/assets/images/brand-v2/` that did not come
  from this branch. It will collide with this branch when both are committed. Robert decides
  which one owns those folders.

## Dependencies

- Homepage code depends on: concept approval, the headline, the credential, the header decision,
  measurement events live, and the booking page restyle.
- Phase 3 depends on: a real header and footer variant, form controls, the FAQ component emitting
  schema.
- Phase 4 depends on: extracting a lesson shell (75–87% of each leveled unit file is repeated
  boilerplate; one shell turns 58 hand edits per language into one), and a plan for the islands.
- Phase 6 depends on: prose styles.
- Final character art depends on reference sheets, which do not block any phase above.

## Opportunities

- **Cut the English homepage in half.** The concept is about half today's phone length and puts
  the second booking button after proof instead of after four free offers.
- **Reuse the course scenario as the demonstration.** The homepage's before-and-after is the real
  board-meeting scenario, linked. It proves the method with material that already exists and
  gives the free courses a reason to be on a sales page.
- **`ui/Button.astro` is imported by 177 files.** A brand variant there is the single
  highest-leverage change in the rollout.
- **Engines before hand-written pages.** Master classes (33 pages), articles (50), quiz flow (38)
  and resources (22) each sit behind one template.
- **Retire dead homepage code** (unused stats, logo strip with placeholder logos, template CTA)
  when the homepage is rebuilt.

## Recommended sequence

Each step ends with Robert's approval. Nothing deploys without it.

1. **Close the six-page pilot.** Independent review, fixes, report, draft pull request marked
   do-not-merge.
2. **Homepage decisions.** Concept, headline, credential, header button, photography.
3. **Measurement first.** Add the booking and button events on the current site, as its own small
   release, so a baseline starts accumulating.
4. **Groundwork, invisible to visitors.** Header, footer and chat variants that replace the
   overlay; form controls; prose styles; FAQ component with schema; brand variant on `Button`.
5. **Homepage and booking page together**, English and Spanish, one release.
6. **Coaching and corporate pages**, by template: the ten standard service pages, then the
   corporate program.
7. **Course engines**: the remaining 19 scenario pages, then master classes, conversation and
   collocations.
8. **Lesson shell**, then the leveled units and exams through it.
9. **About, testimonials, legal, blog lists and articles.**
10. **Quiz family and free resources**, last: the heaviest templates and the least commercial.
11. **Remove the old theme** only when the inventory shows no page still depends on it.

Steps 3 and 4 are the difference from the roadmap. Both are small, and both make every later
step cheaper and measurable.

## Agreed on 2026-12-21

The review of this assessment accepted the sequence above, with these additions:

- Measurement goes in before the redesign, but the homepage does not wait for a large sample. The
  site's traffic is too small for that.
- Confirmed bookings are tracked separately from button clicks and booking-page visits. No name,
  contact detail or coaching content is ever sent in an event.
- The homepage and the booking journey are redesigned together, in both languages.
- Pilot-only CSS overrides are replaced by proper component variants before the homepage ships.
- Commercial pages come before course and resource templates.
- Search health is a release requirement: see section 6 of
  [`homepage/README.md`](homepage/README.md).
- Repository visibility stays as it is until private-repository deploys have been tested.
- One writer per shared folder: see section 7 of the same file.

## Current release sequence (authoritative, 2026-12-21)

This section replaces any earlier sequence in this document or in the roadmap. Each release is its
own branch cut from `main`, with its own review and its own approval to deploy. The pilot branch
is never merged.

- **Done.** The privacy fix to the booking wizard (pull request 360), merged and verified on
  production on 2026-12-21.
- **Before release 1. The measurement release.** A small event counter on the existing booking
  service, described in `MEASUREMENT-PLAN.md` section 5, so the baseline starts before the new
  homepage. Revised by Robert on 2026-12-21: measurement is required, at no recurring cost.
- **Release 1. The path to a booked call.** Shared groundwork that changes no unmigrated page; the
  full-width header and footer; the homepage; booking, thank-you and contact. Template families 01
  and 04.
- **Release 2. Commercial and trust pages.** Coaching service pages, corporate pages, about,
  testimonials, FAQ. Families 02, 03, 05, 06, 07.
- **Release 3. Courses.** Libraries, course overviews, lessons, drills and final exams. Families
  08 to 11. The shared lesson frame is migrated here, not earlier.
- **Release 4. Quizzes, blog, free resources, legal.** Families 12 to 19.
- **Release 5. Utility pages and retirement.** Families 20 and 21, then removal of the old font,
  old colour utilities and the pilot override stylesheet.

Preview order, set by Robert on 2026-12-21: booking sequence with its failure states, private
coaching, corporate training, contact. Previews live in `docs/branding/previews/`.

Hosting: the site stays on Vercel Hobby (Robert, 2026-12-21); the accepted risk and the Cloudflare
contingency are recorded in `HOSTING-ELIGIBILITY.md`.
