# paywall-expert — a Claude Code skill that makes paywall and pricing decisions for subscription apps — ship, hold, or roll back — and shows the money behind them

**Repo:** https://github.com/adaptyteam/paywall-expert · **Language:** Python · **License:** MIT

## What does it do?
Paywall Expert is a skill (a reusable instruction pack) that runs inside Claude Code (and agents such as Codex or Cursor): it judges your subscription app's paywall screen and price tests by net revenue per user rather than conversion, and returns a "ship, hold, or roll back" verdict. The math behind the verdict is not left to the model; the bundled Python calculator (`pw.py`) computes break-even, required sample size and significance, and returns a HOLD (wait) even when a small sample looks good. Benchmarks come from Adapty's "State of Paywalls 2026" report and cover the App Store only; the project is independent and not endorsed by Adapty.

## Use cases
- Price-test verdicts: `/paywall-expert test` — give old/new price, user and buyer counts, and get a ship/hold/rollback call plus the user count still needed, on net revenue
- Price-rise tolerance: `/paywall-expert price` — how many buyers a price rise can lose before it stops paying
- Paywall audit: `/paywall-expert audit` — a score for your paywall screenshot, its problems, and replacement copy
- Building a new paywall: `/paywall-expert build` — offer, copy and layout suggestions
- Market comparison and weakest step: `/paywall-expert compare` benchmarks your conversion or price, `/paywall-expert next` names your funnel's weakest step
- App Review rejection risks: `/paywall-expert apple` — checked against rules verified on 23 December 2026

## Pros
- The right yardstick: net revenue per user after the 15% store fee, not conversion — so a price whose conversion fell while revenue rose is neither dropped early nor shipped early, as in the README example
- Math in code, not in the model's head: break-even, sample size and significance come from `pw.py`, with an explicit HOLD discipline on small samples
- Evidence is graded: advice backed by A/B tests is kept apart from merely common practice, and past decisions are kept with `/paywall-expert log` so the same idea is not tested twice
- Your rules override: one-line rules in `~/.paywall-expert/rules.md` (e.g. "Never go below $4.99 in the US") beat the general advice, and your rules and log survive updates untouched
- Lightweight setup: the calculator needs Python 3.8+ and no packages; install as a Claude Code plugin or a plain skill (`npx skills add adaptyteam/paywall-expert`)
- Answers plain questions too ("My CPI is $0.40 and 8% buy. Can I afford more ads?") and replies in the language you write in

## Cons
- Very new and single-contributor: created 24 December 2026 with its last commit the same day, no release, 1 contributor — upkeep and App Store rule refreshes rest on one person
- App Store data only: benchmarks are by region, not by country, and do not carry over to Google Play paywalls
- Rule staleness risk: App Review rules were checked on 23 December 2026; if Apple changes them the skill goes stale, and the decision stays yours
- Inputs are yours to get right: old/new user and buyer counts must be accurate — wrong inputs produce a wrong HOLD or ship call, with no intuitive correction from the model
- Built for one agent first: designed as a Claude Code plugin; the Codex/Cursor route exists via `npx skills add`, but the primary experience is the Claude Code commands
- Benchmarks rest on Adapty's report: that report's method and freshness sit outside the skill and should not be the sole source for a pricing call

## Repo health
- **Data as of 2026-12-27:** Stars: **1234** · Forks: **77** · Open issues: **3** · Last commit: [2026-12-24](https://github.com/adaptyteam/paywall-expert/commit/403a53cadb6864f423a3c2ad2cb1c5abd11c5bf7) · Latest release: none · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/adaptyteam/paywall-expert)
- Assessment (2026-12-27): **active** — opened 24 December and pushed heavily the same day; no release yet, one contributor and 3 open issues, so maturity is unproven.

## Best practices
- **Scenario:** Tempted to end a price test early → **How to use:** Run `/paywall-expert test` with the old/new user and buyer counts; if it says HOLD, keep both prices running until the stated user count instead of closing on conversion
- **Scenario:** Ad-spend (CPI) decisions → **How to use:** Ask in plain words ("CPI $0.40, 8% buy — can I spend more?") and read the answer with its net-revenue math, never on conversion alone
- **Scenario:** Standing price floors or brand rules → **How to use:** Write each rule as its own `- ` line in `~/.paywall-expert/rules.md`; rules override general advice and survive updates
- **Scenario:** Avoiding a repeat test → **How to use:** Check `/paywall-expert log` before starting a new test; the log lives in the same folder on your machine
- **Scenario:** Dodging an App Review rejection → **How to use:** Run `/paywall-expert apple` before submitting, but re-check the current rules yourself — the skill's check dates from 23 December 2026

## Alternatives
- **Adapty's own SDK/analytics** — if you want paywalls served and experiments run from inside the app; this skill makes the decision math, it is not a serving layer
- **RevenueCat Experiments / paywall tooling** — if you need cross-platform (iOS + Android) experiments and purchase infrastructure in one place; their benchmarks and HOLD discipline are not built in
- **StoreKit / App Store Connect analytics** — if Apple's official numbers alone are enough; you still compute break-even and required sample size yourself
- **Your own spreadsheet** — if the data must never reach an agent; you set up significance and sample-size math by hand

## Verdict summary
- ✅ **Use:** If you run a subscription app and want ship/hold/rollback pricing calls judged on net revenue by a calculator with a HOLD discipline, App Store first.
- ❌ **Skip:** If you are Google Play-led (benchmarks are App Store), need a released, multi-maintainer tool with guaranteed current App Review rules, or cannot supply trustworthy input counts for the math.
