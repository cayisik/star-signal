# trader-skill — 11 Claude skills for investor copycatting, screening, and pre-trade risk calculation using public data

**Repo:** https://github.com/Jakeschincariol/trader-skill · **Language:** Python · **License:** MIT

## What does it do?
An investment research suite for Claude consisting of 11 distinct skills and pure Python tools. It reads a fund's 13F-HR filing from SEC EDGAR and converts its portfolio into replicable weights, tracks stock news and 8-K filings, extracts Congressional trade disclosures (House PTR) from PDFs into structured rows, pulls company financials from SEC XBRL, screens stocks using your own rules, sizes positions based on budget, checks risk limits, and prepares an order ticket only with your explicit approval. No library installation or API keys required; all data comes from public sources.

## Use cases
- Investor copycatting from 13F filings: converting the latest quarterly portfolio of a fund like Berkshire into weights to see what was bought and sold.
- Tracking stock news and 8-K streams relative to your portfolio, flagging material events.
- Monitoring Congressional trade disclosures (STOCK Act PTR) and getting alerted on new filings.
- Financial statement summaries: revenue, net income, diluted EPS, margins, and growth from SEC XBRL.
- Screening and ranking stocks with custom rules.
- Position sizing and risk checks based on budget + cash buffer + single-stock cap.
- Tax tracking: cost-basis lots, realized gains/losses, tax-loss harvesting, and wash-sale windows.
- Portfolio rebalancing and price alerts (with the real NYSE calendar).

## Pros
- **Zero friction:** Python 3.8+, standard library only; no `pip install`, no API keys, no sign-up.
- **Clear separation of concerns:** 11 single-purpose skills chained together through the `trader/` directory (copycat → budget → risk → broker).
- **Strict approval gate:** only `trader-broker` can turn into an order; `trader-risk` must return PASS first, and then you must type "yes" in chat. Paper mode is default; keys live in environment variables.
- **Solid 13F parsing:** CIK resolution, share class mapping, quarter-over-quarter diff (new / increased / decreased / exited), and weight normalization are built in.
- **Offline test suite:** 8 test modules + fixtures trimmed from real data; runs without network access.
- **Honest fine print:** clearly states that 13Fs lag by 45 days, omit shorts/cash/foreign stocks, "copying positions is not copying outcomes," and nothing here is tax advice.
- MIT licensed, installable via plugin marketplace, and individual `SKILL.md` files can be pasted to try without Python.

## Cons
- **Unmaintained:** released in a **single commit** (October 14, 2026) with no updates since and zero releases. Two of the 6 open issues are genuine questions left **unanswered** (one in Russian asking "how does this work").
- **US-centric:** SEC EDGAR, House Clerk, and US-listed equities only; non-US markets, ETF breakdowns, and foreign listings are out of scope.
- **13F structural limits:** filed 45 days after quarter-end and shows only long US positions; shorts, cash, derivatives, and foreign equities are invisible. Treating it as a "current portfolio" is the most common pitfall.
- **Copycatting ≠ returns:** as the README notes, copying a fund's weights does not copy its cost basis, timing, or risk management.
- **Unofficial data sources:** the Yahoo Finance chart endpoint is not an official API; it can change, lag, or rate-limit. News RSS feeds are also brittle.
- **Broker path needs extra setup:** requires Claude Code/Claude + Alpaca MCP + proper permission configuration; docs alone do not guarantee a trouble-free setup.
- **Single-person project (bus factor 1)** with ~1.1K stars in two weeks — interest is hype-driven, sustainability unproven.
- **Risk of confusion with sibling repo:** the same author's `day-trader-skill` package (intraday trading) has a very similar name and structure; it is easy to install the wrong one.
- Tax and risk modules perform arithmetic only; they do not replace personal advice, and bad inputs produce bad outputs.

## Repo health
- **Live (2026-12-03):** Stars: **2,285** · Forks: **482** · Open issues/PRs: **11** · Last push: 2026-10-14 · Latest release: none
- Last commit: **October 14, 2026** (`5189e79`, single commit) · Stars: **1,088** · Forks: 209 · Open issues: **6** · Latest release: **none**
- Created: October 14, 2026 · 94 files, ~613 KB · 24 `.py` files · 8 test modules
- Assessment: **stagnant** — one-off drop; content is mature and tested, but there is no maintenance or issue response

## Best practices
- **Scenario:** Initial setup → **How to use:** Set `sec_user_agent` in `trader/config.json` to your name and email (SEC rejects unidentified requests); run tests with `python3 -m unittest discover -s tests`; then reproduce the Berkshire example from the README locally.
- **Scenario:** Investor copycatting → **How to use:** Pull the 13F with `copycat` first and check the **filing date**; read the output as "what they were thinking that quarter," not "what they hold today." Rescale weights to your own risk limits.
- **Scenario:** Order preparation → **How to use:** Run in paper mode only; test the `budget` → `risk` → `broker` flow end-to-end, manually verify quantity/price/stop fields on the generated ticket, and set the broker tool to "Needs approval" in Claude.
- **Scenario:** Tax module → **How to use:** Use lot and wash-sale window calculations as a pre-check; verify with your accountant before filing and never treat output as tax advice.
- **Scenario:** News/alert automation → **How to use:** Run `trader-news` and `trader-alerts` on a schedule; enforce a rule not to act when data is missing or delayed.

## Alternatives
- **day-trader-skill (same author)** — if you want intraday trading, entry/exit timing, and time-machine replay; this package is for investment research, that one is for day trading.
- **Vibe-Trading (HKUDS)** — a full platform with multi-market data, backtesting, and broker connectors, if you are willing to pay the LLM costs.
- **TradingAgents (TauricResearch)** — multi-agent debate/reasoning workflow for generating research reports.
- **SEC EDGAR + House Clerk directly** — if you want to verify primary-source data without a skill wrapper.
- **OpenBB / Portfolio Visualizer** — data terminal or historical portfolio analysis without order workflows.
- **Microsoft Qlib** — quantitative backtesting and factor research if you want infrastructure rather than Claude skills.

## Verdict summary
- ✅ **Use:** If you want to organize public US market data, track 13F/Congressional flows, and run pre-trade budget and risk checks, and are willing to start in paper mode while verifying outputs.
- ❌ **Skip:** If you expect automated profits, real-time insider info, a complete portfolio view, non-US coverage, or personalized tax/investment advice, or need active bug support on a single-commit release.
