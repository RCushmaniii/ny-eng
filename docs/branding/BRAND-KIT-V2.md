# NY English Teacher — Brand Kit 2.0

> **Superseded on 2026-12-20. Kept as the record of the first three-page pilot.**
> The current documents are [BRAND-FOUNDATIONS.md](BRAND-FOUNDATIONS.md) (colours, type, voice,
> characters), [MARKETING-BRAND-KIT.md](MARKETING-BRAND-KIT.md) (the website) and
> [LEARNING-BRAND-KIT.md](LEARNING-BRAND-KIT.md) (the learning app, a placeholder). Where this
> file and those disagree, those are right. This file is no longer updated.

**Status: PROPOSED — THREE-PAGE DESIGN PILOT.** Not adopted. The current brand stays the
production default everywhere except the three pilot pages on the branch
`feat/brand-v2-three-page-pilot`. Robert decides on adoption after reviewing the pilot.

Written 2026-12-20. Owner: Robert Cushman.

- Review gallery (before and after, desktop and mobile): [`v2-pilot/index.html`](v2-pilot/index.html)
- Verification results and the independent review: [`v2-pilot/PILOT-REPORT.md`](v2-pilot/PILOT-REPORT.md)
- Code: `src/styles/brand-v2/`, `src/components/brand-v2/`

---

## 1. What this is, and how it relates to the current brand

The site had no written brand kit before this document. The current brand lives in two files:
`tailwind.config.mjs` and `src/styles/global.css` (primary blue `#3557c1`, gold `#cc9900`, navy
`#1a1f3c`, Noto Sans for text, Bruno Ace SC for the logo). Brand Kit 2.0 is a candidate
replacement for everything **except the logo**, which is unchanged.

The pilot covers three English pages:

| Page | Address |
| --- | --- |
| Course library | `/en/courses/` |
| Master class overview | `/en/course/drive-the-decision/` |
| Worked scenario | `/en/course/drive-the-decision/board-meeting-burn-rate/` |

What the pilot does **not** change: the site header and footer, the homepage, every other course
and lesson, and every Spanish page. During the pilot the three English pages therefore look
different from their Spanish counterparts (`/es/cursos/`, `/es/curso/dirige-la-decision/` and the
Spanish scenario). That is a known cost of a pilot, not an intended end state.

### How it stays contained

- Every custom property is declared on the class `.bk2`, never on `:root`.
- Every rule in `brand-v2.css` is written under `.bk2` with `bk2-` class names. No Tailwind
  utilities are used, so the two files can be copied into a project that has no Tailwind.
- A page opts in by wrapping its content in `<BrandScope>`. A page that does not, loads none of
  the CSS and none of the font.
- Verified on the built site: see "Containment" in the pilot report.

---

## 2. Brand attributes

The audience is an accomplished professional who is good at their job in Spanish and loses ground
the moment the meeting switches to English. They are not beginners at anything except this.

| Attribute | What it means on the page | What it rules out |
| --- | --- | --- |
| **Confident** | Large, tight headlines. One primary action per screen. Claims stated once. | Hedged copy, three competing buttons, badges that shout "free". |
| **Warm** | Rounded shapes, generous line height, a coach's voice in the second person. | Institutional greys, legal-sounding copy, "learners will be able to". |
| **Precise** | The language being taught is the hero: real phrases, set large. Numbers come from the course data. | Decorative stock imagery, invented statistics, vague outcomes. |
| **Adult** | Navy and one blue, with gold as a rare accent. Restraint. | Mascots, confetti, streak flames, cartoon illustration. |
| **Active** | The page asks the visitor to do something with their voice before it shows the answer. | Passive reading pages, walls of explanation. |

One sentence to test any screen against: **"This was made by someone who understands what happens
to me in that meeting."**

---

## 3. Colour

### 3.1 Palette

| Name | Value | Use |
| --- | --- | --- |
| Primary New York Blue | `#1749D3` | The brand anchor. Primary buttons, links, eyebrows, the accent word in a headline. |
| Blue 700 | `#1239AD` | Hover and pressed states; blue text on tinted backgrounds. |
| Interactive Blue | `#356BFF` | **Fills, large display type and focus rings only.** See 3.3. |
| Blue 300 | `#8FB0FF` | Blue text on Midnight Navy. |
| Blue 200 / 100 | `#C9D8FF` / `#DFE8FF` | Level badges for A1 and A2, quiet fills. |
| Ice Blue | `#EFF4FF` | The tinted page band (page openers, alternate sections). |
| Soft Lavender | `#F2F0FF` | The second tint, used sparingly to separate one section from an Ice one. |
| White | `#FFFFFF` | The default canvas and every card. |
| Midnight Navy | `#101C38` | Headings, and the one inverse band per page. |
| Ink | `#33405A` | Body text. |
| Slate | `#526078` | Secondary text and captions. |
| Line / Line strong | `#DBE3F4` / `#B9C6E3` | Hairline rules and input or button borders. |
| Executive Gold | `#F5A623` | The accent. A button on navy, a rule, the C1–C2 badge. **Never text on white.** |
| Gold 700 | `#8A5A00` | Gold-family text on white or on Gold 100. |
| Success Green | `#119B76` | Icons and fills. |
| Green 700 | `#0B7559` | Success text on white. |
| Red 600 | `#C0321F` | Error text; the "weak default" label. |

The candidate palette in the brief was adopted with two additions the pilot needed for
accessibility (Blue 700, Gold 700, Green 700 as text-safe partners) and two neutrals (Ink, Line).
Nothing in the brief's palette was dropped.

### 3.2 Semantic roles

Components never name a palette colour. They use a role, so the app can re-map a role (a dark
theme, for instance) without touching a component.

| Role | Custom property | Resolves to |
| --- | --- | --- |
| Page background | `--bk2-bg-page` | White |
| Tinted band | `--bk2-bg-tint`, `--bk2-bg-tint-alt` | Ice, Lavender |
| Inverse band | `--bk2-bg-inverse` | Midnight Navy |
| Card surface | `--bk2-surface`, `--bk2-surface-muted` | White, `#F6F8FD` |
| Heading / body / secondary text | `--bk2-text-heading`, `--bk2-text-body`, `--bk2-text-secondary` | Navy, Ink, Slate |
| Text on inverse | `--bk2-text-on-inverse`, `--bk2-text-on-inverse-secondary` | White, `#C3CEE6` |
| Primary action | `--bk2-action-primary` (+ `-hover`, `-text`) | Blue 600, Blue 700, White |
| Secondary action | `--bk2-action-secondary-text`, `-border`, `-hover` | Blue 600, Line strong, Ice |
| Link | `--bk2-link`, `--bk2-link-hover` | Blue 600, Blue 700 |
| Border and divider | `--bk2-border`, `--bk2-divider` | Line |
| Focus ring | `--bk2-focus` | Interactive Blue |
| Info, success, warning, error | `--bk2-{state}-text`, `--bk2-{state}-bg` | See the palette |
| Accent | `--bk2-accent` | Executive Gold |

### 3.3 Contrast (computed, WCAG 2.x relative luminance)

| Pair | Ratio | Passes |
| --- | --- | --- |
| Navy on White | 16.86 | AAA |
| Ink on White / on Ice | 10.39 / 9.42 | AAA |
| Slate on White / Ice / Lavender | 6.36 / 5.77 / 5.66 | AA text |
| Blue 600 on White / on Ice | 7.17 / 6.50 | AAA / AA text |
| Blue 700 on Ice / on Lavender | 8.60 / 8.44 | AAA |
| White on Blue 600 (primary button) | 7.17 | AAA |
| Navy on Gold (gold button) | 8.32 | AAA |
| Blue 300 on Navy | 7.89 | AAA |
| Secondary text on Navy (`#C3CEE6`) | 10.67 | AAA |
| Green 700 on White | 5.67 | AA text |
| Red 600 on White | 5.65 | AA text |
| Gold 700 on White / on Gold 100 | 5.93 / 5.43 | AA text |
| White on `#2F62F0` (B1–B2 badge) | 5.09 | AA text |
| **Interactive Blue `#356BFF` on White** | **4.47** | **Large text and UI only — fails AA for body text** |
| **Green 500 on White** | **3.52** | **Icons only** |
| **Gold `#F5A623` on White** | **2.03** | **Never text, never a meaningful icon on white** |

Three rules follow, and they are the ones most likely to be broken later:

1. Text links are Blue 600, not Interactive Blue.
2. Gold is a fill or a rule. Gold-coloured words on a light background use Gold 700.
3. Colour never carries meaning alone. Weak and model replies are labelled in words and carry
   different icons; the current scenario in the progress rail is marked with `aria-current`, a
   different height and a different colour.

### 3.4 Levels: one hue, five depths

The five CEFR levels are shown as one blue getting deeper, ending in navy with a gold label for
the executive level: A1 Blue 100, A2 Blue 200, B1–B2 `#2F62F0`, B2–C1 Blue 600, C1–C2 Navy with
gold text. Progress reads as depth, not as a rainbow, and the executive level is the only place a
level badge uses gold.

---

## 4. Typography

### 4.1 Typeface: Plus Jakarta Sans

Three families were set in the pilot's own headlines and body copy and compared as rendered
specimens: Plus Jakarta Sans, DM Sans and Manrope.

| | Plus Jakarta Sans | DM Sans | Manrope |
| --- | --- | --- | --- |
| Headlines at 56–72px | The most character: confident, slightly wide, friendly terminals | Clean but anonymous | Technical, a little cold |
| Body at 17px | Open, easy to read | Very readable | Slightly condensed, tighter |
| Closest to the reference | Speak's headline confidence | Coursera's neutrality | A developer-tool look |

**Chosen: Plus Jakarta Sans**, variable weight 200–800, one upright file, Latin subset,
self-hosted in `public/fonts/` (27 kB). Licence: SIL Open Font License,
copied to `public/fonts/plus-jakarta-sans-OFL.txt`. The site's content-security policy already
allows fonts only from its own origin, so nothing is loaded from a font service.

Two cautions:

- The default numeral "1" has a flag and a foot. It reads well in running text and in the large
  figures on the pilot pages. Do not switch on tabular numerals for display figures; the default
  proportional set looks better.
- No italic file is shipped. Italics are rare (a quoted learner error, a Spanish phrase) and the
  browser slants the upright face for them. A true italic was tested and removed: it cost 30 kB on
  each page that used a single italic word. Use italics for quoted language and for nothing
  decorative.

The logo keeps Bruno Ace SC. It is part of the unchanged header.

### 4.2 Scale

All sizes are fluid between a 375px and a 1440px viewport. Sizes are the custom properties
`--bk2-size-*`; text colours are `--bk2-text-*`. Keep the two families apart: an early draft named
both `--bk2-text-*`, "body" then meant a size and a colour at once, and the body colour silently
stopped applying. The independent review caught it.

| Role | Size (min → max) | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Display | 40 → 72px | 800 | 1.04 | −0.035em |
| H1 | 34 → 56px | 800 | 1.14 | −0.022em |
| H2 | 28 → 40px | 700 | 1.14 | −0.022em |
| H3 | 20 → 24px | 700 | 1.25 | −0.01em |
| H4 | 18px | 700 | 1.3 | 0 |
| Lead | 18 → 21px | 400 | 1.6 | 0 |
| Reading (long lesson text) | 17 → 19px | 400 | 1.7 | 0 |
| Body | 17px | 400 | 1.6 | 0 |
| Small | 15px | 400–600 | 1.5 | 0 |
| Caption | 13px | 500 | 1.4 | 0 |
| Eyebrow | 13px, capitals | 700 | 1.2 | +0.08em |

Rules:

- Body text is never smaller than 17px; nothing a learner must read is smaller than 15px.
- A reading column is at most 43rem (about 68 characters).
- Headlines are sentence case or the page's existing title case; never all capitals. Only the
  eyebrow is capitals.
- One word or phrase in a headline may take Blue 600. Never more than one per headline.

---

## 5. Layout and space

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

## 6. Imagery and visual language

### 6.1 The language is the picture

The strongest visual on these pages is the language itself. Each master-class card opens with a
**specimen**: a real phrase or framework from that class, set large, with the correction shown the
way a teacher would mark it (`depend ~~of~~ on`, `I did → I have done`, `Acknowledge → Clarify →
Redirect`). Every specimen was checked against the lesson it comes from. This costs no image
bytes, cannot look like stock, and tells a visitor in one second what they will be able to say.

### 6.2 Photography

The pilot uses three photographs that were already in the repository:

- `src/assets/images/services/corporate-meeting-pressure.jpg` (scenario page)
- `src/assets/images/services/executive-english-services.jpg` (course overview)
- `src/assets/images/about/me-blue-shirt.jpg` (Robert, on the library page)

**An honest limit:** the two boardroom images appear to be AI-generated (one carries a small "ai"
mark in a corner, which the crop on the course page hides). They are good enough to establish a
room and a mood behind a card, and that is how the pilot uses them: always partly covered by a
quote card, never as the subject, and always **toned** (`.bk2-photo--toned`): converted to a single
brand blue. Toning does two jobs. It makes two unrelated pictures look like one set, and it takes
attention away from the faces, which is where generated images give themselves away. They are
still not good enough to carry the brand. No new photography was sourced for the pilot. The
portrait of Robert is a real photograph and is shown in full colour.

Direction for commissioned photography, when there is a budget for it:

- Real Mexican professionals, in real offices in Guadalajara or Mexico City, mid-conversation.
- The moment before speaking: someone being asked a question, a room turned toward one person.
- Natural light, cool neutrals, one warm element. No headset call-centre shots, no handshakes, no
  flags, no skyline of a city the learner does not work in.
- Shoot with space on one side so a quote card can overlap the frame.
- Robert photographed coaching, not posing.

### 6.3 Other devices

- **Quote cards over photographs.** The challenge a learner faces is a white card overlapping the
  picture, with the speaker named. Borrowed from Speak's phrase cards.
- **Persona avatar.** The person asking the question is a simple drawn head-and-shoulders in a
  navy circle, not a stock face and not a generated portrait. It marks "someone is speaking to
  you" without pretending to be anyone.
- **Numbered sequences.** Steps and scenarios are numbered in Blue 600 with hairlines between
  them.
- **No decorative illustration, no gradients behind text, no icons used as bullets** except the
  check mark in outcome lists.

---

## 7. Components

### 7.1 Built for the pilot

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

### 7.2 Needed by the learning app, not built here

The pilot deliberately contains no microphone control, no score and no simulated feedback, because
the website cannot do those things. The app can. These are specified here so the app does not
invent them separately; none exists in code.

| Component | Notes for whoever builds it |
| --- | --- |
| Microphone button | Three honest states: ready, capturing (only after the browser reports audio), processing. Never "Speak now" before capture is confirmed. Blue 600 fill, 64px, pill. |
| Transcript line | Shows exactly what recognition heard, in the learner's words. Reading size, Ink. |
| Recognition result | "Recognized" in Green 700 with a check; never "Correct". Use `Callout` tone `success`. |
| Choice list | Up to six options, each a full-width row with a 14px radius and a Line-strong border; selected = Blue 600 border and Ice fill. |
| Sentence builder | Three to five chunks as pill chips; easy undo. |
| Progress bar | The rail pattern from `ScenarioRail`, without links. |
| Lesson header | Eyebrow, H1, rail. The scenario page's opener without the photograph. |
| Speaker turn | `Persona` plus a quote card; the same pair used on the scenario page. |
| Streak and practice days | Plain figures in the `Facts` pattern. No flames, no mascots. |
| Toasts and inline errors | `Callout` tones `error` and `warning`. |

---

## 8. Voice in the interface

- Speak to one person, as `you`. Robert is one coach: never "we" or "our" for his coaching.
- Buttons say what happens: "Start with Scenario 1", "Show both answers", "Listen to the model
  delivery". Never "Learn more" or "Get started".
- Numbers come from the course data. No invented statistics, durations, ratings or testimonials.
- Nothing on the website implies automated feedback. The scenario page asks the learner to answer
  out loud and then compare for themselves.
- A preview never prints the answer. The cards that advertise a scenario show the question and
  say how the reply is built, not what it says.
- Spanish, when these pages are translated, is Mexican professional Spanish in the `tú` register,
  per `AGENTS.md`.

---

## 9. Reference influences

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

## 10. Adoption by learn.nyenglishteacher.com

The app is a separate Vite project in `apps/learn/`. Nothing in that project was changed by this
pilot. To adopt the kit there:

1. Copy `src/styles/brand-v2/foundations.css` unchanged, and the two font files plus the licence
   from `public/fonts/`. The font paths are absolute (`/fonts/…`); keep that folder name or edit
   the two `src:` lines.
2. Put `class="bk2"` on the app's root element. Every value is then available as `--bk2-*`.
3. Take from `brand-v2.css` only sections 1, 2 and 4 (base, type, actions), the shared pieces it
   needs from section 5 (`.bk2-persona`, `.bk2-callout`, `.bk2-listen`) and section 10 (dark
   surfaces, link underlines, reduced motion). Sections 6 to 9 are website page layouts and should
   not be copied. The kit switches its own motion off under `prefers-reduced-motion`; it does not
   depend on the host page for that.
4. `apps/learn` currently mirrors `src/styles/executive-english-theme.css`, and its tests fail if
   the two drift. Adopting this kit means replacing that mirror: point the drift test at
   `foundations.css`, and retire the old theme file in the same change.
5. Build the components in section 7.2 against the roles in section 3.2, not against palette
   names, so a dark practice mode stays possible.
6. Translate the semantic roles once into whatever the app's component layer uses. Do not
   re-pick colours.

Not done, and needed before a full website rollout:

- Spanish strings for `ScenarioV2` and the two index pages. Every string is currently English and
  written inline, so the Spanish pages cannot use these components until they are translated.
- The site header and footer in the new kit. Today the gold "Contact" button and Noto Sans
  navigation sit above Plus Jakarta Sans content. It holds together, but it is two systems.
- `modelMoves` and `stakes` data for the other nine scenarios. Only the pilot scenario has them;
  without them the page falls back to showing the reply as one paragraph and omits the figures.
- Commissioned photography (section 6.2).

---

## 11. File map

| File | Purpose |
| --- | --- |
| `src/styles/brand-v2/foundations.css` | Fonts and every `--bk2-*` value |
| `src/styles/brand-v2/brand-v2.css` | All component and layout rules, scoped to `.bk2` |
| `src/components/brand-v2/*.astro` | The components in section 7.1 |
| `public/fonts/plus-jakarta-sans-*` | The typeface and its licence |
| `docs/branding/v2-pilot/` | Screenshots, the gallery and the pilot report |

The foundations file is not called by the usual design-system name for such values. On Robert's
machine a file with that word in its name is treated as a secrets file by a safety hook, and no
tool can then read it. Keep the name.
