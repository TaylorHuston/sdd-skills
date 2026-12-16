---
name: sdd-adr
description: Assess, draft, or record a consequential architectural or technical decision and its rationale as a lightweight ADR in docs/adrs/. Preserves human decision authority, privacy, and supersession history.
metadata:
  managed-by: sdd
---

# Architecture Decision Records (ADRs)

Record why a consequential technical direction was chosen, the real alternatives and trade-offs, and when to reconsider it. ADRs capture durable technical rationale — they are not behavioral specs, task lists, or proof that code implements the decision.

## Resolve scope and destination

Accept a decision question or selected direction, target repository scope, relevant context (such as a Change or Implementation Brief reference), and requested mode: `assess`, `draft`, or `record`.

- Follow the repository's declared ADR location, naming, and status conventions if present; otherwise default to `docs/adrs/YYYY-MM-DD-short-decision-name.md` with statuses `Proposed`, `Accepted`, `Superseded`, and `Rejected`.
- Create `docs/adrs/` only for an authorized write; never migrate or rename existing ADRs automatically.
- Discussion and assessment are read-only. Writing or updating an ADR requires an explicit draft/record request and never authorizes implementing the decision or mutating Git history.

## Decide whether an ADR is warranted

Write an ADR only when a choice establishes a lasting constraint or trade-off that future maintainers are likely to question or struggle to reconstruct (system boundaries, persistence/schema, security, dependencies/platforms, cross-cutting conventions).

- Skip ADRs for routine implementation details, easily reversible tactical choices, or decisions already recorded clearly.
- Do not fabricate fake alternatives to satisfy a template. If an external constraint leaves only one viable option, state the constraint directly.
- Inspect only the evidence needed to understand the choice; distinguish verified facts from assumptions and undecided questions.
- Recommend a direction when supported, but **never silently mark a decision `Accepted`** without explicit human agreement.

## Record one decision

Use [assets/adr-template.md](assets/adr-template.md), trimming unnecessary filler:

- Keep an undecided draft `Proposed`; mark `Accepted` only with explicit human confirmation.
- Include concise context, decision, real alternatives, consequences, validation intent vs. actual evidence, and concrete revisit triggers (`Reconsider when`).
- **Privacy boundary:** Repository ADRs may be public. Never copy private planning, personal paths, or internal strategy into a repo ADR; use non-sensitive Change identifiers only when safe.
- **Supersession:** Preserve the original ADR's rationale. Add a new replacement ADR and update only the approved status and reciprocal `Supersedes` / `Superseded by` links on both files after confirming scope.

Read back the saved ADR to verify links, status, and privacy before returning.

## Return handoff

Return the outcome (`assessment / no-op`, `draft`, `recorded`, or `needs human decision`), ADR path and status if written, key trade-offs/constraints, and any remaining decision. Stop at the ADR boundary.
