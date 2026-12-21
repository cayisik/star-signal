# claude-code-aso-skill — Claude toolkit for mobile app ASO research and metadata drafting

**Repo:** https://github.com/alirezarezvani/claude-code-aso-skill · **Language:** Python · **License:** MIT (declared in repo; GitHub API license field returns `NOASSERTION`)

## What does it do?
This repo packages an ASO (App Store Optimization for search and listing conversion) research workflow for the iOS App Store and Google Play as Claude Code agents and a Claude skill. Four specialist agents and four slash commands aim to produce keyword/competitor research, store metadata drafts, launch checklists, and optimization tasks. It relies on the free iTunes Search API and does not provide live store ranking telemetry or paid ASO data sources.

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
- **Live (2026-12-03):** Stars: **477** · Forks: **54** · Open issues/PRs: **7** · Last push: 2026-05-25 · Latest release: **v1.1.0** (2026-05-19)
- Last commit: May 19, 2026 · Stars: 458 · Open issues: 7 · Latest release: v1.1.0 (May 19, 2026)
- Assessment: **Uncertain maintenance cadence** — the repo is not archived and the GitHub page appears recently updated, yet the last push was May 2026. Data sourced from the October 23, 2026 GitHub API snapshot.

## Best practices
- **Scenario:** Metadata draft for a new app → **How to use:** take the draft, verify fields against current store character counters, and manually confirm all product claims.
- **Scenario:** Competitor research → **How to use:** record iTunes results as a dated, limited sample; cross-check visibility and volume figures against independent sources.
- **Scenario:** Regional launch → **How to use:** run localized keyword research for each country/language; do not treat literal translation as localization.
- **Scenario:** Claude Code setup → **How to use:** review the agent prompts and Python utilities; inspect outputs via diffs and tests before committing.

## Alternatives
- AppTweak or Sensor Tower — when paid, comprehensive ASO and competitive intelligence data is required.
- App Store Connect and Google Play Console — to verify first-party performance data for your own app.
- Manual ASO research + Claude — when you want tighter, step-by-step control.

## Verdict summary
- ✅ **Use if:** You want to generate ASO drafts and task checklists within the Claude ecosystem; verify outputs against live store data.
- ❌ **Skip if:** You expect exact search volume/ranking telemetry or market intelligence on par with paid professional ASO platforms.
