# opentick — Charting and paper trading terminal

**Repo:** https://github.com/RitOnchain/opentick · **Language:** HTML · **License:** MIT

## What does it do?
OpenTick is a small terminal for practicing chart reading and paper trading. It offers candlestick charts, eight indicators, drawing tools, price alerts, bar replay and a $100,000 virtual account. The browser demo takes BTC, ETH, SOL and XRP data from Binance. The local version generates artificial prices by default.

The browser demo and local program are not the same. The demo receives public Binance prices directly in your browser and runs a JavaScript version of the engine. The local binary creates an artificial market without internet. A data badge shows this difference; without reading it, you may mistake practice for a live market trial.

The virtual account has $100,000, 10 times margin and a 0.04% fee when entering and leaving. If equity falls too far, losing positions close from largest to smallest.

## Use cases
- Learn order types without real money.
- Replay past candles one by one to practice decisions.
- Try stop loss and take profit orders.
- Study sample code for adding your own data provider.
- Explore a server written in the Rattle language.
- Learn lines, Fibonacci and risk-reward tools on a chart.
- Test price alerts that return after a pause.
- Show buying and selling amounts in an order book in class.
- Compare two indicator settings over the same past candles.

## Pros
- **A demo with no account:** no API key or installation is needed.
- **The data source is visible:** a badge separates real Binance data, simulated data and the local server.
- **Small:** the interface is about 130 KB and memory for four markets is reported at about 8 MB.
- **A safe local default:** run directly, it is open only to your own computer.
- **MIT licensed.**
- **Drawings keep their place:** tools use price and time, so a line stays at the same level when a chart changes from minutes to days.
- **Orders have useful detail:** practice market, limit, stop, stop-limit and partial close.
- **Alerts run on the server:** each price is checked, and the same alert waits 30 seconds instead of flooding the user.
- **It works on a phone:** panels stack on small screens and charts support touch movement and zoom.
- **The source remains small:** about 3,600 Rattle lines in nine parts help separate data, order and chart paths without reading a full exchange system.

## Cons
- **It sends no real orders** and has only four crypto pairs.
- **Live data is not ready locally:** you must write a separate adapter for Binance.
- **A very heavy build:** preparing Rattle takes 4-6 hours and 32 GB of RAM, on x86-64 Linux only.
- **An open bug in money math:** large price-quantity products can be cut silently ([#26](https://github.com/RitOnchain/opentick/issues/26)), and a margin check is missing for some orders (#25).
- **Docker needs care:** by default it is open to the network, asks for no token and runs as root ([#24](https://github.com/RitOnchain/opentick/issues/24)).
- **The speed claim is not independent:** 10x faster than Rust comes from the author's one machine.
- **Replay does not change past trading:** while the chart returns to an old day, virtual orders and alerts continue at current prices. It is easy to confuse practice with strategy testing.
- **Margin and fees are simplified:** spread, low liquidity, exchange outage and real order delay do not fully appear.
- **The safety claim has limits:** language memory checks do not automatically make wrong money rules or a network-exposed server correct.
- **The software stack is unusual:** finding people and packages for Rattle may be harder than for Rust or TypeScript. Even a small repair needs its build environment.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,814** · Forks: **243** · Open issues/PRs: **8** · Last commit: [2026-12-20](https://github.com/RitOnchain/opentick/commit/5ca2a77fc4cc3e97cfd19509753653a6c237b265) · Latest release: none · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/RitOnchain/opentick)
- Assessment (2026-12-30): **quiet** — opened on December 19, 2026 and last changed the next day. PRs fixing the bugs are waiting. The documentation and reports were reviewed; the local version was not built.

## Best practices
- **Scenario:** Practice → **How to use:** Use the web demo and check the data badge at the top right before trading.
- **Scenario:** Replay → **How to use:** Remember that orders continue at current prices while the chart is in the past; do not treat it as a backtest.
- **Scenario:** Local network → **How to use:** Publish Docker only on `127.0.0.1` and set `OPENTICK_TOKEN`.
- **Scenario:** Code study → **How to use:** Look first at the money and margin fixes in PR #27 and add edge-value tests.
- **Scenario:** Practicing orders → **How to use:** Write four small cases for buy, sell, stop and partial close. Work out expected balance by hand and compare it.
- **Scenario:** Risk lesson → **How to use:** Show how a small price change affects equity with 10 times margin. Do not present a win rate as investment success.
- **Scenario:** Adding data → **How to use:** Test time zone, missing candles and disconnects separately for a new provider. Showing the last price is not enough.
- **Scenario:** Demo diary → **How to use:** Record data source, time zone and market. You can then study why the same choice changes with other data the next day.
- **Scenario:** Backup → **How to use:** Drawings and settings stay only in the browser. Before clearing browser data, save a screenshot of important views and write down the values you used.

## Alternatives
- **TradingView** — If you want many markets and an established chart environment.
- **Lightweight Charts** — If you will only put a chart on your own web page.
- **Backtrader** — If you will really test a strategy on past data.
- **Hyperliquid Testnet** — If you want virtual orders on infrastructure closer to a real exchange.
- **QuantConnect** — If you want code-based backtests with fees and slippage in past data.

## Verdict summary
- ✅ **Use:** If you want to learn crypto charts and order types for free with virtual money.
- ❌ **Skip:** If you need real trading, a reliable backtest, or easy local live data.
