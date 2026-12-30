# quant-trading-math — A Python guide to quantitative trading mathematics

**Repo:** https://github.com/51bodila/quant-trading-math · **Language:** Python · **License:** MIT

## What does it do?
This repo teaches the core math of quantitative trading in 10 levels and 50 formulas. Each formula has a plain meaning, a worked example, an interview question and a tested Python function. The `qtmath-check` command reads your daily returns and questions whether the result could be luck. An MCP server lets an AI agent calculate with these functions instead of in its head.

## Use cases
- Prepare for a quant interview.
- See how statistically weak a backtest is.
- Calculate option prices, Kelly size and value at risk.
- Give Claude, Codex or Cursor verified financial calculations.
- Teach the illusion created by trying many strategies.

## Pros
- **Learning and code together:** read the formula and run the same function right away.
- **Broad tests:** the README counts 152 functions and 226 tests.
- **Light:** it needs only numpy and scipy, with no API key.
- **It accounts for luck:** `--trials 50` corrects for picking the best attempt.
- **MIT licensed.**

## Cons
- **The checker can be fooled:** giving the same rows twice moves the verdict from "promising" to "real"; the fix waits in [PR #10](https://github.com/51bodila/quant-trading-math/pull/10).
- **Tail risk can be understated:** the same PR shows expected shortfall wrongly coming out as 0% for 99 flat days and one 10% loss.
- **The image and code disagree:** the half-life formula on the sheet is outdated ([#4](https://github.com/51bodila/quant-trading-math/issues/4)).
- **It cannot see data errors:** look-ahead bias, forgotten fees and market changes are out of reach.
- **Slow maintenance:** main has not changed since December 10 and fixes sit as PRs.
- **Not a trading system:** it fetches no data and sends no orders.

## Repo health
- **Data as of 2026-12-30:** Stars: **4,212** · Forks: **909** · Open issues/PRs: **9** · Last commit: [2026-12-10](https://github.com/51bodila/quant-trading-math/commit/19e52378e8ac499bd833d51c35bb6efbadf4315c) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/51bodila/quant-trading-math)
- Assessment (2026-12-30): **gone quiet** — opened on December 9, 2026 and last changed the next day. It has many stars, but known calculation errors are open. The current MCP file passed a syntax check; we did not run the tests.

## Best practices
- **Scenario:** Teaching → **How to use:** Run the same returns with `--trials 1` and `--trials 50` and discuss the change in verdict.
- **Scenario:** Strategy check → **How to use:** Remove duplicate rows, count every variation you tried and confirm the result with a second library.
- **Scenario:** Tail risk → **How to use:** Until PR #10 is merged, calculate historical expected shortfall by hand on a small example.
- **Scenario:** Agent use → **How to use:** Have the answer show the function called over MCP and its units, so rates and percentages are not mixed up.

## Alternatives
- **QuantStats** — If you want ready performance reports and charts.
- **Backtrader** — If you want to simulate a strategy on past data.
- **freqtrade** — If you are looking for a working bot platform for crypto.

## Verdict summary
- ✅ **Use:** If you want to learn risk and strategy math through code and are willing to question its results.
- ❌ **Skip:** If you would base a real-money decision on one command or want a ready trading bot.
