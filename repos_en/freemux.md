# freemux — A Rust terminal interface for coordinating coding agents

**Repo:** https://github.com/adam0307a/freemux · **Language:** Rust · **License:** MIT

## What does it do?
freemux distributes tasks to command-line tools such as Codex and Claude Code. You can pass one agent’s review to another or collect answers to the same question in parallel.

## Use cases
- Get two independent diagnoses of a bug.
- Continue an IDE chat in the terminal.
- Try a change in a separate Git worktree.

## Pros
- The terminal UI works without MCP setup.
- Runs default to read-only access.
- Reading local session history requires no model call.

## Cons
- Each tool has its own setup and access requirements.
- Parallel calls can consume multiple quotas.
- Forwarding history to another provider can expose private code.

## Repo health
- **Data as of 2026-12-28:** Stars: **197** · Forks: **24** · Open issues/PRs: **0** · Last commit: [2026-12-22](https://github.com/adam0307a/freemux/commit/052d3e828b029d9cab24a15405c3771227b9127d) · Latest release: [v0.5.3](https://github.com/adam0307a/freemux/releases/tag/v0.5.3) (2026-12-22) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/adam0307a/freemux)
- Assessment (2026-12-28): Active, with packaged releases.

## Best practices
- **Scenario:** Review → **How to use:** Give two agents the same diff and check their findings against tests.
- **Scenario:** Fixes → **How to use:** Run with `--worktree` and inspect the diff before merging.
- **Scenario:** Handoff → **How to use:** Select a session with Ctrl+G and review the material before transfer.

## Alternatives
- **Codex CLI** — for a single-agent workflow.
- **tmux** — for manual terminal management.
- **Aider** — for interactive Git-based editing.

## Verdict summary
- ✅ **Use:** If you hand work between coding tools.
- ❌ **Skip:** If one provider’s chat already meets your needs.
