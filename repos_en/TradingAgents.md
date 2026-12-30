# TradingAgents — Open-source framework for building a "virtual trading firm" with LLM agents for stock analysis

**Repo:** https://github.com/TauricResearch/TradingAgents · **Language:** Python · **License:** Apache-2.0

## What does it do?
TradingAgents builds a multi-agent LLM system that mirrors the division of labor in a real trading firm: fundamental, technical, and news/sentiment analysts gather data; bull and bear researchers debate; and a trader plus risk management team make the call. The output is a buy/sell/hold decision backed by reasoned reports. It runs as a pip package, CLI, and Docker image, and also supports backtesting across historical dates.

**Setup.** See [package.json](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/package.json) for the declared environment. Version constraint — `node >=22`. The dependency list includes `@ai-sdk/anthropic`, `@ai-sdk/deepseek`, `@ai-sdk/google`, `@ai-sdk/openai` and `@ai-sdk/openai-compatible`. Package scripts include `build`, `typecheck`, `lint` and `format`. Inspect what these names invoke before testing a local change.

## Use cases
- Generating a "multi-agent second opinion" for a single stock (synthesizing fundamentals + technicals + news).
- Studying LLM agent architectures (LangGraph, role-based debate, memory) as a reference for your own system.
- Retrospectively evaluating decision quality over a ticker/date grid (backtest + decision log).
- Low-cost prototyping with local models (Ollama, vLLM, LM Studio).
- Portfolio-aware analysis: feeding existing positions so decisions are contextualized against the portfolio.
- Courses, workshops, or paper reproduction covering finance + agents.

## Pros
- **Genuinely active maintenance:** 56 commits in the last 30 days, ~1 release per month in 2026 (v0.2.0 → v0.7.1), detailed CHANGELOG.
- **Point-in-time discipline:** release notes are packed with fixes for look-ahead bias, stale bars, holiday closes, and SEC EDGAR "filing date" alignment — details most LLM-finance repos ignore.
- **Broad model and data support:** OpenAI, Anthropic, Gemini, Grok, DeepSeek, Qwen, GLM, Bedrock, Azure, Ollama, and any OpenAI-compatible endpoint; data via yfinance, Alpha Vantage, FRED, SEC EDGAR, and Polymarket.
- **Three ways to run:** `pip install` + library, `tradingagents` CLI, and Docker Compose.
- **Solid engineering touches:** checkpoint resume for interrupted runs, HTML reports, logging run configs into reports, and CI.
- **Apache-2.0:** friendly to commercial use and modification; codebase aligns with the paper (arXiv:2412.20138).

## Cons
- **Token cost and context bloat:** dozens of LLM calls per analysis; one open issue reports a 329k-token request error when news feeds are enabled. Daily usage gets expensive fast.
- **Slow:** because agents debate sequentially, analyzing a single ticker takes minutes; unsuitable for live price tracking.
- **Data quality depends on external providers:** yfinance is brittle; non-US markets have gaps (open issues include missing news for Indian equities).
- **Backtest ≠ live performance:** no commission, slippage, or liquidity modeling; Sharpe/return gains in the paper come from their own experimental setup and are not independently verified.
- **Star-to-contributor imbalance:** 23 contributors vs. 119k stars — hype-driven attention, while the codebase rests on a relatively small team.
- **Fast-breaking API:** import paths shift between releases (moved in v0.5.1); code written against older examples may break.
- **Not production-ready:** does not route orders or enforce risk limits; output is decision support, not investment advice.

## Repo health
- **Data as of 2026-12-22:** Stars: **127,010** · Forks: **24,230** · Open issues/PRs: **193** · Last commit: **2026-12-13** · Latest release: **v1.0.3** (2026-12-13) · Last push: 2026-12-15 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-13, latest release v1.0.3 (2026-12-13) and last push 2026-12-15; regular release and development pace continues.

## Best practices
- **Scenario:** Quick, reasoned second opinion on a single stock → **How to use:** Pass `--ticker` and `--date` to the CLI using preconfigured models; read the generated HTML report for the rationale rather than blindly executing the decision.
- **Scenario:** Keeping API bills under control → **How to use:** Assign different providers per tier (cheap/local models for analysts, stronger models for managers); point to Ollama or LM Studio during development.
- **Scenario:** Testing whether an idea actually works → **How to use:** Run backtests across a wide ticker/date grid, then layer in your own commission and slippage assumptions; never trust a strong result from a single period.
- **Scenario:** Non-US markets or custom data → **How to use:** Swap out the data layer if built-in providers fall short; configure sources via `.env` / `TRADINGAGENTS_*` variables (the most-requested feature in issues).
- **Scenario:** Long runs getting interrupted mid-way → **How to use:** Keep checkpoint resume enabled so you can continue from where it stopped instead of restarting from scratch.

**Worked example.** Cut off all inputs on one date. Remove later news to check for hindsight in historical evaluation.

Related source — [docs/configuration.md](https://github.com/TauricResearch/TradingAgents/blob/d25ed9596a620534371509bad36966af32d732e0/docs/configuration.md).

## Alternatives
- **FinRobot (AI4Finance)** — if you want institutional-style financial analysis reports and broader data integrations.
- **OpenBB** — a data and research platform rather than an agent framework; good for feeding data into TradingAgents or manual analysis.
- **Microsoft Qlib** — proven non-LLM quantitative backtesting infrastructure if serious strategy evaluation is the goal.
- **FinGPT** — if you are focused on training/fine-tuning models rather than using an agent framework.
- **LangGraph / CrewAI** — if you want to borrow the architecture and build your own narrower agent.
- **TradingView + Pine** — if technical signals alone suffice without agent complexity.

## Verdict summary
- ✅ **Use:** If you want to study multi-agent finance architectures, build research/prototypes, get a reasoned second opinion on a single stock, or use a point-in-time disciplined backtest skeleton.
- ❌ **Skip:** Not suitable for live order execution, low-latency signal generation, running with zero LLM cost, or expecting an "out-of-the-box money-making bot."
