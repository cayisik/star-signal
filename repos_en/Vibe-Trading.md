# Vibe-Trading — open-source trading workspace for natural-language research, backtesting, and (optionally) broker-connected autonomous trading

**Repo:** https://github.com/HKUDS/Vibe-Trading · **Language:** Python (+ React) · **License:** MIT

## What does it do?
A research platform developed by HKU Data Intelligence Lab (HKUDS) that turns finance questions into executable analysis. It connects a natural-language prompt to market data loaders, strategy generation, backtest engines, reports, and persistent research memory; it runs as a FastAPI backend + React 19 UI, CLI, REST API, and MCP server. Optionally, it can also execute autonomous trades via 18 broker connectors (paper by default) — though it holds no funds and stays within the limits you set.

## Use cases
- Multi-market research: A/HK/US/Canada/UK/India/Korea/Argentina/Brazil equities, crypto, futures, and forex in a single interface.
- Code a strategy idea, backtest it, and report it with metrics + benchmark + run card.
- **Analyzing your own trading history:** parse your broker log to surface behavioral diagnostics (Shadow Account) and spot rule violations.
- One-line IC scan across a built-in library of 478 alphas (Qlib 158 + Kakushadze 101 + GTJA 191 + academic).
- Institutional filing reading: SEC 13F quarterly comparisons, ETF constituents, event-contract implied probabilities, arXiv/OpenAlex factor extraction.
- Bringing research into IM channels: Telegram, Slack, Discord, WhatsApp, Signal, WeChat, Feishu, Teams, email, and more.
- Turning output into usable artifacts: reports, TradingView Pine Script, TDX, MetaTrader 5, MCP tools.

## Pros
- **Truly broad scope:** 9 equity markets + crypto + futures + forex; 18 broker connectors; 11 UI languages.
- **Grounding gate is a serious design choice:** every number must be declared as "observed / derived / proposed / quoted / count" and is verified against tool evidence; mismatched figures are stripped from the response. A rare discipline in LLM trading tools.
- **Shadow Account differentiator:** no other open-source tool reads your own broker log and measures behavioral mistakes (early exits, moving stops, overtrading).
- **Paper-first and approval gates:** paper accounts are the default, broker write operations go through explicit confirmation and limit checks; emergency stop/flatten is included.
- **Multi-interface:** CLI, REST, MCP, Web UI, 14 IM channels — easy to expose as trading tools to your own agent.
- **Academic + community balance:** HKUDS backing, 100 contributors, daily commits, Windows CI, README in 8 languages, and a docs site.
- MIT license, PyPI package (`vibe-trading-ai`), Docker, and devcontainer.

## Cons
- **Huge codebase:** ~2,288 Python files, ~20 MB of Python. The name "Vibe" suggests lightness, but the learning and debugging curve is steep.
- **Still at version 0.1.x:** APIs and setup are in flux; release notes are full of "unreleased" fixes, with no backward-compatibility guarantees.
- **LLM cost:** every research run makes many model calls (0.1.18's headline improvement being "7 calls instead of 12" confirms this). Long runs are expensive.
- **Silent metric bugs still appear:** open issues include bugs like swallowing the "÷ 1亿" magnitude suffix in a formula and scoring benchmark returns against the wrong series, which can silently corrupt results. Numbers must not be trusted blindly.
- **Broker surface means risk:** 18 connectors and an autonomous trading option create a real-money loss vector if misconfigured. Discipline to stay in paper mode is essential.
- **Heavy setup:** FastAPI + React + Node build; Docker is the most practical route, but running the full stack is resource-intensive.
- **Data dependencies:** third-party sources such as AKShare/Eastmoney/Stooq/Yahoo; geographic/network restrictions and occasional breakage on Chinese sources.
- **Fake channel risk:** the repo has an explicit warning — fake X accounts, tokens, and memecoins using the same name are unofficial. Do not trust unofficial invites/links.
- Backtest ≠ live performance; the tool does not provide investment advice, the decision is yours.

## Repo health
- **Live (2026-12-03):** Stars: **39,548** · Forks: **6,430** · Open issues/PRs: **72** · Last push: 2026-12-03 · Latest release: **v0.1.20** (2026-12-02)
- Last commit: **November 1, 2026** (`61d20c9`) · Stars: **37,397** · Forks: 6,048 · Open issues: **22** · Contributors: **100** (cap)
- Latest release: **v0.1.18 (October 21, 2026)** · Created: April 1, 2026 · ~2,288 Python files, ~20 MB
- Assessment: **very active** — daily commits, weekly releases, serious CI; maturity, however, is early (0.1.x)

## Best practices
- **Scenario:** First trial → **How to use:** Spin it up with Docker Compose, leave the `pip install vibe-trading-ai` route for later; first run research + backtest for a single stock in the Web UI, and do **not** connect any broker connector at all.
- **Scenario:** Measuring strategy reliability → **How to use:** Run backtests with walk-forward and PIT data, read the model provenance and data source notes on the run card; cross-check metrics against your own CSV.
- **Scenario:** Finding your own trading mistakes → **How to use:** Feed your broker log into Shadow Account, turn the resulting behavioral diagnosis into a rule set; test the outcome in the next paper-trading period.
- **Scenario:** Controlling cost → **How to use:** Configure a small/cheap model for research and summarization and a large model for complex planning; reuse saved artifacts and memory on recurring research instead of running from scratch.
- **Scenario:** Giving your agent trading tools → **How to use:** Start the MCP server with read-only tools; begin with `paper_trade_step`, and only enable order-writing tools once limits and approval flows are solid.
- **Scenario:** Security → **How to use:** Store broker keys in environment variables/a secret store, check the official channel list in SECURITY.md, and ignore fake tokens/invites.

## Alternatives
- **TradingAgents (TauricResearch)** — narrower in scope, focused on multi-agent analysis and debate; if you want a lighter, readable reference.
- **Microsoft Qlib** — LLM-free, mature quantitative research and backtesting infrastructure; if you are doing serious alpha research.
- **FinRobot (AI4Finance)** — if you want institutional financial analysis reports and agent workflows.
- **OpenBB** — data and research platform; for gathering data without an agent layer.
- **NautilusTrader** — high-performance, event-driven execution and backtesting; if you do not want an LLM layer.
- **freqtrade / backtrader** — smaller and easier to learn for crypto or simple strategy backtesting.
- **day-trader-skill** — lightweight, zero-setup intraday trading checklist inside Claude; if you do not want to set up a platform.

## Verdict summary
- ✅ **Use:** If you want multi-market research + backtesting + paper trading in a single platform; if you want to measure your own trading behavior; if you want to give your agent trading tools via MCP; if you can accept the LLM cost and complexity.
- ❌ **Skip:** If you are looking for a lightweight, single-file solution; if you see 0.1.x churn and a 20 MB codebase as maintenance overhead; if you do not consider it ready for live autonomous trading; if you would make decisions without verifying numbers in the output.
