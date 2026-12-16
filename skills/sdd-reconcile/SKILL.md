---
name: sdd-reconcile
description: Compare observed code behavior, existing test assertions, and product owner intent for one un-specced existing capability so you can establish a passing .feature baseline without canonizing legacy bugs. Situational; skip for brand-new capabilities.
metadata:
  managed-by: sdd
---

# Reconcile Brownfield Behavior

Establish truthful executable behavioral specs (`features/*.feature`) for an **existing** capability that lacks `.feature` coverage without silently turning legacy bugs into Behavioral Truth or rewriting existing unit/integration tests.

Use this skill directly when onboarding a brownfield capability to BDD, or when called by [sdd-change](../sdd-change/SKILL.md) before modifying an existing area that has no `.feature` baseline and non-trivial ambiguity or contradiction. **Do not** run reconciliation on brand-new greenfield capabilities (nothing exists to reconcile), and skip creating a formal report when one quick inline clarification with the product owner settles the area.

## Boundaries

- Scope to **one capability or incoming change at a time** (strangler-fig adoption). Never sweep the whole repository.
- **Read-only until product owner review:** Stage 1 never writes `.feature` files, modifies code, or edits existing tests.
- **Agreement between code and tests is not product approval.** Existing tests can assert accidental or buggy behavior; keep product owner confirmation explicit.
- Never delete or rewrite existing unit/integration tests as part of baseline reconciliation.
- Do not commit, push, or mutate Git history without explicit authorization.

## Stage 1 — Draft reconciliation (read-only audit)

Inspect the target capability's implementation and existing tests using the fastest honest method for the repository (direct file and test reads on small repos, or an available code indexer on larger repos). Record the exact modules, routes, and test files inspected, plus any areas not inspected.

Sort every discovered user-facing behavior into three explicit buckets:

1. **Implementation & Tests Agree** — Observed code behavior and existing automated tests match. Still requires product owner confirmation before canonizing into `.feature` specs.
2. **Implicit / Untested** — Code exhibits this behavior without automated test coverage (including edge cases, defaults, or validation limits). Ask the product owner whether to *preserve* or *change* it.
3. **Suspicious / Contradictory** — Apparent bugs, conflicting rules across routes/views, or mismatches between comments/docs/tests and runtime behavior. Explicitly **blocked from canonization** until the product owner chooses a disposition (`fix-in-change`, `known-debt`, or `preserve`).

### When to persist a report vs. stay inline

- **Persist a report** at `docs/reports/reconciliations/<capability>.md` (using [assets/reconciliation-template.md](assets/reconciliation-template.md)) when there are contradictions, deferred debt, multiple product-owner decisions, or a handoff across sessions.
- **Stay inline in chat** when the area is small and one or two quick confirmations settle it.

Present the draft buckets and specific product-owner questions clearly, then **stop and wait for product owner decisions** before writing any `.feature` files.

## Stage 2 — Reconciled outcome (after product owner review)

Record an explicit disposition for each reviewed behavior (updating the report if persisted):

- `codified-baseline` — Product owner confirmed this behavior should remain true; ready to codify in `.feature`.
- `fix-in-change` — Product owner wants this changed or fixed; **do not** codify the buggy behavior as baseline — hand it to [sdd-change](../sdd-change/SKILL.md).
- `known-debt` — Confirmed undesirable behavior that is deliberately deferred out of the current change; documented in the report, not canonized as desired behavior.
- `out-of-scope` — Observed during audit but outside this capability/change boundary.

Then:

1. Codify **only** `codified-baseline` behaviors into a small, focused, passing `.feature` file (following [sdd-behavior](../sdd-behavior/SKILL.md)), leaving existing unit/integration tests intact.
2. Verify the new baseline `.feature` file passes against the current application.
3. Hand any `fix-in-change` items cleanly to [sdd-change](../sdd-change/SKILL.md) as inputs to the Change Proposal.

## Return handoff

Return the report path (or inline summary), reconciled dispositions by bucket, any `.feature` baseline created and its verification status, and any `fix-in-change` items ready for `sdd-change`. Stop before implementing fixes or mutating Git history.
