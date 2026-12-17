---
name: sdd-close
description: Audit base-to-candidate scenario and test diffs against an approved Change, confirm full-suite verification without redundant re-runs, record actual choices, and archive the completed or abandoned Change.
---

# Close Out a Behavioral Change

Conclude one active Change (`docs/changes/<slug>/change.md`) once its approved behavior is implemented and verified — or when the user explicitly decides to abandon it.

## Boundaries

- Close out **one selected Change** at a time; never sweep unrelated active Changes.
- Never fabricate passing results or skip the scenario-diff audit. Report any unrun, failed, or skipped checks explicitly and ask before closing if verification is incomplete.
- Do not copy private planning into a public repository without explicit authorization.
- Do not commit, push, or mutate Git history unless explicitly authorized.

## Change status values

Use lightweight frontmatter `status` in `change.md`:
- `draft` — proposal in progress
- `approved` — behavior agreed by the human
- `completed` — implemented, verified, scenario-audited, and archived
- `abandoned` — deliberately dropped with rationale, and archived

## Verify before closing as `completed`

1. **Full Change delta check:** Confirm every approved **Add / Modify / Remove / Preserve** item in `change.md` is reflected in the repository's `.feature` files.
2. **Mandatory `base..candidate` scenario-diff audit:**
   - Determine the Change's starting base revision (recorded in `change.md`, or the branch's merge-base with the target base branch) and inspect the **entire diff from that base revision through the final working tree** — not just bare unstaged `git diff`, which misses intermediate commits — across all pre-existing `.feature` files, step definitions, and automated test assertions.
   - Compare every edit against the approved Change's **Modify** and **Remove** sections.
   - If any pre-existing scenario, step, or assertion was weakened, narrowed, or deleted without explicit authorization in `change.md`, **block closeout and present the exact diff to the human**.
3. **Full-suite verification (without redundant re-runs):**
   - Require a passing **full** BDD suite plus unit/integration tests, typecheck, and lint covering the **exact final candidate** (code, `.feature` specs, step definitions, test fixtures, and runner configuration).
   - **Reuse valid evidence:** If a full-suite local run or CI check already passed on this exact final candidate — and zero relevant files (code, specs, step defs, fixtures, runner config) changed since — reuse that result instead of re-running unnecessarily.
   - Re-run the full suite at closeout if earlier runs were targeted/partial or any relevant file changed after the last full pass.
4. **Actual choices & ADR check:**
   - Summarize what was actually chosen during implementation (and notable revisit triggers, if any).
   - Suggest [sdd-adr](../sdd-adr/SKILL.md) only if a decision creates a lasting architectural, schema, or security constraint beyond this Change.
5. **Working tree sanity:** Check `git status` so stray scratch files or temporary test databases are not left behind.

If closing as `abandoned`, skip implementation verification and confirm the user's explicit reason for dropping the Change.

## Record closeout and archive

1. **Update `change.md` in place:**
   - Set frontmatter `status: completed` (or `abandoned`).
   - Preserve the original proposal and approval notes.
   - Append a concise `## Closeout` section recording:
     - Date (`YYYY-MM-DD`) and outcome (`completed` or `abandoned`)
     - For `completed`: updated `.feature`/test paths, `base..candidate` scenario-diff audit result (stating the exact base revision inspected), full-suite verification evidence (freshly run vs. reused candidate-matching pass), actual technical choices/revisit triggers if notable, any ADR pointer/candidate, and any explicitly accepted gaps
     - For `abandoned`: concise rationale
2. **Archive the Change folder:**
   - Move the active Change directory (including sibling `implementation-brief.md` if one was created) into the sibling `archive/` directory (`<repo>/docs/changes/archive/<slug>/` or `<idea>/changes/archive/<slug>/` for Idea-owned private Changes).
   - Fail closed if the archive destination already exists; ask before overwriting or renaming.
   - Never delete `change.md`.

## Return handoff

Report the archived path, updated `status`, `base..candidate` scenario-diff audit result, full-suite verification summary, and readiness for the user to review and commit. Stop before any Git mutation.
