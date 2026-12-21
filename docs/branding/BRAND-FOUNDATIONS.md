# New York English — Brand Foundations
**Version:** 2.1 · **Date:** 2026-12-20 · **Owner:** Robert Cushman  
**Decision status:** Core positioning and visual direction approved for a controlled pilot. No production rollout approved.

## Brand architecture — permanent decision

| Experience | Address | Commercial purpose | Experience |
| --- | --- | --- | --- |
| New York English Teacher | nyenglishteacher.com | Private coaching first; corporate training second; educational resources and qualified product awareness support them | Premium personal, editorial, trustworthy, conversion-focused |
| Executive English | learn.nyenglishteacher.com | Scalable professional learning and repeat practice | Interactive, scenario-led, engaging, product-specific |

Both inherit this document. They must not have identical layouts or be treated as competing brands. The marketing homepage follows the approved **Direction A: premium personal coaching**. The learning product's independent design system is a later initiative.

## Audience and positioning

Primary marketing audience: accomplished Spanish-speaking executives, founders, directors, managers, technical leaders, doctors, lawyers and other professionals, particularly in Mexico. They possess expertise and want to express it in English with the same clarity, confidence and authority.

The coaching offer prepares clients for their own meetings, presentations, negotiations, interviews and professional situations. Use Robert's individual expertise as the commercial advantage; don't make the personal business sound like a collective or a general English school. Executive English makes the methodology accessible through structured professional practice.

The brand is confident, warm, precise, adult and active. Treat customers with respect. Lead with their goals and recognize their expertise. Never shame someone for a language gap or promise instant fluency, promotions or guaranteed results.

## Shared visual foundations

Use semantic roles rather than hard-coded component colors. The following palette is inherited from the Brand Kit 2.0 pilot and accepted as the direction for refinement.

| Token family / role | Hex | Rules |
| --- | --- | --- |
| New York Blue / primary action | #1749D3 | Primary links/buttons on light surfaces, headline emphasis |
| Blue 700 | #1239AD | Hover/pressed, text-safe blue |
| Interactive Blue | #356BFF | Focus, fills, large display only; not body/link text on white |
| Blue 300 | #8FB0FF | Accent text on navy |
| Blue 200 / 100 | #C9D8FF / #DFE8FF | Quiet fills, level progression |
| Ice Blue | #EFF4FF | Tinted section |
| Soft Lavender | #F2F0FF | Occasional secondary tint |
| White | #FFFFFF | Canvas/card |
| Midnight Navy | #101C38 | Strong text and inverse surfaces |
| Ink | #33405A | Body text |
| Slate | #526078 | Secondary text |
| Line / strong line | #DBE3F4 / #B9C6E3 | Borders and rules |
| Executive Gold | #F5A623 | Selective executive accent; dark text on gold; never ordinary text on white |
| Gold 700 | #8A5A00 | Gold-family text on light background |
| Success Green / text-safe Green 700 | #119B76 / #0B7559 | Icons/fills; darker variant for success text |
| Error | #C0321F | Text; also label error in words/icons |

The original pilot computed contrast; do not assume every new combination passes. Test actual text, controls, focus and states on both light and inverse backgrounds. No color-only meanings. Preserve the original semantic custom-property families in `src/styles/brand-v2/foundations.css` unless a documented migration is approved: `--bk2-bg-*`, `--bk2-text-*`, `--bk2-action-*`, `--bk2-size-*`, `--bk2-border`, `--bk2-focus`. Keep size and color properties separate.

**Type:** Plus Jakarta Sans, self-hosted, variable upright 200–800; retain Bruno Ace SC for the existing wordmark. Preserve the logo and its identity. Marketing desktop display may use 40–72px fluid; H1 34–56px, H2 28–40px, H3 20–24px; body 17px with 1.6 line height, reading 17–19px with 1.7 line height. Keep instructional reading text at least 15px, sensible line length (approximately 43rem), responsive rather than fixed text sizing. Consult the original pilot scale for exact implementation. The learning product may adapt proportions and density without redefining the shared foundation.

## Voice, localization and integrity

Personal coaching speaks in Robert's first-person singular. Use second-person language with clear actions. Avoid generic sales language and invented proof. Use natural professional Mexican Spanish with tú; translate meaning and register, not word-for-word English. Preserve English teaching examples where needed. Verify company affiliations and testimonial permissions; distinguish individual clients' employers from formal corporate endorsements. Verify current prices and booking URLs before publishing. For the coaching offer, the current repository states 500 MXN per 60-minute private session and a no-cost 30-minute diagnostic; do not change pricing without Robert's approval.

## Character universe

The four fictional Business Manager colleagues form a shared recognizable visual world, not the face of Robert's personal coaching offer.

| ID | Name | Established role | Proposed approved pilot visual cues |
| --- | --- | --- | --- |
| dana | Dana Mitchell | Director of Operations, learner's manager | Navy tailoring, auburn hair, composed |
| marco | Marco Ruiz | Purchasing | Slate-blue business casual, dark hair, beard |
| priya | Priya Nair | Communications | Charcoal and lavender, dark hair, warm attentive |
| ben | Ben Carter | Sales | Navy/pale blue, light brown hair, friendly persuasive |

Preserve the existing curriculum identities and roles; appearance is creative direction, not new biography. The stylized treatment is accepted for the pilot; it is not sufficiently distinctive or consistent enough to be the final animated character system. Before large-scale generation, define reference sheets per character (frontal, three-quarter and profile references, wardrobe, expressions, lighting, camera, color, identity). Guest characters may support unrelated situations without rewriting the four core roles. Never put an existing character into an incompatible role merely to reuse an image.

Use authentic photographs of Robert and authorized real clients; fictional art for fictional practice. Natural skin tones, adult proportions, restrained editorial 3D stylization, shared lighting/rendering and clothing cues. No generic cartoon mascots, artificial blue skin, unsupported claims or synthetic testimonials. Static portraits are not rigged 3D avatars.

### Canonical pilot references

- Artwork kept in this repository, with dimensions, source and approved placement: [`character-universe/ASSET-MANIFEST.md`](character-universe/ASSET-MANIFEST.md)
- Website portraits: `src/assets/images/brand-v2/characters/`
- The originals live in Robert's private ChatGPT project. Those links need his sign-in, so they are not recorded here, and no page may load an image from them.

## Governance

This document owns cross-brand decisions. [Marketing Brand Kit](MARKETING-BRAND-KIT.md) and [Learning Brand Kit](LEARNING-BRAND-KIT.md) own product-specific decisions; [Homepage Strategy](HOMEPAGE-STRATEGY.md) owns the marketing homepage narrative; [Roadmap](WEBSITE-REBRANDING-ROADMAP.md) owns sequencing and gates. Preserve [Brand Kit 2.0](BRAND-KIT-V2.md) as the historical technical specification and source of measured pilot results, not a declaration of production adoption. Escalate material conflicts to Robert rather than silently replacing shared definitions.

---

## Implementation reference

Everything above is the agreed direction (Brand Kit 2.1 package, 2026-12-20). Everything below is the
repository detail behind it: measured values, exact rules and file locations from the pilot. Where the
two disagree, the text above wins and the difference is a defect to report, not to resolve silently.

### 2. Brand attributes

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

The "Adult" rule above still rules out mascots and cartoon illustration. The recurring colleagues
in section 6 are semi-realistic portraits of adults in work clothes, and they appear only where
their own story is the subject.

---

### 3. Colour

The approved names: **New York Blue** `#1749D3`, **Midnight Navy** `#101C38`, **Executive Gold**
`#F5A623`, **Interactive Blue** `#356BFF`, **Ice Blue** `#EFF4FF`, **Soft Lavender** `#F2F0FF`.

Two rules that came out of the 2.1 review:

- **New York Blue is the action colour on a light surface.** The header button, primary buttons
  and links.
- **Executive Gold is for deliberate executive emphasis and for the action on a navy surface**
  (the footer button). Gold is never text on white: it fails contrast.

#### Palette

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

#### Semantic roles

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

#### Contrast (computed, WCAG 2.x relative luminance)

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

#### Levels: one hue, five depths

The five CEFR levels are shown as one blue getting deeper, ending in navy with a gold label for
the executive level: A1 Blue 100, A2 Blue 200, B1–B2 `#2F62F0`, B2–C1 Blue 600, C1–C2 Navy with
gold text. Progress reads as depth, not as a rainbow, and the executive level is the only place a
level badge uses gold.

---

### 4. Typography

#### Typeface: Plus Jakarta Sans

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

#### Scale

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

### 5. Voice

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

Added in 2.1:

- **Coaching is first person singular.** "I", "my sessions", "work with me". Never "we" or "our
  team" for Robert's own coaching.
- **Say what is true about a product's status.** "In development" means it cannot be used or
  bought yet, and the page must not suggest otherwise.
- **Label illustrations.** An example reply written to show a point is called an example. A
  fictional colleague is called fictional.
- **Spanish is Mexican professional Spanish with `tú`.** English being taught stays in English
  on a Spanish page.

---

### 6. The character universe

Four fictional colleagues recur across Executive English. They are the visual bridge between the
website and the learning product.

| Colleague | Role (from the curriculum) | Wardrobe cue |
| --- | --- | --- |
| **Dana Mitchell** | Director of Operations; the learner's manager | Navy tailored jacket, ivory blouse |
| **Marco Ruiz** | Purchasing | Slate-blue shirt, open collar |
| **Priya Nair** | Communications | Charcoal jacket, lavender blouse |
| **Ben Carter** | Sales | Navy jacket, pale blue shirt |

Their story: a product launch at a plant in Guadalajara is slipping, Chicago expects Monday, and
each colleague needs a different kind of answer from the learner. Names and roles come from
lesson 1 of the learning app (`apps/learn/src/features/lesson/lesson1.ts`) and are curriculum
facts. Appearance is a design choice.

#### Status of the artwork

**Approved as pilot assets, 2026-12-20. Not the final production library.** The four portraits are
generated images cut from one contact sheet. Robert's note on approval: the eventual direction
should be more recognizable and distinctive than this.

Before the cast is extended (more poses, scenes, animation), each character gets a formal
reference sheet: face, wardrobe, expressions, poses, colours and rendering style. That is not
done yet and must not be skipped.

#### Rules

1. **A character keeps their job.** Do not make Dana a board member because a page needs a face.
   A scenario from another course gets its own speaker, drawn with the neutral avatar, or a guest
   character made for it. There is no fifth permanent member.
2. **Use the cast only where their story is the subject:** an Executive English preview or a
   lesson. They are not decoration and not stock photography.
3. **Never in place of a real person.** Robert and his clients are shown with real photographs.
   A character never appears beside a testimonial or anywhere it could read as a client.
4. **Say they are fictional** wherever they appear on the website.
5. **Do not regenerate a face.** New artwork of a character must be made from the reference
   sheet and checked against it. If it does not match, it is not that character.
6. **A still image is a still image.** Never describe a portrait as an animated, speaking or
   interactive avatar.
7. **Natural skin tones and expressions.** Brand colour belongs in clothes and surroundings.

#### Inconsistencies found in the pilot artwork

- The workplace scene ("The delayed launch") renders the four more photographically than the
  portrait sheet, and the faces differ slightly from it. It is kept as reference art and is not
  used on the website.
- The learning-screen concept shows a third rendering of Dana. Reference only.
- The "stylized" and "naturalistic" sheets differ very little; both read as generated photographs.
- The handoff's individual files are 376 × 1016 px WebP at lossy compression. The website copies
  were cut from the same contact sheet's PNG instead, which is the same picture with less loss.
  At 376 px wide they are sharp up to about 190 CSS px on a high-density screen, and soft beyond.
- The learning app already ships other portraits under the same four file names. They were not
  compared or changed in this initiative: the app is out of scope.

---

### 7. Where the product documents take over

| Question | Document |
| --- | --- |
| What colour, typeface, tone, character? | This one |
| How is a marketing page laid out? Which component? Header and footer? | Marketing brand kit |
| How does a learning screen behave? Progress, feedback, speaking states? | Learning brand kit |

If a value is needed by both, it is defined here once. A product document that needs a new shared
value proposes it here first.
