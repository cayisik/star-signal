# dsh-meow-cachebilling — billing plugin that displays cache and token costs for every API call across three tiers

**Repo:** https://github.com/Phant0Meow/dsh-meow-cachebilling · **Language:** JavaScript · **License:** MIT

## What does it do?
Reads the `usage` field (`input`, `cacheRead`, `cacheWrite`, `output`) from each API response and calculates how many yuan that step cost based on the DeepSeek pricing table. Displays the result in a small table beneath the context ring next to the input box: single API call, current turn, and session total, alongside cache hit, cache-miss input, and output line items. The goal is to make silently growing cache costs visible in long sessions so you can decide when to open a new window.

**Setup.** See [package.json](https://github.com/Phant0Meow/dsh-meow-cachebilling/blob/20cda6217c1e85a98cc36e0f93854375cfbb02c9/package.json) for the declared environment. Package scripts include `build` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 25 files in the [inspected Git tree](https://github.com/Phant0Meow/dsh-meow-cachebilling/tree/20cda6217c1e85a98cc36e0f93854375cfbb02c9), 10 sit at the root. Leading directories by file count include `lib/` (4), `src/` (4) and `tests/` (4). The most frequent extensions under `lib/` account for 2 `.js` and 2 `.map` files. 4 source files match test naming patterns, including [tests/tz-validate.mjs](https://github.com/Phant0Meow/dsh-meow-cachebilling/blob/20cda6217c1e85a98cc36e0f93854375cfbb02c9/tests/tz-validate.mjs) and [tests/settings-mount.mjs](https://github.com/Phant0Meow/dsh-meow-cachebilling/blob/20cda6217c1e85a98cc36e0f93854375cfbb02c9/tests/settings-mount.mjs). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/build.yml](https://github.com/Phant0Meow/dsh-meow-cachebilling/blob/20cda6217c1e85a98cc36e0f93854375cfbb02c9/.github/workflows/build.yml) for triggers and runner environments.

## Use cases
- Answering "how many ¥ did I pay this turn just to carry over previous context"
- Comparing the cost of opening a new window (re-reading code) against the current cache cost
- Tracking price differences during peak/off-peak hours (Beijing 09:00–12:00, 14:00–18:00) and public holidays
- Getting a rough cost estimate on third-party API relays

## Pros
- Calculations rely on actual `usage` fields; token counts are not estimated, just multiplied from provider-returned values.
- Three tiers (step / turn / session) in one table; "why was this turn expensive" is answered at a glance.
- Two-layer pricing table: `rates.yml` at the package root as a pre-fill default, and the "喵缓存账单" tab in settings as the user layer. Changes apply without restarting.
- Peak/off-peak calculation uses event timestamps independent of system timezone; public holidays come from `holiday-cn` data, falling back to day-of-week if unreachable.
- MIT licensed, built on install via `prepare` script; second contributor `better-er` added the three-tier table and invalidation counter.

## Cons
- **No accuracy guarantee.** The README itself states "local estimate, actual bill prevails." If a relay model name is missing from the table, output is silently priced at `deepseek-flash` rates.
- Prices come from a manually entered table dated October 7, 2026. If DeepSeek changes pricing and `rates.yml` is not updated, the plugin keeps calculating with old rates without warning.
- Cache write cost is not reported separately by the official API, so it defaults to cache-miss input pricing; some providers omit this field entirely.
- Chinese-first: UI labels, README, and roadmap are in Chinese; an English `README.en.md` exists, but UI strings are untranslated.
- Makes a network request to `holiday-cn` for holiday data; on air-gapped networks it silently falls back to day-of-week logic and misprices public holidays.
- Despite being version 0.8.0, there are no releases or tags. Config errors are silent: open issue #6 notes that an invalid timezone format is ignored without warning.

## Repo health
- **Data as of 2026-12-22:** Stars: **51** · Forks: **0** · Open issues/PRs: **1** · Last commit: **2026-11-29** · Latest release: **none** · Last push: 2026-11-29 · Archived: no
- Assessment (2026-12-22): **active** — last commit and push 29 November 2026 (2026-11-29); no GitHub release, 1 open issue/PR and an extension tied to a price list.

**Development history.** The [30 commits examined on the default branch](https://github.com/Phant0Meow/dsh-meow-cachebilling/commits/20cda6217c1e85a98cc36e0f93854375cfbb02c9/) span 15 distinct dates from 2026-08-30 through 2026-12-20. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-20 · 20cda62](https://github.com/Phant0Meow/dsh-meow-cachebilling/commit/20cda6217c1e85a98cc36e0f93854375cfbb02c9) — 2 additions and 9 deletions across 2 files. Files touched — `README.md` and `README.en.md`.

## Best practices
- **Installation:** `dsh plugin --profile web add github:Phant0Meow/dsh-meow-cachebilling` → if pnpm warns about `allowBuilds`, add the key to the profile's `pnpm-workspace.yaml` and retry → `dsh web`.
- **Initial setup:** Set `timezone` in `rates.yml` to the provider's IANA name (`Asia/Shanghai`, `Europe/Istanbul`); an invalid format produces no warning, so run a turn after saving and verify the amount changes.
- **Decision rule:** Compare the "读代码" (re-reading code) amount with the "缓存" amount; if the cache line item exceeds the new-window cost, switch windows.
- **If using a relay:** Fill in the `provider` field in `rates.yml`; leaving it empty collapses all routes for that model to the same price.

**Worked example.** Compare cache reads and writes for repeated prompts. Reconcile token totals before rates. Match billing period and model revision before interpreting a small discrepancy.

Related source — [lib/client.js](https://github.com/Phant0Meow/dsh-meow-cachebilling/blob/20cda6217c1e85a98cc36e0f93854375cfbb02c9/lib/client.js).

## Alternatives
- The provider's own console and invoice — the only source of truth when exact amounts matter; lacks per-turn breakdowns.
- Other billing plugins under the `dsh-plugin` tag — per the README, they do not break out the cache line item separately.
- Cost tracking in a proxy such as LiteLLM — better suited when routing multiple providers through a single gateway.

## Verdict summary
- ✅ **Use if:** You want to see cache costs to decide "when to close the window" and can commit to keeping the price table updated.
- ✅ **Use if:** You work with a third-party relay and a rough order-of-magnitude estimate is enough.
- ❌ **Skip if:** Invoice/accounting accuracy is required; every number here is a local estimate.
- ❌ **Skip if:** A non-Chinese UI is mandatory.
