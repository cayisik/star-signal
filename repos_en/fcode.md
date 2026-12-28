# fcode — Rust coding agent with shared terminal and desktop sessions

**Repo:** https://github.com/ftooling/fcode · **Language:** Rust · **License:** AGPL-3.0-or-later

## What does it do?
fcode records agent actions in a SQLite journal through a background service. Open a task started in the terminal on the desktop with its history intact.

## Use cases
- Debug in the terminal.
- Review changes on the desktop.
- Try a local model with Ollama.
- Assign independent modules to separate agents.

## Pros
- Interfaces share one history.
- Development and stable profiles isolate data.
- /swarm workers use separate Git worktrees.
- Commands are blocked if required sandbox helpers are missing.

## Cons
- Shared sessions depend on the daemon.
- Shell isolation varies by operating system.
- Multiple agents can increase model costs.
- Local models require a separate inference server.

## Repo health
- **Data as of 2026-12-28:** Stars: **359** · Forks: **10** · Open issues/PRs: **20** · Last commit: [2026-12-28](https://github.com/ftooling/fcode/commit/d565229e3662720ef4ff25240115a1204e746d27) · Latest release: [v1.0.10](https://github.com/ftooling/fcode/releases/tag/v1.0.10) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/ftooling/fcode)
- Assessment (2026-12-28): Active. Check session continuity across upgrades.

## Best practices
- **Scenario:** Trial → **How to use:** Test new settings in the dev profile.
- **Scenario:** Handoff → **How to use:** Compare the last terminal action with the desktop journal.
- **Scenario:** Parallel work → **How to use:** Assign tests and docs separately and review the combined diff.

## Alternatives
- **Aider** — For Git-oriented terminal editing.
- **Codex** — For working through an IDE extension.

## Verdict summary
- ✅ **Use:** If you want several interfaces into one agent session.
- ❌ **Skip:** If you cannot run a background service.
