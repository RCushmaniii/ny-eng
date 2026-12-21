# New York English Teacher — Marketing Brand Kit 2.1
**Owner:** Robert Cushman · **Date:** 2026-12-20  
**Status:** Approved direction for controlled design pilots; implementation and rollout need their own approvals.

## Purpose and scope

Apply the [Brand Foundations](BRAND-FOUNDATIONS.md) to nyenglishteacher.com. Lead with premium personalized executive coaching; corporate training has a secondary commercial pathway; free education and Executive English build trust and awareness. Executive English remains a separate product experience, with its own future [Learning Brand Kit](LEARNING-BRAND-KIT.md).

The full public marketing website is the eventual scope; pilot work may only change authorized pages. Keep marketing and learning layouts distinct. No application changes under `apps/learn` in this initiative.

## Visual direction

- Editorial, confident, warm, adult and restrained. White and Ice Blue canvases, Midnight Navy headings and intentional inverse sections; Lavender sparingly, Gold reserved for executive emphasis and suitable inverse-surface actions.
- Use authentic, authorized personal coaching photography for hero/credibility areas. Avoid empty dark skyline hero treatments, generic stock imagery, excessive color filtering, flag/call-center visuals, and forced grid-of-cards repetition.
- Use language as the visual: real teaching examples, labeled communication comparisons, meaningful professional questions, and the course's verified data. Avoid decorative counts and filler badges.
- The four recurring characters are appropriate for Executive English previews, related Guadalajara/Delayed Launch situations and original fictional teaching material. Their assets do not replace real coaching photographs. Do not misrepresent fictional images as real colleagues or clients.
- For Drive the Decision's board member, retain a neutral illustrated speaker or a typography-led challenge; commission a separate guest illustration if it meaningfully adds context. Do not assign an unrelated role to the core four.
- Use familiar interaction patterns, not visually indistinguishable copies of other brands.

## Layout and responsive system

Inherit the original pilot's 8px spacing base (4, 8, 12, 16, 24, 32, 48, 64, 96), maximum content width 1400px including gutters, 24px mobile to 48px desktop gutters, section padding generally 56–112px, 8/14/22px radii and pill actions. Use asymmetric 5/7 or 4/8 layouts and generous reading widths; balance desktop compositions without leaving empty mobile space. Thin dividers before unnecessary cards. Use two restrained elevation levels; limited 160ms motion with reduced-motion support.

Base guidance: under 720px one column, 720–899px two-column fact/card rows, 900px+ split layouts. These are starting patterns, not reasons to hide information needed for a user's decision. At 390px the reader must reach the first meaningful action without scrolling through a long introduction. Check long Spanish copy and narrow widths.

## Marketing component inventory

| Component/archetype | Purpose | Implementation rule |
| --- | --- | --- |
| Header/navigation | Orientation and next step | Logo unchanged; clear coaching/corporate/free resource navigation and one visible booking action; mobile menu/language switch; scoped until rollout. |
| Homepage hero | Qualify and convert | Implement only after approval of [Homepage Strategy](HOMEPAGE-STRATEGY.md) design concept. |
| Credibility strip / testimonial | Establish trust | Verified claims and roles, authorization, real photos only; avoid implying employers are endorsers. |
| Methodology / teaching comparison | Show distinctive value | Real or explicitly illustrative before/after language; compare meaning and better delivery without fake outcomes. |
| Offer/pricing panel | Clear decision | Current verified offer, format, booking link, no invented urgency. |
| Corporate training panel | Separate B2B path | Employer-facing outcomes and route, no misleading guarantees. |
| Product preview | Introduce Executive English | Character-led, label development status and available capabilities honestly. |
| Course and level navigation | Nurture self-study | A1–A2 blue tints, B1–B2 #2F62F0, B2–C1 New York Blue, C1–C2 Midnight Navy/Gold label; accessible text labels. |
| Master-class overview | Show practical promise | Real scenario example, curriculum, verified duration, clear primary action. |
| Worked scenario | Speaking-first instruction | Situation → question → answer aloud → reveal → weak/model example, labeled moves → audio/rehearsal → own response → navigation. No fake microphone or assessment. |
| FAQ, footer, chat | Remove friction | Existing FAQ/schema parity; one coherent footer action; chat must never obstruct content or primary actions. |

Reuse established `src/components/brand-v2/` components including BrandScope, Facts, Persona, Outcomes, Faq, Callout, Pager, ScenarioRail, ScenarioList, CourseRow, ClassCard and ScenarioV2 where suitable. The original [Brand Kit 2.0](BRAND-KIT-V2.md) records exact existing classes, slots and behavior. Do not destroy current components or introduce a second conflicting design system.

## Content and conversion standards

- Primary action: book a free 30-minute diagnostic on coaching conversion pages. Other actions are local to user intent (e.g. scenario start, corporate program).
- Use `/en/book/` and `/es/reservar/` where current routing is verified, not hard-coded temporary booking service URLs.
- Use verified session price and program details; distinguish individual coaching, corporate program and self-study offers.
- For booking/contact screens: maintain existing functionality, understandable fields and privacy notices; measure qualified inquiries rather than clicks alone.
- SEO: preserve canonical URLs, title/description unless a purposeful approved change, hreflang, schema parity, headings, internal links and crawlability. Preserve content value and avoid unsupported medical/legal/business claims.
- Spanish: equivalent commercial intent, not necessarily identical string lengths. Use natural professional Mexican Spanish and preserve actual English practice specimens.
- Keep image sources in Astro's asset pipeline; optimize responsive sizes and avoid lazy-loading the actual LCP hero image. Do not add heavy animation or unused assets, or load an additional font on excluded pages.

## Asset placement and compatibility

Use the artwork and manifest in [`character-universe/`](character-universe/ASSET-MANIFEST.md) for source assets and approved placements. Proposed marketing production paths: `src/assets/images/brand-v2/characters/` and `src/assets/images/brand-v2/scenarios/` (verify repository conventions first). Existing portraits are narrow 376 × 1016 WebP extracts; check cropping before use in any landscape or full-bleed slot; do not stretch. Store reference and source materials under `docs/branding/character-universe/` if appropriate; use the learning interface concept as reference only, not an actual screenshot or functional UI.

## Pilot containment and release

Run only on `feat/brand-v2-three-page-pilot` unless Robert authorizes another branch. Preserve shared header/footer/chat defaults for non-pilot routes. Opt in per page using an explicit scope or setting; avoid leaking a stylesheet through shared imports. Full dual-build comparison, baseline-vs-new regressions, accessibility, keyboard, real audio as applicable, performance and responsive verification are required. See [Roadmap](WEBSITE-REBRANDING-ROADMAP.md). No merge, deployment or wider migration until approved.

---

## Implementation reference

Everything above is the agreed direction (Brand Kit 2.1 package, 2026-12-20). Everything below is the
repository detail behind it: measured values, exact rules and file locations from the pilot. Where the
two disagree, the text above wins and the difference is a defect to report, not to resolve silently.

### 1. The pilot pages

| English | Spanish |
| --- | --- |
| `/en/courses/` | `/es/cursos/` |
| `/en/course/drive-the-decision/` | `/es/curso/dirige-la-decision/` |
| `/en/course/drive-the-decision/board-meeting-burn-rate/` | `/es/curso/dirige-la-decision/junta-directiva-burn-rate/` |

### 2. How a page opts in, and how the rest of the site stays untouched

1. The page wraps its content in `<BrandScope>` (`src/components/brand-v2/BrandScope.astro`),
   which renders one element with the class `bk2` and imports the kit's stylesheets.
2. Every rule for page content starts with `.bk2`. Every custom property is declared on `.bk2`.
   Nothing is on `:root`, and the kit uses no Tailwind.
3. **Header, footer and chat launcher** are rendered by the shared layout. Their markup is not
   changed. `src/styles/brand-v2/chrome.css` restyles them with rules that all start with
   `body:has(.bk2)`, so they apply only on a page that contains the scope. A page that has not
   opted in is byte-for-byte what it was, and does not even link the stylesheet.
4. The page preloads the typeface in its `head` slot.

**A trap that cost a draft:** Astro links a component's stylesheet from every page that uses the
template importing it, whether or not the component renders. Import `BrandScope` from the page,
never from a shared template. `DriveScenarioPage.astro` takes the new body through a slot for
this reason.

When the kit is adopted site-wide, the values in `chrome.css` move into `Header.astro` and
`Footer.astro` and that file is deleted. It is an overlay for a pilot, not the final structure.

#### Header, footer, chat (2.1)

| Part | Now on a pilot page |
| --- | --- |
| Header | Plus Jakarta Sans; navy links, New York Blue for hover and the current page; the Contact button is a New York Blue pill, not amber; lighter border and shadow |
| Footer | Midnight Navy, not black; section titles as small blue-300 capitals; the booking button is Executive Gold with navy text |
| Chat launcher | Smaller (52 px, 44 px on a phone), white ring, tucked into the corner on a phone; the pop-out greeting is not shown on these pages |

The chat widget is injected by a script from the chatbot service. Its colours and size are
overridden here with CSS; its picture and its behaviour belong to that service. Removing the
greeting is a CSS rule in this repository, so no other site that uses the chatbot is affected.

---

### 3. Layout and space

- **Spacing** is an 8px base with 4px half-steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Page width** is 1400px including gutters, matching the site header so the header and the
  content share one left edge. Gutters run from 24px on a phone to 48px on a wide screen.
- **Sections** are full-width bands with 56 → 112px of vertical padding. A page alternates White
  with Ice, uses Lavender at most once, and has **one** Navy band.
- **Composition is asymmetric.** The recurring layout is a 5/7 or 4/8 split: a heading on the
  left, content on the right. Centred text is reserved for a single moment of instruction (the
  "Answer out loud" pause on the scenario page).
- **Rules before boxes.** Lists are separated by hairlines and numbers. A card (white surface,
  22px radius, soft shadow) is used only for something the visitor acts on or for the one object
  a section is about.
- **Radii**: 8px (small controls), 14px (cards, badges), 22px (feature panels, photographs),
  pill (buttons).
- **Elevation**: two shadows only. Level 1 for a resting card, level 2 for the card that overlaps
  a photograph.
- **Motion**: 160ms, one easing curve, colour and transform only. Everything is switched off
  under `prefers-reduced-motion`.

Responsive behaviour:

| Width | Behaviour |
| --- | --- |
| Under 720px | One column. Buttons go full width. On the library, each course row keeps its promise, length and button; the outcome list is hidden because the course page opens with it. |
| 720–899px | Two-column fact rows and card pairs; openers stay stacked with the picture below the text. |
| 900px and up | Split openers, the 5/7 editorial grid, lists that flow down two columns. |
| 1440px and up | Content stops growing at 1400px; bands continue to the edge. |

Verified at 320, 375, 390, 768, 1024, 1440 and 1920px with no horizontal scrolling.

---

### 4. Imagery

#### The language is the picture

The strongest visual on these pages is the language itself. Each master-class card opens with a
**specimen**: a real phrase or framework from that class, set large, with the correction shown the
way a teacher would mark it (`depend ~~of~~ on`, `I did → I have done`, `Acknowledge → Clarify →
Redirect`). Every specimen was checked against the lesson it comes from. This costs no image
bytes, cannot look like stock, and tells a visitor in one second what they will be able to say.

#### Photography

**2.1 removed the stock photographs.** The two boardroom pictures used in the first pilot were
generated images, and every reviewer saw it. The scenario and master-class pages are now
typography-first: the question card is the picture, staged on a navy block
(`.bk2-stage--plain`). They also became lighter to load.

- **Robert is shown with real photographs**, in full colour. So are clients.
- **No generic corporate stock**, no skylines as a main image, no generated "people in a meeting".
- **A dedicated illustration is commissioned for a scenario only when it earns its place.** If the
  board-meeting scenario gets one: a 4:3 and a 16:7 crop, one room, the moment before the answer,
  space on the left third for the card, navy and blue in the room, natural skin tones, same
  rendering style as the cast reference sheets.

Direction for commissioned photography, when there is a budget:

- Real Mexican professionals in real workplaces in Guadalajara, Mexico City or Monterrey:
  manufacturing, logistics, technology, finance. Mid-conversation, not posed.
- The moment before speaking: someone being asked a question, a room turned toward one person.
- Natural light, cool neutrals, one warm element. Space on one side for a card.
- Robert photographed coaching.

#### The recurring colleagues on the website

The rules are in the foundations document. On the marketing site they appear in exactly one kind
of place: a section that introduces Executive English, built with `CastPreview`. It carries an
"In development" label, says the four are fictional, links to nothing that does not exist, and
points to what a visitor can use today. Today that is one section on the course library.

#### Other devices

- **Question cards.** The challenge a learner faces is a white card with the speaker named.
- **Neutral speaker avatar.** A drawn head-and-shoulders in a navy circle for any speaker who is
  not one of the four colleagues, such as the board member. It marks "someone is speaking to you"
  without pretending to be anyone.
- **Numbered sequences** in New York Blue with hairlines between them.
- **No decorative illustration, no gradients behind text, no icons used as bullets** except the
  check mark in outcome lists.

---

### 5. Components

All in `src/components/brand-v2/`. Each has a header comment describing its props.

| Component | What it is | Variants and options |
| --- | --- | --- |
| `BrandScope` | The opt-in wrapper. Loads the CSS and sets the `.bk2` scope. | `as` (element), `class` |
| `Facts` | A row of figure-and-label pairs, as a description list. | Any number of items; wraps to two columns on a phone |
| `Persona` | The drawn avatar with a name and role. | — |
| `Outcomes` | A checked list of what the learner will be able to do. | Inherits colour on navy |
| `Faq` | Questions and answers using native `<details>`. | — |
| `Callout` | A bordered note. | `tone`: `info`, `success`, `warning`, `error` (documented; not yet used on a pilot page) |
| `Pager` | Previous and next links. | Either side optional |
| `ScenarioRail` | Ten-segment progress links for a scenario set. | Marks the current one with `aria-current="page"` |
| `ScenarioList` | The numbered curriculum, flowing down two columns. | Row count set by the data |
| `CourseRow` | One leveled course: badge, promise, outcomes, length, button. | `level` 1–5 sets the badge colour |
| `ClassCard` | A master-class card, the whole card one link. | `specimen` slot for the phrase |
| `ScenarioV2` | The whole body of a worked-scenario page. | Driven entirely by scenario data |

CSS-only patterns in `brand-v2.css` (no component file needed):

| Pattern | Class | Variants |
| --- | --- | --- |
| Button | `.bk2-btn` | `--primary`, `--secondary`, `--gold` |
| Text link with arrow | `.bk2-go` | — |
| Section band | `.bk2-band` | `--tight`, `--tint`, `--lavender`, `--ruled`, `--inverse` |
| Page opener | `.bk2-opener` | `--split` |
| Editorial 5/7 grid | `.bk2-editorial` | — |
| Photograph with overlapping card | `.bk2-stage`, `.bk2-photo` | `--deep` for a taller card; `.bk2-photo--toned` sets the picture in brand blue |
| Dark surface | `.bk2-band--inverse`, `.bk2-feature`, `.bk2-drill` | Re-maps the text and link roles once, so any component placed on it stays legible |
| Essay column | `.bk2-essay` | One reading column for a section that is an argument |
| Listen button | `.bk2-listen` | `data-state`: `idle`, `loading`, `playing` |
| Reveal | `.bk2-reveal` | native `<details>`; on the scenario page it holds both replies, the analysis and the practice prompt, so nothing gives the answer away before the learner has tried |

One shared component was extended, not replaced: `src/components/course/AudioButton.tsx` gained
`variant="labelled"`, which renders the listen button with a visible label and lets a second
press stop playback. The default variant, used across every other course, keeps its markup.

`src/components/course/DriveScenarioPage.astro` gained two slots, `body` and `head`. The pilot
scenario page fills `body` with `ScenarioV2`; every other scenario, and every Spanish scenario,
fills nothing and renders the unchanged classic body. The template deliberately does not import
anything from the kit: Astro attaches an imported component's stylesheet to every page that uses
the template, and an earlier draft of the pilot leaked the new CSS onto 19 other scenario pages
that way. The build comparison in the pilot report is what caught it.

#### Added in 2.1

| Component | Class or file | Use |
| --- | --- | --- |
| Colleague introduction | `CastPreview.astro`, `.bk2-cast` | The four colleagues with name, role and one real line from the lesson; a status label; "available today" links. All text is passed in, so each language supplies its own |
| Status label | `.bk2-status` | States a product's real status, such as "In development" |
| Client voices | `Voices.astro`, `.bk2-voices`, `--row` | Real testimonials from `src/data/testimonials`. Prints only what the data holds. No company logos: a client's words are not their employer's endorsement |
| Question card without a photograph | `.bk2-stage--plain` | The typography-first hero on the scenario and master-class pages |
| Text a phone can skip | `.bk2-more` | Part of a long introduction that is not shown under 720px. The words stay in the page |
| Shared chrome overlay | `chrome.css` | Header, footer and chat launcher on opted-in pages |

Components that print interface text take a `lang` of `en` or `es`.

---

### 6. Reference influences

Only public marketing pages were inspected. No signed-in product screens of any of these services
were seen, and nothing here claims otherwise.

| Reference | Weight (website) | What was taken | What was left |
| --- | --- | --- | --- |
| Speak | 45% | White canvas, one confident blue, very large tight headlines, pill buttons, phrase cards overlapping photographs, one full-colour band per page | The playful illustration and the consumer tone |
| Coursera | 30% | Dense, scannable course rows with level, length and a single action; grouping by track | The institutional chrome and partner logos |
| Yoodli | 20% | The persona-plus-quote pairing, a lavender second tint, numbered steps for "how it works" | The product mock-ups: the site has no such product to show |
| Maven | 5% | Text-first rows, the instructor as a person | The serif and the dark theme |

For the learning app the weights reverse toward Yoodli (60), Speak (30), Coursera (10): a calmer
canvas, the persona and transcript at the centre, fewer marketing bands.

---

### 7. File map

| Path | What it is |
| --- | --- |
| `src/styles/brand-v2/foundations.css` | The shared values, as custom properties |
| `src/styles/brand-v2/brand-v2.css` | Page components and layouts |
| `src/styles/brand-v2/chrome.css` | Header, footer and chat launcher overlay |
| `src/components/brand-v2/*.astro` | The components |
| `src/assets/images/brand-v2/characters/` | Website copies of the four portraits |
| `public/fonts/plus-jakarta-sans-*` | The typeface and its licence |
| `docs/branding/character-universe/` | Reference artwork and the asset manifest |
| `docs/branding/v2-pilot/` | Pilot report, gallery and screenshots |
