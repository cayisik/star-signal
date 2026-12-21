# herdr — terminal workspace where coding agents live

**Repo:** https://github.com/herdrdev/herdr · **Language:** Rust · **License:** Apache-2.0

## What does it do?
herdr is a terminal multiplexer that hosts terminal-based coding agents (Claude Code, Codex, Cursor, OpenCode, Grok, etc.) in a workspace → tab → pane hierarchy. It doesn't wrap or modify the agents; it owns their terminals and tracks each pane as `working` / `blocked` / `idle` / `done`, so you never have to hunt for which agent is waiting for approval. Because a single Rust binary runs as a background server, closing the client or losing an SSH connection doesn't stop your work, and reconnecting restores your layout.

## Use cases
- Running 3–6 Claude Code/Codex sessions in side-by-side panes on the same project
- Seeing at a glance which agent is stuck or waiting for approval (status badges + notifications)
- Combining local work and remote machines connected over SSH in a single window
- Agent-to-agent orchestration: one agent can open another pane and send prompts to another agent via the CLI/socket API
- Migrating from tmux: preserving tmux prefix keys so you don't break muscle memory
- Extending panes and workflows with plugins (marketplace: herdr.dev/plugins)

## Pros
- **First-class agent state:** Panes are marked as `working`/`blocked`/`idle`; automation can catch stuck agents with `herdr agent list` and `herdr agent wait --until blocked`
- **Proper detach semantics:** Work stays in the background server and survives SSH drops; on machine reboot, the layout is restored (even though processes have died)
- **Truly fast and lightweight:** No Electron, single Rust binary; ~12 MB of Rust code, no terminal-in-terminal overhead (VT layer is built on libghostty)
- **Very active maintenance:** 91 contributors, 27 open PRs, a cadence capable of shipping back-to-back hotfixes in a single day, and fast responses to issues
- **Keyboard and mouse together:** tmux-style prefix keys *and* click-drag-split; low switching cost
- **Agent-native API:** Agents can drive herdr programmatically via the CLI + socket API (open panes, send prompts, wait on state)

## Cons
- **Very young:** Repo launched in March 2026 and is still on 0.9.x (pre-1.0). High risk of breaking changes in the UI and CLI
- **Single commercial company governance:** Backed by a Y Combinator startup. The code is Apache-2.0 and forkable, but the roadmap is driven by company decisions rather than the community—some users choose to stay on Zellij for this exact reason
- **High open issue backlog:** 576 open issues; rapid development also means "what works today might break tomorrow"
- **tmux ergonomics still lag behind:** Scrollback, selection/copy, and text manipulation don't match tmux habits 1:1 yet; expect friction in the first few weeks
- **Windows support is newer:** Still receiving beta-level fixes around corporate endpoint protection, ConPTY, and permissions (elevated server)
- **High contribution barrier:** Large Rust codebase with a steep learning curve for anyone wanting to track down bugs and submit PRs

## Repo health
- **Live (2026-12-03):** Stars: **54,012** · Forks: **4,366** · Open issues/PRs: **541** · Last push: 2026-12-01 · Latest release: **v0.9.5** (2026-10-14)
- Last commit: **November 19, 2026** · Stars: **53,645** · Open issues: **576** · Latest release: **v0.9.5 (October 14, 2026)**
- Assessment: **active** — 53k stars in 8 months, ~2.49 million release downloads, 99 tags, 27 open PRs; lively issue/PR traffic

## Best practices
- **Scenario:** Running parallel agents without missing which one awaits approval → **How to use:** Poll statuses with `herdr agent list`; in scripts, wait until blocked with `herdr agent wait <agent> --until blocked --timeout 300000` and send a notification on timeout.
- **Scenario:** Starting a new agent without disrupting the current pane → **How to use:** First check width with `herdr pane layout --pane "$HERDR_PANE_ID"`; split wide panes right and narrow/tall panes down: `herdr pane split --current --direction right --cwd "$PWD" --no-focus`. `agent start` does **not** create a new layout—it requires an existing empty shell pane.
- **Scenario:** Managing local and remote agents without mixing them up → **How to use:** Repeat the `--machine <label|id>` prefix on every remote command (`herdr --machine dev agent list`). Discover remote IDs on that side; local `w1:p1` and `--current` are invalid remotely.
- **Scenario:** Migrating while keeping tmux habits → **How to use:** Pass the prefix and keybindings from your old `.tmux.conf` to an agent to map into herdr's config; keep the prefix (`ctrl+b`), and simply reattach with `herdr`.
- **Scenario:** Avoiding controlling the wrong pane in automation scripts → **How to use:** Verify you're inside a herdr pane with `test "${HERDR_ENV:-}" = 1` before sending commands; never guess IDs—read them from the `.result` fields returned by `workspace create` / `tab create` / `pane split`.

## Alternatives
- **tmux** — If maturity, stability, and universal server availability are mandatory; you give up agent state tracking and notifications.
- **Zellij** — If you want a community-governed, non-commercial, more settled multiplexer; no agent-native API.
- **cmux (manaflow-ai)** — If you want a Ghostty-based *GUI* terminal on macOS with a built-in browser and vertical tabs; herdr stays a TUI inside the terminal.
- **Ghostty / WezTerm** — If you don't need a multiplexer at all and just want a fast, configurable terminal.
- **Direct agent CLIs** — If you're working with a single agent on a single project; an orchestration layer adds unnecessary overhead.

## Verdict summary
- ✅ **Use:** If you run 2+ coding agents in parallel in the terminal, spend your day wondering "which agent is stuck," run agents on remote machines over SSH, and can handle rapid pre-1.0 churn.
- ❌ **Skip:** If you require a stable, unchanging, community-governed infrastructure; you're under corporate endpoint protection on Windows; or you already manage your agents inside a GUI/IDE.
