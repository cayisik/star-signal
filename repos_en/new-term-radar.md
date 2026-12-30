# new-term-radar — radar aimed at catching new AI terms before search tools do

**Repo:** https://github.com/zhuyansen/new-term-radar · **Language:** Python · **License:** MIT

## What does it do?
Daily searches X, Hugging Face, GitHub, and selected sitemaps for new AI model, product, tool, and repo names. Alongside free signals, it uses paid data/model calls via AIsa to generate a report evaluating generic keywords and estimated search interest behind the terms. It can be used as a CLI, three Agent Skills, and an MCP server; keyword volume and interest data are estimates, not verified market measurements.

**Setup.** See [requirements.txt](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/requirements.txt) for the declared environment. Version constraint — `Python >=3.10`. The dependency list includes `markdown`.

**Repository layout.** Of 77 files in the [inspected Git tree](https://github.com/zhuyansen/new-term-radar/tree/370ef41d97e49361c36765960f7b4bc3e4a8b902), 11 sit at the root. Leading directories by file count include `radar/` (43), `docs/` (9) and `tests/` (4). The most frequent extensions under `radar/` account for 42 `.py` and 1 `.json` files. 3 source files match test naming patterns, including [tests/conftest.py](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/tests/conftest.py) and [tests/test_radar.py](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/tests/test_radar.py). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/test.yml](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/.github/workflows/test.yml) and [.github/workflows/radar.yml](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/.github/workflows/radar.yml) for triggers and runner environments.

## Use cases
- Monitoring emerging terms for teams publishing content about AI products
- Tracking fast-growing GitHub repositories and Hugging Face models
- Collecting daily signals from X accounts and selected sitemaps
- Researching generic search terms behind new product names
- Connecting the report to Claude Code, Codex, or an MCP-enabled agent

## Pros
- Combines multiple sources into a single daily report
- Free signals (Hugging Face, GitHub, sitemaps) can work even without an AIsa key
- Provides JSON output alongside the report and a persistent local state/snapshot structure
- Offers CLI, Agent Skills, MCP, and GitHub Actions options
- MIT-licensed; very recent commits and releases

## Cons
- X, search trends, judging, and some research steps rely on an AIsa key and usage-based fees; optional GoAnyAPI also means additional cost and a separate provider. The AIsa link in the README is disclosed as a referral link
- The README shares limited observations from the first eight names and notes that 14-day hit-rate validation has only just begun; predictive power of the signals is unproven
- For the new-sites signal, the README documents a known bug with the AIsa/DataForSEO filter; this signal may error in the report
- Source lists and settings for AI terms are tailored to a specific niche; other domains may require customizing `config.json`
- Full-report cost and runtime need monitoring; paid keyword research can take minutes
- The pipeline sends external content to models; review what data goes to which provider and check key permissions

## Repo health
- **Data as of 2026-12-22:** Stars: **2,302** · Forks: **674** · Open issues/PRs: **5** · Last commit: **2026-12-14** · Latest release: **v0.8.0** (2026-11-26) · Last push: 2026-12-14 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-14, latest release 2026-11-26 (v0.8.0); regular development pace continues, reaching 2,302 stars.

**Development history.** The [30 commits examined on the default branch](https://github.com/zhuyansen/new-term-radar/commits/370ef41d97e49361c36765960f7b4bc3e4a8b902/) span 13 distinct dates from 2026-10-24 through 2026-12-14. Of these, 4 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-14 · 370ef41](https://github.com/zhuyansen/new-term-radar/commit/370ef41d97e49361c36765960f7b4bc3e4a8b902) — 9 additions and 7 deletions across 2 files. Files touched — `radar/glasser.py` and `tests/test_glasser.py`.

- [2026-12-14 · 01ef11a](https://github.com/zhuyansen/new-term-radar/commit/01ef11a2c2c2fd1e0eb590f35ab3b87a5a24bd5e) — 99 additions and 0 deletions across 2 files. Files touched — `radar/glasser.py` and `tests/test_glasser.py`.

- [2026-11-26 · 0352e33](https://github.com/zhuyansen/new-term-radar/commit/0352e33ea97a09d7f985ea7ac3fea3a70a5cd12d) — 116 additions and 61 deletions across 11 files. The largest line changes were in `tests/test_glasser.py` and `radar/glasser.py`.

## Best practices
- **First trial:** Run the free Hugging Face/GitHub/sitemap signals first; inspect costs and API settings before enabling paid sources.
- **Daily radar:** Save reports consistently with the same settings; account for the fact that the first run has no historical snapshot and compare signals over time.
- **Content decision:** Do not treat recommendations like `prioritize` as publishing decisions; verify search results and your actual target audience separately.
- **Automation:** Store GitHub Actions/MCP keys as secrets; treat external content as data rather than instructions and review report output.
- **New-sites signal:** Check whether the known DataForSEO filter bug has been fixed; disable this source if the error persists.

**Worked example.** Separate syndicated launch coverage from independent demand. A missing source is not a zero-search day. Check whether buying or installation questions persist in week two before commissioning further research.

Related source — [config.example.json](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/config.example.json).

## Alternatives
- **Google Trends / Search Console** — for checking first-party search data on your own site or terms.
- **Glimpse, Exploding Topics** — if you want a more turnkey trend-discovery interface and curation.
- **claude-code-aso-skill** — if you are focusing on App Store/Google Play metadata drafts; this repo is focused on discovering new AI terms.

## Verdict summary
- ✅ **Use:** If you want an experimental radar that aggregates early signals for AI content/product discovery; monitor provider costs and accuracy yourself.
- ❌ **Skip:** If you expect exact search volumes, guaranteed early warning, or a solution without external API cost or dependency.
