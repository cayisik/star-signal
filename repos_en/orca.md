# orca — An open-source agent IDE for running and managing multiple coding agents in parallel

**Repo:** https://github.com/stablyai/orca · **Language:** TypeScript (with Rust, Swift, Kotlin) · **License:** MIT

## What does it do?
Orca is a desktop application that lets you launch and manage CLI coding agents powered by your own subscriptions (Claude Code, Codex, OpenCode, Grok, Cursor, and more) from a single interface. It runs each agent isolated in its own git worktree, keeping diff review, browser, terminal, and task list in the same window. It does not provide its own models: you bring your own agents and billing. Includes desktop (macOS/Windows/Linux), mobile (iOS/Android), remote SSH/VM runtime, and a CLI.

## Use cases
- Running multiple agents in parallel worktrees on the same repository
- Reviewing agent output line-by-line on diffs and sending comments directly back to the agent
- Triggering bots from Slack, Linear, or GitHub to fix bugs → tested PRs
- Continuing long-running tasks on an SSH host or VM even when your laptop is closed
- Receiving mobile notifications and replying when an agent needs your input
- Scheduled automations: nightly dependency bumps, weekly triage, flaky test scans

## Pros
- MIT-licensed and free; works with any CLI agent, avoiding model vendor lock-in
- All desktop platforms + mobile app; broad coverage under one roof
- Worktree isolation, orchestration, code review, bots, and CLI in a single product
- Flexible workflows with remote runtime, SSH, and cloud VM support
- Developing rapidly: nearly daily releases, 162k+ stars, 10k+ forks
- Everything in the UI can also be done via CLI; includes a plugin ecosystem

## Cons
- Young and fast-moving project (March 2026): frequent UI/behavior changes and risk of breakage
- Over 11,500 open issues; support and triage may lag behind growth
- Main cost is agent subscriptions/API keys; Orca does not include them
- Mobile and remote connections may route through Orca's relay; not everything stays on your own infrastructure
- Desktop-app-centric: more setup and configuration compared to a pure terminal workflow
- Documentation may struggle to keep pace with rapid changes

## Repo health
- **Data as of 2026-12-22:** Stars: **202,953** · Forks: **13,161** · Open issues/PRs: **15,352** · Last commit: **2026-12-22** · Latest release: **v1.4.318** (2026-12-22) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push on 2026-12-22, v1.4.318 released the same day; the 202,953-star repo ships multiple releases a day and 15,352 open issues/PRs accumulated.

## Best practices
- **Scenario:** 3–4 independent tasks in one repo → assign each task to a separate worktree; if they touch the same file, consolidate under a single coordinator agent.
- **Scenario:** Large, splittable task → assign to a coordinator agent with orchestration; let it distribute work to workers and aggregate results in one place.
- **Scenario:** Code review → leave inline comments on the diff and send them to the agent; have commit/PR descriptions generated from the diff.
- **Scenario:** Long-running tasks → run on remote SSH/VM so they continue while your laptop is closed; monitor from your phone.
- **Scenario:** Recurring maintenance → set up bot schedules/triggers (on PR open, on check failure); customize the bot's `SOUL.md` and `MEMORY.md` files.

## Alternatives
- **Conductor** — macOS-only, closed-source, and closed to new users; if you want a focused loop on a single Mac (no longer recommended).
- **Emdash** — open-source, but maintenance/fixes only; if you want a slower-moving, stable tool.
- **Superset** — commercial agent workspace; if team management and centralized billing matter.
- **Cursor / VS Code + worktree extension** — if you want a familiar editor and full control.
- **Pure terminal: git worktree + tmux/zellij** — minimal dependencies, free, and no UI overhead.

## Verdict summary
- ✅ **Use:** If you want to manage multiple CLI agents in parallel, unify code review + bots + worktrees in one place with an MIT-licensed, cross-platform solution, or need remote/mobile control.
- ❌ **Skip:** If you do routine work with a single agent, want a stable long-term UI/API, require all traffic to stay strictly on your own infrastructure, or want to run models locally.
