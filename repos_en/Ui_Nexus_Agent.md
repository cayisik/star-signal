# Ui_Nexus_Agent — An MCP tool that routes messages by chat title on one Windows PC

**Repo:** https://github.com/khangvicky/Ui_Nexus_Agent · **Language:** JavaScript · **License:** MIT

## What does it do?
Ui_Nexus_Agent can send a message from Claude Code to a specific Codex chat. Depending on the receiving app’s state, the message joins the running task or waits in a queue.

Troubleshooting separates missing messages from tool errors. Check window mapping for the first and installation or invocation for the second. Revisit the installation guide after application changes. Relevant files — [references/INSTALL.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/references/INSTALL.md) and [references/TROUBLESHOOTING.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/references/TROUBLESHOOTING.md).

**Setup.** See [package.json](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/package.json) for the declared environment. Version constraint — `node >=24`. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 18 files in the [inspected Git tree](https://github.com/khangvicky/Ui_Nexus_Agent/tree/5bb6d748763677866007637b0eacc197c7ba30e6), 7 sit at the root. Leading directories by file count include `scripts/` (5), `tests/` (3) and `references/` (2). The most frequent extensions under `scripts/` account for 5 `.mjs` files. 3 source files match test naming patterns, including [tests/selftest.mjs](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/tests/selftest.mjs) and [tests/cursortest.mjs](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/tests/cursortest.mjs). This counts files, not test cases or coverage.

Version 2.2.0 removed the Nexus Relay chat. Compare older setup notes against the current chat list.

Prefix conversation titles with a short project code and update it when repurposing a window.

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

**Development history.** The [14 commits examined on the default branch](https://github.com/khangvicky/Ui_Nexus_Agent/commits/5bb6d748763677866007637b0eacc197c7ba30e6/) span 3 distinct dates from 2026-12-18 through 2026-12-26. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-26 · 5bb6d74](https://github.com/khangvicky/Ui_Nexus_Agent/commit/5bb6d748763677866007637b0eacc197c7ba30e6) — 48 additions and 9 deletions across 7 files. The largest line changes were in `tests/selftest.mjs` and `scripts/nexus-core.mjs`.

- [2026-12-26 · ccb05bb](https://github.com/khangvicky/Ui_Nexus_Agent/commit/ccb05bb117df181c65412e7b2a39aad75d5468e6) — 17 additions and 51 deletions across 7 files. The largest line changes were in `scripts/nexus-core.mjs` and `tests/selftest.mjs`.

- [2026-12-25 · caba5de](https://github.com/khangvicky/Ui_Nexus_Agent/commit/caba5debbf8db799764684647fdc93964570fab2) — 925 additions and 82 deletions across 13 files. The largest line changes were in `scripts/nexus-core.mjs` and `tests/cursortest.mjs`.

## Best practices

**Consistency after interruptions**

For Ui_Nexus_Agent, log the sender and recipient window titles at handoff. A disconnected display can disagree with persisted state. Record start time, the first acknowledgement and final confirmation. If the window closes before a reply arrives, assuming failure could duplicate the request. Read final state from an independent view first.

Number ten observations. Check five under normal conditions, three around a brief interruption and two after reconnection. Count omissions, duplicates and reordered entries separately. Distinguish stale views from durable loss by refreshing. Use synthetic labels instead of real account names in reports. With unsynchronized clocks, compare event order before calculating latency to avoid an apparent reply preceding its request.

- **Scenario:** Setup → **How to use:** Restart the apps and run node scripts/install.mjs --check.
- **Scenario:** Routing → **How to use:** Give chats unique titles and verify the recipient with nexus_find.
- **Scenario:** Delivery test → **How to use:** Send separate test messages to idle and busy chats and check nexus_inbox.

**Worked example.** Give two chats similar titles and distinct test labels. Confirm the title-to-conversation mapping before delivery. Rename one window and check for stale names. Text appearing in a composer, being submitted and getting a response are three separate states. Distinguish the last two before retrying.

**Scope.** We inspected [README.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [references/INSTALL.md](https://github.com/khangvicky/Ui_Nexus_Agent/blob/5bb6d748763677866007637b0eacc197c7ba30e6/references/INSTALL.md).

## Alternatives
Use GitHub Issues for a lasting record and Slack for people across devices. Treat local chat handoff as temporary and preserve decisions in project notes.

- **GitHub Issues** — for persistent tasks tracked by a team.
- **Slack** — for messaging teammates across devices.

## Verdict summary
- ✅ **Use:** If you relay task context between agent apps on one Windows machine.
- ❌ **Skip:** If you need cross-machine delivery or cannot modify app settings.
