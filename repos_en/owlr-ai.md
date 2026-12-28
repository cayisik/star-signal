# owlr — an editor extension that maps coding agent activity

**Repo:** https://github.com/JJordan0C/owlr-ai · **Language:** Rust · **License:** MIT

## What does it do?
owlr opens the lines read by Claude Code, Codex and Gemini in your editor. After each prompt its project map shows which components and connections changed.

## Use cases
- Trace a UI call to its HTTP route.
- Watch an agent edit code during a team session.
- Review tables affected by a prompt.

## Pros
- The cursor identifies the agent by name.
- Pause playback or jump to the result.
- Routine scans and structural diffs run locally.

## Cons
- Agent hooks require configuration.
- Automatic following can shift focus away from your file.
- Optional AI scanning sends documentation excerpts and code structure to the provider.
- A structural diff cannot establish that a call succeeds at runtime.

## Repo health
- Last commit: [2026-12-23](https://github.com/JJordan0C/owlr-ai/commit/31bfbf9217392a07778a6c8a3d32c21c4241e875) · Stars: **1251** · Forks: 54 · Open issues/PRs: 20 · Latest release: [v0.1.33](https://github.com/JJordan0C/owlr-ai/releases/tag/v0.1.33) (2026-12-23)
- Assessment (2026-12-28): active on the 0.1 series. Verify event delivery after agent updates.

## Best practices
- **Scenario:** First setup → **How to use:** Select one agent and follow a small file edit.
- **Scenario:** API change → **How to use:** Check the client link on the map and run its integration test.
- **Scenario:** Private repository → **How to use:** Stick to local scanning until you review what can go to the provider.

## Alternatives
- **GitLens** — for commit history and line attribution.
- **VS Code Git** — for reviewing file diffs alone.

## Verdict summary
- ✅ **Use:** If you want to see what the agent read alongside the structural changes it made.
- ❌ **Skip:** If you cannot install an editor extension or configure agent hooks.
