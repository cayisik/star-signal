# app-store-connect-cli-skills — An Agent Skills pack for delegating App Store Connect tasks to agents via the `asc` CLI

**Repo:** https://github.com/rorkai/app-store-connect-cli-skills · **Language:** Python (GitHub primary language declaration; content is mainly Agent Skills instructions/Markdown) · **License:** MIT

## What does it do?
This repository is a collection of Agent Skills for automating App Store Connect and Apple Ads workflows using Rorkai's `asc` command-line tool. It describes CLI usage and workflows for agents across builds and TestFlight, metadata/localization, signing, analytics, screenshots, review submission, and release processes. It is not a standalone Apple API client: it requires the `asc` CLI, an Apple Developer account, and an authorized API key. The package is community-built and is not officially supported by Apple.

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
- **Live (2026-12-03):** Stars: **1,165** · Forks: **69** · Open issues/PRs: **2** · Last push: 2026-12-03 · Latest release: none
- Last commit: **October 26, 2026** · Stars: **1,106** · Open issues: **0** · Latest release: **No GitHub Release**
- Assessment: **Active** — updated the same day, with 67 forks and broad applicability. Star/issue counts are not a guarantee of quality or security.

## Best practices
- **Scenario:** Initial setup → **How to use:** Start with read-only commands like `asc auth status --validate` and listing operations; grant the least-privileged Apple role required.
- **Scenario:** Submitting a release to the App Store → **How to use:** Inspect dry-run/plan output; verify app ID, version, and build; obtain explicit approval before actual submission.
- **Scenario:** CI/CD → **How to use:** Store the API key in a secret store, never commit the `.p8` file to the repo, and use a dedicated CI key.
- **Scenario:** Local workflow file → **How to use:** Review shell commands in `.asc/workflow.json` like code and verify them before running.
- **Scenario:** Skill updates → **How to use:** Pin CLI and skill versions together; validate on a test account before critical operations.

## Alternatives
- **Fastlane** — if you need mature, widely adopted Ruby-based CI/CD lanes.
- **Using the App Store Connect API directly** — if you need a custom, tightly scoped integration with full control.
- **`claude-code-aso-skill`** — if you are focused on store metadata/keyword drafts; this repo is geared toward running real App Store Connect operations via CLI.

## Verdict summary
- ✅ **Use:** If you are on an iOS/macOS team using the `asc` CLI and want repeatable agent workflows for TestFlight, metadata, signing, and releases; review operations with dry-run first.
- ❌ **Skip:** If you do not want to grant Apple account credentials to an agent, expect live changes without command/plan review, or only want to generate simple ASO copy.
