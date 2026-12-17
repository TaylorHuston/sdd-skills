---
name: sdd-idea-brief
description: Initialize, discuss, or refine an Idea's short living elevator pitch in idea-brief.md outside any application repository. Keeps pre-implementation product thinking distinct from PRDs, behavioral specs, and delivery plans.
---

# Idea Brief (Optional Discovery)

Help articulate what a product idea is, who it serves, the problem it solves, the high-level approach, and why someone would choose it over alternatives. Keep the Brief short enough to read in a minute or two. It is a living elevator pitch — not a feature inventory, PRD, behavioral specification, or implementation plan.

## Scope and ownership

- Ideas live **outside** any single application repository (one Idea may map to zero, one, or multiple code repositories). No CLI setup or code inspection is required to discuss or save an Idea Brief.
- In a multi-repo workspace, check ancestor `<workspace>/.sdd/ideas.yaml` (or an existing `.sdd/config.yaml`) to resolve the Ideas root and any mapped repositories. For standalone Ideas without a workspace map, you may list mapped repos in the Brief's optional `repositories:` frontmatter field.
- Accept the topic, target Idea location (or workspace planning convention), existing material, and requested mode: `discuss`, `review`, or `write`.
- Discussion and review are read-only. Writing `idea-brief.md` requires an explicit create/update request and never authorizes scaffolding unrelated documents, modifying workspace maps, or mutating Git history.

## Craft the Brief

- Ask focused questions (one at a time when exploring) and draft wording in chat until the pitch resonates.
- Distinguish user decisions from suggestions and open unknowns; never invent an audience, differentiator, or validated benefit.
- A PRD is optional and comes later only when recurring product decisions warrant deeper synthesis.

## Save and return

- Default file: `<Idea>/idea-brief.md` using [assets/idea-brief-template.md](assets/idea-brief-template.md) (adapt frontmatter to local conventions and preserve existing unrelated content/metadata when updating).
- Keep private product planning out of public application repositories.
- Read back the saved Brief to check clarity and scope, then return the path, concise changes, and any open questions. Suggest [sdd-explore](../sdd-explore/SKILL.md) or [sdd-prd](../sdd-prd/SKILL.md) only when useful.
