---
name: sdd-behavior
description: Author and verify executable Behavioral Truth in Gherkin features/*.feature, keeping scenarios independently runnable, domain-focused, and protected against silent test weakening. Completely standalone with no external indexer dependency.
---

# Executable Behavioral Truth

Maintain a repository's current accepted behavior in executable Gherkin (`features/*.feature`) and keep those specs reconciled with the running application. Use this skill when establishing a repo's BDD baseline, implementing an approved Change, or verifying that documented behavior matches the application.

## Boundaries

- `features/*.feature` owns **current accepted behavior**, not unapproved proposals. Draft proposed deltas with [sdd-change](../sdd-change/SKILL.md) first; apply them here when implementing or reconciling accepted behavior.
- **Anti-test-weakening guardrail:** If an existing scenario fails during implementation and the approved Change did **not** explicitly authorize modifying or retiring that behavior, **stop and surface the conflict to the human** instead of weakening, narrowing, or deleting the scenario to make the suite pass.
- Do not commit, push, or activate external services without explicit authorization.

## Bootstrap an executable BDD runner (first-time setup)

If the repository does not yet have an executable Gherkin runner when implementing its first behavioral Change:

1. Inspect the repository's language, runtime, package manager, and existing test setup.
2. Wire the idiomatic Gherkin runner for that stack (for example, `@cucumber/cucumber` for Node/TypeScript, `behave` for Python, `godog` for Go) behind one clear command (such as `npm run bdd` or `pnpm bdd`).
3. Keep step definitions and test harness helpers cleanly separated from `.feature` prose (for example, `features/step_definitions/` and `features/support/`).
4. Allow running a single `.feature` path or scenario directly for fast inner-loop feedback.
5. Prefer exercising the real application boundary (HTTP API, CLI, or UI) against disposable test state rather than mocking core domain logic.

## Authoring and maintaining `.feature` files

- **Domain language only:** Keep `Feature:`, `Rule:`, and `Scenario:` prose free of code symbols, file paths, HTTP verbs/routes, and SQL; step definitions own the executable translation.
- **Required User Story framing:** Every `Feature:` MUST open with a canonical User Story narrative directly under the `Feature:` title so every spec anchors who it serves and why it exists:
  ```gherkin
  Feature: <Capability name>
    As a <actor/role>
    I want <observable capability>
    So that <user outcome or value>
  ```
- **Readable normative contract:**
  - Use `Rule:` free-text descriptions for explicit normative bounds and invariants (valid increments, minimum values, role restrictions).
  - Avoid opaque fixture steps (*"has varied statuses"*, *"invalid inputs are rejected"*); use explicit values or `Examples:` tables, and keep scenarios focused rather than chaining unrelated checks into one mega-scenario.
- **Scenario independence:** Keep scenarios **independently runnable and order-independent**. Scenario B must never depend on state left behind by Scenario A. Expensive read-only setup may be shared safely, provided each scenario isolates or resets any mutable state it touches.
- **Reconcile approved deltas faithfully:**
  - **Add** scenarios for new behaviors and key failure/permission/boundary paths (including the distinguishing concrete examples from `change.md`).
  - **Modify** existing scenarios only where the approved Change's `old rule → new rule` delta explicitly changed accepted behavior.
  - **Remove** scenarios only for deliberately retired behavior.
  - **Preserve** unaffected scenarios untouched.

## Verify proportionately

1. During active iteration, run the new and directly affected `.feature` files for fast feedback; avoid redundant full-suite re-runs while actively iterating.
2. Run relevant unit/integration tests and typecheck/lint checks as appropriate.
3. Full-suite BDD regression verification happens once the candidate is ready (at handoff, in [sdd-close](../sdd-close/SKILL.md), or in CI) and does not need to be repeated if nothing changed since a valid full pass.
4. Report honestly which exact scope ran, what passed or failed, and note that passing scenarios verify their exercised examples rather than proving exhaustive correctness.
