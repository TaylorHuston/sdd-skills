---
name: sdd-prd
description: Create or revisit an Idea's living Product Requirements Document (prd.md) with planning-only User Stories, synthesizing the Idea Brief and supporting research without treating aspirations as Behavioral Truth or a delivery plan.
---

# Product Definition / PRD (Optional Discovery)

Maintain a living synthesis of product direction for an Idea: users and needs, desired outcomes, scope/non-goals, product principles, prioritized capability areas, and **planning-only User Stories**. Link supporting research rather than duplicating it.

## Planning-only authority boundary

- **User Stories in a PRD are strictly for planning and brainstorming.** They are **not** Behavioral Truth and carry no contract until a selected outcome is codified into executable `.feature` specifications through [sdd-change](../sdd-change/SKILL.md) and [sdd-behavior](../sdd-behavior/SKILL.md).
- In a multi-repo workspace, check ancestor `<workspace>/.sdd/ideas.yaml` (or an existing `.sdd/config.yaml`) to see which repositories belong to this Idea when routing a planning story to delivery.
- "Living" means deliberately revisited when product understanding changes — never mechanically synchronized after every code change. Ordinary PRD staleness does not invalidate an approved Change or block delivery.
- If an unresolved conflict between the PRD and a proposed Change materially affects the outcome, surface it for human resolution rather than silently overriding either record.

## Context and authoring

- Start from `<Idea>/idea-brief.md` when present; suggest a PRD only when the Idea has enough substance or recurring product decisions to benefit from synthesis.
- Ask focused questions about choices that affect product direction; distinguish hypotheses from confirmed direction and never invent numeric targets or validation evidence.
- Discussion and review are read-only. Writing `<Idea>/prd.md` (or a feature-area PRD inside `<Idea>/`) requires an explicit create/update request and never authorizes modifying the Brief, research notes, Changes, `.feature` specs, code, or Git history.

## Artifact and return

- Default file: `<Idea>/prd.md` using [assets/prd-template.md](assets/prd-template.md), trimming optional sections when not useful. Keep private product planning out of public code repositories.
- Read back the saved PRD to check links, clarity, and uncertainty. Return the path, product decisions captured, and open questions. Recommend [sdd-explore](../sdd-explore/SKILL.md) for open questions or [sdd-change](../sdd-change/SKILL.md) when one planning story is ready to enter behavioral delivery.
