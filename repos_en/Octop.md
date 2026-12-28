# Octop — Multi-user, self-hosted AI assistant platform running a web console, CLI, IM channels, and scheduled tasks in a single process

**Repo:** https://github.com/TencentCloud/Octop · **Language:** Python · **License:** MIT

## What does it do?
Octop is an open-source, self-hosted AI assistant platform released by Tencent Cloud. A single `octop run` process spins up a web panel, CLI, chat channels like Telegram/Discord/Feishu/DingTalk/WeChat/QQ, and cron tasks; all data lives under `~/.octop/` (SQLite by default, PostgreSQL optional). Each user creates their own "specialist" agents (with distinct prompts, models, channels, memory, and knowledge bases); agents can delegate work to OpenCode/Claude Code/Codex over ACP and use browser, terminal, and remote desktop tools. A one-line installer sets up a Python 3.12 environment via `uv`, alongside desktop clients for Windows/macOS/Linux.

## Use cases
- Shared AI assistant for a home or small team: one admin, separate specialists for members, and shared knowledge bases
- Internal company IM bridge: routing tasks from Feishu/DingTalk/WeCom/Telegram groups to an agent
- Personal assistant: weekly reports, note organization, natural-language cron reminders
- Developer support: delegating coding tasks to OpenCode or Claude Code via ACP, debugging from an in-browser terminal
- Web automation: form filling, screenshots, and remote desktop control via headless Chromium
- RAG over your own documents: uploading docs, saving page summaries, sharing knowledge bases across a deployment

## Pros
- Single-process, low operational overhead: no external queue or message broker; the entire state is rebuilt from the control-plane database
- Broad range of channels and interfaces: 10+ IM channels, web panel, CLI, HTTP/SSE/WebSocket API, and desktop app in one package
- MIT license: commercial use and modification allowed with no forced lock-in to Tencent's own products
- User isolation and security controls: JWT multi-user isolation, tool approvals, shell command restrictions, and PII masking
- Bidirectional ACP: external IDEs can invoke Octop agents, and Octop can delegate work to popular coding agents
- Rapid development: 13.7K stars and 1,944 forks in 5 months; near-daily commits and frequent releases

## Cons
- **Still tagged beta:** latest release is `v1.0.3b12` (beta); the README badge shows 1.0.3b13 and versions change multiple times a week → high risk of breaking changes and regressions
- **High issue volume:** 759 open issues/PRs; strong maintenance signal given rapid community growth, but also heavy support demand
- **Very broad privilege surface:** remote desktop, browser automation, shell commands, a plugin store, and MCP connectors all sit in the same process; exposing the setup UI creates a serious attack target
- **One-line `curl | bash` install:** runs an uninspected script; plus a large dependency surface across Windows/macOS/Linux packages and sub-repos (harness, gateway, memory, browser)
- **Outdated auxiliary guides:** third-party self-hosting guides stalled at v0.9.19 and haven't been re-tested on 1.x; release documentation can lag behind the README
- **Self-hosted ≠ fully local:** model calls can still go to external providers; if you want "all data stays with me", you must also set up a local model (like Ollama) and restrict outbound network access
- **Resource footprint:** due to Python 3.12 + React UI + embedded Chromium/remote desktop components, it runs comfortably on a machine with a few GB of RAM rather than a tiny VPS

## Repo health
- **Data as of 2026-12-22:** Stars: **13,771** · Forks: **1,951** · Open issues/PRs: **750** · Last commit: **2026-12-21** · Latest release: **v1.0.3b13** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21, last push 2026-12-22, latest release 2026-12-21 (v1.0.3b13); despite the beta line, daily pace and 750 open issues/PRs show active maintenance continues.

## Best practices
- **Pilot install:** Don't pipe the one-liner blindly; inspect `install.sh` or install from the repo with `uv sync`. Run your first test on a single non-sensitive machine with default settings after `octop init`.
- **Lock down access:** Bind the panel strictly to localhost or behind a VPN/Tailscale; keep `enable_api_docs` disabled, choose a strong initial password, and restrict remote desktop and terminal features to the admin role only.
- **Pin versions:** Regularly back up the database and `.env` under `~/.octop/`; instead of jumping straight across beta releases, read release notes and test on a staging copy.
- **Separate model cost and privacy:** Where possible, use a local Ollama/OpenAI-compatible endpoint instead of cloud provider keys; don't expose the Ollama port externally (no authentication). Limit which specialists can access which providers per user.
- **Knowledge base & plugin hygiene:** Keep secrets and URL tokens out of pages added to shared knowledge bases; install third-party plugins and connectors only from trusted stores.

## Alternatives
- **Open WebUI** — if you only want a multi-user chat UI + knowledge base; more mature with a much larger community, though without IM bridges/remote desktop/ACP
- **LibreChat** — if MIT-licensed, multi-provider team chat and agents/MCP are enough; narrower scope and more predictable setup
- **Dify / Langflow** — if you want to design AI apps/workflows; Octop is an assistant platform, whereas these are visual builders
- **n8n + AI nodes** — if your focus is scheduled jobs and IM automation while keeping the agent in a separate service
- **Plain scripts + Claude Code / OpenCode** — if single-user, single-machine, quick experimentation is enough without standing up a full platform

## Verdict summary
- ✅ **Use:** If you want a self-hosted, multi-user, multi-channel (IM + web + cron) AI assistant for a home or small team; if you want to wire coding agents into a single dashboard via ACP with MIT-licensed flexibility; if you accept beta risk and plan to update regularly.
- ❌ **Skip:** If you need a production-critical, 24/7 uninterrupted system, or require a stable API and mature release; if you'd be exposing remote desktop and shell access without a security team; if a simple chat UI alone is enough (Open WebUI is a safer pick).
