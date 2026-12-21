# daily_stock_analysis — Multi-market LLM stock analysis system that pushes daily decision dashboards to chat and email channels

**Repo:** https://github.com/ZhuLinsen/daily_stock_analysis · **Language:** Python · **License:** MIT

## What does it do?
A system that automatically scans a watchlist of A-shares (A股), Hong Kong, US, Japan, Korea, and Taiwan stocks every day using multi-source data (price, news, sentiment), has an LLM analyze them, and sends the result as a "decision dashboard" to WeCom (企业微信), Feishu (飞书), Telegram, Discord, Slack, or email. Deployment options include GitHub Actions (zero server cost), Docker, or local Python. On the LLM side, OpenAI-compatible services, Claude, Gemini, DeepSeek, Qwen, GLM, and Ollama are supported.

## Use cases
- Receiving an automated summary + signal dashboard for watchlist stocks every morning.
- Multi-market tracking: monitoring A-shares, HK, US, JP, KR, and TW symbols in a single watchlist.
- Combining news and sentiment streams with price action to answer "why did it move?".
- Serverless deployment: forking the repo and running it daily via GitHub Actions cron (which is why the fork count is so high).
- Pushing to team chat channels: distributing it as a morning briefing within a team.
- Persistent self-hosted execution and scheduled jobs via Docker.

## Pros
- **Zero-cost automation:** Runs on cron via GitHub Actions; no server required, just an LLM key and a notification webhook.
- **Multi-market coverage:** A-shares/HK/US/JP/KR/TW in one system; this breadth is rare among similar tools in the Chinese ecosystem.
- **Multi-channel output:** WeCom (企业微信), Feishu (飞书), Telegram, Discord, Slack, email—easy to embed into existing workflows.
- **Provider flexibility:** Any OpenAI-compatible endpoint, Claude, Gemini, DeepSeek, Qwen, GLM, or local Ollama; you choose the cost profile.
- **Active and maintained:** Regular releases throughout 2026 (v3.32.0 → v3.33.0), CI, Docker Hub image, and arXiv:2608.26990 paper.
- **Documented setup:** Docker, Actions, and local paths are covered separately; Simplified Chinese/English/Traditional Chinese READMEs.
- MIT license and a substantial codebase with 655 Python files.

## Cons
- **Heavily Chinese documentation:** The main README and troubleshooting notes are in Chinese; English docs are secondary. Debugging is harder if you don't read Chinese.
- **Fragile, China-centric data sources:** Open issues report the Reddit sentiment API returning 404s and the entire analysis hanging in an infinite reconnect loop when Futu OpenD is not running. US/European data providers are secondary.
- **LLM cost and quality are on you:** The repo is free, but model calls run daily across dozens of stocks; keys, quotas, and model choice are your responsibility. A weak model = a polished but hollow dashboard.
- **A "decision dashboard" is not investment advice:** LLM output is prone to hallucination; news/sentiment summaries should not be treated as a basis for decisions without source verification.
- **Misleading metrics:** 55.8K forks reflect "fork to run Actions" behavior rather than real contributions; shouldn't be read as a pure popularity signal.
- **Repo size ~120 MB** and 655 Python files: heavy for quick inspection, and requires resources to run on your own server.
- **Security:** LLM/API keys and webhook URLs live in GitHub Actions secrets; secret hygiene requires care on forked repos.
- Regulation: Output from a tool operating on China/A-share data may be subject to investment advisory regulations in your jurisdiction.

## Repo health
- **Live (2026-12-03):** Stars: **75,791** · Forks: **59,372** · Open issues/PRs: **50** · Last push: 2026-12-02 · Latest release: **v3.35.0** (2026-11-16)
- Last commit: **October 31, 2026** (`db0570e`) · Stars: **67,403** · Forks: 55,818 · Open issues: **49** · Latest release: **v3.33.0 (October 15, 2026)**
- Created: January 10, 2026 · 655 `.py` · CI + Docker image · arXiv:2608.26990
- Assessment: **active** — regular releases, CI, active issue traffic; maintained by one or a few people

## Best practices
- **Scenario:** First trial → **How to use:** Run locally with Docker first, test with a single stock and a single channel (Telegram); switch to GitHub Actions only after you are happy with the output.
- **Scenario:** Controlling costs → **How to use:** Start with a cheap/local model (Ollama or an inexpensive OpenAI-compatible endpoint), limit the watchlist to 5–10 stocks, and monitor daily call counts and token usage.
- **Scenario:** Data reliability → **How to use:** Disable external sources like Futu/Reddit and run with basic price + news only; check timeout/fallback settings for the infinite reconnect bug reported in issues.
- **Scenario:** Using output for decision support → **How to use:** Read the dashboard as a "watchlist of interest"; verify every claim against primary sources (company filings, exchange announcements) and do not wire up automated orders.
- **Scenario:** Team usage → **How to use:** Store secrets in GitHub Secrets, disable Actions on forks, and route webhook URLs to a dedicated channel.

## Alternatives
- **OpenBB (ODP)** — data integration layer; if you want to code your own analysis, with no prebuilt LLM dashboard.
- **Vibe-Trading / TradingAgents** — deep research and backtesting with LLM agents; one-off analysis rather than daily automated pushes.
- **tick-stock-panel** — self-hosted strategy/backtest/monitoring workbench for A-shares; systematic trading rather than analysis.
- **freqtrade** — real execution and backtesting on the crypto side; no stock coverage.
- **Your own cron + yfinance + LLM script** — fewer layers and more control if you only care about a single market.

## Verdict summary
- ✅ **Use:** You follow Chinese/Asian markets and want an automated, multi-channel summary every morning, and you value serverless setup (Actions) and LLM provider flexibility.
- ❌ **Skip:** You don't want to deal with Chinese documentation and Chinese data sources; you plan to make investment decisions without verifying LLM output; or you expect automated order execution (this repo only analyzes and pushes alerts).
