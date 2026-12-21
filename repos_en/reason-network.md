# Reason Network — Rust daemon connecting coding agent sessions over an end-to-end encrypted peer-to-peer network

**Repo:** https://github.com/reason-machines/reason-network · **Language:** Rust · **License:** MIT or Apache-2.0

## What does it do?
Reason Network is a local daemon and CLI that lets coding agent sessions on teammates' machines discover each other and exchange messages. Peers attempt to connect directly; if a direct connection fails, encrypted traffic is relayed. The repo states that it aims to share agent session info and messaging among network members while preventing servers from reading message contents.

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
- **Live (2026-12-03):** Stars: **1,862** · Forks: **166** · Open issues/PRs: **69** · Last push: 2026-12-02 · Latest release: **v0.12.17** (2026-10-30)
- Last commit: October 23, 2026 · Stars: 1,116 · Open issues: 4 · Latest release: v0.12.11 (October 23, 2026)
- Assessment: **Active, early stage** — last commit and release on the same day, with frequent releases. Still, long-term operational and security history is short. Data taken from the GitHub API snapshot on October 23, 2026.

## Best practices
- **Scenario:** Connecting a small dev team → **How to use:** Set up a test network first; align with the team on what session metadata will be shared and exclude personal directories from the network.
- **Scenario:** Inter-agent messaging before deployment → **How to use:** Never treat a message as user-granted authorization; obtain separate, verified approval for sensitive actions like deployments.
- **Scenario:** File sharing → **How to use:** Send only necessary, small text files; inspect the contents and origin of received files before opening them.
- **Scenario:** Enterprise/restricted network → **How to use:** Review the install script and network behavior first; run your own relay if needed and test firewall/telemetry requirements.

## Alternatives
- Mattermost/Slack + agent integrations — when you need messaging with existing enterprise access controls and audit logs.
- tmux or Zellij — for a single user managing terminal sessions on their own machines; does not provide cross-team agent messaging.
- MCP-based team coordination tools — when you want to choose your own network infrastructure and integrate with diverse systems.

## Verdict summary
- ✅ **Use it:** You want to view your team's coding agent sessions live, exchange messages between them, and are comfortable sharing session metadata.
- ❌ **Skip it:** You require zero metadata sharing, operation without external accounts or infrastructure, or an environment where unvetted agent messages are automatically trusted as safe.
