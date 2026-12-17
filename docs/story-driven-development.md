# Story-Driven Development

Story-Driven Development is a lightweight, BDD-first discovery and delivery workflow for developers and AI coding agents. It keeps product intent, executable behavioral truth, technical risk analysis, and architectural rationale cleanly separated without maintaining duplicate copies of truth or heavyweight ID schemas.

## Core Principles

1. **Executable `.feature` files are Behavioral Truth.** Current accepted behavior lives in executable Gherkin (`features/*.feature`) run against real application boundaries — not in Markdown Epic ledgers or committed YAML catalogs.
2. **No duplicate sources of truth.** Planning User Stories live in repo-external PRDs and carry no contract until codified. `change.md` captures deltas (`old rule → new rule`) and distinguishing concrete examples — never pasted copies of full `.feature` files.
3. **Standalone and indexer-agnostic.** SDD works cleanly in any repository with zero external graph tools required. Agents inspect small repositories directly and may opportunistically use an optional code indexer (such as SourceSpec) when installed and warranted by scale.
4. **Proportional ceremony.** Discovery skills, brownfield reconciliation, and implementation briefs are **optional or situational** — use them when ambiguity, legacy drift, or technical risk calls for them, and skip them for small, straightforward changes.
5. **Anti-weakening discipline.** Existing passing scenarios represent accepted promises. Unapproved weakening or deletion of existing scenarios or assertions is caught and blocked during implementation and again at closeout via a full `base..candidate` diff audit.

## Skill Set (9 Skills)

### Discovery (Optional — Repo-External)

Product thinking lives outside application repositories so one Idea can span zero, one, or many codebases:

- **`sdd-idea-brief`** — Living 1–2 minute elevator pitch (`<Idea>/idea-brief.md`).
- **`sdd-explore`** — Open-ended brainstorming (`explorations/`) and bounded Idea-specific research (`research/`), keeping facts, hypotheses, and user decisions distinct.
- **`sdd-prd`** — Living product direction (`<Idea>/prd.md`) with **planning-only** User Stories.

### Delivery (Repository-Local)

Delivery happens directly inside the target repository:

- **`sdd-reconcile`** _(situational)_ — 3-way audit comparing **observed code**, **existing test assertions**, and **product owner intent** on one existing capability that lacks `.feature` coverage. Sorts findings into _Implementation & Tests Agree_ (still requires PO confirmation), _Implicit / Untested_, and _Suspicious / Contradictory_ (blocked from canonization). Persists to `docs/reports/reconciliations/<capability>.md` when contradictions, deferred debt, or multi-question decisions warrant it; stays inline for a single quick check; skipped on brand-new capabilities.
- **`sdd-change`** — BDD Example Mapping (story → `Add`/`Modify`/`Remove`/`Preserve` rules with `old rule → new rule` deltas → distinguishing concrete examples → unanswered product questions) saved to `docs/changes/<slug>/change.md`. Records the starting Git revision for closeout diff auditing. Calls `sdd-reconcile` only when touching un-specced existing behavior with non-trivial ambiguity.
- **`sdd-implementation`** _(optional)_ — Concise, risk-led technical assessment (`docs/changes/<slug>/implementation-brief.md`) pairing concrete risks with failure modes and checks (`Risk → Failure mode → Check`) and recording real trade-off rationale (`"Prefer X over Y because Z; revisit if W"`). Skipped for small, low-risk changes.
- **`sdd-behavior`** — Authors and verifies executable Gherkin specs (`features/*.feature`), bootstrapping the stack's BDD runner if absent. Enforces required `As a / I want / So that` User Story framing under every `Feature:`, domain-language prose, explicit `Rule:` bounds, independently runnable/order-independent scenarios, targeted `.feature` inner-loop runs, and the anti-test-weakening guardrail.
- **`sdd-close`** — Audits the full `base..candidate` diff across pre-existing `.feature` files, step definitions, and test assertions against the approved Change; confirms full-suite verification (reusing an exact candidate-matching local or CI pass without redundant re-runs); records actual choices in `## Closeout`; and archives the Change folder to `docs/changes/archive/<slug>/`.
- **`sdd-adr`** — Captures lasting architectural or technical decisions, real alternatives, and revisit triggers in `docs/adrs/YYYY-MM-DD-short-decision-name.md`.

## Typical Delivery Loop

```text
(Optional Discovery: sdd-idea-brief → sdd-explore → sdd-prd)
                       │
                       ▼
[Existing un-specced area?] ──yes──► sdd-reconcile (draft → PO review → baseline .feature)
                       │
                       ▼
                 sdd-change  (Example Mapping → docs/changes/<slug>/change.md → human approval)
                       │
      [Material technical risk?]
         ├── yes ──► sdd-implementation (risk/failure/check brief)
         └── no  ──┐
                   ▼
             Implement + sdd-behavior (targeted .feature inner loop; never weaken existing scenarios)
                   │
                   ▼
              sdd-close (base..candidate scenario-diff audit + full-suite verify + archive)
                   │
      [Lasting decision?] ──yes──► sdd-adr
```

## Artifact Layout (Target Repository)

```text
<repo>/
  features/
    *.feature                     # Executable Behavioral Truth
  docs/
    changes/
      <slug>/
        change.md                 # Active behavioral delta proposal
        implementation-brief.md   # Optional risk-led technical brief
      archive/
        <slug>/                   # Completed or abandoned Changes
    reports/
      reconciliations/
        <capability>.md           # Persisted when brownfield reconciliation warrants a report
    adrs/
      YYYY-MM-DD-<decision>.md    # Lasting architectural decisions
```

## Multi-Repo Workspaces & Private Ideas (`.sdd/ideas.yaml`)

Single repositories require **no configuration file**. When a workspace keeps private Ideas outside code repositories (or maps one Idea to multiple repos), add a lightweight plain YAML map at `<workspace>/.sdd/ideas.yaml`:

```yaml
ideas_root: my-vault/sdd/ideas

ideas:
  my-product:
    status: active
    changes: idea # "repo" (<repo>/docs/changes/) or "idea" (<idea>/changes/)
    repositories:
      - path: spaces/my-web-app
        role: web-app
      - path: spaces/my-cli
        role: cli
        changes: repo # optional per-repo override
```

Skills read `<workspace>/.sdd/ideas.yaml` directly (with no CLI required) to traverse both **Idea → Repo(s)** and **Repo → Idea**, and to keep private Changes out of public repositories via `changes: idea` (archiving to `<idea>/changes/archive/<slug>/`). Standalone Ideas without a workspace map can list repositories directly in `<idea>/idea-brief.md` frontmatter.
