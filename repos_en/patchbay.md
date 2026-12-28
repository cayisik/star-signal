# Patchbay — a local dashboard for live Claude Code, Codex and OpenCode sessions

**Repo:** https://github.com/ktataa/patchbay · **Language:** JavaScript · **License:** MIT

## What does it do?
Patchbay groups the last 24 hours of sessions by project folder. It shows which subagents a prompt started, which commands ran and where approval is pending.

## Use cases
- Find sessions waiting for input.
- Replay a long request as an animation.
- Spot work repeated across sessions.

## Pros
- No npm dependencies or build step.
- Reads Claude Code and Codex transcripts locally.
- Pins waiting sessions and counts them in the tab title.

## Cons
- Requires Node.js 20 or newer.
- OpenCode V2 requires a running local service and opencode on PATH.
- The dashboard cannot start or stop agents.
- Terminal focusing is limited to Claude Code on macOS.

## Repo health
- **Data as of 2026-12-28:** Stars: **177** · Forks: **15** · Open issues/PRs: **0** · Last commit: [2026-12-21](https://github.com/ktataa/patchbay/commit/5499197105b3c94a4ba1818285ea8a9487a7235e) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/ktataa/patchbay)
- Assessment (2026-12-27): active, with no packaged GitHub release yet.

## Best practices
- **Scenario:** First run → **How to use:** Run npm start in the repository and open localhost:4317.
- **Scenario:** Missing session → **How to use:** Check the local address in the output of opencode service status.
- **Scenario:** Repeated work → **How to use:** Replay two sessions and document recurring file searches in the project instructions.

## Alternatives
- **tmux** — For controlling multiple terminals directly.
- **Langfuse** — For team review of model calls inside an application.

## Verdict summary
- ✅ **Use:** If you want one view of local agents and pending approvals.
- ❌ **Skip:** If you need to issue commands to remote agents from the dashboard.
