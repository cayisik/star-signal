# Harp — macOS terminal for monitoring Claude Code and Codex sessions in a single sidebar

**Repo:** https://github.com/dominikmartn/harp · **Language:** Rust · **License:** AGPL-3.0 (`warpui` and `warpui_core` crates are MIT per the README)

## What does it do?
Harp is an unofficial fork of the open-source Warp terminal. It replaces the tab bar with a sidebar showing the status of multiple Claude Code and Codex sessions—running, waiting for your input, or completed—and adds features like tmux groups and usage limit indicators. Upstream Warp's AI and cloud features remain intact; per the README, Harp does not add its own servers and notes that Warp sign-in has not been tested.

**Setup.** See [Cargo.toml](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/Cargo.toml) for the declared environment. The dependency list includes `ai`, `ai_types`, `app-installation-detection`, `asset_cache` and `asset_macro`.

**Repository layout.** Of 6497 files in the [inspected Git tree](https://github.com/dominikmartn/harp/tree/31eed50bae059afca03c0d4989c38af99c667ff1), 27 sit at the root. Leading directories by file count include `app/` (3187), `crates/` (2367) and `specs/` (521). The most frequent extensions under `app/` account for 2330 `.rs`, 454 `.svg` and 134 `.png` files. 1065 source files match test naming patterns, including [script/test_factory_files_skill.py](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/script/test_factory_files_skill.py) and [app/src/lib_tests.rs](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/app/src/lib_tests.rs). This counts files, not test cases or coverage. There are 21 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/.github/workflows/ci.yml) and [.github/workflows/repo-sync.yml](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/.github/workflows/repo-sync.yml) for triggers and runner environments.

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
- **Data as of 2026-12-22:** Stars: **732** · Forks: **45** · Open issues/PRs: **9** · Last commit: **2026-11-10** · Latest release: **v0.1.8** (2026-10-29) · Last push: 2026-11-10 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit 10 November 2026 (2026-11-10), latest release 29 October 2026; no new commit/release for 6 weeks, 9 open issues/PRs remain.

**Development history.** The [30 commits examined on the default branch](https://github.com/dominikmartn/harp/commits/31eed50bae059afca03c0d4989c38af99c667ff1/) span 9 distinct dates from 2026-10-15 through 2026-11-10. Of these, 1 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-11-10 · 163bd65](https://github.com/dominikmartn/harp/commit/163bd652acac300662db3ba505197a381d048af2) — 8 additions and 0 deletions across 1 file. Files touched — `README.md`.

- [2026-10-29 · 54c5286](https://github.com/dominikmartn/harp/commit/54c5286078484ab38304bf8be1052f9c60f26a90) — 74 additions and 9 deletions across 9 files. The largest line changes were in `app/src/terminal/cli_agent_sessions/mod_tests.rs` and `script/release_status_check`.

- [2026-10-29 · 38bef05](https://github.com/dominikmartn/harp/commit/38bef052ad58cb95cd64e666b62412d50976b767) — 1369 additions and 15 deletions across 31 files. The largest line changes were in `script/release_status_check` and `app/src/terminal/cli_agent_sessions/mod_tests.rs`.

## Best practices
- **Scenario:** Running Claude Code and Codex in parallel on macOS → **How to use:** Install in a separate test environment first; verify the "needs you" and completed states with real tasks.
- **Scenario:** Managing agents remotely with tmux → **How to use:** Keep tmux integration disabled initially; enable it while testing the `@warp_*` options you plan to use along with group/order synchronization.
- **Scenario:** Team using Warp daily → **How to use:** Account for Harp having a separate app ID/settings folder and retaining upstream cloud features; treat Harp sign-in as untested.
- **Scenario:** Modifying or distributing the fork → **How to use:** Verify the AGPL-3.0 terms and MIT exceptions; review source-disclosure obligations for modified network-hosted versions with legal/compliance.

**Worked example.** Finish a short Codex job while Claude Code awaits input. Check which event the sidebar signals and which shell it restores. Match usage rings to provider reporting windows because different reset times can distort percentage comparisons.

Related source — [FAQ.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/FAQ.md).

**Scope.** We inspected [README.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/CONTRIBUTING.md), [FAQ.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/FAQ.md) and [SECURITY.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/SECURITY.md).

## Alternatives
- Warp — if an official, vendor-supported Warp experience is a priority.
- Ghostty or iTerm2 + tmux — if you prefer a mature terminal, session multiplexing, and independence from upstream Warp cloud features over agent awareness; agent statuses must be tracked separately.
- Zellij or tmux — if cross-platform/remote session multiplexing matters; does not directly replace Harp's dedicated agent sidebar.

## Verdict summary
- ✅ **Use:** Users who want to manage multiple Claude Code/Codex sessions in a single view on macOS and accept the risks of an early-stage unofficial fork.
- ❌ **Skip:** If official Warp support, Linux/Windows compatibility, proven stability, or deployment without a permission/compliance review is required.
