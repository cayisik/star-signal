# SakanaCode — a terminal coding agent with an embeddable Rust core

**Repo:** https://github.com/SakanaAI/SakanaCode · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Sakana Code lets you use a coding agent from the terminal or connect it to your own interface. The Rust core manages sessions and plugin SDKs support custom tools.

## Use cases
- Investigate a failing test in the terminal.
- Try a noninteractive code review.
- Embed an agent session in a Rust app.
- Connect a team-specific tool.

## Pros
- The core is independent of the terminal UI.
- TypeScript bindings simplify frontend integration.
- Manual login works over SSH.
- sakana doctor reports sandbox support.

## Cons
- Standard setup requires Sakana sign-in or an API key.
- The documented Linux sandbox requires Landlock and kernel 6.2 or newer.
- Automatic updates can leave machines on different versions.
- GitHub lists no releases. Package versions need separate tracking.

## Repo health
- **Data as of 2026-12-28:** Stars: **353** · Forks: **47** · Open issues/PRs: **81** · Last commit: [2026-12-27](https://github.com/SakanaAI/SakanaCode/commit/b539afe59aca41d6bcd3ca3b267a8fcc2886dd1d) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/SakanaAI/SakanaCode)
- Assessment (2026-12-28): Active. Record CLI and core package versions separately.

## Best practices
- **Scenario:** First use → **How to use:** Ask for an explanation of one failing test in a disposable copy.
- **Scenario:** Linux → **How to use:** Review sakana doctor output before allowing edits.
- **Scenario:** Integration → **How to use:** Start by displaying cancellation and errors for one session.

## Alternatives
- **Codex CLI** — For terminal work with an existing Codex account.
- **Aider** — For interactive Git-based editing.

## Verdict summary
- ✅ **Use:** If you want the same agent in a terminal and a custom Rust interface.
- ❌ **Skip:** If you need a ready-made offline setup without an external model service.
