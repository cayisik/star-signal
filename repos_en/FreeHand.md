# FreeHand — Minimal agent harness that leaves the model with a single bash tool, a ~200-word prompt, and its own context management

**Repo:** https://github.com/microsoft/FreeHand · **Language:** Python · **License:** MIT

## What does it do?
Freehand reverses the usual "many tools + long rule prompt + auto-compaction" approach of coding agents (Codex, Claude Code, OpenCode, etc.): it gives the model a ~200-word descriptive environment brief, a single `bash` tool, and freedom to edit its own context (transcript). The model chooses command timeouts, what to remember, and how to solve the task, seeing context size, tokens (cache share), cost, and duration indicators on every turn. It includes a terminal UI (`freehand`), browser UI (`freehand web`), beta desktop app, and an ACP interface for editors. Released from Microsoft Research's AgentOpt series alongside paper arXiv:2612.02442.

**Setup.** See [pyproject.toml](https://github.com/microsoft/FreeHand/blob/0a88f41e7122cc23be9a9f427f999850f8e4ae7f/pyproject.toml) for the declared environment. Version constraint — `Python >=3.10`. The dependency list includes `prompt_toolkit`, `rich`, `anthropic` and `pillow`.

## Use cases
- Reducing token costs on long, open-ended coding tasks using frontier models (GPT-6-astra, Claude Opus 5.5, Gemini 4 Carbon)
- Letting the model set its own timeout on long-running commands instead of fixed timeouts/polling (e.g., a 150-second simulation)
- Headless automation: running one-off tasks from CI/scripts via `freehand -p "..."`
- Using models from OpenAI (ChatGPT plan), Anthropic, Bedrock, Azure, Vertex AI, or behind an OpenAI-compatible gateway through a single interface
- Harness research/benchmarking: embedding `src/freehand/runtime` into your own evaluation environment

## Pros
- Tiny initial context (~0.35K tokens, 1 tool); achieved the highest score, lowest cost, and shortest average duration across the authors' 11 setups
- MIT license, pure Python (3.10+), `pip install freehand-ai` or one-line `install.sh`; wide model provider support
- Complete human-side tooling: TUI, web, desktop (beta), session resume, per-turn undo, model switching, HTML export
- Zero telemetry; communicates only with the selected model provider and configured MCP servers
- Auto-compaction can be enabled if desired (off by default, with a last-resort fallback), so the philosophy is not forced

## Cons
- **No sandbox or confirmation (alpha):** commands run with your permissions without asking; a container/VM is mandatory for untrusted code
- Only wins with frontier models; in the authors' own data, traditional harnesses outperformed it on GPT-6 Sol, Sonnet 5.5, and DeepSeek V4.1 Flash
- Benchmarks were run by the authors; independent reviews show mixed results: an HN user reported worse results with Fable 5.2 than a local harness, and an issue showed a 17-line wrapper achieving similar cost savings
- No maturity yet: v0.1.6 is still "Preview," macOS builds are unsigned (requiring `xattr -cr`), and there is no native Windows support
- High issue load (573 open) and early bugs: headless fork mutating the original transcript, line wrapping issues on terminal copy, Copilot login bugs, etc.
- "Deciding when to stop" is also left to the model; in independent tests, weaker models sometimes got stuck in loops or exited with error states

## Repo health
- **Data as of 2026-12-22:** Stars: **14,102** · Forks: **1,185** · Open issues/PRs: **596** · Last commit: **2026-12-21** · Latest release: **none** · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-21, last push 2026-12-22; although no GitHub Release is published, the near-daily commit stream continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/microsoft/FreeHand/commits/0a88f41e7122cc23be9a9f427f999850f8e4ae7f/) span 2 distinct dates from 2026-12-29 through 2026-12-30. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **First trial (safe environment):** Open the project in a container or separate user account → `freehand login` (ChatGPT plan or API key) → test headless with `freehand -p "fix the tests"` and inspect the output and cost meter. Do not run it directly on your host machine.
- **Cost comparison:** Run the same task once with your current agent and once with Freehand; compare the tokens and `$` in the meter line. Accept up front that results can invert if you use cheap/weak models.
- **Context audit:** Inspect `transcript.json` at the end of a session—did the model actually clean up its history? Try enabling auto-compaction (Settings → Context) on long tasks and measure the difference.
- **Team usage:** In repos with git hooks and credentials, restrict container mounts to the working directory only; remember session logs store command outputs.
- **Headless CI:** Parse `freehand -p "..." --json` output; test fork/resume behavior on your own scenario before upgrading (0.1.3 had a known bug).

**Worked example.** Request a file count in a disposable folder. Inspect selected commands. A single tool can still have broad permissions.

Related source — [SUPPORT.md](https://github.com/microsoft/FreeHand/blob/0a88f41e7122cc23be9a9f427f999850f8e4ae7f/SUPPORT.md).

## Alternatives
- **Claude Code / Codex / Gemini CLI** — if you work with weak or mid-tier models and want confirmation steps and a mature toolset
- **OpenCode / Pi** — open-source, multi-provider, and broader community; useful for independently benchmarking Freehand's claim
- **mini-swe-agent** — if a much smaller bash-only baseline is enough (the reference Freehand benchmarks against)
- **DeepSeek Harness / your own wrapper** — if you already have a harness and want to test cost reductions yourself by trimming the prompt and tool count

## Verdict summary
- ✅ **Use:** You have long, expensive coding tasks with frontier models (Opus 5.5, GPT-6-astra, Gemini 4 Carbon) and want to test reducing token costs inside a controlled container; or you want to experiment with the minimal-harness concept for research/benchmarking.
- ❌ **Skip:** You work with smaller/cheaper models; a per-command approval prompt or built-in sandbox is mandatory; you would put alpha/Preview software into critical workflows; or a signed macOS bundle or native Windows support is required.
