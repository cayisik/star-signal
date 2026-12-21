# crm — Open-source "agentic-first" CRM with an AI agent running autonomously in the background

**Repo:** https://github.com/trycompai/crm · **Language:** TypeScript · **License:** MIT

## What does it do?
An MIT-licensed, self-hosted CRM built by Comp AI: alongside classic tables/views for contacts, companies, and deals, it runs a dedicated research agent as a separate service. The agent pulls tasks from its own job queue, reads emails and signature blocks from your inbox and calendar, populates contact and company records, routes weak evidence to human approval instead of guessing, and schedules its own follow-ups ("check again on this date"). It keeps running even after you close the browser; model calls go through Vercel AI Gateway, and Google/Microsoft email access is read-only (the CRM cannot send emails). Setup requires Bun + Docker + Postgres with three services (Next.js app, NestJS API, agent) and a Google/Microsoft OAuth client.

## Use cases
- Small technical sales teams automatically extracting contact/company records from email ("new email thread → contact + company card")
- Delegating pre-sales research to an agent: gathering evidence for job titles, employers, LinkedIn profiles, and company details
- Inspecting the agent's steps, disqualified leads, and questions in each record's "Agent" tab, with humans approving low-evidence suggestions
- Capturing forms from your own website as CRM contacts via a tracking script
- Managing MCP/integration connections (Slack, HubSpot, etc.) as read-only or read-write and granting per-tool permissions to agents
- Building an auditable research agent prototype where data must stay in your own infrastructure

## Pros
- Truly agent-first architecture: the API only enqueues events while the agent makes decisions; the queue is lease-based via `FOR UPDATE SKIP LOCKED`, allowing job recovery on crashes
- Evidence ledger and "never guess" rule: the agent never fabricates confidence scores—strong evidence populates fields directly, weak evidence becomes a suggestion, and human-edited fields are never overwritten
- Security-focused design: the agent sandbox has no network access (`deny-all` egress) and no `DATABASE_URL`; email access is read-only; team management is clearly documented in the README
- MIT license + fully self-hosted; works even without external API keys using email/signature evidence, with Perplexity/Context keys optional
- Modern, type-safe stack: Turborepo, Bun, Next.js, NestJS + tRPC, Prisma, Better Auth; schema and `docs/` documentation are thorough
- Non-technical quickstart: `docker compose up` + `.env` + seed gets it running locally

## Cons
- Single-tenant by design with no organizations; one deployment = one company. Unsuitable for agencies or multi-tenant use
- Small domain model: a single fixed deal-stage enum and no custom fields; adding a second pipeline or new fields requires schema migrations
- Tight coupling to Vercel: the agent runtime uses eve, models use Vercel AI Gateway, prod sandboxes use Vercel Sandbox, and files use Vercel Blob; moving off Vercel requires substantial work
- Self-hosting operational overhead: three separate deployments + Postgres, plus Google/Microsoft OAuth app and redirect setup; no managed cloud edition
- Young project with slowing momentum: launched in July 2026, last release in October 2026; ~2 months with no commits on the default `release` branch and a backlog of PRs
- Silent cost and monitoring risks: model tokens plus optional services like Context/Perplexity incur fees; default daily anonymous telemetry must be disabled via `CRM_TELEMETRY_DISABLED=1`; an expired Microsoft client secret can silently halt email sync
- Community comments raise "AI slop" criticism and independent questions about durability claims; no email sending and no advanced filters or saved lists

## Repo health
- **Live (2026-12-21):** Last commit: October 22, 2026 (release; main October 28, 2026) · Stars: **12,504** · Forks: 1,864 · Open issues/PRs: 23 · Latest release: **v1.16.0** (October 22, 2026) · Last push (any branch): November 1, 2026 (dependabot)
- Assessment: **maintained** — launched in July 2026 and reached 12.5K stars in 5 months; no commits on main branches since late October, though community PRs and new issues are still arriving in December, so it is not dead, just noticeably slower.

## Best practices
- **First trial (non-production data):** Clone the `release` branch, put at least `BETTER_AUTH_SECRET`, `ALLOWED_SIGN_IN`, and Google/Microsoft OAuth credentials in `.env`, and spin up the sample pipeline with `docker compose up -d` + `bun run db:deploy` + `bun run db:seed`. Monitor the agent's writes in the Agent tab for a week before connecting real customer data.
- **Control costs and data leakage:** Set `CRM_TELEMETRY_DISABLED=1` (or `DO_NOT_TRACK=1`); add `PERPLEXITY_API_KEY` and Context keys only if needed. Agent model calls are billed through Vercel AI Gateway—tune your research budget and `schedule_recheck` frequency accordingly.
- **Email sync:** Set the Google Workspace OAuth consent screen to "Internal"; put the Microsoft client secret expiration (6 months by default) on your calendar, restrict `ALLOWED_SIGN_IN` with an allowlist of domains, and configure the `POST /internal/sync/mailboxes` scheduler with `CRON_SECRET`.
- **Agent permissions:** In Settings → Connections, connect all services as "Read only" first; assign write-capable tools (e.g., Slack messages) to a separate agent version with per-tool fingerprint approval. Do not try to add network or DB access to the sandbox—that is the design's security boundary.
- **If multi-team/pipeline needs arise:** Plan to fork the Prisma schema and write migrations for custom fields and a second pipeline; do not use this repo as a base if a single instance must serve multiple companies.

## Alternatives
- **Twenty** — if you want a mature, customizable open-source CRM with multi-tenant/team management (not agent-first)
- **Open Mercato** — for teams wanting a modular, multi-tenant SaaS foundation; suitable if you want to borrow Comp AI CRM's agent idea on a broader CRM framework
- **HubSpot / Salesforce + AI add-on** — if the sales team wants a ready-made, managed, and supported CRM without self-hosting
- **EspoCRM / SuiteCRM** — if a classic self-hosted CRM is enough and AI agents should remain optional
- **n8n + your own database** — if you only need "extract records from email and schedule follow-ups" automation without a CRM UI

## Verdict summary
- ✅ **Use:** You are on a small, technical sales team; you want to delegate email-based research to an auditable agent, keep data on your own Vercel/Postgres infrastructure, and fork and extend an MIT-licensed core.
- ❌ **Skip:** You need a hosted or multi-company/multi-tenant CRM; custom fields, multiple pipelines, and mature filtering are required; it must run on a plain VPS without Vercel dependencies; or you want a project with a proven maintenance cadence and release frequency.
