# goose — general-purpose AI agent that does coding, research, writing and automation model-agnostically with one agent

**Repo:** https://github.com/aaif-goose/goose · **Language:** Rust (core) + TypeScript (desktop) · **License:** Apache-2.0

## What does it do?
goose is an open-source AI agent that goes beyond code suggestions: it builds and runs commands, edits files, and runs tests. It ships as a desktop app and a terminal CLI; it connects tools over MCP (Model Context Protocol — the standard way for agents to connect to external services/tools). You can pick any of 85+ model providers (Anthropic, OpenAI, Gemini, OpenRouter, Bedrock, local models included); it can even load a local model in-process without setting up a separate server. The same repo also contains a Rust library called `oi-kit`: you can have goose run your own app's agent over ACP (Agent Client Protocol), while the UI and policies stay yours. The project started at Block and is now governed under the Linux Foundation's Agentic AI Foundation (AAIF).

## Use cases
- Handing the daily write/edit/run/test loop to a single agent
- General non-coding work: research, writing drafts, automation scripts, data analysis
- Moving the same workflow across different models (cloud → local Ollama → in-house Bedrock/Azure)
- Packaging repeated tasks as a "recipe" (parameterized YAML recipe) to share with the team, schedule, or run in CI
- Exposing tools like GitHub, the filesystem, a browser, or databases to the agent via MCP extensions
- Using `goose acp` as a subprocess agent backend to embed into your own product

## Pros
- **Model freedom:** 85+ providers + local models; no vendor lock-in, and you move the same setup with an env variable. Existing subscriptions like ChatGPT/Copilot can also be used as a source.
- **MCP-centric:** 70+ ready-made extensions/plugins are standard MCP servers; no dependency on a proprietary locked-in extension format.
- **Recipes:** Turn a good prompt into a verified, parameterized YAML with sub-recipe support and make it shareable/schedulable; the same recipe runs in the terminal, CI, and on a server with `goose run`.
- **Desktop + CLI + ACP all in one:** Daily use from the desktop, automation from the CLI, embedding scenarios from ACP; goose Desktop also uses the same ACP backend.
- **Governance and license:** Apache-2.0 and Linux Foundation governance; a different, more neutral bet than a company CLI. Can be customized as your own branded distribution ("custom distro").
- **Very active community:** ~740 contributors, weekly release cadence (v1.62 → v1.64 in one week).

## Cons
- **Autonomous by default:** Starts with the approval gate off; if you want strict oversight that asks for approval at every step, you need to configure it yourself. No sandbox default — you build the fences.
- **Headless success reporting criticized:** Independent reviews note it can say "completed" even on a failed run; for critical work you need to verify the output separately.
- **Setup/learning friction:** More upfront setup than Claude Code; there is no commercial support contract or compliance certification (e.g., enterprise SSO/security package) under its own name — organizations expecting official support should look at a commercial product.
- **Open issue load:** 660 open issues alongside 58k stars; under heavy use, the thing you're stuck on may end up in the queue.
- **Measurement gap:** Per-run cost reporting isn't built in like Claude Code; you track the bill from your provider. Parallel agents + worktree isolation is not a built-in documented feature.
- **`oi-kit` is still alpha:** If you want to embed your own agent from Rust, watch version matching and maturity; the Python/Kotlin bindings cover only core pieces.

## Repo health
- **Data as of 2026-12-22:** Stars: **58,019** · Forks: **6,827** · Open issues/PRs: **660** · Last commit: **2026-12-18** · Latest release: **v1.64.0** (2026-12-17) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last push 2026-12-22, latest release 2026-12-17 (v1.64.0, 2026-12-17); weekly release cadence continues.

## Best practices
- **Scenario:** Daily coding, free model choice → **How to use:** Install the desktop app, pick a provider (e.g., Anthropic/OpenRouter or a local model), write project rules in `.goosehints`/`AGENTS.md`; turn on approval mode for critical commands. Carry the same setup to CI with `goose run` in the CLI.
- **Scenario:** A repeating task (weekly report, data cleanup) → **How to use:** Run the task manually once successfully, then turn it into a recipe YAML (parameters, extensions, model, sub-recipes); schedule the recipe or run it in CI, share it with the team.
- **Scenario:** In-house/cloud model → **How to use:** Connect a provider like Amazon Bedrock/Azure via env; when moving the same recipes from cloud to a local model, only change the provider setting.
- **Scenario:** Embedding an agent in your own product → **How to use:** Start the `goose acp` process; let your app send prompts and listen for streaming responses + tool approval requests; session storage and UI policy stay with you, model connections with goose.
- **Scenario:** Team distribution → **How to use:** Define preset providers/extensions/branding with "Custom distro"; new users get the ready distribution instead of setting up from scratch.

## Alternatives
- **OpenCode** — If you want a lightweight, terminal-only, code-focused open-source agent; its general non-coding work/desktop recipe ecosystem isn't as broad as goose's.
- **Claude Code** — If you want the most polished single-vendor experience with approval gates and cost reporting ready out of the box; model choice is limited to Claude and it is closed source.
- **Codex CLI** — If you want safe code execution with OpenAI models + OS-level sandbox; OpenAI-centric, and non-coding use isn't like goose.
- **OpenHands** — If you want to watch multiple agents from one panel, trigger from Slack/GitHub, and get a team plan (paid); the heaviest option.
- **Aider / Cline** — If you want pair programming inside the editor/terminal with approval at every step; embedding (ACP) and recipe scheduling aren't goose's focus.

## Verdict summary
- ✅ **Use:** If you want to bring model-agnostic coding + research + automation together in one agent, use MCP extensions and shareable recipes, get desktop/CLI/ACP all at once, or ship your own distribution.
- ❌ **Skip:** If you expect strict approval gates and a sandbox in the ready-made package, if enterprise support/compliance certification is mandatory, or if you want the most polished single-model experience (in that case Claude Code/Codex CLI).
