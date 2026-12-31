# orca — An open-source agent IDE for running and managing multiple coding agents in parallel

**Repo:** https://github.com/stablyai/orca · **Language:** TypeScript (with Rust, Swift, Kotlin) · **License:** MIT

## What does it do?
Orca is a desktop application that lets you launch and manage CLI coding agents powered by your own subscriptions (Claude Code, Codex, OpenCode, Grok, Cursor, and more) from a single interface. It runs each agent isolated in its own git worktree, keeping diff review, browser, terminal, and task list in the same window. It does not provide its own models: you bring your own agents and billing. Includes desktop (macOS/Windows/Linux), mobile (iOS/Android), remote SSH/VM runtime, and a CLI.

**Repository layout.** Of 51424 files in the [inspected Git tree](https://github.com/stablyai/orca/tree/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345), 15 sit at the root. Leading directories by file count include `src/` (43728), `mobile/` (4730) and `config/` (1104). The most frequent extensions under `src/` account for 38118 `.ts`, 4779 `.tsx` and 328 `.json` files. 5245 source files match test naming patterns, including [tests/playwright.config.ts](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/tests/playwright.config.ts) and [tests/playwright-is-agent.ts](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/tests/playwright-is-agent.ts). This counts files, not test cases or coverage. There are 66 GitHub Actions definitions. See [.github/workflows/pr.yml](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/.github/workflows/pr.yml) and [.github/workflows/e2e.yml](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/.github/workflows/e2e.yml) for triggers and runner environments.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/stablyai/orca/commits/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/) fall on a single date, 2026-12-30. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-30 · e8c9a6b](https://github.com/stablyai/orca/commit/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345) — 1 additions and 0 deletions across 1 file. Files touched — `config/unused-file-baseline.txt`.

- [2026-12-30 · 377ba76](https://github.com/stablyai/orca/commit/377ba76854f9c45f64dbd0477b160ec6bf1ed328) — 1291 additions and 204 deletions across 29 files. The largest line changes were in `src/renderer/src/components/editor/save/queue/editor-save-wake.test.ts` and `src/renderer/src/components/editor/save/queue/editor-save-queue.ts`.

## Best practices
- **Scenario:** 3–4 independent tasks in one repo → assign each task to a separate worktree; if they touch the same file, consolidate under a single coordinator agent.
- **Scenario:** Large, splittable task → assign to a coordinator agent with orchestration; let it distribute work to workers and aggregate results in one place.
- **Scenario:** Code review → leave inline comments on the diff and send them to the agent; have commit/PR descriptions generated from the diff.
- **Scenario:** Long-running tasks → run on remote SSH/VM so they continue while your laptop is closed; monitor from your phone.
- **Scenario:** Recurring maintenance → set up bot schedules/triggers (on PR open, on check failure); customize the bot's `SOUL.md` and `MEMORY.md` files.

**Worked example.** Assign an interface edit and a dependent test review separately. Record the revision seen by the reviewer. Revisit reviews after the edit lands and verify the workspace when returning from mobile.

Related source — [Casks/orca.rb](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/Casks/orca.rb).

## Alternatives

- **[bento](https://star-signal.winternai.workers.dev/en/repos/bento/)** — An IDE that runs parallel coding agents in separate Git worktrees.
- **[t3code](https://star-signal.winternai.workers.dev/en/repos/t3code/)** — control panel to manage coding agents like Claude Code / Codex from a single UI on any device.
- **[freemux](https://star-signal.winternai.workers.dev/en/repos/freemux/)** — A Rust terminal interface for coordinating coding agents.
- **[herdr](https://star-signal.winternai.workers.dev/en/repos/herdr/)** — terminal workspace where coding agents live.
- **[infinitary-apps](https://star-signal.winternai.workers.dev/en/repos/infinitary-apps/)** — A desktop app for coordinating multiple AI agents.
- **[OpenFactory](https://star-signal.winternai.workers.dev/en/repos/OpenFactory/)** — Distribute work from a single terminal using coding subscriptions from several providers.
- **[alma](https://star-signal.winternai.workers.dev/en/repos/alma/)** — GUI client that shows herdr coding agents as chats and is itself a multi-provider agent harness for desktop and phone.
- **[omux](https://star-signal.winternai.workers.dev/en/repos/omux/)** — native terminal for managing fleets of Claude Code and Codex sessions on Mac.

## Verdict summary
- ✅ **Use:** If you want to manage multiple CLI agents in parallel, unify code review + bots + worktrees in one place with an MIT-licensed, cross-platform solution, or need remote/mobile control.
- ❌ **Skip:** If you do routine work with a single agent, want a stable long-term UI/API, require all traffic to stay strictly on your own infrastructure, or want to run models locally.
