# Character and image asset manifest — Brand Kit 2.1 pilot

Written 2026-12-20. Every image the pilot added, changed or stopped using, and where it may appear.
The rules for the characters are in [`../BRAND-FOUNDATIONS.md`](../BRAND-FOUNDATIONS.md), section 6.

**Source of the character artwork:** the package `NYET-Character-Assets.zip`, supplied by Robert
on 2026-12-20 from his ChatGPT workspace. All of it is AI-generated concept artwork of fictional
people. None of it shows a real person or a client.

## Website images (optimized by Astro's image pipeline at build)

| File | Who or what | Purpose | Source | Kind | Size, ratio | File size | Approved placement | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `src/assets/images/brand-v2/characters/dana.webp` | Dana Mitchell, Director of Operations | Colleague portrait | Cut from `character-cast.png`, first panel | Generated | 376 × 1024, shown in a 4:5 frame | 92 kB source; served at 188 and 376 px wide | The "In development" Executive English section (`CastPreview`) on `/en/courses/` and `/es/cursos/` | Approved pilot asset |
| `src/assets/images/brand-v2/characters/marco.webp` | Marco Ruiz, Purchasing | Colleague portrait | Same sheet, second panel | Generated | 376 × 1024, 4:5 frame | 99 kB source | Same | Approved pilot asset |
| `src/assets/images/brand-v2/characters/priya.webp` | Priya Nair, Communications | Colleague portrait | Same sheet, third panel | Generated | 376 × 1024, 4:5 frame | 95 kB source | Same | Approved pilot asset |
| `src/assets/images/brand-v2/characters/ben.webp` | Ben Carter, Sales | Colleague portrait | Same sheet, fourth panel | Generated | 376 × 1024, 4:5 frame | 95 kB source | Same | Approved pilot asset |
| `src/assets/images/about/me-blue-shirt.jpg` | Robert Cushman | Portrait of the coach | Already in the repository | **Real photograph** | 900 × 1200, 3:4 | Unchanged | Course library, "The coaching behind the courses" | In use before the pilot |
| Testimonial avatars in `src/data/testimonials` | Robert's clients | Beside each client's own words | Already in the repository | **Real photographs** | 313 px square | Unchanged | Client voices on the library and the master-class page | In use before the pilot |

Why the website copies were cut from the sheet and not taken from the package's `avatars/` folder:
those four files are the same panels at 376 × 1016 px, already compressed once. Cutting from the
PNG gives the same picture with one compression step fewer. No face was regenerated or retouched.

**A limit:** the portraits are 376 px wide. They are sharp in the current frame (about 300 px on
a desktop, about 165 px on a phone) only up to a normal-density screen at desktop size. A larger
placement needs larger artwork.

## Reference artwork (not used on any page)

| File | What | Purpose | Kind | Size | File size | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `docs/branding/character-universe/character-cast.png` | The four colleagues, left to right: Dana, Marco, Priya, Ben | **Provisional identity reference** until each character has a reference sheet | Generated | 1536 × 1024 | 2.4 MB | Approved as the pilot reference |
| `docs/branding/character-universe/delayed-launch.webp` | The four at a table, plant and Guadalajara skyline behind | Shows the cast in a workplace. Faces and rendering differ from the cast sheet | Generated | 1672 × 941 | 161 kB | Reference only. Proposed website path `src/assets/images/brand-v2/scenarios/` was not used: no public page tells this story yet |
| `docs/branding/character-universe/learning-interface-concept.webp` | A drawn lesson screen with Dana | A direction for the learning app. Its buttons are drawings | Generated | 1086 × 1448 | 105 kB (converted from a 1.7 MB PNG) | Reference only. Not a design for this website |

## No longer used by the pilot pages

| File | Was used for | Why it was removed |
| --- | --- | --- |
| `src/assets/images/services/corporate-meeting-pressure.jpg` | Scenario page hero, first pilot | A generated boardroom picture. Replaced by a typography-first hero |
| `src/assets/images/services/executive-english-services.jpg` | Master-class page hero, first pilot | Same |

Both files are still in the repository and still used by other pages. Nothing was deleted.

## Not delivered, and needed before the cast is extended

- One reference sheet per character (face from several angles, expressions, wardrobe, colours).
- Larger portraits, at least 800 px wide.
- A decision on the rendering style: Robert's note on approval is that the final direction should
  be more distinctive than this.
- If the board-meeting scenario gets its own illustration: a guest character, not one of the four.

## Reference copies from the learning pilot (added 2026-12-21)

Copied from another working session's checkout so the two sets stop diverging. The originals
were not moved, changed or deleted. Nothing here is used by the website.

| Path                              | What it is                                                                 | Status                                                                                             |
| --------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `learning-pilot/index.html`       | Comparison page: existing screens beside illustrated versions              | Reference only                                                                                     |
| `learning-pilot/screens/` (24)    | Existing and illustrated captures of six screens, desktop and phone        | Reference only. The `board-*` pair shows an illustrated board member, which the approval excluded |
| `learning-pilot/dana-poses.webp`  | Pose sheet for Dana                                                        | Reference only                                                                                     |
| `learning-pilot/capture.mjs`      | Script that made the captures                                              | Reference only                                                                                     |
| `scenes/board-meeting.webp`       | Scene image                                                                | **Not approved for the website**                                                                   |
| `scenes/delayed-launch.webp`      | Scene image                                                                | **Not approved for the website**                                                                   |

Owner of `docs/branding/` and `src/assets/images/brand-v2/`: the marketing branch. Everything
under `apps/learn` stays with the session that made it.
