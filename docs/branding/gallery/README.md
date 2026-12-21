# Component gallery

**Status: for review, 2026-12-21.** An internal reference. Nothing here ships.

- Open [`index.html`](index.html) in a browser for the working version: fields accept input,
  the accordion opens, focus rings appear with the Tab key.
- Captures: [`screens/gallery-1440-full.png`](screens/gallery-1440-full.png) and
  [`screens/gallery-390-full.png`](screens/gallery-390-full.png).
- Rebuild from the repository root: `node docs/branding/tools/build-gallery.mjs`.

## What is real and what is proposed

The page inlines the two production stylesheets, `src/styles/brand-v2/foundations.css` and
`brand-v2.css`. Colours, type, buttons, messages, the status pill and the accordion are the
existing parts, unchanged.

Sections marked **New part** are styled in [`gallery-new.css`](gallery-new.css). They use the
same naming and the same colour and spacing values, so each block moves into `brand-v2.css`
unchanged once approved: full-width header, phone menu, chat button, footer, service card,
testimonial, pricing panel, table, pagination, dialog, form controls, the booking controls and
states, quiz and exam controls, the audio button, loading and compact buttons.

## Decisions shown here

- One full-width header for the whole site. On a phone the language switch shortens to `ES` /
  `EN`; with the full word the menu button did not fit at 320 pixels.
- The primary action is blue; gold is used only on navy.
- Form text is 16 pixels so phones do not zoom on focus. Errors are written in words beside the
  field and summarised at the top.
- Correct and incorrect answers carry a mark as well as a colour.

## Checked

- No sideways scrolling at 1440 or 390 pixels.
- Text contrast is computed in the colour section from the actual values; every text colour
  passes 4.5 to 1 against its background. Interactive Blue is 4.5 against white and is restricted
  to fills and large type.

## Not checked

Keyboard order beyond the Tab key in one browser, a screen reader, real phones, and the motion
settings on a device. These are part of the review before each release.
