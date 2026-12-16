---
workflow: sdd-change
status: draft
---
# Change: <short title>

> Draft behavioral proposal. Awaiting human approval.
> Approval accepts the proposed behavior, not implementation authorization.

## Context & Baseline

- Repository / app: <target repo or app scope>
- Starting revision: <git branch @ short SHA, recorded for base..candidate closeout audit>
- Affected `.feature` files: <paths and relevant Rules/Scenarios, or "none — new capability">
- Reconciliation reference: <path to docs/reports/reconciliations/<capability>.md, or "not needed">

## Desired Outcome

<Why this change is wanted, who benefits, and what is observably different.>

## Behavioral Delta

### Add

- <New user-facing rule or guarantee.>

### Modify (`old rule → new rule`)

- <Feature / Rule reference>: **Old:** <current accepted rule> → **New:** <proposed rule>

### Remove

- <Retired behavior and its user-visible consequences.>

### Preserve

- <Specific existing invariant that must remain unchanged.>

## Distinguishing Examples

_Include one concrete example wherever two plausible interpretations exist (boundaries, formulas, permissions, state transitions)._

- **<Rule or edge case>:** Given <concrete setup>, when <action>, then <intended outcome> *(not <plausible wrong interpretation>)*.

## Constraints & Non-Goals

- Constraints: <observable compatibility, privacy, or data-preservation bounds>
- Out of scope: <explicit exclusions>

## Open Questions & Assumptions

- Questions for product owner: <unresolved user-visible decisions>
- Assumptions: <clearly labeled working assumptions>

## Review & Approval

- Status: `draft` (update to `approved` with date/notes only after explicit human agreement)
