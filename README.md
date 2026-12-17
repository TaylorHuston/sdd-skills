# Story-Driven Development (SDD) Skills

An agent fixes a bug and all the tests pass. Did it fix the behavior, or did it change what the tests expect?

These nine agent skills help you agree on what should change, write examples your test suite can run, and check what happened to existing promises. Start with three skills for a single change. You can use them in any language, without an SDD CLI or configuration file.

## Example · Keep a draft after a failed save

Ask your coding agent to propose a change.

```text
/sdd-change Preserve unsaved edits when saving a document fails
```

The agent records the starting Git revision and drafts `docs/changes/preserve-draft/change.md`. Review the proposal before implementation.

| Decision | Expected behavior |
| --- | --- |
| Old rule | A failed save reloads the last saved title and body. |
| New rule | Keep both edits in the editor and offer a retry. |
| Preserve | A successful save still survives a page reload. |

Once you approve the change, use `/sdd-behavior` to turn the example into a scenario in `features/saved-notes.feature`. Here's the part that distinguishes the new rule from the old one.

```gherkin
Scenario: A failed save keeps both edits
  Given my saved note has title "Draft 1" and body "Rain"
  When I change the title to "Draft 2" and the body to "Snow"
  And the save fails
  Then the editor shows title "Draft 2" and body "Snow"
  And I can retry the save
```

Connect the steps to the app with your project's Gherkin runner. Run the scenario against the old behavior, implement the fix, then rerun it alongside the existing save-and-reload scenario.

Use `/sdd-close` to compare the scenarios, step definitions and assertions against the approved change. A reviewer should question a deleted reload assertion even if the suite passes. Verify the full suite against the final code and archive the proposal under `docs/changes/archive/preserve-draft/`.

## Get started

Run this in your repository or workspace with the [Agent Skills CLI](https://skills.sh). Choose the skills you want when prompted.

```bash
npx skills add TaylorHuston/sdd-skills
```

To install just the six delivery skills, use this command instead.

```bash
npx skills add TaylorHuston/sdd-skills \
  --skill sdd-reconcile sdd-change sdd-implementation sdd-behavior sdd-close sdd-adr
```

For a manual install without Node.js, run these commands from the target repository. The copy can overwrite existing skills, so save any local edits first.

```bash
checkout="$(mktemp -d)"
git clone https://github.com/TaylorHuston/sdd-skills.git "$checkout"
mkdir -p .agents/skills
cp -R "$checkout"/skills/sdd-* .agents/skills/
rm -rf "$checkout"
```

The slash commands above are prompts for a compatible coding agent. The skills provide instructions. Your project supplies the test runner and step definitions. If your project has no runner yet, `sdd-behavior` can help set one up.

## Workflow and skill matrix

| When you need to… | Use | Result |
| --- | --- | --- |
| Propose a behavior change | `sdd-change` | Old and new rules, examples, things to preserve and open questions |
| Turn approved rules into executable examples | `sdd-behavior` | Independently runnable scenarios in `features/*.feature` |
| Check the finished change | `sdd-close` | Review of the full diff, verification evidence and archived proposal |
| Resolve ambiguous existing behavior | `sdd-reconcile` | Differences between code, tests and product intent for a person to resolve |
| Investigate technical risk | `sdd-implementation` | Optional brief pairing failure modes with checks |
| Record a lasting technical decision | `sdd-adr` | Decision, alternatives and reasons to revisit it in `docs/adrs/` |
| Explain a product idea | `sdd-idea-brief` | Short pitch in `idea-brief.md` |
| Explore a question | `sdd-explore` | Options and research notes |
| Describe product direction | `sdd-prd` | Living product requirements and planning stories |

The last three skills are optional and keep discovery outside the code repository. See [multi-repo workspaces and private ideas](docs/multi-repo.md) for the optional `.sdd/ideas.yaml` map.

## What needs judgment

Code and tests can agree on a bug. If nobody knows whether the editor should revert a draft, ask the product owner before treating that behavior as a requirement. At closeout, a diff shows which assertions changed. A person or agent still has to decide whether those changes weaken an existing guarantee.

## Further reading

- [One-page walkthrough](https://taylorhuston.me/sdd-skills/) and [workflow reference](docs/story-driven-development.md)
- [Four Concerns](https://github.com/TaylorHuston/four-concerns) explains the separation between current behavior, current implementation, change proposals and change execution. SDD records agreed behavior and proposed changes, then checks them against the code and tests. [SourceSpec](https://github.com/TaylorHuston/sourcespec) can help locate related code independently. Neither project requires the other.
- [MyLibrary benchmark results and limitations](https://github.com/TaylorHuston/four-concerns/blob/main/benchmarks/mylibrary-spec/SUMMARY.md)

## Contributor checks

From a checkout of this repository, run `npm install` and `npm run check`.
