# inboxctl — A keyboard-driven macOS email client with local search

**Repo:** https://github.com/exlee/inboxctl · **Language:** Rust · **License:** MIT-NoClaude (MITNC-1.0)

## What does it do?
inboxctl syncs IMAP, JMAP and POP3 accounts into a local database. You can turn a search condition into a rule that organizes incoming mail.

Read the sample configuration with the MCP guide. The guide distinguishes passphrase rotation, file location and tool access. Decide which operations an agent needs independently of everyday mail access. Relevant files — [config.toml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/config.toml) and [docs/mcp.md](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/docs/mcp.md).

**Setup.** See [Cargo.toml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/Cargo.toml) for the declared environment. The dependency list includes `ab_glyph`, `chrono`, `cosmic-text`, `dirs` and `documented-toml`.

**Repository layout.** Of 371 files in the [inspected Git tree](https://github.com/exlee/inboxctl/tree/d32a85819bff8e7f31c42aee7be50e239b9dd7eb), 11 sit at the root. Leading directories by file count include `src/` (253), `tests/` (47) and `dev/` (18). The most frequent extensions under `src/` account for 252 `.rs` and 1 `.toml` files. 49 source files match test naming patterns, including [tests/perf.rs](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/tests/perf.rs) and [tests/mcp_send.rs](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/tests/mcp_send.rs). This counts files, not test cases or coverage. There are 4 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/.github/workflows/release.yml) for triggers and runner environments.

Search and rules share a language. Preview a new rule as a query, checking intended matches and exclusions before enabling filing. Remember that undo can affect server state too.

Disable a display rule and check the actual mailbox folder. A local presentation change is different from a server-side move.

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

**Development history.** The [27 commits examined on the default branch](https://github.com/exlee/inboxctl/commits/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/) span 2 distinct dates from 2026-12-22 through 2026-12-23. Of these, 2 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-23 · d32a858](https://github.com/exlee/inboxctl/commit/d32a85819bff8e7f31c42aee7be50e239b9dd7eb) — 3 additions and 3 deletions across 1 file. Files touched — `.github/workflows/release.yml`.

- [2026-12-23 · f72f7db](https://github.com/exlee/inboxctl/commit/f72f7db7b1484cb8d1b3bf954942408c0b38ea2f) — 9 additions and 0 deletions across 1 file. Files touched — `CHANGELOG`.

- [2026-12-23 · 7506e54](https://github.com/exlee/inboxctl/commit/7506e5457d1aa24b59c630bfef2d95b00aedbeb2) — 89 additions and 24 deletions across 1 file. Files touched — `src/gui/widgets/wizard.rs`.

## Best practices

**Consistency after interruptions**

For inboxctl, compare the local label with the server mailbox from a second client after synchronization has completed. A disconnected display can disagree with persisted state. Record start time, the first acknowledgement and final confirmation. If the window closes before a reply arrives, assuming failure could duplicate the request. Read final state from an independent view first.

Apply a local label and move the message from another client on a test account. Inspect the synchronized result. Protocols represent folders and labels differently. A message visible in multiple views can inflate row counts. Compare sender and date for identical subjects.

- **Scenario:** Filter → **How to use:** Test the from:notifications@github.com query before adding a filing rule.
- **Scenario:** Message list → **How to use:** Keep the project name visible when shortening subjects.
- **Scenario:** MCP → **How to use:** Share one test message and inspect the list visible to the agent.

**Worked example.** Put messages with identical subjects but different bodies in two test accounts. Filter local search by sender and distinguish results by account and date. Count offline bodies separately from header-only entries. After reconnecting, verify which account changed its read flag. This separates search latency, local coverage and server synchronization.

**Scope.** We inspected [README.md](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/exlee/inboxctl/blob/d32a85819bff8e7f31c42aee7be50e239b9dd7eb/CONTRIBUTING.md).

## Alternatives
Separate initial sync from later searches in Apple Mail. Thunderbird helps across operating systems. Count keystrokes to a specific message when judging inboxctl.

- **Thunderbird** — for multiple desktop operating systems.
- **Apple Mail** — if you prefer the built-in macOS client.

## Verdict summary
- ✅ **Use:** If you manage high notification volume on a Mac with keyboard commands and rules.
- ❌ **Skip:** If local mail storage is prohibited.
