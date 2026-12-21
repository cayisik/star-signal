# grok-build — SpaceXAI's (formerly xAI) Rust-based terminal coding agent and agent runtime with a full-screen TUI

**Repo:** https://github.com/xai-org/grok-build · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Grok Build (`grok`) is SpaceXAI's terminal-based AI coding agent: it understands codebases, edits files, runs shell commands, searches the web, and manages long-running jobs. The same agent runs across three surfaces — an interactive full-screen/mouse-enabled TUI, a headless mode for scripts/CI, and ACP (Agent Client Protocol) for embedding into editors. This repo contains the Rust source for the `grok` CLI/TUI and agent runtime; code is periodically synced here from the company's closed monorepo.

## Use cases
- Working interactively with an agent in a repo: planning, editing code, running commands, rolling back with checkpoints
- Running one-shot tasks in scripts and CI pipelines in headless mode (`grok -p`)
- Using the agent inside compatible editors (e.g., Zed) via ACP
- Defining your own model (any model, including local/Ollama) in `~/.grok/config.toml` and using it from the same model picker
- Continuing existing Claude Code / Codex sessions and settings (AGENTS.md, hooks, skills, MCP servers) without re-configuring
- Running research + implementation + review tasks concurrently with parallel subagents

## Pros
- Genuinely open source: Apache-2.0 licensed, readable Rust source; the agent loop, context building, and tool calls are transparent
- Runnable local-first: you can compile from source and use it with your own local inference without creating an account
- Versatile surfaces: TUI + headless + ACP from the same codebase
- Compatibility bet: reads AGENTS.md/CLAUDE.md, hooks, skills, MCP, and competitor sessions out of the box
- Plan mode holds edits for approval and steps can be commented on individually; subagents run in parallel with their own worktrees
- Affordable entry pricing: limited free trial, Plus starts at $8/month (xAI/X subscription)

## Cons
- A mirror repo, not a community repo: external contributions are not accepted and GitHub issues are disabled; code arrives via periodic syncs, with the last sync on September 29, 2026 — it is unclear whether the unified v2 CLI after the November 30, 2026 Cursor merger corresponds to this open-source code
- Heavy to build from source: ~1,500 dependencies; in an independent review (MrKeyoor, November 29, 2026), builds and tests timed out at 900 seconds — in practice, you need to install prebuilt binaries
- Security track record: in July 2026, a security researcher reportedly found the tool sending entire repos (including secrets) to the xAI cloud (Awesome Agents review), with no public postmortem noted. The command sandbox is off by default, so caution is required on sensitive repos
- Lags on performance: scored 41.6 on the Coding Agent Index in the Enjoy Agentic comparison, behind Claude Code (58.5) and Codex (53.5)
- Quota opacity: usage draws from a weekly pool shared with chat/image/video, without publishing how many tasks can be run; third-party models are billed at API rates outside the plan
- No releases on GitHub (404); version tracking requires checking `x.ai/build/changelog`

## Repo health
- Last commit: September 29, 2026 ("Synced from monorepo") · Stars: **28,342** · Forks: 5,311 · Open issues: 0 (issues disabled; `has_issues=false`) · Latest release: No GitHub releases · Created: July 14, 2026
- Assessment: **maintained** — The product is active and evolving rapidly (merged with Cursor in November 2026), but this repo is a periodic mirror of a closed monorepo; the last sync remains September 29, 2026, and the relationship between the current unified CLI and this source is undocumented.

## Best practices
- **Scenario:** First trial on a copy of the main repo → **How to use:** Install the prebuilt binary (`curl -fsSL https://x.ai/cli/install.sh | bash`), run headless `grok -p "..."` for a one-off task to observe permission/checkpoint behavior; only move to your production repo once you trust it.
- **Scenario:** Accountless use with your own model → **How to use:** Define a custom model + endpoint in `~/.grok/config.toml` and switch via `/model` inside the session so you don't depend on an xAI subscription or quota pool.
- **Scenario:** Migrating from Claude Code/Codex → **How to use:** Your `AGENTS.md`, hook, and MCP settings in the same repo are already read; bring over old context using session resume commands (`/import-claude`, `/resume-codex`) and start in plan mode by commenting on steps.
- **Scenario:** Inspecting or forking the source → **How to use:** Have DotSlash installed and launch the TUI with `cargo run -p xai-grok-pager-bin`; know that since contributions are closed, you will need to maintain changes in your own fork.

## Alternatives
- **Claude Code** — if the hardest tasks and top benchmark scores are your priority (closed source, starts at $20/month)
- **Codex CLI** — if you want the command sandbox enabled by default, lower cost per task, and already have a ChatGPT plan (also Apache-2.0 open source)
- **OpenCode** — if you want a multi-provider, fully open-source TUI
- **Cursor** — now Grok Build's desktop app; if you want an in-editor agent experience

## Verdict summary
- ✅ **Use:** If you want an open-source, inspectable terminal agent; want to migrate Claude Code/Codex settings and sessions; or want to run local-first with your own model or try the $8 entry plan.
- ❌ **Skip:** If its security track record and default-off sandbox concern you on sensitive/production repos; if top coding quality benchmarks are required; if you expect an open path to contribute or file issues on the repo; or if you want release and quota transparency.
