# t3code — control panel to manage coding agents like Claude Code / Codex from a single UI on any device

**Repo:** https://github.com/pingdotgg/t3code · **Language:** TypeScript (+ native Rust components) · **License:** MIT (code; brand/logo separate and protected)

## What does it do?
t3code doesn't build its own agent; it drives agents already installed and logged in on your machine (Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Kiro, Pi, fx, anything ACP-compatible) from a single fast UI. The agents run on your machine while t3code acts as a "control plane" made of a server + clients (desktop, web, iOS, Android): you can start a thread at your desk and approve it from your phone. Each thread can run in its own git worktree; you inspect the diff and commit + push + open a PR in one click.

## Use cases
- Running multiple agent threads in parallel on the same repo, each isolated in its own worktree
- Approving and steering long-running jobs (VPS, home server, Mac mini) remotely from a phone or browser
- Switching models/agents mid-thread: handing off work started by Claude to Codex
- Reviewing agent output as a diff and turning it into a PR (without typing `git` in a terminal)
- Using Claude Code + Codex + Antigravity subscriptions in one place with your own tokens (no token reselling)
- Connecting external agents over MCP to join the same thread fleet (docs/user/outside-agents.md)

## Pros
- **Uses your existing subscriptions:** no API-key markup or reseller; reuses your existing Claude/Codex logins with a transparent cost model.
- **Remote work is genuinely solved:** `t3 up` brings up the server; connect over LAN, Tailscale, or T3 Connect. Approve from your phone without wrestling with a shell/SSH.
- **Serious provider abstraction:** separate adapters per agent under `packages/provider-*`; the UI reads capabilities rather than agent names. Adding a new agent is architecturally clean.
- **Disciplined architecture:** Effect-based, event-sourced orchestration; command approval = durable intent + single-transaction commit. Documentation (docs/internals) is far better than typical OSS.
- **Speed treated as a requirement:** performance is measured, "a dropped frame is a bug"—a different mindset from most Electron apps.
- **MIT + freedom to fork:** you can take the code and fork it under your own brand (only the name/logo cannot be used).

## Cons
- **Doesn't work standalone:** not an agent by itself; requires at least one agent installed and signed in. Not a solution if you don't know how to set up an agent.
- **Still 0.1.x:** multiple nightly builds ship per day, with behavior/UI drift between versions. Fragility shows up most in provider adapters: open regressions include the Antigravity quota bar, OpenCode permission patterns being ignored, and Codex shadow-home.
- **Massive volume, thin triage:** ~4,000 open issues; the README explicitly states "review capacity is limited, small focused fixes get merged, feature requests need an approved discussion first." Don't expect your own bug to get fixed quickly.
- **Checkered telemetry history:** v0.1.11 was observed hashing OpenAI/Claude account IDs on first launch and sending them to `ingest.t3.codes` (verified with mitmproxy). It later switched to a random install ID and added `DO_NOT_TRACK` support, but it remains on by default and a user-facing toggle in settings is still an open issue.
- **High contribution overhead:** pnpm workspace + Electron + native Rust components, exact Node version pinned (`26.13.1`), ~1.2 GB repo. Heavy even for developers looking to fork.
- **T3 Connect cloud relay is a commercial gate:** free tier covers 3 machines; 10 machines require T3 Chat Pro, 100 require Premier. Bypassable via self-hosting/Tailscale, so not "completely free".

## Repo health
- **Data as of 2026-12-22:** Stars: **107,991** · Forks: **17,975** · Open issues: **2,117** · Open PRs: **3,442** (total 5,560) · Last commit: **2026-12-22** · Latest release: **v0.1.17** (2026-12-19; nightlies daily) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — extraordinarily fast; in 19 days stars rose from 87.8k to 108k while the open issues/PRs queue reached 5,560. Contributions: 475 registered contributors (1,839 with anonymous emails); v0.1.17 = 2,562 changes / 240 contributors; in the last 7 days 1,269 issues opened / 1,119 closed, 4,908 PRs opened / 3,020 merged; npm `t3` package ~46.6k downloads/week (14–20 Dec).

## Best practices
- **Scenario:** Running agents on a home Mac mini / VPS and approving from your phone during the day → start the server on that machine with `t3 up`, connect via Tailscale, and pair the mobile app. Prefer Tailscale to avoid T3 Connect's 3-machine cap.
- **Scenario:** Running a long refactor with an agent → start the thread in its own worktree, inspect the diff inside t3code when done, and open the PR from there. Don't dirty the main checkout.
- **Scenario:** An agent gets stuck → switch models mid-thread; hand the job to Codex instead of re-explaining the same context.
- **Scenario:** Privacy priority → add `export DO_NOT_TRACK=1` to your shell profile before installing; for sensitive repos, also block `ingest.t3.codes` at the network level.
- **Scenario:** Version fragility → stay on the stable (`v0.1.x`) channel instead of nightlies; if a provider regression blocks your workflow, pin the version rather than blindly updating just to "stay current".

## Alternatives

- **[alma](https://star-signal.winternai.workers.dev/en/repos/alma/)** — GUI client that shows herdr coding agents as chats and is itself a multi-provider agent harness for desktop and phone.
- **[cindy](https://star-signal.winternai.workers.dev/en/repos/cindy/)** — Open-source desktop and mobile client for Claude Code, Codex and Pi.
- **[bento](https://star-signal.winternai.workers.dev/en/repos/bento/)** — An IDE that runs parallel coding agents in separate Git worktrees.
- **[orca](https://star-signal.winternai.workers.dev/en/repos/orca/)** — An open-source agent IDE for running and managing multiple coding agents in parallel.
- **[infinitary-apps](https://star-signal.winternai.workers.dev/en/repos/infinitary-apps/)** — A desktop app for coordinating multiple AI agents.

## Verdict summary
- ✅ **Use:** If you manage multiple coding agents (especially Claude Code + Codex) in one place, want remote/mobile approval flows, want to pair git worktree + PR loops with agents, and value MIT licensing and forkability.
- ❌ **Skip:** If no agent is installed or you're happy with a single provider, if you expect a stable (1.x) tool with zero surprises, if telemetry enabled by default violates your org policy, or if you plan to fork and ship your own product (brand restrictions + 1.2 GB/monorepo overhead).
