# Ui_Nexus_Agent — An MCP tool that routes messages by chat title on one Windows PC

**Repo:** https://github.com/khangvicky/Ui_Nexus_Agent · **Language:** JavaScript · **License:** MIT

## What does it do?
Ui_Nexus_Agent can send a message from Claude Code to a specific Codex chat. Depending on the receiving app’s state, the message joins the running task or waits in a queue.

## Use cases
- Locate a chat requesting code review.
- Relay a test result to another agent.
- Send a change summary to a release notes chat.
- Check earlier exchanges.

## Pros
- nexus_find looks up chats by title.
- nexus_reply answers an incoming message.
- The installer backs up modified configurations.
- No additional packages are needed beyond Node.js.

## Cons
- Requires Windows and Node.js 24 or later.
- Installation can modify several apps’ settings.
- Moving the clone breaks script paths.
- Without active Codex hooks, delivery to a busy chat waits until the turn ends.

## Repo health
- **Data as of 2026-12-28:** Stars: **121** · Forks: **17** · Open issues/PRs: **0** · Last commit: [2026-12-26](https://github.com/khangvicky/Ui_Nexus_Agent/commit/5bb6d748763677866007637b0eacc197c7ba30e6) · Latest release: [v2.2.1](https://github.com/khangvicky/Ui_Nexus_Agent/releases/tag/v2.2.1) (2026-12-26) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/khangvicky/Ui_Nexus_Agent)
- Assessment (2026-12-27): active. Retest delivery after app updates.

## Best practices
- **Scenario:** Setup → **How to use:** Restart the apps and run node scripts/install.mjs --check.
- **Scenario:** Routing → **How to use:** Give chats unique titles and verify the recipient with nexus_find.
- **Scenario:** Delivery test → **How to use:** Send separate test messages to idle and busy chats and check nexus_inbox.

## Alternatives
- **GitHub Issues** — for persistent tasks tracked by a team.
- **Slack** — for messaging teammates across devices.

## Verdict summary
- ✅ **Use:** If you relay task context between agent apps on one Windows machine.
- ❌ **Skip:** If you need cross-machine delivery or cannot modify app settings.
