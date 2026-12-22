# awesome-dsh-plugin — Community plugin directory and marketplace index for DeepSeek Harness (dsh)

**Repo:** https://github.com/awesome-dsh-plugin/awesome-dsh-plugin · **Language:** JavaScript · **License:** CC0-1.0

## What does it do?
A curated directory of community-built plugins for DeepSeek Harness (`dsh`). It lists 16,705 plugins across 23 categories (UI, memory, tools, security, themes, session management, plugin marketplaces, etc.) with descriptions in English and Chinese. Every plugin must be a package declaring a `dsh.bundle` manifest and installable via `dsh plugin add`; the repo also doubles as a machine-readable plugin marketplace index served via jsDelivr. Plugin metadata is stored as one YAML file per plugin under `data/plugins/`, from which the README and website are generated.

## Use cases
- Searching for plugins inside `dsh`: dsh 0.2.1+ → **Plugins → Discover → Index sources** → `https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json`
- Browsing listed plugins in the `dsh-market` marketplace UI (search in Settings, one-click install/update)
- Category-based discovery: UI enhancements, memory, voice, browser, Git/code review, remote mobile access, security/permissions, etc.
- Adding your own plugin to the directory by opening a PR with a `data/plugins/<owner>__<repo>.yml` file
- Data source for site/tool builders: README, `count.json`, marketplace index, and star/download stats
- Comparing alternatives and categories before installing a plugin

## Pros
- Massive scope: 16,705 entries, 23 categories, English + Chinese descriptions—one of the largest indexes in the DSH ecosystem
- Installability checks: CI validates manifest, filename, URL, category, and description format; before merging, maintainers read the target repo to verify description accuracy and categorization
- Actively maintained: latest commit today (December 21, 2026), averaging ~100 data-update commits per day; dead or broken repos are pruned
- Bilingual, low-conflict contribution flow: one YAML file per plugin, with READMEs auto-generated
- Machine-readable index: fast marketplace index over jsDelivr, website (`awesome-dsh-plugin.com`), plus star and download stats
- Public-domain license (CC0-1.0) and clear disclaimer: explicitly states the list is not a security audit and installation is at the user's own risk

## Cons
- No security guarantee: installing a plugin runs third-party code with the user's permissions; tool approvals do not sandbox plugin code. Some listed entries even note risks like "no DSH access control on HTTP routes" in their own descriptions
- Huge README: ~6.1 MB and 16,705 lines; impossible to scan visually on GitHub—requires the website or marketplace plugin
- Swollen review queue: out of 1,020 open items, 997 are PRs and only 23 are issues, straining merge speed and review depth. Maintainers acknowledge a PR modifying unrelated entries slipped through twice (#1348)
- Young, fast-shifting ecosystem: created on August 13, 2026, while DSH is still in preview; categories and plugin APIs change frequently
- No versioned releases: no GitHub Releases are published; distribution runs continuously off `main` without immutable snapshots for reproducible pinning
- No quality ranking: being listed does not mean a plugin is trustworthy or good; no official affiliation with DeepSeek

## Repo health
- **Live (2026-12-22):** Stars: **26,974** · Forks: **12,206** · Open issues/PRs: **953** · Last commit: **2026-12-21** · Latest release: **none** · Last push: 2026-12-21 · Archived: no
- Assessment: **active** — last commit and last push yesterday (2026-12-21); opened on 13 August 2026, the repo reached 26.9k stars in ~4 months and daily data/README updates continue.

## Best practices
- **Fast search:** Instead of browsing the README, add the jsDelivr index to Discover inside `dsh` or install the marketplace UI via `dsh plugin --profile web add dshmarket`.
- **Pre-install risk check:** Read unfamiliar plugins in their source repo, inspect the `dsh.bundle` manifest and network/fs access, and run initial tests in a separate profile or container without keys.
- **Version pinning:** Install with `dsh plugin add <paket>@1.2.3`; `dsh` skips versions published within the last 24 hours, and pinning ensures reproducible installs. If you hit `ERR_PNPM_IGNORED_BUILDS`, add `allowBuilds` for that package in the profile's `pnpm-workspace.yaml`.
- **When contributing:** Add only `data/plugins/<owner>__<repo>.yml`; never edit the README manually. Run `npm ci && node scripts/generate-readme.mjs` locally to pass CI validation beforehand, and quote descriptions containing `: `.
- **Tool integration:** Don't parse the 6 MB README; consume jsDelivr `index.json`/`count.json` and the structured data under `data/`.

## Alternatives
- **dsh-market** — the unofficial marketplace UI recommended by this list, if you want search in Settings and one-click install/update
- **Other community awesome lists** (e.g., `kejixiaoliang/awesome-dsh-plugins`, `SihanTeng/awesome-deepseek-harness-plugins`) — if you prefer a smaller list with different editorial filtering
- **GitHub `topic:dsh-plugin` search and marketplace sites like dsh.so / dsh.deepseek404.com** — if you want raw discovery and per-site security scanning instead of a curated list
- **Official `deepseek-ai/deepseek-harness` docs** — for DSH's own installation and API reference rather than plugin discovery

## Verdict summary
- ✅ **Use:** You're looking for plugins in DeepSeek Harness, need a broad and up-to-date community catalog, or want to consume a machine-readable plugin index for the DSH ecosystem—provided you're willing to inspect sources before installing and test unfamiliar or risky plugins in isolation.
- ❌ **Skip:** You mistake the directory for a security audit; you plan to run unvetted third-party plugins directly on a machine holding user keys in production; or you need a small, hand-curated list or a versioned/immutable distribution.
