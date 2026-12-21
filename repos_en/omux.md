# omux — native terminal for managing fleets of Claude Code and Codex sessions on Mac

**Repo:** https://github.com/onurozcan/omux · **Language:** Swift · **License:** MIT

## What does it do?

omux is a native macOS app written with SwiftUI + SwiftTerm that gathers multiple Claude Code / Codex sessions into a single window. Each project is a tile and each session has its own terminal; the app shows which one is running and which one is waiting for your input, and lets you approve permissions from a sidebar. Its main differentiator is parallel work: a separate git worktree + branch per session, alongside PR status, diff review, and leaving inline notes to fix the agent with a single message. Conversations persist across restarts, and projects can also run on another machine over ssh.

## Use cases

- Running 4–8 agent sessions in parallel across different projects and monitoring status without switching between them
- Giving each agent a separate worktree/branch to work in parallel without conflicts, while viewing PR checks, conflicts, and reviews right alongside
- Reading diffs, leaving line-by-line notes, marking files as "viewed," and sending the notes to the agent as a single message
- Opening a local server (localhost:3000) output in the session's browser panel, selecting an element on the page, and passing its HTML/CSS/screenshot into the prompt
- Moving long-running jobs to a development machine over ssh (so they keep running even if the Mac sleeps or shuts down)
- Viewing and sharing weekly usage: Statistics (⇧⌘Y) and Home screen; exporting token/commit/session charts as a 1600×900 card
- Having one session list other sessions, read their screens, and spawn its own sub-sessions via the `omux` CLI

## Pros

- **Not Electron:** SwiftUI + SwiftTerm; native window, fast startup, no animation/input lag. Since the initial analysis on November 2, it grew from 7 → **191 stars**, 41 forks, 18 contributors; the repo is actively used
- Status is read not by screen scraping, but via the structured OSC 7501 escape code that Claude Code writes to the terminal; requires no hook setup and is event-driven
- Worktree + branch + PR + diff + inline notes in one workflow: directly solves the biggest pain points of parallel agents (touching the same file, not knowing what changed). As of 0.12.7, conflicting PRs can be handed off to the agent via "Ask Session to Resolve Conflicts"
- Per-session browser panel, file editor (⌘S), Quick Look preview, subagent transcript — context stays in the same window as the agent
- **Reporting and sharing:** Statistics page (24 hours / 7 days / 30 days / month) shows tokens, commits, and active time; Share generates cards or reports with toggles to hide project names, session titles, and commit messages
- **Keyboard and accessibility taken seriously:** ⌘D / ⇧⌘D panes, ⌥⌘+arrow pane navigation, ⌘F scrollback search, ⌘K quick switch; colorblind-friendly Okabe–Ito status palette, system theme adaptation, themes including Vesper
- No telemetry; signed + notarized (accepted by Gatekeeper with "Notarized Developer ID"), auto-updates via Sparkle
- Mature process: 47 test files, `swift test`, three GitHub Actions workflows (macOS, Linux, host), 18 contributors, PR-based contributions (most 0.12.7 items are external contributor PRs: #72–#89)

## Cons

- **Apple Silicon + macOS 14+ required:** binary is `arm64` only. The universal build request (#10) was **closed on November 27** — "no demand from Intel, may return later as a separate `build.sh` change." That means Intel support is not on the roadmap, and there is no Windows/Linux client either (the remote machine *host* runs on Linux, not the client)
- **"Small download" claim is relative:** zip is **35.2 MB**, dmg **37.0 MB**, installed app **53 MB** (22 MB main binary + two 13 MB Linux host archives). Smaller than competing Electron apps, but a surprise if you expect a "5 MB terminal"
- **Very young and fast-moving:** launched October 27, 2026; 334 commits and 25 releases in 32 days (v0.12.7 today). UI concepts shift from release to release; the `workspace.json` format may still change
- **Recurring class of security bugs:** 0.12.6 closed an issue where text read by the agent turned into clickable elements on the page (#73); 0.12.7 closed two more vulnerabilities in the same class — all sessions sharing a single `omux` token (one session could write to a sibling via `OMUX_TAB_ID`, #83) and Changes notes executing `$(…)` in the shell while the agent was closed (#76). Adding an MCP server now requires confirmation in its own window. In a tool that executes agent output, this class of bug recurring across 0.x is expected; tracking releases in production is mandatory
- **Relies on undocumented formats of external CLIs:** Claude Code transcripts (`~/.claude/projects`, `CLAUDE_CONFIG_DIR`), Codex threads (Codex 0.165.0+), and the quota indicator rely on Anthropic's **undocumented** `/api/oauth/usage` endpoint and login credentials read from Keychain. If a provider changes its format, transcripts/statistics will break
- **Single-person dependency:** 237 of 334 commits (71%) are by the owner; most of the 18 contributors have a single PR. No enterprise support, SLA, or roadmap commitment. There is also a name collision: `Happenmass/omux` (TypeScript, orchestration on top of tmux) is a completely different project
- Installation is DMG only (or `./build.sh` from source): no `brew install --cask omux`. Open bug #87: closing a pane with × leaves the session visible and running
- Worktrees separate files, not ports; two sessions' servers can collide on the same port

## Repo health
- **Live (2026-12-03):** Stars: **194** · Forks: **42** · Open issues/PRs: **5** · Last push: 2026-11-29 · Latest release: **v0.12.7** (2026-11-29)

- Last commit: **November 29, 2026** (today) · Stars: **191** · Forks: 41 · Open issues: 1 (#87) · Open PRs: 1 (#90) · Latest release: **v0.12.7** (November 29, 2026)
- Volume: 334 commits, 25 releases, 47 test files, 18 contributors, 68 commits and 18 PRs merged in the last 8 days
- Assessment: **Very active, pre-production maturity.** Weekly releases, issues mostly resolved via PRs rather than left open, growing share of external contributions. Speed also brings breakage risk: every release has behavioral changes. This assessment is based on the code, CHANGELOG, CI/test files, and the 0.12.7 package downloaded and signature-verified today; no long-term usage test was performed.

## Best practices

- **Trial:** Download the DMG (signed + notarized, no warnings); on day one, test with 4–5 parallel sessions on a single side project rather than critical repos. Building from source with `./build.sh` overwrites `/Applications/omux.app` — use `./build.sh --beta` for an experimental branch.
- **Parallel work:** Open each session in worktree mode with ⌥⌘T and define the per-project setup command once (`cp "$OMUX_REPO/.env" . && npm install`). Set a per-session port convention to avoid port collisions (e.g., `PORT=$((3000 + RANDOM % 100))` in `.env`).
- **Permission management:** Keep the default permission flow; only use `--dangerously-skip-permissions` / "Skip permission prompts" in disposable folders with no network access. **Stay on 0.12.7+** — the CLI token is now per-session.
- **Agent-to-agent control:** The `omux` CLI is powerful but can cause cascading errors; keeping the "Give sessions the omux command" setting disabled on a team is defensible. Leave MCP server addition confirmation enabled to mitigate the risk of actions triggered by content an agent reads.
- **Sharing:** Check the redaction toggles (project name, session title, commit message) before exporting Statistics/Home Share output; project names are hidden by default on the Home card, while in Statistics it is your choice.
- **Remote machine:** When setting up an ssh project, first verify connection, OS, and directory using the `Test` button; remote projects do not support worktrees or opening PRs from omux.
- **Update discipline:** Do not leave auto-updates unattended without reading the CHANGELOG; behavioral changes are frequent during 0.x. A security fix lands in nearly every release — defer updates while critical work is running, and update during downtime.

## Alternatives

- **Muxy** (muxy-app/muxy, ~2.4k stars) — lightweight terminal multiplexer; in 0.12.7 omux added a migration tool that imports projects and settings from it, so trying it is not one-way. More mature, but lacks the worktree/PR/diff workflow.
- **cmux** — if you want to do the same job with a more mature, multi-terminal/agent-tab approach and do not strictly need worktree/PR integration.
- **tmux + git worktree scripts** — for those who already have their own setup and prefer staying in the terminal over a GUI; free and portable, though you set up status tracking and diff review manually.
- **Claude Code's VS Code extension** — if one or two sessions alongside your code are enough; no fleet management, worktrees, or browser panel.
- **Orca / Herdr / Rex** — other new tools solving the same problem, if you prefer different ergonomics over a macOS-native interface.
- **Claude Code's built-in terminal workflow** — if you work with a single session, an extra app is unnecessary.

## Verdict summary

- ✅ **Use:** If you are on macOS 14+ Apple Silicon running multiple Claude Code/Codex sessions in parallel, and worktree isolation, PR/diff review, single-window status tracking, and weekly usage reports save you real time. Stay on 0.12.7 or newer.
- ❌ **Skip:** If you need to work on an Intel Mac or a Windows/Linux client (universal build was closed), if you need enterprise support/SLA or a long-term stability contract, if you are in a production environment where you cannot accept the risk of actions triggered by content an agent reads, or if you are comfortable with a single session.
