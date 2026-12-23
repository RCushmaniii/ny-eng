# Brand Kit 2.1: completing the site

Written 2026-12-22. The kit went live on the main pages with pull request 365. This change brings
the rest of the site to it. Nothing here adds a feature, a route or a paid service.

## Rules for older pages

- A page opens on white to ice. Use `bk-opener` for the section that holds the h1 and `bk-band`
  for a later tinted section (`src/styles/brand-v2/site.css`). No dark or photographic openers.
- New York Blue is the action colour. Gold is for the one action on a navy band (`Button`
  `variant="gold"`) and for hint boxes. White text never sits on gold.
- No gradients behind text, other than white to ice.
- Green means correct or better, red means wrong or worse. Do not use either as decoration.
- Colours that teach stay distinct. The tense key in Past Tenses lesson 6 is blue (Past
  Continuous), green (Past Simple), gold (Past Perfect) and violet (Present Perfect).
- Nothing a learner has to read is under 15px. Short labels and counters may be 13px. The
  `bk-lesson` class, set in `Base.astro` on course pages only, does this.
- The eight role quiz landings share `src/styles/quiz-landing.css`.

## Results, all 712 pages, measured with one rule set before and after

| | Before | After |
|---|---|---|
| Complete | 284 | 710 |
| Partial | 81 | 2 |
| Legacy (dark or photographic opener) | 347 | 0 |

## Exceptions

| Where | What stays | Why |
|---|---|---|
| `/en/book/`, `/es/reservar/` | One pale green border outside the palette | Booking was out of bounds; its page content is identical to the live version |
| Lesson exercises | Green, red, gold and violet | They carry meaning: right, wrong, category, tense |
| Site map | Six branch colours | They tell the branches apart |
| About page | Meeting photograph in the body | Content, not a background |

## Known, not changed

- The quiz report is written in English on the Spanish site too, and its button goes to the
  English booking page. It needs Spanish content, not styling.
- In `ErrorSpotter` the words are clickable text, so the exercise cannot be done from a keyboard.

## Undoing it

Revert the pull request, or promote the previous Vercel production deployment (commit d233500).
No data, route or configuration on a server changes, so either is complete.
To show the scenario answers straight away instead of behind a button, add `open` to the
`<details>` in `src/components/brand-v2/ScenarioV2.astro`. To take the unreleased Executive
English section off the course library, remove `CastPreview` from the two library pages.
