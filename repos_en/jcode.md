# jcode — A resource-efficiency-focused terminal AI coding agent harness written in Rust

**Repo:** https://github.com/1jehuang/jcode · **Language:** Rust · **License:** MIT

## What does it do?
A terminal-based AI coding agent (harness): provides the TUI, session management, tools, memory, and multi-agent coordination while you bring the model (30+ providers including Claude, GPT, Gemini, Ollama, etc.). What sets it apart is speed and memory efficiency: ~10MB extra RAM per session and a 14ms startup—making it practical to run many agents (swarm) in parallel on a single machine. A solo-developer project (Jeremy Huang), backed by YC S26.

**Setup.** See [Cargo.toml](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/Cargo.toml) for the declared environment. The dependency list includes `jcode-env`, `jcode-sys`, `tikv-jemallocator`, `tokio` and `futures`.

**Repository layout.** Of 4384 files in the [inspected Git tree](https://github.com/1jehuang/jcode/tree/029c31f849dd07aad9d371d80acfcb09d1ba1b7d), 20 sit at the root. Leading directories by file count include `crates/` (2995), `scripts/` (319) and `changelog/` (225). The most frequent extensions under `crates/` account for 2864 `.rs`, 97 `.toml` and 11 `.md` files. 1303 source files match test naming patterns, including [scripts/test_e2e.sh](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/scripts/test_e2e.sh) and [scripts/test_fast.sh](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/scripts/test_fast.sh). This counts files, not test cases or coverage. There are 26 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/.github/workflows/ci.yml) and [.github/workflows/preview.yml](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/.github/workflows/preview.yml) for triggers and runner environments.

## Use cases
- Parallel/multi-agent development: multiple agents on the same repo with file-conflict notifications
- Resource-constrained environments: running agents on low-RAM machines, CI, servers, and Termux
- Multi-provider management: using Claude/ChatGPT/Gemini/Copilot subscriptions and local models (Ollama, LM Studio) from a single interface
- Long sessions and memory: retaining context via semantic vector memory; resuming sessions from other harnesses (Claude Code, Codex, OpenCode, pi)
- Harness research/customization: self-dev mode capable of modifying its own source code; built-in benchmark (jcode bench)
- Daily coding agent for terminal-first developers

## Pros
- Measured resource efficiency: ~10MB additional RAM per session (Claude Code ~213MB), 117–261MB across 10 sessions (Claude Code ~2.3GB); 14ms first frame
- Built-in swarm coordination: file-conflict detection, DM/broadcast messaging, and agents spawning their own worker teams
- 30+ providers + OAuth logins (Claude, ChatGPT, Gemini, Copilot), including local models; multi-account switching
- Rich feature set: semantic memory, embedding-based automatic skill injection, browser automation, agent-grep, KV-cache awareness
- Real gains in an independent test: 4 agents + 18 tasks dropped from 6h12m sequential to 1h38m (3.8x wall-clock speedup); easy migration via session resumption
- MIT license, fully open source; backed by YC S26

## Cons
- Self-published benchmarks: all numbers were measured on the author's machine; independent verification and community discussion are thin (HN threads at 3–5 points, zero comments)
- Very young and v0.x: 10,000+ commits in 6 months, high risk of breaking changes; raw UI; ecosystem (plugins/IDE integrations) lags behind Claude Code/OpenCode; MCP is stdio-only
- Swarm isn't a win for every task: token cost increases by ~14%; conflict detection is file-level (not semantic); parallelizing a single-file refactor across >2 agents hurts
- Self-dev mode security risk: the agent can modify its own binary (the harness holding your credentials)—a supply-chain trade-off
- Using Claude via OAuth carries ongoing Anthropic ToS violation debate and account ban warnings
- Solo-developer project (bus factor 1) + optional paid plans ($10–1000/mo); the performance advantage isn't felt across 1–3 sessions, where LLM response latency dominates

## Repo health
- **Data as of 2026-12-22:** Stars: **23,521** · Forks: **2,764** · Open issues/PRs: **1,233** · Last commit: **2026-12-22** · Latest release: **v1.11.7** (2026-12-19) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-22, latest release v1.11.7 came out 2026-12-19; daily commits and frequent release pace continue, open issues/PRs are high at 1,233.

## Best practices
- **Scenario:** Multi-session/parallel development → **How to use:** Start a swarm in the same repo, but begin with low concurrency (2–3 agents) and split tasks by file ownership; leave single-file refactors to a single agent
- **Scenario:** Trialing migration from an existing harness → **How to use:** First open your existing sessions in jcode with `/resume` (Claude Code/Codex/OpenCode supported), compare both harnesses on the same tasks, and keep the old tool as a fallback
- **Scenario:** Enterprise/secure pilot → **How to use:** Pin the version, keep self-dev mode off initially, inspect TELEMETRY.md, verify release checksums; test in a separate branch and upgrade the binary only with human approval
- **Scenario:** Resource-constrained environment (CI/low RAM/server) → **How to use:** Disable embeddings (Cargo feature) → drops to 27.8MB; run 20+ concurrent sessions in ~90MB using headless `jcode run`
- **Scenario:** Account safety → **How to use:** Prefer supported paths like API keys/OpenRouter over Claude OAuth (unofficial OAuth usage carries ToS/ban risk); review telemetry and permissions

**Worked example.** Measure idle memory, first reply and end-of-session usage on one small project. Hold provider and task fixed to isolate client overhead.

Related source — [TELEMETRY.md](https://github.com/1jehuang/jcode/blob/029c31f849dd07aad9d371d80acfcb09d1ba1b7d/TELEMETRY.md).

## Alternatives

- **[deepseek-harness](https://star-signal.winternai.workers.dev/en/repos/deepseek-harness/)** — Fully composable open-source agent runtime where models, tools, session logs, and even the agent loop itself are plugins.
- **[SakanaCode](https://star-signal.winternai.workers.dev/en/repos/SakanaCode/)** — a terminal coding agent with an embeddable Rust core.
- **[fcode](https://star-signal.winternai.workers.dev/en/repos/fcode/)** — Rust coding agent with shared terminal and desktop sessions.
- **[lumo-code](https://star-signal.winternai.workers.dev/en/repos/lumo-code/)** — Terminal coding agent with data masking and change review.
- **[grok-build](https://star-signal.winternai.workers.dev/en/repos/grok-build/)** — SpaceXAI's (formerly xAI) Rust-based terminal coding agent and agent runtime with a full-screen TUI.

## Verdict summary
- ✅ **Use:** You're a terminal-first developer looking to run many parallel agents on the same machine; you run agents in resource-constrained environments (CI, low RAM, servers); you want to manage multiple providers/subscriptions and local models in one interface; or you want an open-source, auditable harness
- ❌ **Skip:** Enterprise support and maturity are mandatory; you only run a single session (the performance edge isn't noticeable); you can't accept Claude OAuth ban risk; you need IDE integration and HTTP MCP; or you have low tolerance for frequent breaking changes (v0.x)
