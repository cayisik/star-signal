# opentick — Charting and paper trading terminal

**Repo:** https://github.com/RitOnchain/opentick · **Language:** HTML · **License:** MIT

## What does it do?
OpenTick is a small terminal for practicing chart reading and paper trading. It offers candlestick charts, eight indicators, drawing tools, price alerts, bar replay and a $100,000 virtual account. The browser demo takes BTC, ETH, SOL and XRP data from Binance. The local version generates artificial prices by default.

## Use cases
- Learn order types without real money.
- Replay past candles one by one to practice decisions.
- Try stop loss and take profit orders.
- Study sample code for adding your own data provider.
- Explore a server written in the Rattle language.

## Pros
- **A demo with no account:** no API key or installation is needed.
- **The data source is visible:** a badge separates real Binance data, simulated data and the local server.
- **Small:** the interface is about 130 KB and memory for four markets is reported at about 8 MB.
- **A safe local default:** run directly, it is open only to your own computer.
- **MIT licensed.**

## Cons
- **It sends no real orders** and has only four crypto pairs.
- **Live data is not ready locally:** you must write a separate adapter for Binance.
- **A very heavy build:** preparing Rattle takes 4-6 hours and 32 GB of RAM, on x86-64 Linux only.
- **An open bug in money math:** large price-quantity products can be cut silently ([#26](https://github.com/RitOnchain/opentick/issues/26)), and a margin check is missing for some orders (#25).
- **Docker needs care:** by default it is open to the network, asks for no token and runs as root ([#24](https://github.com/RitOnchain/opentick/issues/24)).
- **The speed claim is not independent:** 10x faster than Rust comes from the author's one machine.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,814** · Forks: **243** · Open issues/PRs: **8** · Last commit: [2026-12-20](https://github.com/RitOnchain/opentick/commit/5ca2a77fc4cc3e97cfd19509753653a6c237b265) · Latest release: none · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/RitOnchain/opentick)
- Assessment (2026-12-30): **quiet** — opened on December 19, 2026 and last changed the next day. PRs fixing the bugs are waiting. The documentation and reports were reviewed; the local version was not built.

## Best practices
- **Scenario:** Practice → **How to use:** Use the web demo and check the data badge at the top right before trading.
- **Scenario:** Replay → **How to use:** Remember that orders continue at current prices while the chart is in the past; do not treat it as a backtest.
- **Scenario:** Local network → **How to use:** Publish Docker only on `127.0.0.1` and set `OPENTICK_TOKEN`.
- **Scenario:** Code study → **How to use:** Look first at the money and margin fixes in PR #27 and add edge-value tests.

## Alternatives
- **TradingView** — If you want many markets and an established chart environment.
- **Lightweight Charts** — If you will only put a chart on your own web page.
- **Backtrader** — If you will really test a strategy on past data.

## Verdict summary
- ✅ **Use:** If you want to learn crypto charts and order types for free with virtual money.
- ❌ **Skip:** If you need real trading, a reliable backtest, or easy local live data.
