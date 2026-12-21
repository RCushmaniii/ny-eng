# Executive English — Learning Product Design System
**Owner:** Robert Cushman · **Date:** 2026-12-20  
**Status:** Placeholder — separate future initiative. Not an implementation specification or approval to change `apps/learn`.

## Intent

Executive English at learn.nyenglishteacher.com is an interactive professional learning product that complements, but does not replace, the premium personal coaching business at nyenglishteacher.com.

The learning experience should foster focused, repeatable, engaging professional communication practice: realistic workplace situations, useful feedback where verified, and clear progress. The public marketing website sells personal coaching and introduces product awareness; the learning app supports engagement and repeat use.

## What is inherited

- Shared [Brand Foundations](BRAND-FOUNDATIONS.md): brand relationship, palette family, typographic identity, professional voice and integrity.
- Four core fictional Business Manager personas: Dana Mitchell (Director of Operations), Marco Ruiz (Purchasing), Priya Nair (Communications), Ben Carter (Sales). Their established roles, stories and voice cues must remain intact. Use guest personas only when appropriate.
- Existing asset package, character identity and illustration guidance. The approved stylized portraits are static pilot imagery, not finished rigged avatars.

## What is decided later

- App-specific layout, navigation, density, learning interaction design, accent usage, component patterns and visual hierarchy. Related to but not copied from the marketing kit.
- Individual canonical character reference sheets and asset specifications; viable animation/voice pipeline if validated, not dependent on expensive video generation.
- Honest voice capture, recognition, feedback and progress patterns. Do not conflate recognition with correctness or advertise unavailable real-time AI functionality. Preserve existing privacy and accessibility controls.
- Eligibility, onboarding, lesson experience and repeat practice, pricing/checkout and commercial validation as separate decisions.

## Existing implementation

The existing Vite learning app already has four static portrait imports at `apps/learn/src/features/studio/{dana,marco,priya,ben}.webp` and definitions in `apps/learn/src/features/lesson/lesson1.ts`. The asset guide records these possible future destinations; **do not replace the assets or otherwise edit `apps/learn` during the marketing initiative**.

Use the proposed learning-interface concept only as a creative reference. It is not an existing or approved functional screen. Retain current functional design, course content, privacy, voices, assessment rules and tests until a separate pilot plan and actual implementation are authorized.

## Future approval process

1. Inspect actual learning product and its customer journeys.
2. Propose an app-specific visual direction using the shared brand identity and recurring personas.
3. Demonstrate a small set of real learning surfaces (orientation, one scenario, response and feedback) on desktop/mobile.
4. Validate voice/interaction functionality, accessibility, learning value, retention and sustainable unit economics; do not claim unmeasured benefits.
5. Obtain Robert's approval before modifying or rolling out the app-specific design system.

See [Marketing Kit](MARKETING-BRAND-KIT.md), [Homepage Strategy](HOMEPAGE-STRATEGY.md) and [Roadmap](WEBSITE-REBRANDING-ROADMAP.md) for the separate public-site work.
