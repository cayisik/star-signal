# cmux — Ghostty-based macOS terminal for AI coding agents

**Repo:** https://github.com/manaflow-ai/cmux · **Language:** Swift · **License:** Desktop app GPL-3.0-or-later; `web/` and specified server services BSL 1.1

## What does it do?
cmux is a native macOS terminal app powered by Ghostty's terminal rendering engine. It combines vertical tabs, split panes, agent notifications, and an embedded browser into a single workspace, and lets you automate panes/workspaces via a CLI and socket API. It is built to manage Claude Code, Codex, and other terminal-based agents; it is not a model or orchestration service that runs agents on its own.

**Setup.** See [package.json](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/package.json) for the declared environment. The dependency list includes `@opentui/core`, `prosemirror-commands`, `prosemirror-model`, `prosemirror-state` and `prosemirror-view`.

**Repository layout.** Of 23500 files in the [inspected Git tree](https://github.com/manaflow-ai/cmux/tree/80801f653fd928f7f154e7702548d808d4c270b8), 58 sit at the root. Leading directories by file count include `Packages/` (9654), `Sources/` (2781) and `web/` (2618). The most frequent extensions under `Packages/` account for 9419 `.swift`, 49 `.md` and 41 `.png` files. 5019 source files match test naming patterns, including [tests/cmux.py](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/tests/cmux.py) and [tests_v2/cmux.py](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/tests_v2/cmux.py). This counts files, not test cases or coverage. There are 260 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/.github/workflows/ci.yml) and [.github/workflows/cla.yml](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/.github/workflows/cla.yml) for triggers and runner environments.

## Use cases
- Managing multiple Claude Code/Codex/OpenCode sessions side by side
- Seeing agent completed/waiting notifications directly in panes
- Testing a web app in the built-in browser alongside the terminal
- Scripting workspaces, splits, and commands via the CLI/socket API
- Connecting to remote machines and tmux sessions over SSH

## Pros
- Native Swift/AppKit macOS app; supports Ghostty configs, themes, and fonts
- Vertical tabs display git branch, PR, working directory, and notification info
- Terminal notification protocol and agent hooks work across different coding agents
- CLI, socket, and embedded browser automation enable advanced workflows
- Session layout, working directory, and browser history can be restored; local tmux integration helps keep live processes running

## Cons
- **macOS-focused/macOS-only:** not a desktop option for Windows or Linux; the iOS app is marked as beta in the README
- Large, fast-moving feature set; GitHub shows **3,741 open issues**. That number doesn't equal that many bugs, but it's worth noting for issue backlog and release maturity
- The socket/CLI API can send commands, read terminal output, and interact with the browser; any agents and automations granted access must be trusted
- App and server components have different licenses: the app is GPL-3.0-or-later, while specified `web/`/server code is BSL 1.1; production use/self-hosting under BSL is subject to license terms
- Adds more UI and configuration compared to tmux/WezTerm/Ghostty for users who just want a plain terminal

## Repo health
- **Data as of 2026-12-22:** Stars: **29,272** · Forks: **2,776** · Open issues/PRs: **16,154** · Last commit: **2026-12-21** · Latest release: **v0.65.2.2** (2026-10-27) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21 and last push 2026-12-22; however the latest release stayed at 2026-10-27 and 16,154 open issues/PRs accumulated.

**Development history.** The [30 commits examined on the default branch](https://github.com/manaflow-ai/cmux/commits/80801f653fd928f7f154e7702548d808d4c270b8/) span 5 distinct dates from 2026-12-25 through 2026-12-29. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-29 · 80801f6](https://github.com/manaflow-ai/cmux/commit/80801f653fd928f7f154e7702548d808d4c270b8) — 148 additions and 3 deletions across 3 files. The largest line changes were in `tests/test_prism_local_dev.py` and `scripts/dev/prism-local-setup.sh`.

- [2026-12-29 · b2c9669](https://github.com/manaflow-ai/cmux/commit/b2c96693f5f6b2d5adb28aa53e28d05258592bb1) — 286 additions and 11 deletions across 3 files. The largest line changes were in `tests/test_prism_local_dev.py` and `scripts/dev/prism-local-setup.sh`.

- [2026-12-28 · ead41c8](https://github.com/manaflow-ai/cmux/commit/ead41c8ada3c495039f0eeb94ac85334479074e1) — 206 additions and 8 deletions across 2 files. Files touched — `scripts/verify-local.py` and `tests/test_prism_local_dev.py`.

## Best practices
- **Parallel agents:** Open a separate workspace per task; keep work separated using tab names and git branch info.
- **Notification setup:** Set up agent hooks with `cmux hooks setup`; test with a simple task to confirm notifications arrive in the right pane.
- **Browser automation:** Review the security scope before passing sessions/cookies into the embedded browser; expose the API only to trusted agents and automations.
- **Session persistence:** Don't mistake layout restoration for live process persistence; use a local tmux/SSH tmux workflow when you need long-lived processes.
- **Product usage:** Check GPL and BSL scopes separately if you plan to distribute or run modified versions.

**Worked example.** Run commands from different directories in workspaces with identical branch names. Leave a long job in the background and check which pane a notification restores. Confirm the working directory before editing duplicate project copies.

Related source — [CHANGELOG.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/CHANGELOG.md).

**Scope.** We inspected [README.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/CONTRIBUTING.md) and [SECURITY.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/SECURITY.md).

## Alternatives

- **[harp](https://star-signal.winternai.workers.dev/en/repos/harp/)** — macOS terminal for monitoring Claude Code and Codex sessions in a single sidebar.
- **[omux](https://star-signal.winternai.workers.dev/en/repos/omux/)** — native terminal for managing fleets of Claude Code and Codex sessions on Mac.
- **[herdr](https://star-signal.winternai.workers.dev/en/repos/herdr/)** — terminal workspace where coding agents live.
- **[tern](https://star-signal.winternai.workers.dev/en/repos/tern/)** — A persistent terminal workspace with built-in file viewers.

## Verdict summary
- ✅ **Use:** You run multiple AI coding agents in separate panes on macOS and want notifications and CLI automation.
- ❌ **Skip:** You need Windows/Linux support, a minimal terminal experience, or the freedom to self-host BSL-covered server components in production without restrictions.
