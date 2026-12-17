---
name: sdd-explore
description: Discuss or preserve exploratory product thinking and bounded Idea-specific research in explorations/ or research/. Keeps evidence, hypotheses, and decisions distinct with no automatic promotion to PRDs, Changes, or ADRs.
---

# Explore & Research (Optional Discovery)

Investigate an open question or preserve a stand-alone synthesis of brainstorming, options, research, and decisions (for example: customer needs, positioning, monetization, competitors, feasibility, or UX direction). An exploration does not need to become a PRD, Change, or ADR — ending with "no action" is a valid outcome.

## Scope and boundaries

- Works outside any code repository; no CLI setup or codebase scan is required. In a multi-repo workspace, check ancestor `<workspace>/.sdd/ideas.yaml` (or an existing `.sdd/config.yaml`) if needed to resolve the Idea's directory.
- Ordinary brainstorming stays in chat unless the user asks to save a durable note.
- Saving a selected exploration or research note never authorizes automatically updating a PRD, creating Changes, writing code, or mutating Git history.
- Keep private planning notes out of public application repositories.

## Choose the smallest useful home

Check existing local notes first to avoid duplicates. For Idea-owned notes:
- `<Idea>/explorations/YYYY-MM-DD-<topic>.md` — working discussion, alternatives, hypotheses, and unresolved questions ([assets/exploration-template.md](assets/exploration-template.md)).
- `<Idea>/research/<topic>.md` — Idea-specific evidence and analysis with citations, check dates, and limitations ([assets/research-note-template.md](assets/research-note-template.md)).

Create only the directory needed for an authorized write; do not pre-scaffold empty topic trees. Link broader existing reports instead of copying them.

## Synthesize honestly

- Separate **sourced facts**, **user decisions**, **hypotheses**, **suggestions**, and **unresolved questions**.
- Cite primary sources with check dates for changeable external claims, and distinguish failed/unavailable checks from negative findings.
- Write a stand-alone synthesis (not a chat transcript) and preserve prior decisions and dated evidence on updates.

## Return handoff

Return the saved path (or chat summary), current understanding, actual user decisions, remaining uncertainties, and a concrete resume point. Mature outcomes may be recommended to [sdd-idea-brief](../sdd-idea-brief/SKILL.md), [sdd-prd](../sdd-prd/SKILL.md), [sdd-change](../sdd-change/SKILL.md), or [sdd-adr](../sdd-adr/SKILL.md) — never invoke them automatically.
