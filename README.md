# SDD Skills

Lightweight, BDD-first discovery and delivery skills for AI coding agents — packaged as a **pure, stack-agnostic skills repository** with zero CLI, zero runtime dependencies, and zero Node.js requirement for adopters.

SDD is **standalone and indexer-agnostic**: it requires no Epic/Story ID schemas, no `tasks.md` ceremony, and no external code-graph tool. Executable `.feature` files are Behavioral Truth.

See [docs/story-driven-development.md](docs/story-driven-development.md) or the [one-page guide](https://taylorhuston.me/sdd-skills/) for the complete methodology.

## Packaged Skills

| Layer | Skill | Purpose |
| --- | --- | --- |
| Discovery *(optional)* | `sdd-idea-brief` | Living 1–2 minute elevator pitch (`<Idea>/idea-brief.md`) outside code repos |
| Discovery *(optional)* | `sdd-explore` | Brainstorming (`explorations/`) and bounded Idea research (`research/`) |
| Discovery *(optional)* | `sdd-prd` | Living product direction (`<Idea>/prd.md`) with planning-only User Stories |
| Delivery *(situational)* | `sdd-reconcile` | 3-way brownfield audit (code vs. tests vs. PO intent) without canonizing legacy bugs |
| Delivery | `sdd-change` | BDD Example Mapping (`old rule → new rule` deltas + distinguishing examples) |
| Delivery *(optional)* | `sdd-implementation` | Risk-led technical brief (`Risk → Failure mode → Check`, trade-off rationale) |
| Delivery | `sdd-behavior` | Independently runnable executable Gherkin (`features/*.feature`) with required User Story framing + anti-weakening |
| Delivery | `sdd-close` | `base..candidate` scenario-diff audit, full-suite verification reuse, archive |
| Delivery | `sdd-adr` | Lightweight lasting Architecture Decision Records (`docs/adrs/`) |

## Installation

Install directly into any repository or parent workspace using the [Agent Skills CLI](https://skills.sh) (works across Codex, Claude Code, Cursor, Pi, Antigravity, and other `.agents/skills/`-compatible agents):

```bash
# Install all 9 skills (or select interactively)
npx skills add TaylorHuston/sdd-skills

# Install only the 6 repository-local delivery skills
npx skills add TaylorHuston/sdd-skills \
  --skill sdd-reconcile sdd-change sdd-implementation sdd-behavior sdd-close sdd-adr
```

Or copy/symlink `skills/sdd-*` directly into `.agents/skills/` (no Node.js required):

```bash
git clone https://github.com/TaylorHuston/sdd-skills.git
cp -R sdd-skills/skills/sdd-* /path/to/your-repo/.agents/skills/
```

## Multi-Repo Workspaces & Private Ideas (`.sdd/ideas.yaml`)

For a **single standalone repository**, no configuration file is needed — Changes default to `docs/changes/<slug>/change.md` and archive to `docs/changes/archive/<slug>/`.

For a **multi-repo workspace** (or when private Ideas live in a separate vault/folder outside public repos), install the skills once at the workspace root (`.agents/skills/`) and add an optional plain YAML map at `<workspace>/.sdd/ideas.yaml`:

```yaml
ideas_root: my-vault/sdd/ideas

ideas:
  coordinator:
    status: active
    changes: idea                # "repo" (<repo>/docs/changes/) or "idea" (<idea>/changes/)
    repositories:
      - path: spaces/coordinatr-web
        role: web-app
      - path: spaces/coordinator-local
        role: local-workbench

  anthracitemd:
    status: active
    changes: repo                # default when omitted
    repositories:
      - path: spaces/anthracitemd-v2
        role: canonical-app
      - path: spaces/anthracite-dev
        role: plugin-suite
        changes: idea            # optional per-repo override (e.g., for public repos)
```

- **Idea → Repo(s):** Discovery and Change skills read `ideas.<name>.repositories` to locate target repos and roles.
- **Repo → Idea:** Delivery skills check ancestor `.sdd/ideas.yaml` (or a legacy `.sdd/config.yaml`) for the current repo's path to resolve its owning Idea, `prd.md`, and whether Changes live in `<repo>/docs/changes/` or privately in `<idea>/changes/`.
- **Standalone Idea Briefs:** If you don't use a workspace map, you can also list mapped repos in the optional `repositories:` frontmatter field of `<idea>/idea-brief.md`.

## Repository Validation (Contributors)

```bash
npm install
npm run check
```
