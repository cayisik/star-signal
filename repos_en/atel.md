# atel — Project-local SQLite logs for coding agents

**Repo:** https://github.com/grahamhelton/atel · **Language:** Go · **License:** MIT

## What does it do?
Records events reported by Pi, omp and Codex in .atel/events.sqlite. After closing a session you can inspect the arguments a tool received and the result it returned.

## Use cases
- Trace the steps before a failed build.
- Identify repeated commands worth scripting.

## Pros
- Records stay in the project directory.
- The timeline requires no extra logging by the model.

## Cons
- Secrets remain visible and old logs never expire automatically.
- Coverage depends on what the agent reports.

## Repo health
- **Data as of 2026-12-28:** Stars: **254** · Forks: **29** · Open issues/PRs: **6** · Last commit: [2026-12-15](https://github.com/grahamhelton/atel/commit/ea29a4fff812169c3843ebdc605c0f29469c4d1e) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/grahamhelton/atel)
- Assessment (2026-12-28): Recent commits. Setup covers macOS and Linux.

## Best practices
- **Scenario:** First recording → **How to use:** Find the session with atel sessions and look for a real tool call in atel timeline --session SESSION_ID.
- **Scenario:** Privacy → **How to use:** Exclude .atel from backups and set a deletion schedule.

## Alternatives
- **Langfuse** — team-wide tracing.
- **sqlite3** — direct SQL queries on recorded events.

## Verdict summary
- ✅ **Use:** If you need to reconstruct local agent sessions.
- ❌ **Skip:** If you require automatic redaction or a complete system audit.
