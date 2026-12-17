# Multi-repo workspaces and private ideas

In a single repository, proposals live in `docs/changes/<slug>/change.md` and move to `docs/changes/archive/<slug>/` at closeout. No workspace map is required.

If one product spans several repositories or you keep planning private, install the skills once in `<workspace>/.agents/skills/`. Create `<workspace>/.sdd/ideas.yaml` with paths relative to the workspace root.

```yaml
ideas_root: planning/ideas

ideas:
  notebook:
    status: active
    changes: idea
    repositories:
      - path: apps/notebook-web
        role: web-app
      - path: apps/notebook-cli
        role: cli
        changes: repo
```

From the idea, the agent can find both repositories and their roles. From either repository, it can look up the owning idea and its `prd.md` in `planning/ideas/notebook/`.

- `changes: idea` keeps the web proposal under `planning/ideas/notebook/changes/<slug>/` and its archive under `changes/archive/<slug>/` in the same idea.
- The CLI overrides that setting with `changes: repo`, so its proposals stay in `apps/notebook-cli/docs/changes/`. This is the default when neither level specifies a location.

Keep private planning directories outside public repositories. For a standalone idea without a workspace map, you can list repositories in the `repositories` frontmatter of `idea-brief.md`. Delivery skills also recognize an existing `.sdd/config.yaml`.

[Return to the workflow](story-driven-development.md)
