# dsh-meow-cachebilling — billing plugin that displays cache and token costs for every API call across three tiers

**Repo:** https://github.com/Phant0Meow/dsh-meow-cachebilling · **Language:** JavaScript · **License:** MIT

## What does it do?
Reads the `usage` field (`input`, `cacheRead`, `cacheWrite`, `output`) from each API response and calculates how many yuan that step cost based on the DeepSeek pricing table. Displays the result in a small table beneath the context ring next to the input box: single API call, current turn, and session total, alongside cache hit, cache-miss input, and output line items. The goal is to make silently growing cache costs visible in long sessions so you can decide when to open a new window.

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
- **Live (2026-12-03):** Stars: **49** · Forks: **0** · Open issues/PRs: **1** · Last push: 2026-11-29 · Latest release: none
- Last commit: **October 7, 2026** · Stars: **50** · Open issues: **1** · Latest release: **none** (no release published; `package.json` 0.8.0)
- Assessment: **maintained** — last commit was a month ago; because it depends on a pricing table, stagnation directly turns into accuracy risk.

## Best practices
- **Installation:** `dsh plugin --profile web add github:Phant0Meow/dsh-meow-cachebilling` → if pnpm warns about `allowBuilds`, add the key to the profile's `pnpm-workspace.yaml` and retry → `dsh web`.
- **Initial setup:** Set `timezone` in `rates.yml` to the provider's IANA name (`Asia/Shanghai`, `Europe/Istanbul`); an invalid format produces no warning, so run a turn after saving and verify the amount changes.
- **Decision rule:** Compare the "读代码" (re-reading code) amount with the "缓存" amount; if the cache line item exceeds the new-window cost, switch windows.
- **If using a relay:** Fill in the `provider` field in `rates.yml`; leaving it empty collapses all routes for that model to the same price.

## Alternatives
- The provider's own console and invoice — the only source of truth when exact amounts matter; lacks per-turn breakdowns.
- Other billing plugins under the `dsh-plugin` tag — per the README, they do not break out the cache line item separately.
- Cost tracking in a proxy such as LiteLLM — better suited when routing multiple providers through a single gateway.

## Verdict summary
- ✅ **Use if:** You want to see cache costs to decide "when to close the window" and can commit to keeping the price table updated.
- ✅ **Use if:** You work with a third-party relay and a rough order-of-magnitude estimate is enough.
- ❌ **Skip if:** Invoice/accounting accuracy is required; every number here is a local estimate.
- ❌ **Skip if:** A non-Chinese UI is mandatory.
