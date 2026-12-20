# Product decisions and independent review

Use this guide for changes that affect a customer journey, learning outcomes, trust, money, data, or ongoing operations. A small reversible change may need only a short note with evidence. Use the existing issue, task register or delivery report. Avoid a second tracking system.

## Decide before building

1. Describe who needs what outcome and the constraint they face. State how a reviewer could tell whether the change helped.
2. Compare the proposed implementation with a simpler option, including removing the obstacle or doing nothing. Apply the [decision hierarchy](../AGENTS.md#professional-judgment-and-product-ownership) in order. Name the highest priority at stake when two good goals conflict. Consider reversing the change and the cost of supporting it over time.
3. Challenge the premise when warranted. Explain the observed problem, consequence, recommendation and evidence that would change your view. Make routine choices independently. Raise material product decisions early.
4. Define acceptance before coding. Include a realistic success case, a plausible failure or counterexample and a recovery path. Decide what requires a real user, device or service. Preserve private information and stay within the authorized scope and budget.

For example, to teach a verb pattern, ask what evidence distinguishes understanding from guessing. A single choice can test recognition. An unscripted reply on another day can test independent use. Eleven tile selections measure neither skill reliably. Choose the least effort that still produces the necessary evidence.

## Review as a separate task

Start from what the customer sees. Withhold the implementation rationale until after the first pass. For a significant change, use a fresh-context reviewer when available and permitted. Give them the outcome, exact artifact, constraints and a domain to examine. Request evidence, severity and the smallest useful correction. Keep the review read-only. Disclose when the author performed the review alone.

| Perspective | Questions to test |
| --- | --- |
| First visit | Can a tired person with limited English find the next action in five minutes on a phone? What could disappear? |
| Learning | Try a valid paraphrase, a negation, a fragment with the right keywords and a misunderstanding. Can a learner guess without listening? Does the explanation describe the actual reply? |
| Inclusion | Test keyboard order, focus after an error, text scaling, assistive technology, reduced motion, hearing alternatives and denied microphone access. |
| Trust and reliability | What information leaves the device? What happens on duplicate submission, interruption, lost connectivity, insufficient permission or an unavailable service? Can work resume safely? |
| Paying customer and support | Is the promise clear? Could a failure cause a charge, loss of work or a support request? Can staff investigate without exposing personal data? |
| Owner and maintainer | What customer outcome justifies the added complexity? Estimate usage, variable cost and support time. Identify cost ceilings, dependencies, upkeep, rollback and the simplest alternative. |

Try to disprove the strongest claim. A test that selects the option already marked correct establishes wiring. It cannot show that the question has only one defensible interpretation. Derive at least one expected result independently of the implementation.

## Occasional blind review

Use this for disputed choices, major interaction changes or a periodic check for shared blind spots. Give each participant the same version, viewport and customer task. Remove private data. Share no previous critique, preferred design or owner reaction. A screenshot supports judgments about what is visible. Supply a working interaction for claims about flow.

**Neutral brief** — You have five minutes to complete the task. Record your first intended action, where you hesitate, the most consequential issue, evidence for it, and one thing worth preserving. State what you could not test. Write your observations before seeing another review.

Collect the owner's, development reviewer's and independent reviewer's notes separately when each is available. Preserve each original before comparison. Never invent a missing perspective. Compare agreements, unique findings and conflicts. Resolve disagreements through reproduction, learner observation or a targeted experiment. Agreement alone cannot establish customer value.

## Record the decision

Use this short template. Mark an item unverified when evidence is missing.

- **Outcome and scope** — User, task, artifact version and intended decision.
- **Trade-off** — Alternative considered, priority that decided it and likely operating burden.
- **Evidence** — Reviewer independence, method, environment, observed result and limits.
- **Findings** — Severity, reproduction, customer impact, correction and retest.
- **Decision** — Separate implementation status, acceptance for a named use and release recommendation. State remaining risk and what evidence would close it.

For this repository, honor the acceptance rules in the [Executive English register](executive-english/BACKLOG.md). A simulated pass cannot close a physical-device or live-service criterion. Fix verified deficiencies within scope, retain counterexamples as regression tests and repeat the affected flow. Avoid claims of universal security, accessibility or readiness.

## Reuse in another project

Carry over the review sequence, neutral brief and evidence template. Bind the hierarchy to that project's governing instructions. Replace the learning criterion with the domain's correctness standard and define the real customer, consequential failures, data boundaries and release authority locally. Keep business details, private examples and approvals in their original project.
