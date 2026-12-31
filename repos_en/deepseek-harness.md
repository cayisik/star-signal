# deepseek-harness — Fully composable open-source agent runtime where models, tools, session logs, and even the agent loop itself are plugins

**Repo:** https://github.com/deepseek-ai/deepseek-harness · **Language:** TypeScript · **License:** MIT

## What does it do?
deepseek-harness (`dsh`) is an agent harness released by DeepSeek AI on August 13, 2026, built on the Cordis plugin framework. Its thesis is in its tagline: "Everything is a Plugin"—from model adapters and tool registries to session logging, the sandbox, UIs, and the agent loop itself, every part is a swappable plugin. In other words, it's not a ready-made coding agent, but a machine for *building* coding agents; today `npx @deepseek-ai/dsh web` launches the Web UI (default http://127.0.0.1:3080), though the project is still in "developer preview" and explicitly promises compatibility-breaking changes.

**Setup.** See [package.json](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/package.json) for the declared environment. Version constraint — `node ^24.22.3 || >=26.13.1`. Package scripts include `build`, `build:artifacts`, `build:check` and `build:bench`. Inspect what these names invoke before testing a local change.

## Use cases
- Building agent infrastructure: assembling your own agent by swapping the loop, tools, or policies
- Harness research / controlled comparisons: Minimal mode as a baseline, PTC ("Code Mode") for batch/routine work
- Multi-agent systems: delegating tasks to subagents, even invoking Claude Code / Codex as subagents (disabled by default)
- Auditable, replayable agent runs: append-only session logging enforcing the "what the model sees = what is logged" rule
- Creator mode: having the agent write its own plugin over chat and hot-plug it at runtime
- Running the same plugin tree across Web UI / desktop / headless / SDK / ACP surfaces

## Pros
- Truly "everything is a plugin": even the agent loop (`packages/core/agent-loop`) is an ordinary package—swap it in config without patching core
- Model-agnostic: ~40 providers; subagents can even be delegated to rival agents, with Claude Code / Codex bridges built in
- Real OS sandboxing: bwrap + Landlock on Linux, Seatbelt on macOS, restricted ACL tokens on Windows; fail-closed design if sandbox guarantees aren't met
- Append-only session log: everything the model sees can be reconstructed from the log; approvals and compaction summaries live in the same log—best-in-class traceability
- Cordis pedigree: a plugin runtime with four years of production history inside Koishi; MIT license, single-command npm install

## Cons
- Developer preview, no stable releases: the README explicitly warns "THERE WILL BE COMPATIBILITY-BREAKING CHANGES"; not even a GitHub Release has been published (API returns 404)
- High token bill: on the same model, ~10x more input tokens than Pi and ~3x more than other frameworks in testing (single benchmark, though directionally consistent); full flexibility carries an overhead everyone pays in context
- Blurry trust boundary: the sandbox restricts tool execution, but plugins run in-process outside the sandbox—treat a `dsh` plugin like an npm postinstall script; also, the sandbox restricts writes while leaving reads/network open
- Complexity: 300+ packages and layered YAML composition (~522-line base bundle); changing one line requires understanding nearly everything
- Weak onboarding docs alongside massive architecture docs (~170k lines); Issues are disabled in favor of Discussions—bug history is harder to read than competitors'
- Known preview bugs: reading both `CLAUDE.md` and `AGENTS.md` injects identical files into context twice; third-party compatibility list is thin (41 compatible / 219 need attention)

## Repo health
- **Data as of 2026-12-22:** Stars: **298,483** · Forks: **37,620** · Open issues/PRs: **0** · Last commit: **2026-12-17** · Latest release: **none** · Last push: 2026-12-17 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-17; stars have reached 298,483, Issues are closed and there is still no GitHub release.

## Best practices
- **Pilot setup (isolated machine/VM):** Run in a disposable VM or container with no production credentials, SSH keys, or browser profiles → measure token burn on a small task before experimenting further.
- **Pin versions:** Because breaking changes are guaranteed, pin your version; inspect the actually assembled plugin tree with `dsh --profile web --dump-config`.
- **Treat plugins with suspicion:** Assume a plugin equals shell access; don't install unknown plugins, and audit each package individually.
- **For daily coding:** If you're on a deadline, use Claude Code / Codex / Pi; reserve `dsh` for harness research and infrastructure experiments.

**Worked example.** Swap one plugin per trial. Keep the session format fixed to distinguish tool behavior from logging changes.

Related source — [BENCHMARK.md](https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/BENCHMARK.md).

## Alternatives

- **[a0lite](https://star-signal.winternai.workers.dev/en/repos/a0lite/)** — A terminal agent built on the Python standard library.
- **[goose](https://star-signal.winternai.workers.dev/en/repos/goose/)** — general-purpose AI agent that does coding, research, writing and automation model-agnostically with one agent.
- **[jcode](https://star-signal.winternai.workers.dev/en/repos/jcode/)** — A resource-efficiency-focused terminal AI coding agent harness written in Rust.
- **[SakanaCode](https://star-signal.winternai.workers.dev/en/repos/SakanaCode/)** — a terminal coding agent with an embeddable Rust core.

## Verdict summary
- ✅ **Use:** If you're building agent infrastructure or multi-agent systems; if swapping every layer including the loop, auditable session logging, and modes like PTC/Creator are useful to you; and if you're willing to accept preview risk and higher token costs.
- ❌ **Skip:** If you need a stable, polished agent for coding today; if you're using it on deadline-driven work; or if plugin security and sandbox boundaries (especially network/exfiltration) are critical to you—wait 3–6 months for the ecosystem to settle.
