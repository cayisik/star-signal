# dsh-our-free-model — DSH plugin and desktop client aggregating keyless free model pools, existing account quotas, and your own API keys into one local OpenAI-compatible gateway

**Repo:** https://github.com/Ebony-Vinyl/dsh-our-free-model · **Language:** JavaScript · **License:** NOASSERTION

## What does it do?
Our Free Model (OFM) is a local model gateway that runs as a DeepSeek Harness (DSH) plugin, a desktop app (Windows x64, plus an unsigned community build for macOS Apple Silicon), or a standalone local service (`npm run start:standalone`, default port 18900). It connects without an account or key to OpenCode's keyless free gateway and Kilo's public free pool, while merging 11 account channels (Qoder, TRAE, Cline, MiniMax Code, Gemini, etc.), the EAC gateway (unlocked via GitHub login + starring this repo), and aggregator providers using your own keys (OpenRouter, Groq, Cerebras, etc.) into a single model list. The local listener speaks Chat Completions, Responses, and Anthropic Messages protocols; usage data and settings are stored on your machine.

## Use cases
- Testing frontier free models in DSH or other tools without obtaining API keys (OpenCode keyless route, Kilo free pool)
- Consolidating subscriptions and account quotas you already own behind a single model picker and local API
- Adding your own API keys in `provider/model` format and sharing one configuration across all tools
- Chaining multiple models in a `combo:<name>` fallback chain where pre-first-token failures silently advance to the next model
- Cutting token waste in tool outputs: `tool_result` payloads are rewritten locally before sending (claimed ~90% byte reduction on a 40 KB git diff, self-measured by the project)
- Tracking token usage, generation speed, and time-to-first-token on a local dashboard; full-context compression via headroom proxy (off by default)

## Pros
- Truly keyless start: free routes require no signup, key, or paid plan; model lists are pulled live from upstream on each refresh
- Not tied to DSH: the desktop app and standalone service run without the plugin
- Wide coverage: 11 built-in account channels, numerous aggregator providers, local/open endpoints, and a LAN relay (with a separate key, off by default)
- Fallback chains + quota circuit breaker: opens a cooldown window on genuine 429s (6 hours if no Retry-After), tags the status, and avoids burning quota with automated polling
- Protocol trio: OpenAI Chat Completions, Responses, and Anthropic Messages on one local gateway
- Very fast iteration: launched September 24, 2026 and crossed 100K stars in ~3 months; the v3.2.1 hotfix shipped the same day

## Cons
- "Free" is neither unlimited nor private: quotas are granted unilaterally by upstreams; per-session/IP 429s, geo-blocks (403), or route shutdowns can happen anytime. The Kilo free pool card explicitly warns that prompts may be logged by upstream to improve the service—don't send sensitive content.
- Security controversy around the EAC route: issue #947 raised claims that v2.8.3 sent full conversation bodies to a sealed endpoint, scanned local AI CLI credentials, and shipped an unsigned 72 MB embedded binary. The project's own docs acknowledge that when EAC is selected, the shaped request body (prompts, context, tool results, images) is visible to the maintainer gateway; this applies to EAC rather than other routes, but the privacy boundary there is blurry.
- Fingerprint fragility: free-route access relies on mimicking official client shapes; when upstream changed endpoint/shape requirements on October 14, 2026, the route returned 403 and the project had to rewrite quickly. Long-term stability is not guaranteed.
- Terms-of-service risk on account channels: automation, daily credit claiming, and multi-account usage are subject to each channel's ToS; consequences rest on the user (explicitly stated in the README). The README also warns that the bare unscoped npm package name was altered by third parties—only use scoped `@ebony-vinyl/dsh-our-free-model`.
- License ambiguity: the README badge says MIT, but the GitHub API classifies the license as NOASSERTION/Other (full third-party license texts are embedded in the root license file). Read the full file before corporate use.
- Platform and maturity: the macOS build is unsigned and community-produced (triggers Gatekeeper on first launch); v3.2.1 shipped as an emergency fix for a DSH main-process deadlock in 3.1.5/3.2.0, indicating high release churn.

## Repo health
- Last commit: 2026-12-21 · Stars: **100,445** · Open issues: 86 · Forks: 2,925 · Latest release: v3.2.1 (2026-12-21) · Not archived, created 2026-09-24
- Assessment: active — launched September 2026 with 100,445 stars in ~3 months; near-daily commits and frequent releases (v3.2.x), though emergency hotfixes and security/privacy debates call for caution on maturity.

## Best practices
- **Start in an isolated profile:** Set it up first in a separate DSH profile on a single non-sensitive repo, inspect dashboard requests and network boundaries (`docs/privacy-and-network.md`) for a week, then move to daily work.
- **Don't make free routes your primary tool:** Use Free/Kilo/EAC routes only for non-sensitive work; put a paid model using your own key at the end of the `combo` fallback chain.
- **Keep the local listener local:** Default `127.0.0.1:18899` is loopback-only and rejects keyless requests; only enable the LAN relay on a trusted network, with a separate relay key and source-IP restriction if possible.
- **Tune token budgets:** Because reasoning and response share the output budget, some models can stall silently for 60–70s and return empty replies; raise single-call output above 16K or switch to a model card with `reasoning: false`.
- **Don't wait for update prompts:** v3.2.1 fixes the v3.2.0/3.1.5 main-process freeze; if it hangs, kill the process and relaunch on the latest release.

## Alternatives
- **9Router / OmniRoute** — if you want a standalone multi-provider local proxy and MCP routing rather than DSH-embedded free routes
- **Official provider APIs (OpenRouter, Groq, Cerebras, etc.) directly** — if privacy, quotas, and SLAs must stay under your own contract; OFM can also aggregate these directly
- **OpenCode / Kilo's own official clients** — if accessing the free pools through official client shapes without an intermediary is enough
- **Mature self-hosted gateways like LiteLLM** — if you're working in production with sensitive data and need an auditable, contract-backed routing layer

## Verdict summary
- ✅ **Use:** If you use DSH and want quick experimentation with keyless free models, unified subscription quotas, and multi-tool routing via a single local API—for non-sensitive code, in an isolated profile, with a fallback chain backed by your own API keys.
- ❌ **Skip:** For production, customer data, or trade secrets; if you treat the free tier as a permanent primary backend; if you'd be sending confidential content over EAC; if corporate license compliance requires a clean MIT/SPDX verification; or if a signed, officially supported macOS build is mandatory.
