# cmux — Ghostty-based macOS terminal for AI coding agents

**Repo:** https://github.com/manaflow-ai/cmux · **Language:** Swift · **License:** Desktop app GPL-3.0-or-later; `web/` and specified server services BSL 1.1

## What does it do?
cmux is a native macOS terminal app powered by Ghostty's terminal rendering engine. It combines vertical tabs, split panes, agent notifications, and an embedded browser into a single workspace, and lets you automate panes/workspaces via a CLI and socket API. It is built to manage Claude Code, Codex, and other terminal-based agents; it is not a model or orchestration service that runs agents on its own.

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
- **Live (2026-12-03):** Stars: **29,072** · Forks: **2,722** · Open issues/PRs: **13,511** · Last push: 2026-12-03 · Latest release: **v0.65.2.2** (2026-10-27)
- Last commit: **October 27, 2026** · Stars: **28,551** · Open issues: **3,741** · Latest release: **v0.65.2.2 (October 27, 2026)**
- Assessment: **Very active, evolving rapidly.** Same-day commits and releases. The large issue queue and frequent changes mean you should check release notes and verify your workflow before updating.

## Best practices
- **Parallel agents:** Open a separate workspace per task; keep work separated using tab names and git branch info.
- **Notification setup:** Set up agent hooks with `cmux hooks setup`; test with a simple task to confirm notifications arrive in the right pane.
- **Browser automation:** Review the security scope before passing sessions/cookies into the embedded browser; expose the API only to trusted agents and automations.
- **Session persistence:** Don't mistake layout restoration for live process persistence; use a local tmux/SSH tmux workflow when you need long-lived processes.
- **Product usage:** Check GPL and BSL scopes separately if you plan to distribute or run modified versions.

## Alternatives
- **Ghostty** — for a fast, minimal terminal without vertical agent notifications and embedded automation.
- **WezTerm** — for a configurable terminal with Linux/Windows support alongside macOS.
- **tmux** — for persisting terminal sessions over SSH on remote Linux machines.
- **iTerm2** — for mature, traditional terminal and split workflows on macOS.

## Verdict summary
- ✅ **Use:** You run multiple AI coding agents in separate panes on macOS and want notifications and CLI automation.
- ❌ **Skip:** You need Windows/Linux support, a minimal terminal experience, or the freedom to self-host BSL-covered server components in production without restrictions.
