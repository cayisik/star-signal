# Harp — macOS terminal for monitoring Claude Code and Codex sessions in a single sidebar

**Repo:** https://github.com/dominikmartn/harp · **Language:** Rust · **License:** AGPL-3.0 (`warpui` and `warpui_core` crates are MIT per the README)

## What does it do?
Harp is an unofficial fork of the open-source Warp terminal. It replaces the tab bar with a sidebar showing the status of multiple Claude Code and Codex sessions—running, waiting for your input, or completed—and adds features like tmux groups and usage limit indicators. Upstream Warp's AI and cloud features remain intact; per the README, Harp does not add its own servers and notes that Warp sign-in has not been tested.

## Use cases
- Tracking multiple Claude Code/Codex sessions simultaneously
- Grouping long-running or background agents
- Mapping tmux sessions to the Harp sidebar
- Viewing Claude and Codex usage limits in the UI
- Organizing an existing Warp-based terminal workflow around agent sessions

## Pros
- Shows agent status and whether user intervention is needed at a glance
- Can preserve groups and ordering across sessions via tmux integration
- Publishes a prebuilt DMG for macOS, alongside instructions for building from source
- Per release notes, downloads the update package and verifies the signing team
- Aims to preserve the broad terminal feature set from the upstream project

## Cons
- Targets macOS only; Linux/Windows usage is not documented
- Very young fork (created October 20, 2026) and dependent on close upstream Warp changes; high maintenance and compatibility risk
- Unofficial; not built, supported, or endorsed by Warp. The Warp sign-in flow is untested
- Main codebase is AGPL-3.0; offering a modified version to others over a network may trigger source-sharing obligations. Review the license before distributing
- Source, signatures, and network behavior should be evaluated before trusting the downloaded app; having no Harp-owned servers does not mean upstream Warp services aren't used

## Repo health
- **Live (2026-12-03):** Stars: **726** · Forks: **45** · Open issues/PRs: **9** · Last push: 2026-11-10 · Latest release: **v0.1.8** (2026-10-29)
- Last commit: October 21, 2026 · Stars: 589 · Open issues: 8 · Latest release: v0.1.3 (October 21, 2026)
- Assessment: **Active, but early-stage** — newly created repo with signs of rapid churn; stability and long-term support are not yet proven. Data fetched from the GitHub API on October 23, 2026.

## Best practices
- **Scenario:** Running Claude Code and Codex in parallel on macOS → **How to use:** Install in a separate test environment first; verify the "needs you" and completed states with real tasks.
- **Scenario:** Managing agents remotely with tmux → **How to use:** Keep tmux integration disabled initially; enable it while testing the `@warp_*` options you plan to use along with group/order synchronization.
- **Scenario:** Team using Warp daily → **How to use:** Account for Harp having a separate app ID/settings folder and retaining upstream cloud features; treat Harp sign-in as untested.
- **Scenario:** Modifying or distributing the fork → **How to use:** Verify the AGPL-3.0 terms and MIT exceptions; review source-disclosure obligations for modified network-hosted versions with legal/compliance.

## Alternatives
- Warp — if an official, vendor-supported Warp experience is a priority.
- Ghostty or iTerm2 + tmux — if you prefer a mature terminal, session multiplexing, and independence from upstream Warp cloud features over agent awareness; agent statuses must be tracked separately.
- Zellij or tmux — if cross-platform/remote session multiplexing matters; does not directly replace Harp's dedicated agent sidebar.

## Verdict summary
- ✅ **Use:** Users who want to manage multiple Claude Code/Codex sessions in a single view on macOS and accept the risks of an early-stage unofficial fork.
- ❌ **Skip:** If official Warp support, Linux/Windows compatibility, proven stability, or deployment without a permission/compliance review is required.
