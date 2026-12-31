# qm — Y Combinator's self-hosted multiplayer agent infrastructure for teams across Slack and the web

**Repo:** https://github.com/yc-software/qm · **Language:** TypeScript · **License:** MIT

## What does it do?
qm is a self-hosted agent infrastructure that lets teammates message an AI agent from Slack or a built-in web UI to run code, query connected tools, publish internal web apps, and automate scheduled or webhook-triggered tasks. Every person, channel, shared chat, and bot gets its own isolated scope (memory, files, permissions, cron, optional Docker sandbox); state and conversation logs live in your own Postgres, and model calls use keys from your chosen provider (Anthropic, OpenAI, OpenRouter, or local Ollama). Y Combinator built it to run their own operations (accounting, legal, events, engineering) and open-sourced it under the MIT license.

## Use cases
- Delegating work to an agent together in a Slack channel: running repo tests, opening PRs, bug triage
- Running code and storing files in personal scopes (each person gets an isolated sandbox)
- Agent-published internal web apps (accessible only to selected people or via capability link)
- Background jobs via cron and incoming webhooks: inbox triage, channel updates
- Accessing internal company knowledge/tools via MCP connectors and shareable "skill" packs
- Hosting agents in your own cloud (AWS, Render, Fly.io, DigitalOcean, E2B) while keeping data sovereignty

## Pros
- Local-first and bring-your-own-key: core + Postgres + sandbox stay in your infrastructure; no provider lock-in
- True multiplayer design: scope-based isolation, identity and history continuity across Slack + web
- Rich feature set: shared skills, MCP/Composio connectors, internal app publishing, scheduled jobs, swarms
- Security layers: strict/auto/dangerous security postures, tool approval gates, command policy, content screening, audit logging
- Backing and ecosystem: YC Labs pedigree, one-command template deploys (DigitalOcean, Render, E2B, Superserve), detailed docs
- MIT license and lively development: near-daily commits, active CI

## Cons
- The README itself calls it "early, experimental software," noting isolation and approvals are "not a formal non-interference guarantee or a hardened multi-tenant SaaS boundary"
- Heavy infrastructure: requires Node 24.22+, Docker, Postgres 16, and sandbox image builds; overkill for solo use
- High issue/PR load: 1,381 open issues/PRs — maintenance and priority tracking can be tough
- Unusual contribution model: requires written proposals under `adrs/` instead of code PRs; limiting for external contributors
- Fast-moving early product: release tags (`desktop-v0.1.x`), UI, and settings change often; upgrades can be fragile
- Security model assumes "the agent can do anything with your identity"; careful configuration is mandatory before connecting sensitive accounts

## Repo health
- **Data as of 2026-12-22:** Stars: **16,691** · Forks: **2,069** · Open issues/PRs: **1,421** · Last commit: **2026-12-22** · Latest release: **desktop-v0.1.16** (2026-12-17) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit and push 2026-12-22, latest release 2026-12-17 (desktop-v0.1.16, 2026-12-17); daily development continues while 1,421 open issues/PRs accumulate.

## Best practices
- **Scenario:** Small team, shared agent in Slack → **How to use:** Scaffold with `qm init . --org <slug> --target docker`, set `sandbox.backend: "local"` in `qm.config.jsonc`, and initialize your first session with `qm setup` + `qm up` + `qm admin-login`. Pilot in a single channel first.
- **Scenario:** Working with sensitive company data → **How to use:** Start with `HARNESS_SECURITY_POSTURE=strict` and `HARNESS_SHARING_POSTURE=isolated`; enable `securityScreen.mode: "enforce"`; connect sensitive integrations only after audit logging and command policies are in place.
- **Scenario:** Controlling API costs → **How to use:** Follow `docs/self-hosting.md` and `docs/ollama.md` to run with Ollama for free/local testing; restrict allowed cloud models in `qm.config.jsonc`.
- **Scenario:** Adding custom internal tools → **How to use:** Package binaries into the sandbox via `sandbox/tools/<id>/tool.json` and `install.files`; import shared capabilities as git skill packs.
- **Scenario:** Moving to production → **How to use:** Create a separate deployment repo with `--target aws|render|fly`; pin version tags, validate with `qm check` and `npm test`, and test upgrades in a single environment first.

Have one member start a task in Slack and another review it on the web. Use dummy data to test message visibility and access to generated files. Recheck those permissions when the person who started the task leaves the team.

## Alternatives

- **[openwaka](https://star-signal.winternai.workers.dev/en/repos/openwaka/)** — A team chat assistant that works with shared files and apps.
- **[SoduWork](https://star-signal.winternai.workers.dev/en/repos/SoduWork/)** — Route team requests to different coding agents in a shared workspace, with independent review followed by human approval.

## Verdict summary
- ✅ **Use:** A small or mid-sized team needs a shared, self-hosted, scope-isolated agent across Slack and the web; you want to keep your own model keys and data residency; you want enterprise-style features like cron/webhooks/MCP/skills under one roof.
- ❌ **Skip:** You're a solo developer or don't want to run Docker + Postgres + Node 24 infrastructure; the "early, experimental" disclaimer and 1,381 open issues/PRs feel too risky; you require hardened multi-tenant security guarantees; you want to contribute via standard code PRs.
