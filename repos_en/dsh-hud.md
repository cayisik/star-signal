# dsh-hud — git status, MCP servers, skills, model, and token/context usage in a single panel

**Repo:** https://github.com/a903067276-rgb/dsh-hud · **Language:** JavaScript · **License:** MIT

## What does it do?
Adds a status indicator button to the composer toolbar; clicking it opens a tab in the official right sidebar, or a floating panel on older hosts. The panel shows the git branch, ahead/behind counts, modified/staged/untracked files, per-file `+N/-N` summaries, the last 10 commits, and diffs; alongside connected MCP servers (derived from `mcp__<server>__<tool>` names), enabled skills, model and reasoning effort, session stats (turns, steps, duration, decode tok/s, context usage), and a per-model token breakdown. The button also displays a badge with the count of unread changes.

## Use cases
- Seeing which files changed at a glance before committing.
- Tracking clean vs. dirty repo state in a multi-sub-repo workspace.
- Managing long sessions by monitoring context fill and cache hit rate.
- Verifying which MCP servers are connected and which skills are loaded.
- Viewing your DeepSeek account balance right in the panel (optional, can be disabled).

## Pros
- Git, MCP, skills, model, tokens, and balance in a single panel; no need to open separate tools.
- Change-focused folding and lightweight "fingerprint" refresh result in a single shell call per change in clean repos.
- Reads the `gitdir:` pointer inside `.git` files in worktrees to track the real HEAD; `v1.9.3` fixed the panel silently failing to refresh.
- `v1.9.3` removed the temporary `max-width` patch on the input model selector; the selector now uses its natural width.
- Declares `peerDependencies: ^0.1.7-rc.1 || ^0.2.0-rc.1`; if versions mismatch, the host skips the package with a clear reason.
- Zero dependencies, no build step, read-only; includes `node --test` tests.

## Cons
- **Default outbound network call:** makes an official `GET /user/balance` request using `DEEPSEEK_API_KEY` for balance lookup. The key never leaves the host, but it's a surprise if you expect a strictly local tool; must be disabled with `DSH_HUD_BALANCE=off`.
- Unofficial/relay keys return 401 for balance and the panel displays `--` (#10).
- Open bug on Windows showing phantom "N changes" in clean repos (#9); Linux and Windows are not officially tested.
- All git commands run in a single call inside `bash -c`; watcher overhead can grow on huge directory trees (128-item cap, escape hatch via `DSH_HUD_NO_WATCH=1`).
- Even with the panel closed, 30-second polling continues for the badge.
- Version matrix in the README lags behind: requirements still describe `v1.8.1` while the latest release is `v1.9.3`; npm has a 0.1.0 package under the same name, while the README installs from GitHub.

## Repo health
- **Live (2026-12-03):** Stars: **10** · Forks: **2** · Open issues/PRs: **5** · Last push: 2026-11-19 · Latest release: **v1.9.4** (2026-11-17)
- Last commit: **October 17, 2026** (released October 18) · Stars: **9** · Open issues: **3** · Latest release: **v1.9.3 (October 18, 2026)**, 33 releases total
- Assessment: **maintained** — a mature plugin with 33 releases between August and October, though no commits in 2.5 weeks and three open bugs; 2 contributors, maintained almost single-handedly.

## Best practices
- **Scenario:** Local-only status → **How to use:** Set `DSH_HUD_BALANCE=off` (or `balanceMode: off` in panel settings); no outbound requests will be made.
- **Scenario:** Slowdowns in massive repos → **How to use:** Disable file watching with `DSH_HUD_NO_WATCH=1` and rely on 30-second polling.
- **Scenario:** Worktree/submodule → **How to use:** Install `v1.9.3` or later; verify that the panel refreshes after switching branches.
- **Scenario:** Version compatibility → **How to use:** Pin the tag via `dsh plugin --profile web add "github:a903067276-rgb/dsh-hud#v1.9.3"`; fall back to `v1.4.1` on DSH 0.1.5 and below.

## Alternatives
- **`git status` / `lazygit`** — lighter and full-featured in the terminal if you only need git status.
- **DSH's built-in session/context indicators** — if you don't want an extra layer just for tokens and context.
- **Provider console** — a single source for checking balance without passing your API key to a plugin.

## Verdict summary
- ✅ **Use:** You work in a multi-repo workspace on macOS and want to see git status alongside token/context usage at a glance.
- ❌ **Skip:** You require that your API key is never used for any external call; or you plan to use it daily on Windows.
