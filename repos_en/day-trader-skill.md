# day-trader-skill — 11-part day-trading toolkit for Claude (scanner, entry timer, risk gate, "time machine")

**Repo:** https://github.com/Jakeschincariol/day-trader-skill · **Language:** Python · **License:** MIT

## What does it do?
Splits the workflow around a day trade into 11 separate Claude skills: chart scanner, news tracker, entry timer, exit planner, probability simulator, risk check, position sizing, order ticket, price alert, earnings analysis, and congressional trade tracking. The tools are pure standard-library Python; they read free data from Yahoo Finance, Nasdaq Trader symbol lists, SEC EDGAR, and US House of Representatives disclosures. No API keys are required, it defaults to paper trading mode, and not a single order is sent without your approval.

## Use cases
- Morning scan: finding opening range breakouts, flags, and oversold reversal setups across ~5,900 US stocks.
- Pre-trade "is there really an edge?" check: seeing the historical odds of the same setup with Time Machine.
- Practicing position sizing and risk discipline: account size + max loss per trade → share count.
- Building a paper-trading habit; testing the end-to-end flow without connecting a broker.
- Aggregating earnings and news flow in one place (SEC EDGAR 8-K/10-Q, Yahoo headlines).
- Tracking congressional trade disclosures (STOCK Act PTR).
- Studying a "single-responsibility" skill architecture in Claude Code.

## Pros
- **Zero friction:** No `pip install`, no API keys, no sign-up—clone and run.
- **Serious safety posture:** Only `trader-broker` can turn into an order; first `trader-risk` must return PASS, then you must type "yes". Paper mode is the default, and keys stay out of chat.
- **The Time Machine idea is valuable:** Shows 10,000 simulated pre-trade sessions + how many times the same rule actually triggered over the past 59 sessions. In its own example, the README candidly calls the result a "coin flip"—a strong signal of honesty.
- **Reproducible tests:** Offline unittest suite with fixtures sliced from real data; numbers in the README can be reproduced.
- **Clean separation:** Each skill does one job and flows into the next via the `trader/` folder (scanner → news → entry → exit → timemachine → budget → risk → broker).
- **Honest fine print:** Not investment advice, stops aren't guaranteed, data is unofficial, most day traders lose money, PDT rule notice—few repos write this out.
- MIT licensed, with public and free data sources.

## Cons
- **No evidence of maintenance:** The repo launched on October 20, 2026 with a **single commit**—no pushes and no releases since. 0 replies across 42 open issues; 5 issues closed.
- **Noisy issue tracker:** Most open titles are empty noise like "test", "Trading", "Tred", "Nifty"; meanwhile at least 3 real bugs (risk check returning PASS for an entry past the stop, derived quarterly EPS not being flagged, Windows setup) sit unanswered.
- **US equities only:** ~5,900 symbols, 1–5 minute bars. No crypto, forex, non-US markets, or options (explicitly excluded).
- **Unofficial data:** Yahoo's chart endpoint can lag, break, or hit rate limits; the scanner reads bars, not ticks.
- **Time Machine is a simulation:** Generated from the last 60 days of its own bars; does not model regime shifts like earnings, trading halts, or news shocks. A sanity check, not true "probability".
- **Broker path requires extra setup:** Needs a connector such as an Alpaca MCP server; going live is a separate risk decision.
- **Single-maintainer project (bus factor 1)** with 4,360 stars in two weeks—attention is hype-driven; long-term sustainability is unclear.
- **Claude-coupled format:** The Python tools work in other agents, but the workflow relies on `SKILL.md` instructions; in another CLI you have to drive the steps manually.

## Repo health
- **Live (2026-12-03):** Stars: **10,741** · Forks: **2,586** · Open issues/PRs: **81** · Last push: 2026-10-20 · Latest release: none
- Last commit: **2026-10-20** (single commit, `3d0f4ef`) · Stars: **4,360** · Forks: 1,038 · Open issues: **42** · Latest release: **none** · Files: 85 (~1 MB, 24 `.py`)
- Assessment: **stagnant** — one-off release; mature content, but no maintenance or bug responses

## Best practices
- **Scenario:** Initial setup → **How to use:** Clone, run `python3 -m unittest discover -s tests -v`, then reproduce the README's TSLA example (October 19, 2026, seed 19) on your machine. If the numbers match, you can trust the tools.
- **Scenario:** "Does this setup actually make money?" → **How to use:** Run Time Machine with your own rule; if the target/stop ratio is close to a coin flip, skip the trade. This is the package's most valuable output.
- **Scenario:** Building discipline before going live → **How to use:** Leave `"paper": true` and `"pdt_guard": true`, set the broker tool to "Needs approval" in Claude, and write risk limits into `config.json`; log paper results for a week.
- **Scenario:** Using the SEC tools → **How to use:** Set `"sec_user_agent": "First Last email"` inside `trader/config.json` (or `SEC_USER_AGENT`); EDGAR rejects unidentified requests.
- **Scenario:** Research only, no orders → **How to use:** Install only `trader-scanner`, `trader-news`, `trader-timemachine`, and `trader-analyst`; never connect `trader-broker`.
- **Scenario:** Windows → **How to use:** Expect path/encoding bugs (#46 is open); running under WSL has less friction.

## Alternatives
- **trader-skill (same author)** — if you want 13F copying, screening, tax lots, and rebalancing; investment research rather than day trading.
- **TradingAgents (TauricResearch)** — if you want full reasoned analysis from LLM agents; high token cost, unsuitable for intraday speed.
- **freqtrade** — if you want a real bot, backtesting, and live execution on the crypto side.
- **backtrader / vectorbt** — if you want to code your own strategy and run serious backtests; no prebuilt skill flow.
- **Alpaca API + your own script** — fewer layers if you only need order execution and position tracking.
- **TradingView + Pine** — if visual charting, fast prototyping, and alerts are enough.
- **yfinance + pandas** — the leanest data pull; discipline and checklists are up to you.

## Verdict summary
- ✅ **Use:** You use Claude Code and want to learn day-trading discipline (scan → entry → exit → sizing → risk), practice paper trading, or bring the "pre-trade probability check" idea into your own tools.
- ❌ **Skip:** You expect an automated money-making bot, signal service, non-US/crypto coverage, a guaranteed edge, or active maintenance and updates. It is a single-commit release with unanswered bug reports.
