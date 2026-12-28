# opentick — Charting and paper trading terminal

**Repo:** https://github.com/RitOnchain/opentick · **Language:** HTML · **License:** MIT

## What does it do?
The browser demo tracks four USDT pairs on Binance and can fall back to simulated data. The native Rattle application generates prices by default.

## Use cases
- Replay bars
- Inspect the order book
- Try price alerts
- Track a paper portfolio

## Pros
- No account needed
- Eight timeframes
- Drawing tools on charts
- Reproducible native simulations

## Cons
- All trades are simulated
- Native live data needs an adapter
- Native target is x86-64 Linux
- Web demo uses a separate JavaScript implementation

## Repo health
- **Data as of 2026-12-28:** Stars: **1,763** · Forks: **239** · Open issues/PRs: **7** · Last commit: [2026-12-20](https://github.com/RitOnchain/opentick/commit/5ca2a77fc4cc3e97cfd19509753653a6c237b265) · Latest release: none · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/RitOnchain/opentick)
- Assessment (2026-12-28): Recently updated, no published release.

## Best practices
- **Scenario:** Classroom → **How to use:** Show the data source badge first.
- **Scenario:** Replay → **How to use:** Select the same bar range.
- **Scenario:** Bug report → **How to use:** Specify web or native engine.

## Alternatives
- TradingView — wider market coverage
- Lightweight Charts — embedding charts in your page

## Verdict summary
- ✅ **Use:** You want offline chart practice.
- ❌ **Skip:** You need native live feeds out of the box or real order routing.
