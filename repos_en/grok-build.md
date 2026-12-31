# grok-build — SpaceXAI's (formerly xAI) Rust-based terminal coding agent and agent runtime with a full-screen TUI

**Repo:** https://github.com/xai-org/grok-build · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Grok Build (`grok`) is SpaceXAI's terminal-based AI coding agent: it understands codebases, edits files, runs shell commands, searches the web, and manages long-running jobs. The same agent runs across three surfaces — an interactive full-screen/mouse-enabled TUI, a headless mode for scripts/CI, and ACP (Agent Client Protocol) for embedding into editors. This repo contains the Rust source for the `grok` CLI/TUI and agent runtime; code is periodically synced here from the company's closed monorepo.

**Setup.** See [Cargo.toml](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/Cargo.toml) for the declared environment. The dependency list includes `agent-client-protocol`, `alacritty_terminal`, `ansi-to-tui`, `ansi-width` and `anstyle`.

**Repository layout.** Of 4487 files in the [inspected Git tree](https://github.com/xai-org/grok-build/tree/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8), 12 sit at the root. Leading directories by file count include `crates/` (4384), `third_party/` (77) and `prod/` (12). The most frequent extensions under `crates/` account for 3612 `.rs`, 258 `.json` and 247 `.md` files. 1103 source files match test naming patterns, including [crates/common/xai-test-utils/src/env.rs](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/common/xai-test-utils/src/env.rs) and [crates/common/xai-test-utils/src/git.rs](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/common/xai-test-utils/src/git.rs). This counts files, not test cases or coverage.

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
- **Data as of 2026-12-22:** Stars: **28,363** · Forks: **5,312** · Open issues/PRs: **0** · Last commit: **2026-09-29** · Latest release: **none** · Last push: 2026-09-29 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and last push 2026-09-29; mirroring has stopped with 6 days until the 90-day stagnation threshold, no GitHub release.

## Best practices
- **Scenario:** First trial on a copy of the main repo → **How to use:** Install the prebuilt binary (`curl -fsSL https://x.ai/cli/install.sh | bash`), run headless `grok -p "..."` for a one-off task to observe permission/checkpoint behavior; only move to your production repo once you trust it.
- **Scenario:** Accountless use with your own model → **How to use:** Define a custom model + endpoint in `~/.grok/config.toml` and switch via `/model` inside the session so you don't depend on an xAI subscription or quota pool.
- **Scenario:** Migrating from Claude Code/Codex → **How to use:** Your `AGENTS.md`, hook, and MCP settings in the same repo are already read; bring over old context using session resume commands (`/import-claude`, `/resume-codex`) and start in plan mode by commenting on steps.
- **Scenario:** Inspecting or forking the source → **How to use:** Have DotSlash installed and launch the TUI with `cargo run -p xai-grok-pager-bin`; know that since contributions are closed, you will need to maintain changes in your own fork.

**Worked example.** Close a session after one edit. Compare the recalled plan with the on-disk diff before repeating incomplete commands.

Related source — [SOURCE_REV](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/SOURCE_REV).

## Alternatives

- **[jcode](https://star-signal.winternai.workers.dev/en/repos/jcode/)** — A resource-efficiency-focused terminal AI coding agent harness written in Rust.
- **[lumo-code](https://star-signal.winternai.workers.dev/en/repos/lumo-code/)** — Terminal coding agent with data masking and change review.
- **[SakanaCode](https://star-signal.winternai.workers.dev/en/repos/SakanaCode/)** — a terminal coding agent with an embeddable Rust core.

## Verdict summary
- ✅ **Use:** If you want an open-source, inspectable terminal agent; want to migrate Claude Code/Codex settings and sessions; or want to run local-first with your own model or try the $8 entry plan.
- ❌ **Skip:** If its security track record and default-off sandbox concern you on sensitive/production repos; if top coding quality benchmarks are required; if you expect an open path to contribute or file issues on the repo; or if you want release and quota transparency.
