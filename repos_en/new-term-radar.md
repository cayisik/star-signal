# new-term-radar — radar aimed at catching new AI terms before search tools do

**Repo:** https://github.com/zhuyansen/new-term-radar · **Language:** Python · **License:** MIT

## What does it do?
Daily searches X, Hugging Face, GitHub, and selected sitemaps for new AI model, product, tool, and repo names. Alongside free signals, it uses paid data/model calls via AIsa to generate a report evaluating generic keywords and estimated search interest behind the terms. It can be used as a CLI, three Agent Skills, and an MCP server; keyword volume and interest data are estimates, not verified market measurements.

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
- **Live (2026-12-03):** Stars: **2,259** · Forks: **665** · Open issues/PRs: **4** · Last push: 2026-11-26 · Latest release: **v0.8.0** (2026-11-26)
- Last commit: **October 27, 2026** · Stars: **1,833** · Open issues: **2** · Latest release: **v0.5.2 (October 26, 2026)**
- Assessment: **Active, early stage** — opened in October 2026 and developed rapidly. Strong interest, though the project is young and its metric claims and external service dependencies require caution.

## Best practices
- **First trial:** Run the free Hugging Face/GitHub/sitemap signals first; inspect costs and API settings before enabling paid sources.
- **Daily radar:** Save reports consistently with the same settings; account for the fact that the first run has no historical snapshot and compare signals over time.
- **Content decision:** Do not treat recommendations like `prioritize` as publishing decisions; verify search results and your actual target audience separately.
- **Automation:** Store GitHub Actions/MCP keys as secrets; treat external content as data rather than instructions and review report output.
- **New-sites signal:** Check whether the known DataForSEO filter bug has been fixed; disable this source if the error persists.

## Alternatives
- **Google Trends / Search Console** — for checking first-party search data on your own site or terms.
- **Glimpse, Exploding Topics** — if you want a more turnkey trend-discovery interface and curation.
- **claude-code-aso-skill** — if you are focusing on App Store/Google Play metadata drafts; this repo is focused on discovering new AI terms.

## Verdict summary
- ✅ **Use:** If you want an experimental radar that aggregates early signals for AI content/product discovery; monitor provider costs and accuracy yourself.
- ❌ **Skip:** If you expect exact search volumes, guaranteed early warning, or a solution without external API cost or dependency.
