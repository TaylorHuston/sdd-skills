# SDD Skills (V3)

Lightweight, BDD-first discovery and delivery skills for AI coding agents — plus a minimal zero-config CLI (`sdd init` / `sdd update`) to install and refresh them cleanly.

SDD is **standalone and indexer-agnostic**: it requires no workspace topology config, no Epic/Story ID schemas, no `tasks.md` ceremony, and no external code-graph CLI. Executable `.feature` files are Behavioral Truth.

See [docs/story-driven-development.md](docs/story-driven-development.md) for the complete V3 methodology.

## Packaged Skills

| Layer | Skill | Purpose |
| --- | --- | --- |
| Discovery *(optional)* | `sdd-idea-brief` | Living 1–2 minute elevator pitch (`<Idea>/idea-brief.md`) outside code repos |
| Discovery *(optional)* | `sdd-explore` | Brainstorming (`explorations/`) and bounded Idea research (`research/`) |
| Discovery *(optional)* | `sdd-prd` | Living product direction (`<Idea>/prd.md`) with planning-only User Stories |
| Delivery *(situational)* | `sdd-reconcile` | 3-way brownfield audit (code vs. tests vs. PO intent) without canonizing legacy bugs |
| Delivery | `sdd-change` | BDD Example Mapping (`old rule → new rule` deltas + distinguishing examples) |
| Delivery *(optional)* | `sdd-implementation` | Risk-led technical brief (`Risk → Failure mode → Check`, trade-off rationale) |
| Delivery | `sdd-behavior` | Independently runnable executable Gherkin (`features/*.feature`) + anti-weakening |
| Delivery | `sdd-close` | `base..candidate` scenario-diff audit, full-suite verification reuse, archive |
| Delivery | `sdd-adr` | Lightweight lasting Architecture Decision Records (`docs/adrs/`) |

## Installation

Requires Node.js 20 or newer.

```bash
git clone https://github.com/TaylorHuston/sdd-skills.git
cd sdd-skills
npm install
npm link
```

## CLI Usage

```bash
# Install all 9 SDD skills into .agents/skills/ (default; optional [dir] defaults to cwd)
sdd init [dir]

# Install only the 6 delivery skills (skip repo-external discovery skills)
sdd init [dir] --delivery-only

# Install into a custom skills directory
sdd init [dir] --skills-dir .codex/skills

# Refresh installed managed SDD skills (refuses to overwrite unmarked copies without --force)
sdd update [dir]

# Overwrite unmarked or legacy v1 sdd-* skill copies intentionally
sdd init [dir] --force
sdd update [dir] --force

# Machine-readable JSON summary (works with init and update)
sdd init [dir] --json
```

### Ownership and Safety

- Every packaged skill is marked `metadata.managed-by: sdd` in its `SKILL.md` frontmatter.
- `sdd init` and `sdd update` only write packaged `sdd-*` directories. They never touch user-owned specs, Changes, ADRs, or skills owned by other packages (such as `sourcespec`).
- If a destination `sdd-*` skill exists without `metadata.managed-by: sdd` (such as a custom local skill or a legacy SDD v1 skill), `sdd` refuses to overwrite it unless `--force` is passed. To opt a customized skill out of future managed updates, remove `managed-by: sdd` from its frontmatter.
- If retired SDD v1 skills (e.g., `sdd-apply`, `sdd-review`, `sdd-epic-update`) or legacy `sspc-*` directories are present in the skills directory, both `sdd init` and `sdd update` warn you rather than auto-deleting them.

## Validation

```bash
npm run check
```
