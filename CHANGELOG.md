---
modified: 2026-12-16
---
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.14.0] - 2026-12-16

### Added

- Added the standalone, stack-agnostic BDD-first skill set (9 skills): 6 repository-local delivery skills (`sdd-reconcile`, `sdd-change`, `sdd-implementation`, `sdd-behavior`, `sdd-close`, `sdd-adr`) and 3 optional repo-external discovery skills (`sdd-idea-brief`, `sdd-explore`, `sdd-prd`).
- Added the optional zero-CLI `<workspace>/.sdd/ideas.yaml` mapping convention (plus optional `repositories:` frontmatter in `idea-brief-template.md`) for bidirectional Idea ↔ repository discovery and public-repo private Change routing (`changes: repo | idea`).
- Added automated validation for packaged skills, frontmatter, internal links, SourceSpec independence, and the static site (`npm run check`).

### Changed

- **Breaking:** Converted `sdd-skills` into a pure, zero-CLI portable skills repository (installable via `npx skills add TaylorHuston/sdd-skills` or direct copy/symlink with no Node.js runtime requirement).
- **Breaking:** Replaced Epic/Story/Requirement ID schemas, `.sdd/config.yaml` / `install-lock.json` CLI plumbing, central Change ledgers, and `tasks.md` / `review.md` ceremony with executable Gherkin (`features/*.feature`) as Behavioral Truth (with required `As a / I want / So that` User Story framing), BDD Example Mapping in `sdd-change`, optional risk-led briefs in `sdd-implementation`, situational 3-way brownfield reconciliation in `sdd-reconcile`, and `base..candidate` scenario-diff audits + verification reuse in `sdd-close`.
- Rewrote `docs/story-driven-development.md`, `README.md`, `AGENTS.md`, and `site/index.html` for the pure-skills BDD-first workflow.

### Removed

- Removed the `sdd` Node.js CLI (`bin/`, `src/`), JSON schemas, and all 13 retired workflow skills (`sdd-apply`, `sdd-changelog`, `sdd-code-audit`, `sdd-design`, `sdd-epic-update`, `sdd-epic-verify`, `sdd-gather-context`, `sdd-interactive`, `sdd-orphan-audit`, `sdd-pr`, `sdd-release`, `sdd-review`, `sdd-space-status`).

## [0.13.0] - 2026-08-29

### Added

- Added one workspace-scoped SDD installation: private topology, central Changes, managed doctrine, installation evidence, and managed skills belong to an explicit workspace, while repositories retain portable identity and Epic, ADR, and audit paths.
- Added read-only `sdd candidate resolve` and `sdd epic update-input` commands for immutable committed or content-sensitive working-tree envelopes used by candidate-bound Review, Epic Update, and Changelog workflows.
- Added `/sdd-gather-context`, `/sdd-epic-update`, and `/sdd-changelog` as independently callable capabilities with explicit ownership and mutation boundaries.
- Added a framework-free public guide for the portable methodology and this package's local-first reference implementation.

### Changed

- **Breaking:** New work uses one current `schema: sdd-change-v2` contract. `change.md` owns intent and lifecycle, compact `tasks.md` owns outcomes and one replaceable Resume checkpoint, and central `review.md` owns exact candidates, five universal gates, concrete planned or discovered triggers, findings, gaps, manual acceptance, and final commit/tree facts.
- **Breaking:** `/sdd-apply` delivers exactly one coherent outcome per invocation, follows repository guidance for implementation method, runs focused behavior-derived and repository-required checks, obtains independent Spec Adherence and Implementation Quality review, permits one bounded remediation batch, selectively creates one content-identical local commit, and stops before remote delivery or closeout.
- **Breaking:** Schema-less Changes and receipt-based records are unsupported pre-1.0 history. Current validation and lifecycle commands do not migrate them or invoke their task, Review, ledger, or receipt contracts.
- Change planning now creates or resumes one progressive workspace-central record and chooses vertical outcomes by fresh-session implementability and reviewability; one Requirement is a default rather than a universal limit.
- Epic reconciliation now runs immediately only when accepted behavior, Story completion, or a consumed contract or gap changes; otherwise it waits for final Change completion.
- Workspace setup, configuration, Change lifecycle, Epic scaffolding, managed workflow/evidence refresh, and managed-skill synchronization now use bounded current-consumer mutation primitives with physical confinement, no silent overwrite, complete individual durable files, and actionable preserved-state reporting instead of migration-grade replay or cross-artifact rollback.
- `sdd update` now reconciles only the selected workspace's checksum-managed doctrine and skills. Repository-required tests and fixtures describe the current v2 contract or explicit unsupported-history rejection.
- README, doctrine, templates, skills, and the public guide now describe one risk-triggered default with proportional verification, explicit technical gaps, separate product acceptance, selective local commit authority, and no second assurance profile.

### Fixed

- Fixed configuration validation so malformed NUL-containing path values return typed findings before filesystem path resolution.
- Fixed restrictive Change close so temporary permission restoration remains bound to the verified moved directory inode and never follows a replaced source or destination symlink.
- Fixed configuration, workflow, and installation-evidence recovery reporting so post-displacement failures identify verified retained paths or honest recorded names plus safe retry/manual guidance within the documented owner-operated filesystem limits.

### Removed

- Removed generated Implementation and Gate ledgers, fixed 14-gate manifests, per-slice Reviews, Review digests, closure receipts, repository verification descriptors, and closure-only reseal commits from the current workflow.
- Removed automatic migration of pre-1.0 home installations and Change stores, `sdd setup --from-user`, `sdd change promote`, repository-local Change roots, transaction journals, generalized replay, and aggregate rollback machinery that had no current consumer.
- Removed unsupported legacy hash/configuration handling and retired closure templates, parsers, and tests from the published package.

## [0.12.0] - 2026-07-23

### Added

- Added versioned Epic verification reports with deterministic current-result, remediation, and lineage validation, plus opt-in `sdd validate --changed-from <commit-ish>` checks for stale Epic `modified` metadata.
- `sdd doctor` now inspects recognized root guidance files in active mapped repositories and reports obsolete managed-workflow locations or retired `/sdd-propose` instructions.
- Added the versioned `sdd-epic-v2` template with independent implementation and verification state, behavior-mapped implementation locations, and separate implementation gaps.

### Changed

- `/sdd-review` now uses a systematic candidate-generation pipeline across intent and history, complete diff coverage, dependency and contract propagation, configured deterministic analyzers, risk-shaped reasoning passes, and explicit blind-spot accounting before consolidating findings.
- Epic verification now separates historical audit failures from current findings and requires a full final recheck before `aligned`; PR and release workflows now reconcile an exact source-to-target file allowlist before handoff.
- `/sdd-pr` now performs safe narrow remediation by default and no longer exposes a redundant `--fix` mode.
- Epic traceability now requires one authoritative current implementation/verification map per Story, behavior-owning primary anchors, narrower mapping for distinct governing boundaries, exact named test evidence instead of framework tokens, current-tense implemented Outcomes, and reconciliation of stale supporting docs and closed Change claims.
- `sdd validate` now rejects competing prior/detailed/legacy Story traceability sections and generic automated evidence anchors such as `#it(`, `#test(`, and `#describe(`.
- CLI validation now rejects empty v2 behavior structure, incomplete evidence rows, fabricated or unanchored source/test claims, external symlink evidence, and unrelated Epic reads during a focused validation.
- Configuration and lifecycle commands now reject unknown keys, physical repository aliases, invalid repository-artifact overlap or escape, repository-only planning guesses, active/closed Change ID collisions, and planned Changes paths that lexically or physically escape their planning owner.
- Managed configuration and lock writes are atomic, managed updates are serialized, lifecycle mutations detect commit-time drift and report incomplete recovery, guidance diagnostics ignore non-affirmative historical/negated examples, and Git status degrades after a bounded timeout.
- `sdd validate` now checks v2 Story Index/body consistency, implementation and verification coverage, repository-relative implementation paths, gap contradictions, strict automated evidence paths, and oversized-Story review signals while retaining legacy Epic compatibility warnings.
- SDD planning, apply, review, Epic verification, and orphan-audit guidance now treats cold-start code navigation as a required traceability outcome.
- `/sdd-apply` default/full mode now persists through all safe implementation and self-remediation work until the Change is transitioned to `in_review` and ready for independent review, unless an explicit bounded mode or genuine stop condition applies.
- `/sdd-apply` now treats local commits as regular phase boundaries: commit every completed, verified Requirement/Scenario slice before beginning the next, and use coherent green checkpoints for unusually long phases unless `--no-commit`, the user, repository policy, or file-isolation safety prevents it.
- Planning now defines the required end state and confirmation obligations without freezing an implementation sequence; `/sdd-apply` maintains living risk, decision fan-out, verification-environment, phase-closure, and immutable review-handoff records as implementation reveals the real path.
- `/sdd-release` now reviews the changelog against release scope, recommends and confirms the project-policy version increment, and treats default/full invocation as scoped authorization for one normal source push and the configured release PR after all gates pass without extending that permission to merge, tag, publish, or deploy.
- `/sdd-review` now requires every applicable review gate to finish before one consolidated verdict, treating ordinary blocking findings as verdict evidence rather than a reason to stop discovery at the first issue.
- `/sdd-review --until-ready` now defaults to at most five remediation iterations.
- `/sdd-review` now treats long-running commands, yielded command sessions, progress updates, and status questions as continuation points rather than accidental review boundaries.
- `/sdd-review --until-ready` now has the same mandatory full final-report contract as a single review loop, including a complete gate scorecard, final reviewed commit, cumulative remediation, residual findings, and explicit classification of pending live-provider evidence.
- UI-bearing planning, apply, and review now use a proportional Visual Verification Matrix and require agents to render current source, exercise changed interactions, directly inspect screenshots or rendered results, check console/network failures, and cover representative viewports and relevant states before review readiness. The workflow remains tool-agnostic and keeps owner manual acceptance separate.
- `/sdd-apply` now uses triggered Pattern Parity and Stateful Transition matrices for new sibling implementations and stateful surfaces, while `/sdd-review` adds independent pattern-conformance, transition, and evidence-falsification gates. New or high-risk evidence claims must identify exact test anchors and important assertions, survive test-discovery and boundary checks, and cannot rely on aggregate green commands or unsupported Scenario aggregation.
- Planning, apply, and review now add triggered Boundary Contract coverage, concurrent and durable lifecycle interleavings, capability-authority and content-budget/provenance conservation, and filesystem ancestor/confinement validation before mutation.
- `/sdd-release` now requires a fresh-context cumulative release-candidate review for initial, multi-Change, materially post-review, or high-risk combined diffs, while `/sdd-pr` and release handoffs track required/optional remote reviewer and check watermarks against exact PR heads.
- The framework-free one-page guide now uses the shared UI Foundations Steel identity profile, canonical semantic tokens, and a dark documentation shell with a persistent table of contents, bounded reading column, compact section hierarchy, and inline references. Narrative sections rely on type, spacing, and rules rather than stacks of decorative cards; contained surfaces are reserved for rendered documents, evidence, code, and controls. Its first half explains the context-loss problem, portable SDD model, general workflow, durable Story semantics, and a minimal complete Epic; it makes explicit that behavior changes update the existing Story and that new Stories represent distinct durable user outcomes rather than implementation tasks. Its second half documents this package's default layouts, CLI, agent skills, and lifecycle conventions. The page also adds responsive section navigation, active-location feedback, accessible touch targets and copy status, a navigable Epic outline, readable mobile type, and a sequential heading structure. It links to the original essay.

### Removed

- Removed the redundant `/sdd-review --fix` alias. Safe consolidated remediation remains the default, while `--until-ready` now works directly.

## [0.11.0] - 2026-07-18

### Added

- Added `/sdd-code-audit` for read-only repository or subsystem health audits using independent specialist reviewers and evidence-validated improvement planning.
- Added `sdd setup` for one-time user configuration and global skill installation.
- Added `sdd setup --from-workspace` to dry-run or apply a non-destructive conversion of pre-1.0 workspace topology into user-level configuration.

### Changed

- `sdd init` now creates only the current repository's portable `.sdd/config.yaml`; the package doctrine is resolved through `sdd context` instead of copied into a parent workspace.
- User-level skills default to the cross-agent `~/.agents/skills/` directory; `--skills-dir` remains available for Codex-specific or custom installations.
- Existing pre-1.0 workspace-local configurations remain readable during migration, with explicit `sdd init --legacy-workspace` support for compatibility testing.
- Invoking `/sdd-apply` against an explicitly selected private Planned Change now authorizes automatic promotion into its unambiguous implementation repository; Changes that are not `planned` stop with planning guidance instead of being promoted.
- Reframed the public one-page guide to distinguish portable Story-Driven Development principles from this package's Markdown, CLI, and agent-skill implementation.

### Removed

- Removed the legacy direct skill-sync script; use `sdd setup` and `sdd update` so managed installations retain configuration, checksums, and conflict protection.

## [0.10.1] - 2026-07-17

### Changed

- UI planning, design, apply, and review workflows now classify material component strategies, keep shared catalogs optional, follow project ownership models for adopted references, and require implemented consumer evidence before claiming standardization.

## [0.10.0] - 2026-07-17

### Added

- Added a responsive, accessible, framework-free introduction to the SDD process, configured for GitHub Pages deployment.
- Added tiered reverse-traceability gates for changed-surface implementation, source-vs-target review, full Epic verification, and repository-wide orphan audits.
- Added Epic and changed-ref scoping to the conservative orphan-audit inventory, including working-tree awareness, evidence-glob expansion, and separate test-support/framework/generated candidate categories.

### Changed

- Updated `/sdd-review` to keep a clean technical verdict as `ready` when only the user's manual confirmation remains, while reporting acceptance and closeout readiness separately instead of requesting implementation changes.
- Updated `/sdd-pr` and `/sdd-release` to carry manual acceptance separately from technical review readiness and prevent acceptance-dependent actions while required confirmation remains pending.
- Automated `Verified By` evidence now names existing repository-relative test paths; deterministic validation warns on generic suite labels and missing paths.
- Project guidance now identifies truth-bearing supporting docs and project-specific support/generated/test-harness conventions used during reconciliation.

## [0.9.0] - 2026-07-15

### Added

- Added `/sdd-design --revise` for reopening an implemented experience direction after comparison, review, or manual feedback while preserving accepted behavior and recording the current contract plus revision history in Change artifacts.
- Added `sdd change transition` for guarded compare-and-set active Change status updates with multi-repository preflight, dry-run behavior, and JSON output.

### Changed

- Expanded `/sdd-review` supporting-truth review to reconcile the owning Idea's current entry-point documentation with configured repository mappings, active/archive lifecycle, and implementation reality.
- Updated exploration, planning, and implementation workflows to prefer an available current-documentation capability such as Context7 for version-sensitive external behavior, with primary vendor documentation as the fallback.

## [0.8.2] - 2026-07-15

### Changed

- Expanded `/sdd-space-status` direct-Space re-entry with the last three local commits per active repository and deeper reconciliation of `in_progress` Change records against recent code activity.

## [0.8.1] - 2026-07-15

### Changed

- Simplified the Change lifecycle to `proposed`, `planned`, `in_progress`, `in_review`, and folder-derived `closed`; promotion now requires a completed plan and closeout requires an independently reviewed Change.

### Fixed

- Fixed detailed `sdd status` output and JSON so all `activeChanges` are separate from the five most recent closed `recentChanges`.

## [0.8.0] - 2026-07-15

### Added

- Added optional `/sdd-design` for converging user flow, responsive composition, component/state behavior, accessibility, and visual direction in existing Change artifacts before UI implementation.
- Added `sdd change close` for collision-safe, multi-repository transition of `ready_to_close` Changes into configured closed history, with dry-run and JSON output.
- Added `sdd validate` for deterministic workspace, Space, repository, Change, and Epic artifact checks with scoped filters, structured findings, and automation-friendly exit status.
- Added `sdd epic create` for atomic canonical Epic scaffolding with immediate structural validation, dry-run support, and JSON output.

### Changed

- Split change intake into `/sdd-change --brief`, `--plan`, and `--replan`, keeping undated intent capture separate from just-in-time technical planning.
- Integrated scoped CLI validation into planning, implementation, review, and Epic verification, including validation of Epic paths declared by a Change.

### Removed

- Removed `/sdd-propose`; use `/sdd-change --plan` for implementation-ready planning. `sdd update` removes unchanged package-managed copies during upgrade.

### Fixed

- Fixed `sdd change --help` so the Change command group prints its available subcommands.

## [0.7.0] - 2026-07-14

### Added

- Added the `sdd` CLI with workspace initialization, configuration repair, managed updates, diagnostics, context resolution, status reporting, and planned-Change commands.
- Added workspace-local `.sdd/config.yaml` topology with stable Space IDs, one-to-many idea/repository mappings, and independent `active`, `inactive`, and `archived` lifecycle status.
- Added checksum-protected installation and updates for the managed workflow and workspace-local SDD skills without overwriting unrelated or locally modified skills by default.
- Added `sdd status` summary and Space-detail views with active Change state plus repository branch and clean/dirty Git metadata.
- Added `sdd change create` and `sdd change promote` for private planning drafts and collision-safe promotion into one or more active implementation repositories.
- Added human-readable and machine-readable JSON output, with dry-run support for mutating workspace and Change commands.

### Changed

- Expanded the package from a skills-only distribution into an early SDD toolchain while retaining the legacy sync script for pre-CLI installations.
- Expanded `/sdd-explore` into a durable space-level discussion workflow that maintains idea-owned exploration records, routes mature conclusions to stronger artifacts, and resolves workspace ownership through configurable CLI topology when available.
- Made first-time `sdd init` collect workspace-relative planning and repository roots interactively or through explicit automation flags.
- Replaced repeated idea and repository paths with a v2 derived-path configuration while preserving explicit overrides and automatic v1 migration.
- Updated every SDD workflow skill to resolve topology through `sdd context` and load the CLI-managed workspace workflow instead of a support skill.
- Simplified `/sdd-space-status` into a read-only semantic wrapper around `sdd status --json`, leaving deterministic discovery and ordering to the CLI.
- Grouped status by idea and repository, including active entries without current Changes; `--all` retains inactive and archived inventory.
- Changed `/sdd-review` and `/sdd-apply` to collect complete specialist findings before editing, remediate safe findings as one consolidated batch, and use a regression-focused validation pass instead of serial review/apply loops.
- Made `sdd doctor` report moved topology roots once and recommend `sdd configure` for remediation.

### Removed

- Removed the `/sdd-doctrine` support skill; its canonical content now ships from `docs/story-driven-development.md` into the workspace `.sdd/` directory.

### Fixed

- Improved human-readable status output spacing.

## [0.6.0] - 2026-07-14

### Added

- Added `/sdd-doctrine` as an installable support skill so the portable SDD semantic contract ships with the workflow skills.

### Changed

- Updated `/sdd-pr` to classify every post-review change, reconcile affected Epic/Story truth and evidence, and require fresh SDD review for material behavior, contract, security, data, API, architecture, or risk changes.
- Added immutable reviewed-source and latest-reconciled commit watermarks to `/sdd-review`, `/sdd-release`, and their public templates so PR readiness cannot silently outlive the reviewed diff.
- Kept remote review configuration provider-neutral instead of assuming a specific review service.
- Generalized `/sdd-apply` to discover and enforce materially relevant skills exposed by the consuming runtime without requiring a fixed companion-skill catalog.
- Removed mandatory skill-selection telemetry from `/sdd-apply`; only consequential guidance outcomes belong in the existing implementation and verification record.
- Separated portable SDD doctrine from consuming-project policy across the skill suite. The doctrine now enforces canonical SDD artifacts under the repository `docs/` tree, while branches, commands, release conventions, technology constraints, explicit idea/repository relationship exceptions, and local preferences resolve from project guidance.
- Added a default idea-owned one-to-many repository model: private planning lives under `ideas/<idea>/`, Folder Note metadata maps zero or more `code/<repo>` repositories, basename matching is fallback-only, and public repos do not need private reverse links.
- Generalized `/sdd-pr` and `/sdd-release` around the configured review provider, production target, versioning policy, and release-record format instead of requiring GitHub, `main`, SemVer inference, or Keep a Changelog.

## [0.5.0] - 2026-07-07

### Added

- Added a packaged `/sdd-review` report template and browsable template example.

### Changed

- Added delegation authorization guidance across `/sdd-review`, `/sdd-epic-verify`, and `/sdd-interactive`.
- Strengthened `/sdd-review` and `/sdd-release` around risk-shaped evidence, deterministic release-readiness claims, and manual UI testing handoffs.
- Updated the packaged SDD doctrine for project docs, evidence discipline, superseded Story reconciliation, and package-neutral workflow wording.

## [0.4.0] - 2026-07-02

### Added

- Added `scripts/epic_template_check.py` to `/sdd-epic-verify` for repeatable Epic template-shape checks.

### Changed

- Updated `/sdd-epic-verify` reports to include the Epic template checker as a required template-adherence gate.
- Tightened `/sdd-propose` so proposal work requires explicit planning interview, Story/Requirement challenge, scope-decision capture, and scenario-mapped verification planning before artifacts are finalized.
- Updated `/sdd-apply` promotion guidance for package-neutral workflow roots, user confirmation vocabulary, default-layout adaptation, explicit delegation authorization, risk-shaped evidence, and category-first specialist routing.

## [0.3.0] - 2026-07-01

### Added

- Added `/sdd-adr` for durable architecture decision records and `/sdd-pr` for SDD-backed pull request stewardship.
- Added canonical template examples under `docs/templates/` for easy browsing.
- Added canonical Epic and ADR templates for packaged SDD workflows.
- Added stronger Epic verification checks for doctrine adherence, template adherence, missing Stories, missing Requirements, and missing Scenarios.

### Changed

- Updated SDD doctrine and skills to use Epic-scoped Story labels such as `S1` instead of requiring globally unique Story IDs for new embedded Stories.
- Tightened Epic evidence guidance so `Verified By` is a scenario-mapped evidence index, while chronological command history stays in change ledgers.
- Made `/sdd-propose` a more thorough planning action with technical option comparison, client/API boundary planning, and ADR routing for durable decisions.
- Updated `/sdd-explore`, `/sdd-release`, and `/sdd-pr` routing around ADR capture and PR stewardship.
- Refocused `/sdd-space-status` into a read-only app re-entry brief.
- Softened `/sdd-release` so full E2E is required by project policy or release risk, not merely by default.
- Clarified `/sdd-interactive` artifacts as lightweight subsets of `/sdd-propose` templates.
- Tightened package `AGENTS.md`, README, and doctrine guidance for public, portable use.

## [0.2.1] - 2026-06-30

### Fixed

- Removed unused Obsidian frontmatter fields from the packaged SDD doctrine document.

## [0.2.0] - 2026-06-30

### Added

- Added deep `/sdd-review` behavior as the default local PR-style gate, including review bundles, delegated review pass guidance, and a reusable PR review subagent prompt.
- Added package doctrine that treats SDD as an evidence-backed behavior-to-code map, with undocumented implemented behavior treated as drift until represented in Epic/Story truth.
- Added `/sdd-propose --replan` for mid-change discoveries that need revised planning before `/sdd-apply` resumes.
- Added a `Planning Updates` ledger section to the generated `tasks.md` template.
- Added README guidance for the current meta-repo development shape and adapting the packaged skills to different repository and documentation layouts.

### Changed

- Clarified that packaged skills follow the `.agents/` skill-folder convention.
- Generalized PRD/planning references around project planning docs instead of a vault-specific path.
- Updated `/sdd-review` to use `git merge-tree --write-tree` exit status as the preferred merge-conflict check.
- Fixed the README doctrine link.

## [0.1.0] - 2026-06-29

### Added

- Initial reusable SDD skill package with 10 workflow skills.
- Packaged SDD doctrine in `docs/story-driven-development.md`.
- Sync script for installing packaged skills into project-local or user-level skill directories.
- README explaining the workflow, artifact model, installation, validation, and expected project guidance.

### Changed

- Generalized copied skills to remove local user and machine-specific references.
