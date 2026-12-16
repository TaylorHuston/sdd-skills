---
name: sdd-implementation
description: Optional, risk-led technical brief for an approved behavioral Change. Identifies likely touchpoints, code/data risks paired with failure modes and checks, and rationale for real trade-offs without prescribing a step-by-step script.
metadata:
  managed-by: sdd
---

# Implementation Brief (Optional)

Turn an approved behavioral Change into a concise, non-prescriptive technical starting assessment when a change carries real code, data, concurrency, or architectural risk.

**Skip this skill** when the approved `change.md` already settles a small, low-risk modification with no consequential technical trade-offs or migration hazards — go straight to implementation and [sdd-behavior](../sdd-behavior/SKILL.md).

## Inputs and ownership

Accept one selected Change (`change.md`) and its approval state. Work from an `approved` Change by default; if asked for an early assessment on a `draft`, label the brief **provisional** and list unsettled behavioral decisions. Never invent product intent or silently decide user-visible defaults — send behavioral ambiguities back to [sdd-change](../sdd-change/SKILL.md).

Default output: `implementation-brief.md` beside the selected `change.md` (for example, `docs/changes/<slug>/implementation-brief.md`). Discussion-only requests stay in chat. Saving this brief never authorizes editing code, specs, ADRs, or Git history.

## Investigate just enough

Choose the fastest honest investigation method for the repository:
- On small or familiar repos, inspect affected `.feature` files, source files, schema, and tests directly.
- On larger or heavily wired repos, if an optional code indexer or graph CLI (such as `sourcespec inspect` or `sourcespec impact`) is installed, you may use it to surface multi-hop callers, shared tables/columns, endpoints, and candidate rules to recheck.

Always read the actual source files at confirmed touchpoints to verify runtime semantics, hooks, transactions, and boundaries that static analysis cannot see. Distinguish **verified facts** from **hypotheses** and state explicitly where evidence stops (mocks, browser/HTTP boundaries, external services). Do not run destructive commands or mutate app state merely to prepare a brief.

## Keep the brief lean and risk-led

Use [assets/implementation-brief-template.md](assets/implementation-brief-template.md), keeping only sections that add signal:

- **Likely touchpoints:** key files/symbols/schema tables and why each matters (a starting hypothesis, not an exclusive edit allowlist).
- **Risks → failure modes → checks:** pair every material risk with the specific failure mode and check that would expose it (for example, *"rerunning the migration resurrects a deleted record → verify idempotency on a deleted row"* or *"upstream sends headers then stalls on body → verify read-body timeout"*). Do **not** write a mandatory unit/integration/E2E test inventory.
- **Trade-offs & rationale:** record real technical decisions concisely as **"Prefer X over Y because Z; revisit if W"**, clearly separating binding constraints from recommendations or open choices. Omit alternatives tables when there is no genuine trade-off.
- **Zero boilerplate:** omit empty ADR checks, "no open questions" filler, repeated build/test commands, and mandatory `tasks.md` checklists or step-by-step edit scripts.
- **Lasting decisions:** suggest [sdd-adr](../sdd-adr/SKILL.md) only when a choice creates a durable cross-change constraint — do not create an ADR automatically.

## Return handoff

Return the brief path (or chat summary), Change approval state, confirmed touchpoints, top risks with failure modes/checks, any real trade-offs or unresolved technical choices, and any ADR candidate. Stop before editing application code, specs, or Git state.
