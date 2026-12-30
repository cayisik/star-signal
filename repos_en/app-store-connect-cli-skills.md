# app-store-connect-cli-skills — An Agent Skills pack for delegating App Store Connect tasks to agents via the `asc` CLI

**Repo:** https://github.com/rorkai/app-store-connect-cli-skills · **Language:** Python (GitHub primary language declaration; content is mainly Agent Skills instructions/Markdown) · **License:** MIT

## What does it do?
This repository is a collection of Agent Skills for automating App Store Connect and Apple Ads workflows using Rorkai's `asc` command-line tool. It describes CLI usage and workflows for agents across builds and TestFlight, metadata/localization, signing, analytics, screenshots, review submission, and release processes. It is not a standalone Apple API client: it requires the `asc` CLI, an Apple Developer account, and an authorized API key. The package is community-built and is not officially supported by Apple.

**Repository layout.** Of 47 files in the [inspected Git tree](https://github.com/rorkai/app-store-connect-cli-skills/tree/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b), 3 sit at the root. Leading directories by file count include `skills/` (36), `.claude-plugin/` (2) and `scripts/` (2). The most frequent extensions under `skills/` account for 36 `.md` files. 1 source file matches test naming patterns, including [tests/test_validate_plugin_packaging.py](https://github.com/rorkai/app-store-connect-cli-skills/blob/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/tests/test_validate_plugin_packaging.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/validate-plugin-packaging.yml](https://github.com/rorkai/app-store-connect-cli-skills/blob/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/.github/workflows/validate-plugin-packaging.yml) for triggers and runner environments.

## Use cases
- Uploading Xcode builds and preparing TestFlight distribution
- Pulling, editing, and localizing App Store metadata
- Managing signing assets and provisioning profiles
- Diagnosing submission blockers and executing release workflows
- Working with screenshots, crash/feedback data, and Analytics reports
- Automating Apple Ads campaigns and App Store workflows via CLI

## Pros
- Separate skill per narrow task; the agent can locate the right `asc` commands and parameters
- Installation options include `asc install-skills`, the Agent Skills installer, and a Claude Code plugin; setup for Codex is also documented
- Many operations outline a plan/dry-run-first and explicit-approval workflow
- `asc` JSON output, pagination, and workflow guidance are automation-friendly
- MIT license and an active, regularly updated repo; last commit on October 26, 2026

## Cons
- Skill instructions do not guarantee correct or safe execution; behavior depends on the agent, CLI version, and Apple API behavior
- Publishing, signing, metadata, and Ads skills can modify a live account. A wrong command can affect a production app or ad spend
- Requires `asc` installation, an Apple API key/private key, and an appropriate account role; initial setup and permission management add overhead
- Since the `asc` CLI is also updated separately, version mismatches with skill instructions can occur
- Broad-scope pack; may request more tools and permissions than needed for someone who only wants to draft ASO copy
- The repo README explicitly states it is community-built and independent from Apple; there is no official Apple support

## Repo health
- **Data as of 2026-12-22:** Stars: **1,199** · Forks: **74** · Open issues/PRs: **1** · Last commit: **2026-12-18** · Latest release: **none** · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — last commit and last push 18 December 2026 (2026-12-18), with 1,199 stars and 74 forks the last update has refreshed since late October; no release tag.

**Development history.** The [30 commits examined on the default branch](https://github.com/rorkai/app-store-connect-cli-skills/commits/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/) span 10 distinct dates from 2026-11-30 through 2026-12-28. Of these, 12 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · c19ff99](https://github.com/rorkai/app-store-connect-cli-skills/commit/c19ff997046162c0b1301c0cb4e25b5c1f32e39a) — 2 additions and 2 deletions across 1 file. Files touched — `skills/asc-aso-audit/SKILL.md`.

- [2026-12-28 · 6dbb0b6](https://github.com/rorkai/app-store-connect-cli-skills/commit/6dbb0b6f40374f87224efa6e8215f546f4aae968) — 1 additions and 1 deletions across 1 file. Files touched — `skills/asc-aso-audit/SKILL.md`.

- [2026-12-28 · 90bfa07](https://github.com/rorkai/app-store-connect-cli-skills/commit/90bfa077ddf95aee18d40951c3ccc02d1a671b3e) — 7 additions and 7 deletions across 2 files. Files touched — `skills/asc-aso-audit/SKILL.md` and `skills/asc-aso-audit/references/aso_rules.md`.

## Best practices
- **Scenario:** Initial setup → **How to use:** Start with read-only commands like `asc auth status --validate` and listing operations; grant the least-privileged Apple role required.
- **Scenario:** Submitting a release to the App Store → **How to use:** Inspect dry-run/plan output; verify app ID, version, and build; obtain explicit approval before actual submission.
- **Scenario:** CI/CD → **How to use:** Store the API key in a secret store, never commit the `.p8` file to the repo, and use a dedicated CI key.
- **Scenario:** Local workflow file → **How to use:** Review shell commands in `.asc/workflow.json` like code and verify them before running.
- **Scenario:** Skill updates → **How to use:** Pin CLI and skill versions together; validate on a test account before critical operations.

**Worked example.** List two localizations read-only. Verify bundle, version and storefront language before drafting edits. Display names alone can confuse test and production records.

Related source — [scripts/validate-plugin-packaging.py](https://github.com/rorkai/app-store-connect-cli-skills/blob/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/scripts/validate-plugin-packaging.py).

## Alternatives
- **Fastlane** — if you need mature, widely adopted Ruby-based CI/CD lanes.
- **Using the App Store Connect API directly** — if you need a custom, tightly scoped integration with full control.
- **`claude-code-aso-skill`** — if you are focused on store metadata/keyword drafts; this repo is geared toward running real App Store Connect operations via CLI.

## Verdict summary
- ✅ **Use:** If you are on an iOS/macOS team using the `asc` CLI and want repeatable agent workflows for TestFlight, metadata, signing, and releases; review operations with dry-run first.
- ❌ **Skip:** If you do not want to grant Apple account credentials to an agent, expect live changes without command/plan review, or only want to generate simple ASO copy.
