Feature: Initialize and update SDD V3 skills cleanly
  As a developer adopting Story-Driven Development
  I want to install and refresh the packaged V3 SDD skills into my repository or workspace
  So that my coding agent stays up to date without clobbering custom skills, legacy files, or unrelated packages.

  Rule: Default init installs all 9 V3 skills cleanly and idempotently
    By default, sdd init installs the 6 delivery skills and 3 optional discovery skills
    into .agents/skills/ along with their assets templates, and leaves user-owned files untouched.

    Scenario: Initialize a clean repository with all 9 V3 skills
      Given an empty target repository with a user file "docs/changes/my-change/change.md"
      When I run sdd "init"
      Then the command succeeds
      And ".agents/skills" contains all 9 V3 SDD skills with their templates
      And the user file "docs/changes/my-change/change.md" is unchanged
      When I run sdd "init"
      Then the command succeeds
      And the output reports all 9 skills unchanged

  Rule: Delivery-only init skips optional discovery skills
    Passing --delivery-only installs only the 6 repository-local delivery skills
    and omits sdd-idea-brief, sdd-explore, and sdd-prd.

    Scenario: Initialize with --delivery-only
      Given an empty target repository
      When I run sdd "init --delivery-only"
      Then the command succeeds
      And ".agents/skills" contains only the 6 delivery SDD skills
      And ".agents/skills/sdd-idea-brief" does not exist
      And ".agents/skills/sdd-explore" does not exist
      And ".agents/skills/sdd-prd" does not exist

  Rule: Custom skills directory is supported
    Passing --skills-dir installs or updates SDD skills inside the specified directory.

    Scenario: Initialize into a custom skills directory
      Given an empty target repository
      When I run sdd "init --skills-dir .codex/skills"
      Then the command succeeds
      And ".codex/skills" contains all 9 V3 SDD skills with their templates
      And ".agents/skills" does not exist

  Rule: Unmarked or legacy v1 skill directories are never silently overwritten
    If a destination sdd-* skill directory already exists without metadata.managed-by: sdd
    (such as a custom local skill or a legacy SDD v1 skill), sdd init and sdd update
    must refuse to overwrite it unless --force is passed.

    Scenario: Refuse to overwrite an unmarked custom sdd-change skill without --force
      Given an empty target repository
      And a custom skill file at ".agents/skills/sdd-change/SKILL.md" with content "custom local sdd-change"
      When I run sdd "init"
      Then the command fails
      And the output mentions "sdd-change" and "--force"
      And ".agents/skills/sdd-change/SKILL.md" still contains "custom local sdd-change"

    Scenario: Replace an unmarked skill only when --force is explicitly passed
      Given an empty target repository
      And a custom skill file at ".agents/skills/sdd-change/SKILL.md" with content "custom local sdd-change"
      When I run sdd "init --force"
      Then the command succeeds
      And ".agents/skills/sdd-change/SKILL.md" is marked managed by sdd

  Rule: Update refreshes only installed managed SDD skills
    sdd update updates previously installed managed V3 skills without installing
    previously omitted discovery skills, and guides the user if no SDD skills are installed.

    Scenario: Update refreshes outdated managed skills without adding omitted discovery skills
      Given an empty target repository
      When I run sdd "init --delivery-only"
      Then the command succeeds
      Given the managed skill ".agents/skills/sdd-behavior/SKILL.md" has outdated content
      When I run sdd "update"
      Then the command succeeds
      And the output reports "sdd-behavior" updated
      And ".agents/skills/sdd-behavior/SKILL.md" matches the packaged skill
      And ".agents/skills/sdd-prd" does not exist

    Scenario: Update fails helpfully when no V3 SDD skills are installed yet
      Given an empty target repository
      When I run sdd "update"
      Then the command fails
      And the output suggests running "sdd init"

  Rule: Legacy retired skills and unrelated packages are never deleted or modified
    sdd init and sdd update warn when retired v1 sdd-* or legacy sspc-* directories exist,
    without deleting them, and never touch unrelated skills such as sourcespec.

    Scenario: Warn on retired v1 sdd-* and legacy sspc-* directories while preserving sourcespec
      Given an empty target repository
      And a custom skill file at ".agents/skills/sdd-apply/SKILL.md" with content "legacy v1 apply"
      And a custom skill file at ".agents/skills/sspc-behaviors/SKILL.md" with content "legacy sspc"
      And a custom skill file at ".agents/skills/sourcespec/SKILL.md" with content "sourcespec skill"
      When I run sdd "init --delivery-only"
      Then the command succeeds
      And the output warns about legacy directory "sdd-apply"
      And the output warns about legacy directory "sspc-behaviors"
      And ".agents/skills/sdd-apply/SKILL.md" still contains "legacy v1 apply"
      And ".agents/skills/sspc-behaviors/SKILL.md" still contains "legacy sspc"
      And ".agents/skills/sourcespec/SKILL.md" still contains "sourcespec skill"

  Rule: Machine-readable JSON output is supported
    Passing --json emits valid JSON summarizing installed, updated, unchanged, conflicts, and warnings.

    Scenario: Init emits valid JSON summary
      Given an empty target repository
      When I run sdd "init --delivery-only --json"
      Then the command succeeds
      And stdout is valid JSON with 6 installed skills and 0 conflicts
