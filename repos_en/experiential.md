# experiential — Open-source OpenAI-compatible LLM gateway for agent workflows and traffic-trained model router

**Repo:** https://github.com/experientiallabs/experiential · **Language:** Python · **License:** Apache-2.0

## What does it do?
Experiential is an open-source gateway and router that serves hosted, BYOK (bring your own key), and local models behind a single OpenAI/Anthropic-compatible API. It enforces who can use which model for which task and at what spend, and collects production traffic (OpenTelemetry traces) so you can train a custom router or fine-tune your own model for cost, speed, and quality. `pip install experiential` + `exp` brings it up on localhost; the hosted version claims zero per-token markup (BYOK passthrough is free). It also ships with a Pi-based `exp code` terminal agent and a beta desktop app.

**Setup.** See [pyproject.toml](https://github.com/experientiallabs/experiential/blob/dccd8caa641b2895cf07761c4cba275e799fe8f7/pyproject.toml) for the declared environment. Version constraint — `Python >=3.12`. The dependency list includes `exp-gateway-native`, `filelock`, `jsonschema`, `ijson` and `typer`.

## Use cases
- Routing coding agents like Claude Code, Cursor, Codex, and Aider through one gateway for model, identity, and budget control
- Proxying OpenAI, Anthropic, Gemini, Azure, Bedrock, Fireworks, and OpenRouter keys behind a single BYOK endpoint
- Enforcing per-user/per-agent spend caps and model access policies (such as a `$50` command budget)
- Collecting live agent traffic as OTLP traces to run simulations and optimize a router with `exp build`
- Fine-tuning an open-source model you own with Tinker based on your traffic (`exp optimize model`)
- Running an open-source coding agent in the terminal with `exp code` or capturing Claude Code/Codex traffic with `exp capture`

## Pros
- Single endpoint + OpenAI and Anthropic Messages compatibility; existing SDKs and agents work almost unchanged
- Apache-2.0, self-hostable; shares the same API as the hosted platform, so you can stay on the local gateway if you prefer
- More than a proxy: combines identity/budget controls, trace-based router training, and a model fine-tuning pipeline
- Very fast development: daily commits, weekly releases, CI with latency badges
- Copy-paste setup instructions in `SETUP.md` that can be handed off directly to a coding agent
- Telemetry is anonymous and can be disabled (`exp config telemetry disable`)

## Cons
- High issue load: 239 open issues/PRs; launched in June 2026 and hit 25K stars in 6 months, so maturity is still unproven
- Very broad, fast-moving scope (gateway + CLI + desktop + capture + fine-tuning); interfaces can break, and parts are beta (desktop app, `exp capture` marked "experimental")
- `exp capture` requires macOS + Python 3.13+, needs certificate/extension approval, and macOS network reliability is still under investigation (per the README's own warning)
- Desktop app supports only Apple Silicon Macs and x64 Linux; `exp code` also requires Node.js 22.19+
- Backed by a commercial company (YC-backed Experiential Labs): nudges toward the hosted platform and introduces provider lock-in (Tinker, PostHog) for "custom model training" features
- Sparse independent community reviews; most sources are launch and marketing materials, with no independent benchmarks

## Repo health
- **Data as of 2026-12-22:** Stars: **25,322** · Forks: **399** · Open issues/PRs: **241** · Last commit: **2026-12-21** · Latest release: **exp-code-v0.1.17** (2026-12-16) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-21, last push 2026-12-22, latest release exp-code-v0.1.17 on 2026-12-16; daily commits and weekly release pace continue.

**Development history.** The [30 commits examined on the default branch](https://github.com/experientiallabs/experiential/commits/dccd8caa641b2895cf07761c4cba275e799fe8f7/) span 9 distinct dates from 2026-12-15 through 2026-12-29. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Pilot setup:** `pip install experiential` → configure a single provider key and a small budget in the `exp` wizard → verify `curl /v1/chat/completions` with `export EXP_GATEWAY_KEY=...` → then point one agent at the gateway. Don't migrate all agents at once.
- **Connecting your coding agent:** Pass the prompt in `SETUP.md` to Claude Code/Cursor/Codex; the agent walks through account/BYOK/setup itself, reducing manual config errors.
- **Cost control:** Define per-model identities and budgets on the gateway (e.g., a `$50` command budget); route BYOK keys through the gateway and monitor per-model spend in the dashboard.
- **Testing the router:** Run `exp build <project>` on the sample `traces.otel.jsonl` dataset first; if simulation results look promising, collect your own OTLP traffic and rebuild.
- **Privacy:** Run `exp config telemetry disable` for sensitive traffic; only use `exp capture` on a test machine (requires cert/extension approval).

**Worked example.** Log routing and latency for repeated questions. Define expected answers independently of response speed.

Related source — [SETUP.md](https://github.com/experientiallabs/experiential/blob/dccd8caa641b2895cf07761c4cba275e799fe8f7/SETUP.md).

## Alternatives
- **LiteLLM** — mature Python proxy/routing layer known for broad provider coverage and enterprise features, if stability and community track record come first
- **OpenRouter** — if you don't want to self-host and instant access to many providers via one API is enough
- **Portkey / Helicone** — if observability, logging, and guardrails matter more than a bare gateway
- **Vercel AI Gateway / Cloudflare AI Gateway** — if you want a managed gateway on your cloud provider's infrastructure
- **Langfuse** — if your primary need is tracing/telemetry and prompt management rather than training a router

## Verdict summary
- ✅ **Use:** If you want to consolidate multiple providers and agents behind one OpenAI-compatible endpoint, enforce identity/budget controls, and experiment with training a cost-optimal router from your own traffic—and Apache-2.0 self-hosting with fast iteration works for you.
- ❌ **Skip:** If you need a mature, stable API with low issue volume on a production critical path; if a simple proxy is all you need (LiteLLM is the safer pick); if Windows or Intel Mac support is required for the desktop app/capture; or if you don't want data flowing to a VC-backed platform.
