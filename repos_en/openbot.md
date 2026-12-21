# OpenBot — open-source, self-hosted "AI coworker" platform that gives every AI employee its own computer

**Repo:** https://github.com/CopilotKit/OpenBot · **Language:** TypeScript (also Rust, Python) · **License:** MIT

## What does it do?
OpenBot gives each AI agent a separate computer: its own Chromium browser, its own logins/credentials, its own file workspace, and only the tools you allow. Every browser, file, shell, and MCP call made by the agent passes through a single "gateway"; first a policy decision is evaluated, then an audit record is written, and finally the action executes (or is denied). Any AG-UI agent (LangGraph, Mastra, CrewAI, Pydantic AI, Google ADK, or a hand-written endpoint) can be connected as a "Bot".

## Use cases
- Internal "AI employee" platform: enabling non-technical teams to use assistants with browser + file access, with every step audited.
- Compliance-heavy workflows such as finance/insurance: expense auditing, ticket triage, onboarding questions, pre-renewal contract information gathering.
- Teams that already have LangGraph/Mastra/CrewAI agents and want to add a chat UI + permissions + audit layer on top.
- Organizations wanting a Grok Bot / Claude Cowork-style experience that cannot use a hosted product due to data residency and session privacy requirements.
- A reference implementation for teams building their own policy-gated tool-calling architecture (the gateway design alone is worth reading).
- Self-hosted company knowledge assistant with real permissions (documents + Drive/Notion + MCP).

## Pros
- **Governance baked into the architecture:** Pre-action decision + post-action logging; CEL-based policy where deny runs first, and empty/malformed policies fail closed. Instead of asking "what did it do?" after the fact, the record exists upfront.
- **Framework-agnostic:** Every agent speaking AG-UI passes through the same gate; thanks to the protocol, governance belongs to the platform rather than the agent.
- **True isolation:** Separate container, separate Chromium profile, and separate `/workspace` volume per Bot; gVisor support. One Bot's logins never leak to another.
- **Human takeover ("take the wheel"):** At 2FA/login walls, a human can take over the browser and hand it back; every handoff is written to the audit log, and Bot actions are rejected while the human is driving.
- **Bring your own model and keys:** OpenAI/Anthropic/Google; `*_BASE_URL` provides a path for proxies/Ollama/vLLM. Credentials are stored encrypted, and audit logs show only "N-character secret requested" rather than the secret value.
- **No commercial lock-in:** MIT licensed; features like SSO (Google/Microsoft/Okta/SAML/OIDC), auditing, and Helm charts are not gated behind an enterprise tier. Deployable via Docker image, Compose, and Helm.
- **Fast-moving:** 6.8k stars in 2 months, 45 contributors, commits nearly every day, and releases every few days.

## Cons
- **Alpha:** The README itself states "template, not a product"; expect rough edges, breaking changes, and rapid churn. Not production-ready today.
- **Fork ownership:** No npm package, no hosted version, and every workspace is private. You clone the repo and customize it yourself; keeping up with upstream updates is on you.
- **CopilotKit Intelligence dependency:** Persistent threads and memory depend on Intelligence. It can be self-hosted and has a free tier, but it is not a completely independent/air-gapped setup; the local license renews every 30 days.
- **Heavy setup:** Requires Docker + Bun 1.3+ + PostgreSQL/pgvector + an Intelligence project + model key + (for shared use) OAuth/SSO, encryption key, and TLS. No "npm install" convenience; a platform engineer is needed.
- **Not secure by default:** Even though the evaluator is fail-closed, the shipped starter policy has `deny: []`, `allow: ["true"]` — meaning everything is allowed out of the box. Unless you write real policies, auditing is just a logbook. Also, the gateway only covers actions passing through the platform; arbitrary code or a separately running agent endpoint can fall outside this boundary.
- **Resource cost:** One Chromium container per Bot; RAM and disk usage grow significantly in multi-Bot deployments, and multi-replica deployments complicate the supervisor.
- **Young ecosystem:** Troubleshooting info mostly lives in blog posts; basic requests like model selection, accessing files generated from channels, and agent pinning/duplication are still open issues. Setup issues on Windows have been reported.

## Repo health
- **Live (2026-12-03):** Stars: **14,571** · Forks: **1,848** · Open issues/PRs: **302** · Last push: 2026-12-03 · Latest release: **v1.2.9** (2026-12-03)
- Last commit: October 20, 2026 · Stars: 6,835 · Forks: 937 · Open issues: 36 (including PRs; ~21 pure issues) · Latest release: v0.2.0 (October 12, 2026)
- Assessment: **active** — alpha but well-maintained; daily commits, weekly releases, 45 contributors, fast PR flow.

## Best practices
- **Scenario:** First pilot with a single, narrow workflow (e.g., "read the expense form against policy, recommend approve/reject, never submit it yourself") → **How to use:** Replace the starter policy before first launch; write a default `deny` + an allowlist for only the required `page.host`/`file.path`/`mcp.tool`, and keep the pilot to a single Bot and single channel.
- **Scenario:** "A Bot typed into a form—what happened?" → **How to use:** Add a deny rule/preset in `/admin/boundaries` and retry the same action; inspect the decision row and the name of the denying rule in `/admin/audit`. Test policies against a harmless target like httpbin.
- **Scenario:** Credentials and browser sessions → **How to use:** Do not put secrets in tenant YAML or the repo; enter them via `/admin/credentials`. Keep `agent-computer` on loopback, do not enable `AGENT_COMPUTER_ALLOW_PRIVATE_HOSTS` in prod; generate `KEY_ENCRYPTION_KEY` with `openssl rand -base64 32` and keep it out of git.
- **Scenario:** Moving from laptop to a shared environment → **How to use:** Remove `OPENBOT_SINGLE_USER=true`, configure Google/Microsoft/Okta, set `INITIAL_ADMIN_EMAILS` and TLS; keep PostgreSQL on a separate Docker network unreachable by Bots. Use the Helm chart on K8s, or `EMBEDDED_POSTGRES=on` for a single container.
- **Scenario:** Multi-Bot setup and version tracking → **How to use:** Define coworkers as YAML configs under `examples/fintech/` rather than code (one Bot = one job), schedule routines on a 15-minute cadence floor, and gate external write steps behind approval. Pin images to tags like `:v0.2.0` instead of `:latest`; establish a fork strategy to merge upstream regularly.

## Alternatives
- **Browser Use / Playwright MCP** — if you only want browser automation without the governance, multi-user, and audit overhead.
- **OpenClaw / Goose** — personal, single-user local agent if you don't want to stand up this much infrastructure.
- **Claude Cowork / Grok Bot** — turnkey hosted experience with zero ops, if keeping sessions and data with the vendor is acceptable.
- **LangGraph Platform / CrewAI / Mastra** — if an agent runtime is enough and you're willing to build browser isolation + policy + audit yourself.
- **E2B / Daytona** — if you only want sandboxed "computer" infrastructure and plan to write the gateway yourself.
- **Dify / Flowise / n8n** — if you want to build workflows/chatbots and don't need computer-use or per-Bot isolation.

## Verdict summary
- ✅ **Use it if:** You want self-hosted, auditable, policy-controlled AI employees inside your organization; have a platform engineer to operate Docker/K8s; already have agents speaking AG-UI; your security team wants answers to "which rule blocked this, where did the data go"; and you have tolerance for alpha software.
- ❌ **Skip it if:** You're looking for a standalone personal assistant; need a turnkey production solution today; don't want fork maintenance and alpha breaking changes; only need a browser automation library; or lack the infrastructure to run Docker/Postgres/Intelligence or have zero tolerance for vendor dependency.
