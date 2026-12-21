# tick-stock-panel (TSP) — A self-hosted, single-Docker workbench for A股 strategy development, backtesting, monitoring, and factor mining

**Repo:** https://github.com/shy3130/tick-stock-panel · **Language:** Python (+ React) · **License:** MIT

## What does it do?
A self-hosted quantitative trading workbench focused on the Chinese A股 market. Strategy authoring, backtesting, live monitoring, factor mining, and an LLM-powered "AI assistant" live in the same interface, with all core capabilities exposed as APIs. It uses DuckDB for data, Polars for computation, FastAPI for serving, and React 18 for the UI. It spins up with a single Docker image (`ghcr.io/shy3130/...`), and supports adding external data sources and writing custom extensions.

## Use cases
- Writing rule-based strategies for A股 and running fast backtests.
- Factor mining: screening candidate factors and filtering by IC/return relationships.
- Live monitoring dashboard: tracking signals, price moves, and anomalies on selected stocks.
- Turning strategy ideas into code, performing single-stock analysis, and running retrospective reviews with the LLM assistant.
- Plugging in your own data source (TDX, third-party API, custom data) and using it in the same pipeline.
- Small team / educational environments: demonstrating an end-to-end quant workflow on a single machine.

## Pros
- **Genuinely easy setup:** single Docker image / single command; the "zero-ops" claim is reflected in the architecture (no external database needed thanks to DuckDB + Polars).
- **Performance-oriented choices:** Polars (vectorized compute) + DuckDB (embedded analytics) — a clear advantage over pandas on large A股 panel datasets.
- **End-to-end workflow in one place:** strategy → backtest → monitoring → factor mining; reduces the need to stitch together fragmented toolchains.
- **API-first:** every capability is exposed over REST; you can hook up your own frontend or automation.
- **Built-in AI assistant:** customizing strategies and reviewing individual stocks with an LLM has less friction than setting up a separate agent.
- **Active development and CI:** backend + frontend tests and Docker builds run in CI; latest release Nov 1, 2026 (v0.3.26).
- **MIT license:** free to modify and use commercially.

## Cons
- **A股 only:** no Hong Kong, US, crypto, forex, or derivatives. Not suitable for non-Chinese portfolios.
- **Chinese-heavy documentation:** the README and setup notes are largely in Chinese, steepening the learning curve for English-speaking teams.
- **Very fast release pace:** almost daily patches (v0.3.21 → v0.3.26 within the same week). APIs and behavior can change in 0.x; pinning versions in production is essential.
- **Single-developer risk (bus factor 1):** the project moves forward through one person's active work; no long-term maintenance guarantee.
- **Data-source dependency:** relies on local/third-party sources like TDX; when a source changes or a server stops responding, the pipeline can break (fixes like "distinguishing 除权空结果 from server errors" in release notes confirm this).
- **LLM keys and cost:** requires an external model for the AI assistant; not free.
- **Backtest ≠ live:** even though A股-specific rules (T+1, price limits, lot sizes, stamp tax) are modeled, real fills, liquidity, and slippage gaps remain.
- **Security surface:** self-hosted service + browser UI + API keys; access control and network isolation are up to the user.

## Repo health
- **Live (2026-12-03):** Stars: **8,618** · Forks: **2,117** · Open issues/PRs: **94** · Last push: 2026-12-03 · Latest release: **v0.4.3** (2026-11-27)
- Last commit: **Nov 1, 2026** (`7a7252a`) · Stars: **6,818** · Forks: 1,635 · Open issues: **41** · Latest release: **v0.3.26 (Nov 1, 2026)**
- Created: June 18, 2026 · 740 `.py` · 25 releases · CI (backend+frontend+Docker)
- Assessment: **active** — nearly daily releases, CI in place; solo maintainer, 0.x API

## Best practices
- **Scenario:** Initial setup → **How to use:** Pull the Docker image with a pinned tag (not latest) and mount data to a persistent volume; do not run strategies on first launch before the data download/update job finishes.
- **Scenario:** Strategy development → **How to use:** Start by writing a simple threshold strategy and repeat backtests across different market regimes; keep commission and stamp tax assumptions realistic.
- **Scenario:** Factor mining → **How to use:** Screen candidate factors broadly, then apply multiple-testing correction; never open a position just because a single factor has a high IC.
- **Scenario:** AI assistant → **How to use:** Never run generated strategy code without reading it; verify backtests with your own results rather than trusting the assistant's claims.
- **Scenario:** Upgrading → **How to use:** Read the release notes and move to another pinned tag; test new releases on a separate volume/port first.

## Alternatives
- **Qlib (Microsoft)** — mature, multi-market factor/backtest infrastructure including A股; no UI or AI assistant.
- **Vibe-Trading (HKUDS)** — multi-market platform + broker connectors; higher LLM cost and complexity.
- **freqtrade** — real execution on the crypto side; no A股 coverage.
- **backtrader / vectorbt** — libraries; more flexible if you want to build your own workbench, but much more work.
- **聚宽 / 米筐 (JoinQuant, RiceQuant)** — cloud-based A股 quant platforms; if you don't want self-hosting.
- **daily_stock_analysis** — daily LLM analysis and push alerts rather than strategies; summaries instead of systematic trading.

## Verdict summary
- ✅ **Use:** You want to build and backtest quantitative strategies for A股, screen factors, and monitor them via a single self-hosted service; and you can navigate Chinese documentation.
- ❌ **Skip:** You expect non-Chinese markets, multi-asset portfolios, or enterprise support; you plan to run production on a daily-changing 0.x release; or you don't have time to manage data-source fragility.
