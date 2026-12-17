---
name: sdd-change
description: Turn a proposed user outcome into a reviewed behavioral Change Proposal via BDD Example Mapping (rules, old-to-new deltas, distinguishing concrete examples, and open questions). Behavioral planning only; no code plan or .feature edits.
---

# Behavioral Change Proposal

Help a developer or product owner define what user-facing behavior should change and what must remain true, using **BDD Example Mapping** (story → rules → concrete examples → unanswered questions). Work directly from existing `.feature` files; no external indexer or CLI is required.

## Inputs and scope

Accept a proposed user outcome (from conversation, a PRD story, or an issue ticket), target repository/app scope, and any constraints. Reuse sufficient supplied context; do not force a ceremonial interview when the request is already clear.

If working in a multi-repo workspace, check ancestor `<workspace>/.sdd/ideas.yaml` (or an existing `.sdd/config.yaml`) to resolve any owning Idea, its `prd.md`, and whether Changes belong in the repository (`changes: repo`, default) or privately inside the Idea (`changes: idea`, e.g., when targeting a public repo).

Before writing a Change file, check the owning repository's `git status`, current branch, and `HEAD` commit SHA (record that starting revision in `change.md` so closeout can audit the full `base..candidate` diff). Check active Changes in the resolved Change home for overlap; revise an existing Change only when selected by the user.

## Consult current Behavioral Truth

1. Read the relevant existing `features/*.feature` files (Feature narratives, `Rule:` blocks, and Scenarios) to establish the behavioral baseline.
2. **Situational brownfield reconciliation:** If the Change modifies **existing** behavior that has **no** `.feature` baseline yet and has non-trivial ambiguity, untested edge cases, or suspected bugs, invoke [sdd-reconcile](../sdd-reconcile/SKILL.md) first so legacy bugs are not silently canonized.
   - Skip `sdd-reconcile` for brand-new capabilities where nothing exists to reconcile, or when one quick inline clarification settles the existing behavior.
3. No code blast-radius analysis or test run is a prerequisite for a behavioral proposal. Inspect a contract or focused code only if needed to clarify a material behavioral constraint.

## Run BDD Example Mapping

Work through the change concisely across four lenses:

- **Story / outcome:** Why the change is wanted, who benefits, and the observable difference.
- **Rules (`Add` / `Modify` / `Remove` / `Preserve`):**
  - For every **modified** rule, state an explicit **`old rule → new rule`** delta.
  - For **preserved** guarantees, name the specific invariants that must stay true (especially inside an otherwise modified Feature) rather than a blanket claim.
  - Omit or briefly mark empty categories instead of inventing entries.
- **Distinguishing concrete examples:** Whenever two plausible interpretations exist — especially around boundary values, formulas, permissions, or state transitions — include **at least one concrete example** that distinguishes the intended behavior from the wrong interpretation.
- **Unanswered questions:** Keep every user-visible choice (such as sorting/recency, edit locks, eligibility weighting, or error visibility) here for human agreement. Never leave user-visible product defaults for an implementation brief or coder to invent.

**Do not paste full `.feature` files into `change.md`.** Avoid creating two editable copies of Behavioral Truth; show a focused proposed Gherkin diff in review only when exact wording needs sign-off. Do not prescribe functions, files, migrations, or step-definition code here.

## Save and approval

- Default path: `docs/changes/<slug>/change.md` in the target repository (or `<idea>/changes/<slug>/change.md` when `.sdd/ideas.yaml` sets `changes: idea` or when private planning must stay out of a public repository), using [assets/change-template.md](assets/change-template.md).
- Keep the proposal `status: draft` until the human explicitly approves it. Never infer approval from saving a draft, and never edit `features/*.feature` or implementation code from this skill.
- Discussion-only requests stay in chat until saving is requested.

## Return handoff

Return the Change path (or chat draft), `status`, behavioral delta summary, distinguishing examples, and any unresolved product questions.

Once the Change is `approved`, recommend the next step proportionally:
- For non-trivial, cross-cutting, or risky changes (migrations, concurrency, shared-state invariants, architectural trade-offs): suggest [sdd-implementation](../sdd-implementation/SKILL.md).
- For small, straightforward changes already settled by `change.md`: proceed directly to implementation and [sdd-behavior](../sdd-behavior/SKILL.md).
