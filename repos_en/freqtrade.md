# freqtrade — Mature open-source bot for backtesting, optimization, and live trading on crypto exchanges

**Repo:** https://github.com/freqtrade/freqtrade · **Language:** Python · **License:** GPL-3.0

## What does it do?
A Python-based crypto trading bot developed since 2017. You can write a strategy class and backtest it against historical data, run hyperparameter optimization (hyperopt), build machine-learning-based adaptive strategies with FreqAI, run in dry-run mode without risking capital, and manage live trading via Telegram or the FreqUI web interface. It supports 13 spot and 7 futures exchanges via ccxt, with state stored in SQLite.

## Use cases
- Crypto strategy development: writing signal logic in the `IStrategy` class and evaluating it with backtesting.
- Parameter optimization: searching entry/exit thresholds, stop-loss, and ROI tables with hyperopt.
- Machine learning: building feature-based strategies with FreqAI where the model adapts to the market.
- Risk-free rehearsal on live data via dry-run; observing real exchange feeds and latency.
- Portfolio automation: whitelists/blacklists, dynamic pairlists, position sizing.
- Remote monitoring: PnL, open trades, and performance reports via Telegram commands and FreqUI.
- Education and research: studying trading infrastructure (order lifecycle, fees, slippage) realistically.

## Pros
- **Maturity:** 9-year history, predictable **monthly releases** (2026.7 → 2026.10), JOSS paper, and academic citation support.
- **Top-tier documentation:** separately maintained setup, exchange notes, leverage, FreqAI, and strategy guides on freqtrade.io.
- **Strong testing culture:** 205 test files, CI, and codecov badge; serious regression protection across 487 Python files.
- **First-class dry-run and backtest:** end-to-end rehearsal without real money; visual inspection of backtest results in FreqUI.
- **Rich toolset:** backtest, hyperopt, FreqAI (adaptive ML), plotting, edge/performance reports, Telegram + WebUI.
- **Broad exchange support:** Binance, Bybit, OKX, Kraken, Gate, Bitget, HTX, Hyperliquid (DEX), and a longer list via ccxt; spot + futures.
- **Easy deployment:** official Docker images (including armv7/Raspberry Pi), multi-platform.
- **Active community:** 100+ contributors, Discord, fast issue responses; most open issues are feature requests rather than bugs.

## Cons
- **Crypto-only:** no equities, forex, commodities, or options. Not suited for multi-asset portfolio management.
- **GPL-3.0:** carries copyleft obligations if you want to embed it in a commercial closed-source product; may require corporate legal approval.
- **No profit guarantee — it is bot infrastructure:** the strategy determines returns. Strategies that look great in backtesting mostly break down live; the README itself warns about this.
- **Learning curve:** `config.json`, strategy class, whitelists, stoploss/ROI, leverage settings — crowded for beginners.
- **FreqAI carries overfitting risk:** ML-optimized models can fit the past perfectly and collapse in the future; walk-forward validation is essential.
- **Releases can be breaking:** 2026.10 dropped Python 3.11 support and changed strategy parameter access to `self.<param>.value`. Older strategies require updates.
- **Exchange and API risks:** rate limits, IP bans, key leaks, exchange policy changes (e.g., Bybit EU / Gate EU splits). API keys must have trade permission only with withdrawals disabled.
- **Backtest assumptions can mislead:** fee, slippage, liquidity, and partial fill models approximate reality rather than matching it; orderbook websocket support is recent.
- **Leverage and futures risk:** liquidation on misconfiguration; risk management rests entirely on the user.
- Regulation/tax: legality of crypto bot usage and capital gains reporting vary by jurisdiction.

## Repo health
- **Live (2026-12-03):** Stars: **57,513** · Forks: **11,853** · Open issues/PRs: **28** · Last push: 2026-12-03 · Latest release: **2026.11** (2026-11-30)
- Last commit: **November 1, 2026** (`fc2fd6c`) · Stars: **56,295** · Forks: 11,643 · Open issues: **30** (mostly feature requests) · Latest release: **2026.10 (October 30, 2026)**
- Created: May 17, 2017 · 487 `.py` files, 205 test files · Default branch: `develop`
- Assessment: **active and mature** — monthly release discipline, strong tests/CI, well-maintained documentation

## Best practices
- **Scenario:** First trial → **How to use:** Start with the Docker image, run `freqtrade trade --dry-run` for days; inspect dry-run behavior and logs before going live.
- **Scenario:** Strategy validation → **How to use:** Run `backtesting` with `--timerange` and realistic `--fee` values; validate with walk-forward and out-of-sample periods rather than trusting a single good period.
- **Scenario:** Hyperopt → **How to use:** Optimize on a training period and validate on a separate test period; avoid excessive parameters, and filter out noisy results with `--min-trades`.
- **Scenario:** FreqAI → **How to use:** Treat the model as a separate experiment; check for feature leakage (look-ahead), monitor live performance in dry-run, and account for automatic retraining costs.
- **Scenario:** Going live → **How to use:** Create exchange API keys with trade permission only (withdrawals disabled), add an IP whitelist, and start with a small fraction of capital; secure the Telegram bot token and web UI with access control.
- **Scenario:** Upgrading → **How to use:** Read release notes (parameter access and Python version changed); test on testnet/dry-run first and back up `user_data`.

## Alternatives
- **NautilusTrader** — high-performance, event-driven, multi-asset execution; if you want to move beyond crypto.
- **Hummingbot** — focused on market making and liquidity mining; order-book strategies unlike freqtrade.
- **Jesse** — crypto-focused backtest and live trading framework with a cleaner API.
- **OctoBot** — lower code overhead for users who prefer a visual interface.
- **backtrader / vectorbt** — libraries rather than bots; if you want to build your own infrastructure.
- **Vibe-Trading / TradingAgents** — research and decision layer with LLM agents; sensible to layer signals on top while leaving execution to freqtrade.
- **Superalgos** — visual strategy design; for those who want to experiment without writing code.

## Verdict summary
- ✅ **Use:** You want to develop a crypto strategy, validate it with backtesting/dry-run, and then go live with small capital; you know Python and GPL-3.0 is not an issue for you.
- ❌ **Skip:** You want non-crypto assets, a closed-source commercial product, a "set and profit" expectation, or a zero-code bot; you mistake backtest results for a guarantee of live performance.
