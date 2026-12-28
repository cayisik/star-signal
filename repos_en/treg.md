# treg — An "OpenRouter for tools" proxy that lets agents call thousands of ready-made tools from a single token and endpoint without carrying API keys

**Repo:** https://github.com/superdesigndev/treg · **Language:** Python · **License:** Apache-2.0 + additional restriction (SPDX: NOASSERTION)

## What does it do?
treg is a tool registry and call proxy that aggregates external services needed by agents (SEO/backlinks, person/company enrichment, ads, social data, scraping, image/video generation) into a single catalog using a "search for the task, see the price, call it" model. It applies the OpenRouter model to *tool* providers instead of model providers: rather than subscribing to Semrush, Hunter, or Crunchbase, users rent the catalog endpoint per call (starting at cents). It also stores a team's own API keys, CLIs (stripe, gh, vercel…), and skills in encrypted form and exposes them to teammates' agents without leaking the keys. The hosted version is `treg.to`; all server and dashboard code is in this repo and can be self-hosted (FastAPI + SQLite/Postgres + a Node-built dashboard).

## Use cases
- Giving coding agents (Claude Code, Cursor, MiniMax, DSH, etc.) catalog discovery and tool execution via MCP/Claude plugin or the `treg` CLI: `treg catalog search "backlinks for a domain"` → `treg call ...`
- Pay-per-call pricing instead of expensive subscriptions for one-off SEO, lead enrichment, and ad/competitor analysis
- Keeping shared team API keys in a central vault (Fernet/KMS encrypted) and exposing them to agents via credential injection: `treg upload`, `treg secret add`, `treg run gh -- pr list`
- Sharing internal team skills, CLIs, and tool inventories with audit logging (`treg calls`, `treg runs`, viewer)
- Self-hosting a private internal tool registry/proxy for your company (single-command tmux dev environment, `scripts/dev-local.sh up`)
- Comparing different providers side by side on price and quality (Enrich Arena, Web Arena, migrating an existing client by swapping its base URL to `/call/<provider>`)

## Pros
- Truly broad coverage: according to the README, thousands of endpoints across 100+ providers; pricing is visible before calling and close to provider rates, with no subscriptions or seats
- Single token (`X-Treg-Token`) + single base URL; fast setup via optional MCP, Claude.ai connector (OAuth), and Claude Code marketplace
- Keys stay on the server; your own keys take precedence over treg's keys (calls with your own keys are treated as "free"), with audit logs and encryption (Fernet/KMS)
- Very active development: 11K+ stars in 5 months, multiple merges per day; 488 test files, reproducible `uv`-based setup, self-host documentation, and AGENTS/CLAUDE rules in the repo
- License permits commercial self-hosting for internal use; no restriction as long as you don't sell it as a SaaS

## Cons
- **License is not standard open source:** The "Hosted service restriction" clause added to Apache-2.0 prohibits using the code in a hosted/managed/embedded service offered to third parties without written permission; this is why GitHub shows the license as NOASSERTION. Legal risk for teams embedding it into a customer-facing product.
- **Very high issue load:** 671 open issues/PRs, repo reached ~181 MB in 5 months; fast-moving project with high risk of breaking changes (README shows migrations like `/mcp/v2/` → `/mcp/` and removed parameters)
- **Operational weight:** CLI-only is `pip install tools-registry`; the server requires the `[server]` extra, dashboard builds with Node 22, Postgres, and many `TREG_*` env vars; production topology lives in a private `treg-internal` repo (not public)
- **Provider/account dependency on the hosted side:** treg.to catalog calls rely on treg's own provider accounts; if your balance runs out it returns 402, and if pricing changes or a provider account is closed that endpoint stops working (no guarantee without connecting your own key)
- **Privacy/telemetry:** Hosted usage sends anonymous usage data to PostHog (can be disabled); additionally, because the proxy sees all request/response traffic, sensitive data requires trusted hosting — `treg upload` `.env` scanning can accidentally upload secrets, making previewing (`treg scan`) essential
- **Weak independent community proof:** The project is very new (~5 months); almost no firsthand user complaints or reviews exist yet, and existing write-ups are mostly promotional posts and vendor blogs

## Repo health
- **Data as of 2026-12-22:** Stars: **11,213** · Forks: **1,325** · Open issues/PRs: **674** · Last commit: **2026-12-22** · Latest release: **v1.3.3** (2026-12-21) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-22 and latest release v1.3.3 (2026-12-21); very fast development continues, the load of 674 open issues/PRs stands out.

## Best practices
- **Pilot hosted first, then self-host:** `curl -fsSL https://treg.to/install.sh | sh` → `treg login` → `treg catalog search "..."` → `treg call ...` → `treg balance`. Measure cost and quality on hosted for a week before moving to your own server (Fernet key, Postgres, backups, dashboard build).
- **Use the key hierarchy:** Register keys for providers you already pay for via `treg secret add` / `treg upload env --select ...`; those calls run against your own quota without deducting from your balance. Always run `treg scan` (read-only preview) before uploading.
- **Cost and access control:** Monitor with `treg balance` and `treg calls`; restrict per-person tool access in an org using `member/viewer` roles and `treg org access <member> --tools ...`. Set `TREG_TELEMETRY=0` / `DO_NOT_TRACK=1` on hosted.
- **On your own server:** Verify locally with `scripts/dev-local.sh up`, then deploy `pip install "tools-registry[server]"` + `TREG_SECRET_KEY` (Fernet, generated via `treg keygen` and stored securely) + `TREG_DATABASE_URL` Postgres + `TREG_SESSION_SECRET`. **Back up the Fernet key and DB together**; if the key is lost, all encrypted secrets are unrecoverable.
- **Pin versions:** Due to rapid churn, pin `treg` CLI and server versions in production, read `CHANGELOG.md` before upgrading, and watch for path/API moves like `/mcp/v2/` → `/mcp/`.
- **Check license boundaries upfront:** Free for your own team/internal network; if embedding into a product or SaaS sold to third parties, obtain written permission via `dev@treg.to`.

## Alternatives
- **Direct provider APIs / official SDKs** — if you only need 1–2 services and already handle key management, an intermediary layer is unnecessary
- **MCP servers and the `npx skills` ecosystem (Composio, Pipedream MCP, Zapier MCP)** — if turnkey integration management and OAuth flows are your priority; treg's differentiator is its pay-per-call data provider catalog
- **A simple self-managed secret manager / gateway (1Password/Infisical + your own proxy)** — if you only want to expose team secrets to agents, a lightweight setup beats a 180 MB platform
- **OpenRouter (for LLMs)** — if you need model routing; treg aggregates tools and data APIs, not models
- **API gateways like LiteLLM Proxy / Kong** — if you want enterprise rate-limiting, billing, and observability over your own providers
- **Direct DataForSEO, Apify, Hunter accounts** — cheaper and more predictable at high single-provider volume without intermediary markups or dependency

## Verdict summary
- ✅ **Use:** You want agents to run one-off SEO, enrichment, ads, and scraping tasks on a pay-per-call basis without buying subscriptions; you want to consolidate multiple providers behind a single token/proxy and keep team keys centralized and auditable; the self-host license for internal team use meets your needs; and you are ready to keep up with a fast-moving, active project.
- ❌ **Skip:** You plan to embed the code into a third-party SaaS/product (requires written permission due to the extra license restriction); you want maturity, a low issue count, and a stable API; you want to manage everything in your own infrastructure with minimal dependencies; you don't want secrets passing through a third-party hosted proxy; or you only need a single provider's API.
