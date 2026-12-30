# claude-code-aso-skill — Claude toolkit for mobile app ASO research and metadata drafting

**Repo:** https://github.com/alirezarezvani/claude-code-aso-skill · **Language:** Python · **License:** MIT (declared in repo; GitHub API license field returns `NOASSERTION`)

## What does it do?
This repo packages an ASO (App Store Optimization for search and listing conversion) research workflow for the iOS App Store and Google Play as Claude Code agents and a Claude skill. Four specialist agents and four slash commands aim to produce keyword/competitor research, store metadata drafts, launch checklists, and optimization tasks. It relies on the free iTunes Search API and does not provide live store ranking telemetry or paid ASO data sources.

**Setup.** See [pyproject.toml](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/pyproject.toml) for the declared environment. Version constraint — `Python >=3.9`.

**Repository layout.** Of 104 files in the [inspected Git tree](https://github.com/alirezarezvani/claude-code-aso-skill/tree/94148561f173a917b45f8fd125e3025fa25cba85), 8 sit at the root. Leading directories by file count include `.github/` (25), `.claude/` (18) and `app-store-optimization/` (16). The most frequent extensions under `.github/` account for 19 `.yml` and 5 `.md` files. 13 source files match test naming patterns, including [tests/__init__.py](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/tests/__init__.py) and [tests/conftest.py](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/tests/conftest.py). This counts files, not test cases or coverage. There are 11 GitHub Actions definitions. See [.github/workflows/claude.yml](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/workflows/claude.yml) and [.github/workflows/labels.yml](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/workflows/labels.yml) for triggers and runner environments.

## Use cases
- Drafting an ASO research plan for a new iOS/Android app
- Generating App Store and Google Play title, description, and keyword drafts
- Inspecting competitor app metadata via the iTunes Search API
- Creating pre-launch checklists and timeline drafts
- Running the multi-step workflow in Claude Code or the standalone skill in the Claude app

## Pros
- Dedicated agents and commands defined for research, metadata, strategy, and coordination
- Includes character-limit checks, task lists, and structured output folders
- v1.1.0 release notes add a Python package, CLI, and 50 offline tests
- Free iTunes Search API integration and sample outputs included
- Declared under the MIT license; customizable locally

## Cons
- No methodology or raw data is provided for the README's "search volume ±20% accuracy" claim; estimates should not be treated as measured guarantees
- The iTunes Search API is limited for competitor and search visibility analysis; it does not provide historical rankings or true keyword volume
- Store policies and character limits change over time; verify copy in current store consoles before publishing
- Focused on Claude Code and the Claude app; adapting to other agents may require extra work
- Although the README says "production-ready," the last code push was May 25, 2026 and the latest release v1.1.0 was May 19, 2026—be cautious regarding maintenance cadence
- Sample outputs and timelines are model-generated and should not be used without validating against country, category, and real store data

## Repo health
- **Data as of 2026-12-22:** Stars: **480** · Forks: **55** · Open issues/PRs: **8** · Last commit: **2026-05-19** · Latest release: **v1.1.0** (2026-05-19) · Last push: 2026-05-25 · Archived: no
- Assessment (2026-12-22): **stagnant** — last commit 2026-05-19, last push 2026-05-25; no new commit or release for about 7 months.

**Development history.** The [30 commits examined on the default branch](https://github.com/alirezarezvani/claude-code-aso-skill/commits/94148561f173a917b45f8fd125e3025fa25cba85/) span 5 distinct dates from 2025-11-07 through 2026-05-19. Of these, 10 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-05-19 · 3c3b03b](https://github.com/alirezarezvani/claude-code-aso-skill/commit/3c3b03bd7af2aa525039015685102cf962c1de3f) — 759 additions and 498 deletions across 15 files. The largest line changes were in `app-store-optimization/lib/scraper.py` and `aso_skill/webfetch_prompts.py`.

- [2026-05-19 · 86adffe](https://github.com/alirezarezvani/claude-code-aso-skill/commit/86adffe6e56b6b298b580b7ce8fb24b16cdd1d22) — 72 additions and 0 deletions across 1 file. Files touched — `CLAUDE.md`.

- [2026-05-19 · 4e3cb48](https://github.com/alirezarezvani/claude-code-aso-skill/commit/4e3cb48cda63c489ce07a0db4ecf11dfbebe71eb) — 7 additions and 6 deletions across 2 files. Files touched — `pyproject.toml` and `.github/workflows/python-quality.yml`.

## Best practices
- **Scenario:** Metadata draft for a new app → **How to use:** take the draft, verify fields against current store character counters, and manually confirm all product claims.
- **Scenario:** Competitor research → **How to use:** record iTunes results as a dated, limited sample; cross-check visibility and volume figures against independent sources.
- **Scenario:** Regional launch → **How to use:** run localized keyword research for each country/language; do not treat literal translation as localization.
- **Scenario:** Claude Code setup → **How to use:** review the agent prompts and Python utilities; inspect outputs via diffs and tests before committing.

**Worked example.** Pair local search terms in two markets with the corresponding in-app feature. Omit unsupported promises and recount title length after translation. Rankings from different languages, dates or countries cannot isolate the effect of one edit.

Related source — [app-store-optimization/HOW_TO_USE.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/app-store-optimization/HOW_TO_USE.md).

**Scope.** We inspected [README.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [.claude/INSTALL.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.claude/INSTALL.md), [.github/CONTRIBUTING.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/CONTRIBUTING.md) and [.github/SECURITY.md](https://github.com/alirezarezvani/claude-code-aso-skill/blob/94148561f173a917b45f8fd125e3025fa25cba85/.github/SECURITY.md).

## Alternatives
- AppTweak or Sensor Tower — when paid, comprehensive ASO and competitive intelligence data is required.
- App Store Connect and Google Play Console — to verify first-party performance data for your own app.
- Manual ASO research + Claude — when you want tighter, step-by-step control.

## Verdict summary
- ✅ **Use if:** You want to generate ASO drafts and task checklists within the Claude ecosystem; verify outputs against live store data.
- ❌ **Skip if:** You expect exact search volume/ranking telemetry or market intelligence on par with paid professional ASO platforms.
