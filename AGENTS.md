# SDD Skills Agent Guide

Guidance for assistants working in this repository.

## Purpose

This repository packages the V3 Story-Driven Development (SDD) agent skills and a minimal CLI (`sdd init` / `sdd update`) to install and refresh them. Keep the package portable, standalone, public-safe, and free of external code-indexer dependencies.

## Read First

- [README.md](README.md) — package overview, CLI usage, and skill inventory.
- [docs/story-driven-development.md](docs/story-driven-development.md) — canonical V3 workflow doctrine.

## Branch Policy

- `main` is the stable release branch.
- `develop` is the integration branch (feature/spike branches such as `spike/v3` are created only when explicitly requested).
- Do not commit, push, amend, rebase, tag, publish, or open PRs unless the user explicitly asks in the current conversation.
- Inspect `git status` before editing or staging. Keep unrelated dirty files out of changes.

## Repository Shape

```text
bin/
  sdd.js                # CLI entrypoint
src/                    # Minimal init/update installer implementation
skills/
  sdd-*/                # 9 packaged V3 skills (SKILL.md + optional assets/)
docs/
  story-driven-development.md
  adrs/
features/               # Executable BDD specs for the CLI
test/                   # Step definitions and skill/package validation tests
```

## Package Rules

- Keep skills self-contained, lean, and compliant with the Agent Skills / Codex `SKILL.md` frontmatter format (`name`, `description`, `metadata.managed-by: sdd`).
- Keep SDD completely independent of SourceSpec (zero SourceSpec requirements in `sdd-behavior`, `sdd-change`, `sdd-close`, `sdd-adr`, `sdd-reconcile`, or discovery skills; `sdd-implementation` may only mention optional code indexers generically/opportunistically).
- Never overwrite unmarked or legacy `sdd-*` skills lacking `metadata.managed-by: sdd` without `--force`, and never auto-delete unrecognized or legacy skill directories (warn instead).
- Keep package docs public-safe and project-neutral (no personal paths, private vault notes, or credentials).
- Keep `README.md`, `docs/story-driven-development.md`, and `skills/sdd-*` synchronized.

## Validation

```bash
npm run check
```
