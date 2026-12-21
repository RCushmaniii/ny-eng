# Brand Kit 2.0 — three-page pilot report

2026-12-20. Branch `feat/brand-v2-three-page-pilot`. **Not merged, not deployed.**

- Brand document: [`../BRAND-KIT-V2.md`](../BRAND-KIT-V2.md)
- Before and after gallery: [`index.html`](index.html) (open the file in a browser)

## 1. What was built

| Page | What changed |
| --- | --- |
| `/en/courses/` | New opener with a five-step level ladder; five leveled course rows; a featured master class; seven master-class cards that open with a phrase from the class; a "which one" list for the master classes; Robert and three client quotes; FAQ. |
| `/en/course/drive-the-decision/` | Opener with the real question from scenario 2 over a photograph; five-step "how it works"; the thesis on navy; explainer against decider; who it is for; a numbered ten-scenario list; the reflex drill and three companion pages; FAQ. |
| `/en/course/drive-the-decision/board-meeting-burn-rate/` | The setup, the stakes and the question; then "Answer out loud before you read on"; then, behind one button, the weak default beside the model reply laid out move by move with audio, why it works, and your turn. |

Everything else on the site is unchanged, including the header, the footer, the homepage, the
other nine scenarios and every Spanish page.

### Decisions that are Robert's to confirm

1. **The answers are hidden until the learner asks for them.** This is the one change to how the
   lesson works. To undo it, add the word `open` to `<details class="bk2-reveal">` in
   `src/components/brand-v2/ScenarioV2.astro`. The content is in the page either way.
2. **Course lengths are now visible** ("About 10 hours"). They come from the `courseWorkload`
   values already published in each course's structured data. They were never shown to readers
   before. If any is wrong, it is wrong in the structured data too.
3. **On a phone, the library hides each course's outcome list and each master class's
   description**, to keep the page to a reasonable length. The course page opens with the same
   information.
4. **Some library copy was consolidated.** The paragraph "Not sure which one to start?" named all
   thirteen courses. The five level sentences now live in the ladder at the top of the page in a
   shorter form; the eight master-class sentences are kept as a list.
5. **The third move of the model reply is labelled "Levers"**, with "Reframe", "Structure" and
   "Target". These four labels and the two stakes figures (12%, 9 months) are new data on
   scenario 2 only. The move texts add up to the existing model reply exactly; the build fails if
   they ever stop doing so.
6. **English and Spanish now look different** on these three pairs, because the Spanish pages were
   out of scope.

## 2. Verification

Run on 2026-12-20 against the final code.

| Check | Result |
| --- | --- |
| `npm run build` (exam pools, sitemap, description and bilingual-pair gates) | Passed. 588 sitemap checks, 0 errors; 712 pages paired. |
| ESLint on every file created or changed | 0 errors. |
| ESLint on the whole repository | 179 errors, none in a changed file. `main` has 181. Not introduced here. |
| `astro check` | 14 errors, none in a changed file. `main` also has 14. |
| `npm test` | 12 of 12 passed. |
| Title, description, robots, canonical, hreflang, Open Graph, H1, language switch | Identical to the live site on all three pages. |
| Structured data | Same five blocks per page, identical to the live site except `dateModified`. |
| Links in the page body | None lost on any page. The scenario page gained links to the other nine scenarios (the progress rail). Every internal link on the three pages resolves in the build. |
| Horizontal scrolling | None at 320, 375, 390, 768, 1024, 1440 and 1920px, on all three pages, with the answers open and closed. |
| Text at 200% | No overflow in the redesigned content. The site header overflows at 200% on a 1280px screen; that is the existing header and was not changed. |
| Keyboard | Every control is reachable, in reading order, with a visible focus ring. The reveal opens with Enter. |
| Reduced motion | No element animates or transitions. |
| Touch targets at 390px | None under 24 by 24px. |
| Colour contrast | Every text pair is at least 4.5:1 (lowest: white on the B1–B2 badge, 5.09). The table is in the brand document, section 3.3. |
| Audio | The weak default has no audio control. The model reply has one. Against a stand-in for the speech service: loading, playing and stopped states are shown and announced; a second press stops; closing the answers stops; the text sent is exactly the reply on the page. A classic scenario page still plays. |
| Layout shift | 0 on all three pages, desktop and phone. |

**Not verified:** the real speech service. It is a serverless function that exists only in
production, so the audio was tested against a stand-in that returns a one-second clip. The request
is the same one the classic page sends. Screen readers were not run; the markup was reviewed and
the states are exposed, but that is not the same as listening to it.

### Containment

The whole site was built twice, from `main` and from this branch, and every page compared.

- 728 pages in both builds. None added, none missing.
- All 725 pages outside the pilot link **byte-identical CSS**. None mentions the new classes or font.
- 694 have identical HTML. Of the 31 that differ: 19 are the other Drive the Decision scenario
  pages (English and Spanish) and differ in whitespace only, because their shared template now has
  a slot; 12 differ in content that changes on every build (a clock on a development page, random
  component ids on the meme pages and one blog post).

An earlier draft failed this check: the shared scenario template imported the new component, and
Astro attached the new stylesheet to those 19 pages. Nothing looked different, but it was 7 kB of
unused CSS on pages meant to be untouched. It was restructured before this report.

### Page weight

Both builds served from disk and measured the same way (first-party files, text gzipped).

| Page | Desktop before → after | Phone before → after |
| --- | --- | --- |
| Library | 114 → 147 kB | 101 → 134 kB |
| Master class | 111 → 166 kB | 111 → 144 kB |
| Scenario | 109 → 205 kB | 109 → 152 kB |

The pages are heavier. The causes: the new typeface is 27 kB and the old one still loads for the
header and footer (it goes away when those are restyled); the stylesheet adds 8 kB; the two
photographs add 23 to 62 kB where there was no image before. The scenario page no longer loads
React until the learner opens the answers. No lab performance score was measured.

## 3. Independent review

Two reviewers with no knowledge of how the pages were built. One saw only screenshots, before and
after. One read the code and the scenario screenshots as an instructional designer, a code auditor
and an accessibility specialist. This is a self-commissioned review by AI reviewers, not a review
by a person.

### Scores from the visual reviewer (first version)

| Page | Before | After |
| --- | --- | --- |
| Library | 5 | 6.5 |
| Master class | 5.5 | 7.5 |
| Scenario | 5.5 | 8 |

Its verdict: "a real step up, not a repaint", "not yet premium". The scores were given before the
refinement pass below and were not re-scored.

### The twelve questions

| Question | Verdict | Note |
| --- | --- | --- |
| Professionally art-directed? | Partly | Disciplined type and palette; held back by the photographs and one repeated section layout. |
| Recognizable personality? | Partly | The level ladder and the phrase cards are ownable; the rest is competent and neutral. |
| Good together in a portfolio? | Partly | The scenario page is. The footer in the old brand breaks every full-page shot. |
| Matches the content's sophistication? | Yes on the scenario, partly elsewhere | The labelled moves make the teaching visible. |
| Approachable without being childish? | Yes | |
| Professional without being institutional? | Yes | |
| Clear what to do next? | Scenario yes; others partly | Fixed in part: see below. |
| Encourages active participation? | Partly | The answer-first step is real; the three practice rounds are still on the honour system. |
| Extends to a paid app? | Yes | Level tiles, the rail, the labelled reply and the listen button are app components already. |
| Confidence to buy a premium product? | Partly | Proof appears only on the library page. |
| Attractive and usable on a phone? | Partly | Clean, but the library is long. |
| Better, or only modernised? | Better for scenario and master class; partly for library | The scenario page changed how the lesson works. |

### What was fixed after review

- The page gave its own answer away outside the hidden section ("Why it works" and the starter
  phrase quote the model reply). Everything that reveals the answer is now inside the reveal, and
  the two preview cards show the question without the reply.
- A custom property was declared twice, as a colour and as a size. The size won, so the body text
  colour was not applying and one paragraph on navy was legible only by accident. Sizes and
  colours now have separate names, and dark surfaces re-map the text roles once.
- The new stylesheet no longer reaches the 19 sibling scenario pages.
- Links in running text are underlined, not marked by colour alone.
- The listen button: the state is announced from a status region beside the button, not inside
  it; the label says "Stop playback", not "tap"; closing the answers stops the audio; a failed
  audio element can no longer start the browser voice twice.
- The setup and the challenge have headings again (visually hidden). The rail is a list. In-page
  jumps stop below the fixed header. The kit turns its own motion off.
- The library no longer repeats the level list three times, and no longer reuses the scenario
  photograph; the featured panel shows the real question instead.
- Both photographs are set in the brand blue, which takes attention off the generated faces.
- The master class page has a closing "Start with Scenario 1"; one section became a single
  reading column; the reflex drill no longer says the same thing twice.
- Smaller: a stray leading dot in wrapped detail lines, uneven card footers, two-tone card
  headers, an uneven step rule, misaligned chooser rows, two restored sentences of original copy.

### Changed after the outside review of 2026-12-20

Robert passed on a written review of the branch. One point was acted on at once: on a phone the
board member's question sat below the setup, the two figures and the photograph. Below the
two-column layout the question now follows the setup directly, the photograph is a short strip
behind it, and the figures come after. The question is on the first screen at 390px. Desktop is
unchanged.

### What was not fixed, and why

| Finding | Why it stands |
| --- | --- |
| The chat button covers content on a phone and its greeting overlaps the opener card. | It is a site-wide component, outside the three pages. Worth fixing for the whole site. |
| The footer and header are still the old brand. | Out of scope by instruction. It is the largest remaining visual mismatch. |
| The photographs look generated. | No photography was sourced. Toning reduces it; it does not solve it. |
| "Your turn" gives the learner nothing to tick. | A real, device-saved checklist is a product decision (it creates a notion of progress the site does not have). Recommended, not built. |
| Proof appears only on the library page. | Adding client quotes to the other two pages is a content decision. |
| The library is still long on a phone (about 15,300px, was 13,600px). | The page lists thirteen courses. Shortening it further means collapsing courses behind a control. |
| The prompt asks for a "5-sentence" reply; the model reply has six. | Existing course copy, now more visible. One word to change in the data. |
| The sentence splitter would mis-split "U.S. Board". | Display only; all ten current replies split cleanly. Noted in the code. |

## 4. Is it ready for broader adoption?

**As a direction: yes. As a rollout: not yet.**

The scenario page is the strongest evidence. It is a better lesson, not only a better-looking one,
and the system behind it (one blue, one typeface, the language as the picture, rules before boxes)
held up across three very different pages without special cases.

Before it goes further:

1. Robert approves the direction and the six decisions in section 1.
2. The header and footer are restyled. Until then every page is two brands, and the old typeface
   is downloaded alongside the new one.
3. The Spanish versions of these three pages are built, in Mexican Spanish with `tú`.
4. The other nine scenarios get their move labels and stakes, so the scenario layout can replace
   the classic one for the whole class rather than for one page.
5. A decision on photography: commission it, or commit to the typographic approach and drop the
   photographs.

Confidence that the direction is right for this audience: 75%. The remaining 25% is that no one
in the audience has seen it; the review was done by AI reviewers and by me, and the one opinion
that decides it is a Mexican professional's.

## 5. Files

Created:

- `src/styles/brand-v2/foundations.css`, `src/styles/brand-v2/brand-v2.css`
- `src/components/brand-v2/`: `BrandScope`, `Callout`, `ClassCard`, `CourseRow`, `Facts`, `Faq`,
  `Outcomes`, `Pager`, `Persona`, `ScenarioList`, `ScenarioRail`, `ScenarioV2` (all `.astro`)
- `public/fonts/plus-jakarta-sans-latin-wght-normal.woff2`, `public/fonts/plus-jakarta-sans-OFL.txt`
- `docs/branding/BRAND-KIT-V2.md`, `docs/branding/v2-pilot/` (this report, the gallery, 26 screenshots)

Changed:

- `src/pages/en/courses/index.astro` — rewritten; course data, FAQ and structured data unchanged
- `src/pages/en/course/drive-the-decision/index.astro` — rewritten; FAQ and structured data unchanged
- `src/pages/en/course/drive-the-decision/board-meeting-burn-rate.astro` — passes the new body into the template
- `src/components/course/DriveScenarioPage.astro` — two slots added; classic body unchanged
- `src/components/course/AudioButton.tsx` — a `labelled` variant; the default variant's markup is unchanged
- `src/data/drive-the-decision/scenarios.ts` — two optional fields, filled for scenario 2
- `src/data/page-dates.json` — the build stamped the three pages as modified today
- `docs/SESSION_LOG.md`


---

## Brand Kit 2.1 — six-page pilot (added 2026-12-20)

**Still a pilot. Not merged, not deployed.** Screenshots: [`screens/v21/`](screens/v21/).

### What changed since the three-page pilot

- **Three Spanish pages added**: `/es/cursos/`, `/es/curso/dirige-la-decision/` and
  `/es/curso/dirige-la-decision/junta-directiva-burn-rate/`. Titles, descriptions, canonical,
  hreflang, structured data and every link are carried over from the pages they replace.
- **Header, footer and chat launcher restyled on the six pages only**, through
  `src/styles/brand-v2/chrome.css`. The shared header, footer and chat components are not edited.
  The chat greeting bubble is hidden on these pages and the launcher is smaller on phones.
- **Typography-first scenario and course heroes.** The decorative photographs are gone. No
  character was given the board member's role.
- **Real testimonials on the master-class page**, from the published data.
- **A labelled "in development" preview of Executive English** on the library pages, with the four
  approved portraits and lines from the first lesson. One component; removable in one edit.
- **Library on a phone**: shorter introduction, level ladder first.
- **"5-sentence" corrected** in the scenario 2 practice prompt, both languages. The model answer has six.
- Wording fixes found in review: "Sostén numerado" (reads as "bra") is now "Respaldo numerado";
  "Abrir la división" is "Ver la comparación"; the scenario title no longer wraps with the dash
  starting a line.

### Checks run

| Check | Result |
| --- | --- |
| `npm run build` | Passed. 728 pages, bilingual-pairs gate passed (712 pages), description gate passed. |
| Pages outside the pilot, against a fresh build of `main` | 728 pages in both builds, none added or lost. Ignoring hashed file names and whitespace, 36 pages differ: the 6 pilot pages; 18 sibling scenario pages, which gain invisible HTML comments from the slot change and nothing a visitor or crawler reads; and 12 pages whose only difference is a random component id or a clock, which change on every build. None of the 30 non-pilot pages mentions a brand class or the new font. |
| Shared stylesheet on pages outside the pilot | **Changed, and smaller**: 23 Tailwind utilities were dropped and none added (about/EN: 160,392 → 158,620 bytes). They were used only by the three old Spanish pages. No built page still uses any of them (checked 14 class names across the build: 0 pages). No brand rule was added to it. |
| Metadata on the three English pages against production | Title, description, robots, canonical, hreflang, share image and H1 the same; JSON-LD identical apart from `dateModified`; no body link lost. |
| Horizontal overflow, six pages, 1440 and 390 px | None. |

### Independent review

Three fresh reviewers, none told what was built or why: design from screenshots only, language
from the text, code from the diff. Design and language both returned "revise"; their findings
and what was done are in [`../homepage/README.md`](../homepage/README.md) section 9 and below.

### Open after this pass

- **The closing call to action in the footer has a different name and channel per language**
  ("Book My Strategy Session" in English, "Agendar por WhatsApp" in Spanish) and neither matches
  "30-minute diagnostic". It comes from shared footer data, so changing it changes every page.
- **"Master class" and "clase magistral" are both used in Spanish**, including in live titles and
  descriptions. A site-wide term decision, not a pilot edit.
- **Pre-existing Spanish calques** carried over from the live pages ("arquitectura de entrega",
  "defensividad", "items" without an accent, title case in course names). Listed by the language
  reviewer; not rewritten here because the pilot preserves content.
- **The Spanish scenario shows the board member's question and the weak answer in Spanish**, as
  the live page does. The model answer is in English.
- **The library is long on a phone** (about 17,000 px). Collapsing the course cards is the fix.
- **Not verified**: the production speech service, a screen reader, real phones, and any customer.
- **`:has()`** carries the header, footer and chat restyle. Browsers without it (before 2023)
  show the six pages with the current header and footer, which is a safe fallback.
