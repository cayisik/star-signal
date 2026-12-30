# dsh-agent-sticky-note — Plugin that displays an agent's "awaiting your decision" notes as a sticky note in the DSH Web GUI

**Repo:** https://github.com/alanpaul1969/dsh-agent-sticky-note · **Language:** JavaScript · **License:** MIT

## What does it do?
Displays a Markdown file on the server (`~/Desktop/DSH-便條紙.md`) as a tab in the Settings section of the DeepSeek Harness Web GUI. The plugin does not write the note itself: the agent, background watchers, or headless workers write the content, and the plugin reads and renders it every 30 seconds. The goal is to let you see items awaiting agent approval when connecting remotely via Tailscale without accessing the server's desktop.

**Setup.** See [package.json](https://github.com/alanpaul1969/dsh-agent-sticky-note/blob/a14269b50751a58c7089ef2438b0d8432950122a/package.json) for the declared environment. Package scripts include `check`. Inspect what these names invoke before testing a local change.

## Use cases
- Viewing items awaiting agent approval/decision in a single tab when connecting remotely (Tailscale)
- Collecting notifications from background watchers (e.g., new npm version released) in one place
- Shared board where headless workers can drop "make this decision" requests
- Simple handoff board across multiple sessions/workers
- A calm, pending-items list separate from message clutter in solo operations

## Pros
- Zero dependencies and tiny surface area: `lib/index.js` ~1.5 KB, `lib/client.js` ~4.4 KB; readable end-to-end
- Relies on only two seemingly stable APIs: `ctx.webServer.register` on the host side, `settings.section` slot injection on the client side
- Read-only design; no telemetry, no external calls, and the plugin never modifies the note file
- Single-command install (`dsh plugin --profile web add`) + service restart
- Includes 30s auto-refresh, a manual "refresh" button, and dark theme support
- `AGENT-PROTOCOL.md` documents the note schema, append format, and multi-writer conventions

## Cons
- **Viewer only:** Notes cannot be edited, checked off, or marked "resolved" from the GUI; all of this requires editing the file manually, so the note grows over time
- **No Markdown rendering:** Content is output as raw text with `white-space: pre-wrap`; the image in the README is explicitly noted as "schematic", not an actual UI screenshot
- **Hardcoded Chinese UI:** Strings like "📌 便條紙", "重新整理", "便條更新於", and "（便條是空的）" are embedded in code; no i18n layer
- **User-specific protocol:** Section names like "待 Alan 決策" are tied to one person's workflow; not designed as a general template
- **Maintenance and compatibility risk:** README claims verification for DSH `0.1.1-rc.2`, while the installed version is `0.2.2-rc.1`. Solo developer, 0 stars, 8 commits in a single day on August 23 and no activity since; no GitHub tags/releases, no tests/CI (only `node --check` syntax check)
- **No access control:** `/api/sticky-note` requires no authentication; any device on the tailnet can read the entire note
- **Multi-writer is not truly safe:** The `sed -i` command suggested in the docs is not atomic; `flock` is only mentioned as a recommendation with no ready-made helper script
- Default filename is in Chinese (`DSH-便條紙.md`), which may cause path/encoding issues on non-UTF-8 locales or different operating systems

## Repo health
- **Data as of 2026-12-22:** Stars: **0** · Forks: **0** · Open issues/PRs: **0** · Last commit: **2026-08-23** · Latest release: **none** · Last push: 2026-08-23 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit and last push stuck on 23 August 2026 (2026-08-23), no new commits since; no GitHub release ever published and 0 stars.

**Development history.** The [8 commits examined on the default branch](https://github.com/alanpaul1969/dsh-agent-sticky-note/commits/a14269b50751a58c7089ef2438b0d8432950122a/) fall on a single date, 2026-08-23. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

## Best practices
- **Initial setup:** Set the `STICKY_NOTE_FILE` variable to the exact same path in both the service environment and the agent's writer; on a headless server, pick an ASCII and UTF-8-safe path like `~/.dsh/sticky.md` instead of Desktop.
- **Compatibility check:** After every DSH upgrade, verify that the Settings → 📌 便條紙 tab renders and `/api/sticky-note` returns `{ok:true,...}`; if the tab is missing, the `settings.section` contract has changed.
- **Safe writing:** Don't use the `sed -i` example from the protocol directly; wrap it with `flock "$NOTE.lock" sed -i ...` and check with `grep` that the same line isn't already present before appending.
- **Keep the note bounded:** Since the full text is fetched and rendered raw every 30s, move resolved items to the `🗄️ 已解決` section or delete them; prune the note weekly.
- **Privacy:** Treat the board as a semi-public surface; do not write tokens, API keys, or customer data.
- **Consistency:** Keep the same pending items in the agent's `todo_write` panel so the two surfaces don't diverge (a rule from the protocol itself).

**Worked example.** Answer one of two pending sessions. Verify that the other note persists and older notifications restore the correct question.

Related source — [AGENT-PROTOCOL.md](https://github.com/alanpaul1969/dsh-agent-sticky-note/blob/a14269b50751a58c7089ef2438b0d8432950122a/AGENT-PROTOCOL.md).

## Alternatives
- **Agent's built-in Todo panel (`todo_write`)** — If seeing pending decisions is enough and remote access is already through the DSH GUI, it works without a separate plugin or file management (though it is session-scoped, not a global board).
- **dsh-hud** — If you want telemetry like git/MCP/model/tokens in a status panel; a status indicator rather than a free-text note board.
- **Plain Markdown file in a synced folder** (Obsidian, iCloud, etc.) — If an agent already writes the note, a synced viewer may suffice, though it won't be visible at a glance inside DSH.
- **Desktop sticky note apps (macOS Stickies, etc.)** — Simpler if you write the notes yourself rather than an agent and don't need remote access.

## Verdict summary
- ✅ **Use:** If your agent's background jobs or headless workers await your decisions, you connect to the GUI remotely (Tailscale) and want to see "what's waiting?" in a single tab, and a small, auditable, read-only plugin is enough.
- ❌ **Skip:** If you expect to edit/check off notes from the GUI, markdown rendering, an English interface, multi-user access control, or long-term maintenance guarantees, or don't want to verify compatibility yourself across DSH upgrades.
