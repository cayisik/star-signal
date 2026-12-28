# inboxctl — A keyboard-driven macOS email client with local search

**Repo:** https://github.com/exlee/inboxctl · **Language:** Rust · **License:** MIT-NoClaude (MITNC-1.0)

## What does it do?
inboxctl syncs IMAP, JMAP and POP3 accounts into a local database. You can turn a search condition into a rule that organizes incoming mail.

## Use cases
- File GitHub notifications separately.
- Color-code test results in the inbox.
- Draft replies in Markdown.
- Share selected messages with an agent over MCP.

## Pros
- Search and rules share a query language.
- Display rules customize message rows.
- Replies have live previews.
- Remote images stay blocked until requested.

## Cons
- The primary target is macOS. Linux clipboard support is an open request.
- Local mail copies consume disk space.
- Undo also changes server state.
- The custom license excludes Anthropic.

## Repo health
- **Data as of 2026-12-28:** Stars: **168** · Forks: **13** · Open issues/PRs: **3** · Last commit: [2026-12-23](https://github.com/exlee/inboxctl/commit/d32a85819bff8e7f31c42aee7be50e239b9dd7eb) · Latest release: [v1.0.9](https://github.com/exlee/inboxctl/releases/tag/v1.0.9) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/exlee/inboxctl)
- Assessment (2026-12-27): active. Users have reported clipped text during account setup.

## Best practices
- **Scenario:** Filter → **How to use:** Test the from:notifications@github.com query before adding a filing rule.
- **Scenario:** Message list → **How to use:** Keep the project name visible when shortening subjects.
- **Scenario:** MCP → **How to use:** Share one test message and inspect the list visible to the agent.

## Alternatives
- **Thunderbird** — for multiple desktop operating systems.
- **Apple Mail** — if you prefer the built-in macOS client.

## Verdict summary
- ✅ **Use:** If you manage high notification volume on a Mac with keyboard commands and rules.
- ❌ **Skip:** If local mail storage is prohibited.
