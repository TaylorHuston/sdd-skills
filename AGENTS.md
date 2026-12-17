# SDD Skills Agent Guide

Guidance for assistants working in this repository.

## Purpose

This repository packages the Story-Driven Development (SDD) agent skills as a pure, zero-CLI, stack-agnostic skills repository, along with its methodology doctrine and static GitHub Pages guide (`site/`). Keep the package portable, standalone, public-safe, and free of external code-indexer dependencies.

## Read First

- [README.md](README.md) — package overview, installation, `.sdd/ideas.yaml` multi-repo convention, and skill inventory.
- [docs/story-driven-development.md](docs/story-driven-development.md) — canonical workflow doctrine.

## Branch Policy

- `main` is the stable release branch.
- `develop` is the integration branch (feature/spike branches are created only when explicitly requested).
- Do not commit, push, amend, rebase, tag, publish, or open PRs unless the user explicitly asks in the current conversation.
- Inspect `git status` before editing or staging. Keep unrelated dirty files out of changes.

## Repository Shape

```text
skills/
  sdd-*/                # 9 packaged skills (SKILL.md + optional assets/)
docs/
  story-driven-development.md
  adrs/
site/                   # Zero-build static GitHub Pages guide
test/                   # Skill frontmatter/link and site contract validation
```

## Package Rules

- Keep skills self-contained, lean, and compliant with the Agent Skills / Codex `SKILL.md` frontmatter format (`name`, `description`).
- Keep SDD completely independent of SourceSpec (zero SourceSpec requirements in `sdd-behavior`, `sdd-change`, `sdd-close`, `sdd-adr`, `sdd-reconcile`, or discovery skills; `sdd-implementation` may only mention optional code indexers generically/opportunistically).
- Do not add a runtime CLI or mandatory workspace config back to SDD; keep `<workspace>/.sdd/ideas.yaml` strictly optional for multi-repo / private-Idea workspaces.
- Keep package docs public-safe and project-neutral (no personal paths, private vault notes, or credentials).
- Keep `README.md`, `docs/story-driven-development.md`, `site/index.html`, and `skills/sdd-*` synchronized.

## Validation

```bash
npm run check
```
