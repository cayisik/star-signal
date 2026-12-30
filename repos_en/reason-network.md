# Reason Network — Rust daemon connecting coding agent sessions over an end-to-end encrypted peer-to-peer network

**Repo:** https://github.com/reason-machines/reason-network · **Language:** Rust · **License:** MIT or Apache-2.0

## What does it do?
Reason Network is a local daemon and CLI that lets coding agent sessions on teammates' machines discover each other and exchange messages. Peers attempt to connect directly; if a direct connection fails, encrypted traffic is relayed. The repo states that it aims to share agent session info and messaging among network members while preventing servers from reading message contents.

**Setup.** See [Cargo.toml](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/Cargo.toml) for the declared environment. The dependency list includes `anyhow`, `blake3`, `clap`, `cliclack` and `data-encoding`.

**Repository layout.** Of 107 files in the [inspected Git tree](https://github.com/reason-machines/reason-network/tree/c2dc232fba4058593a3de516be2398e9309cb030), 15 sit at the root. Leading directories by file count include `src/` (59), `tests/` (25) and `.github/` (3). The most frequent extensions under `src/` account for 51 `.rs`, 3 `.pk8` and 2 `.ts` files. 24 source files match test naming patterns, including [tests/doctor.rs](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/tests/doctor.rs) and [tests/cli_send.rs](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/tests/cli_send.rs). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/.github/workflows/release.yml) for triggers and runner environments.

## Use cases
- Viewing online agent sessions across the team and which repo/branch they are on
- Sending messages to an agent or across team agents and requesting replies
- Sharing small text/code files between agents
- Forwarding an agent's user-approval request to the relevant person
- Connecting Claude Code, Codex, Cursor, Gemini CLI, and other supported tools to a shared network

## Pros
- Rust daemon and CLI with published builds for macOS, Linux, and Windows
- Targets end-to-end encryption and peer-to-peer connectivity; states that the relay only sees encrypted traffic if direct connection fails
- Queues messages for offline recipients and delivers them once they reconnect
- Provides a simple CLI and agent tools for messaging and file transfer
- Dual MIT/Apache-2.0 license with instructions for building from source and running E2E tests

## Cons
- Installation recommends `curl | bash` or remote PowerShell script execution; from a security standpoint, do not run the script without inspecting and verifying it first
- Session metadata such as team/agent activity, repo, and branch is visible to team members; privacy policies should be evaluated by the team
- The E2E encryption claim should not be treated as independently verified by a code or cryptographic audit; peer discovery outside the relay uses n0/iroh addressing infrastructure, and running your own relay requires additional operational overhead
- Requires a background daemon, a Reason account, and agent integrations on every machine; firewalls or corporate networks may block P2P connections
- Messages and files coming from an agent must not be treated as trusted instructions; even though shared text files are not opened automatically, their contents should still be inspected
- The project and its releases are very new; reliability, scale, and maintenance track record are still limited

## Repo health
- **Data as of 2026-12-22:** Stars: **1,927** · Forks: **175** · Open issues/PRs: **59** · Last commit: **2026-12-19** · Latest release: **v0.12.18** (2026-12-18) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-19, release line picked up again with latest release v0.12.18 (2026-12-18); the 1,927-star project is 2 months old so its long-term operating history is still short.

**Development history.** The [30 commits examined on the default branch](https://github.com/reason-machines/reason-network/commits/c2dc232fba4058593a3de516be2398e9309cb030/) span 3 distinct dates from 2026-12-26 through 2026-12-28. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-28 · c2dc232](https://github.com/reason-machines/reason-network/commit/c2dc232fba4058593a3de516be2398e9309cb030) — 39 additions and 14 deletions across 2 files. Files touched — `src/daemon/notify.rs` and `DESIGN.md`.

- [2026-12-28 · ff202e1](https://github.com/reason-machines/reason-network/commit/ff202e154c10c640104f2598f22928cd9fe8e75b) — 487 additions and 74 deletions across 6 files. The largest line changes were in `src/daemon/notify.rs` and `src/daemon/ask.rs`.

- [2026-12-28 · d735ca5](https://github.com/reason-machines/reason-network/commit/d735ca50121fa191014ef265a3484167f2b27f28) — 1379 additions and 23 deletions across 17 files. The largest line changes were in `src/setup/zcode.rs` and `tests/e2e/zcode_hooks.py`.

## Best practices
- **Scenario:** Connecting a small dev team → **How to use:** Set up a test network first; align with the team on what session metadata will be shared and exclude personal directories from the network.
- **Scenario:** Inter-agent messaging before deployment → **How to use:** Never treat a message as user-granted authorization; obtain separate, verified approval for sensitive actions like deployments.
- **Scenario:** File sharing → **How to use:** Send only necessary, small text files; inspect the contents and origin of received files before opening them.
- **Scenario:** Enterprise/restricted network → **How to use:** Review the install script and network behavior first; run your own relay if needed and test firewall/telemetry requirements.

**Worked example.** Exchange numbered notes between two controlled sessions. Check delivery and ordering after reconnecting. Track acknowledgement separately from task execution to avoid duplicate work.

Related source — [DESIGN.md](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/DESIGN.md).

## Alternatives
- Mattermost/Slack + agent integrations — when you need messaging with existing enterprise access controls and audit logs.
- tmux or Zellij — for a single user managing terminal sessions on their own machines; does not provide cross-team agent messaging.
- MCP-based team coordination tools — when you want to choose your own network infrastructure and integrate with diverse systems.

## Verdict summary
- ✅ **Use it:** You want to view your team's coding agent sessions live, exchange messages between them, and are comfortable sharing session metadata.
- ❌ **Skip it:** You require zero metadata sharing, operation without external accounts or infrastructure, or an environment where unvetted agent messages are automatically trusted as safe.
