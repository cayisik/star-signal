# SoduWork — a self-hosted platform uniting multiple agent harnesses in a single team workspace with a "ticket → agent → independent AI review → human approval" workflow

**Repo:** https://github.com/mdiri-ai/SoduWork · **Language:** JavaScript · **License:** MITNC-1.0 (MIT + NO CLAUDE; NOASSERTION in SPDX)

## What does it do?
Instead of replacing coding agent harnesses (Pi, OpenCode, DeepSeek Harness, Qwen Code, Kimi Code, Codex Harness, Codex), SoduWork runs them inside a shared team workspace. A ticket is opened in a shared "issue pool," AI writes acceptance criteria, the work is assigned to an agent or teammate, another harness/model independently reviews the work against those criteria, and the requester gives final approval. A workflow that works well can be turned from a chat into a plugin, versioned, and rolled out to the team with review gates. Setup: `sh start.sh --desktop` from source (Python 3.12 + Node 22) or Docker with Hub + admin console + PostgreSQL.

## Use cases
- Small team / agency: opening client requests with acceptance criteria, having a second model audit the agent's output, then getting human sign-off
- Solo developer: running a "build → verify → approve" loop on your own; runs locally on SQLite without using team features
- Mixing models by cost/task: cheap or local models for routine steps, stronger models for critical steps; switching harnesses mid-chat
- Institutionalizing team knowledge: publishing a proven workflow as a plugin/app, managed with reviews, versioning, and access permissions
- Organizations needing governance and auditability: roles, usage/cost tracking, audit logs, revoking plugin permissions; self-hosting on a private network
- Offloading long-running tasks to your own cloud runner (working files and context transfer, running processes do not)

## Pros
- Harness-agnostic layer: 7 harnesses plug in via one adapter interface; ACP-speaking tools can be added via catalog registration, and harnesses can be switched while preserving history and working directory
- Clear definition of "done": every ticket has acceptance criteria, an AI review by a separate model, and human approval; full log of who did what and which plugin ran
- Self-hosted with transparent data flow: data stays on your own Hub; model keys aren't written in plaintext into harness configs—short-lived credentials are issued instead
- Plugin economy: turning chats into plugins, immutable versions, review + permission-gated publishing in the team catalog
- "Finish real work, save as plugin" rather than visual workflow builders: operates directly on the codebase and files
- Ready-to-run distribution: Windows/macOS/Linux desktop packages, Docker compose, live demo, and English/Chinese documentation

## Cons
- **Severe license restriction:** Switched from MIT to MITNC-1.0 on 2026-12-21; Anthropic, Claude, Claude Code, and their automated systems are excluded with all rights reserved. Not OSI-approved open source (source-available); includes a flow-down obligation requiring the same clause in sublicenses and derivative works. Legally unusable for teams using Claude/Claude Code; older MIT releases remain available, though current releases carry this license
- Very young and "public beta": created 2026-10-29, 10,435 stars in ~7.5 weeks (~285 stars/day in trackers). This signals hype rather than maturity; the README itself warns to evaluate before production use
- Bloated PR queue: 79 open PRs vs. 15 open issues; slow review pace for external contributions, and most issues are in Chinese
- Heavy stack: Electron desktop client + Python/FastAPI Hub + Node; installers are 220–400 MB, Hub image ~828 MB; team mode requires PostgreSQL
- Onboarding friction: adding an API key isn't enough—you must also define a chat model via "Add model"; Codex requires its own account; initial dependency downloads don't retry on timeout (issue #1466), and macOS hit a default data-path bug (#20, fixed)
- Security and privacy limits: runners are not general-purpose sandboxes; cloud handoff doesn't migrate running processes and requires your own server; the client connects to `service.soduwork.ai` Hub by default, and installed clients lack a setting to disable update/account traffic—you must point to your own Hub
- Virtually no independent evaluation: community coverage comes mostly from launch/roundup sites; no impartial user experience reports or benchmarks exist

## Repo health
- **Live (2026-12-22):** Stars: **10,435** · Forks: **1,054** · Open issues/PRs: **93** · Last commit: **2026-12-22** · Latest release: **v1.14.2** (2026-12-10) · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — Last commit and push today (2026-12-22), latest release v1.14.2 12 days ago (2026-12-10); brisk development continues with 10,435 stars and 93 open issues/PRs.

## Best practices
- **First trial (solo, non-sensitive repo):** From source `sh start.sh --desktop` → set admin password → add a provider in Model catalog, then define the chat model under the same provider via **Add model** → test a small task on Pi. Point to your own Hub address so traffic doesn't go to the hosted service.
- **Team setup:** `python3 ops/self-host/deploy.py up` + `credentials` → place an HTTPS reverse proxy in front of the Hub → connect runners only to your trusted Hub. Don't treat runners as sandboxes; run them under a separate user/machine.
- **Two-model review flow:** In a plugin workflow, configure the `draft` node with Pi + a cheap model and the `check` node as `ai_review` using OpenCode/Qwen + a different model; block completion on unverified claims. Keep human approval as the final step.
- **Publishing plugins:** Convert a working chat into a plugin with Plugin Developer → test locally → submit to the team catalog for review → pin versions, grant permissions per team/user, and revoke if needed.
- **License pre-check:** If your org uses Claude/Claude Code, do not use the current release; if MIT is required, pin to a tagged release prior to 2026-12-21 (v1.14.2) and verify with legal. MITNC's flow-down clause also binds derivatives and redistribution.

## Alternatives
- **Pi / OpenCode / Codex (standalone)** — if you're a solo developer and don't need a governance layer with ticket pools, reviews, and audits
- **n8n / Dify / Flowise** — if you want to build low-code agent/automation workflows with visual nodes
- **LangGraph / CrewAI** — if you want to embed multi-agent orchestration inside your own code
- **Temporal / Windmill** — if a durable, long-running workflow engine is the priority
- **Plane / Linear / GitHub Issues** — if ticket–approval–audit tracking is all you need and you want to keep the agent layer separate
- **OpenHands / Claude Code** — if single-agent autonomous coding is enough (if choosing Claude Code, SoduWork's license isn't compatible anyway)

## Verdict summary
- ✅ **Use if:** You're a small team or agency looking to run multiple harnesses/models under one roof with an "acceptance criteria → independent AI review → human approval" flow and plugin-based knowledge sharing; you want a self-hosted, auditable layer and run a non-Anthropic/Claude model stack.
- ❌ **Skip if:** Your organization uses Claude/Claude Code or requires an OSI-approved open-source license; you need maturity signals like production stability and a low PR backlog; you want a lightweight single-command tool; you only work with one agent on one repo and don't need this governance layer.
