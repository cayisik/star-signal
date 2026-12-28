# Bento — An IDE that runs parallel coding agents in separate Git worktrees

**Repo:** https://github.com/ThreeDotsLabs/bento · **Language:** Go · **License:** GPL-3.0-only

## What does it do?
Bento creates a branch and worktree for each task and starts an agent. You can review changes, leave comments for the agent and open a pull request in the same window.

## Use cases
- Tackle two unrelated bugs concurrently.
- Find agents waiting for approval.
- Test changes in a terminal.
- Send review comments to an agent.

## Pros
- Switch tasks without stashing changes.
- The overview highlights agents awaiting input.
- The editor and diff viewer share a workspace.
- No Bento account is required.

## Cons
- Still in beta with no Windows release yet.
- Macs require Apple silicon and macOS 12 or later.
- A supported agent requires separate installation.
- Tasks editing the same lines can still conflict at merge time.

## Repo health
- **Data as of 2026-12-28:** Stars: **155** · Forks: **7** · Open issues/PRs: **21** · Last commit: [2026-12-22](https://github.com/ThreeDotsLabs/bento/commit/df43e102e5c221f3c1b9c97a36e0cd774dba925f) · Latest release: [v0.2.5](https://github.com/ThreeDotsLabs/bento/releases/tag/v0.2.5) (2026-12-22) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/ThreeDotsLabs/bento)
- Assessment (2026-12-27): active beta. Users report sign-in persistence issues with Podman on Linux.

## Best practices
- **Scenario:** Task assignment → **How to use:** Give each agent its own module and acceptance test.
- **Scenario:** Review → **How to use:** Flag a missing error case in the diff and request a regression test.
- **Scenario:** Integration → **How to use:** Update the second branch after merging the first and rerun tests.

## Alternatives
- **Git worktree** — for managing checkouts manually in the terminal.
- **VS Code** — for keeping your existing extension setup.

## Verdict summary
- ✅ **Use:** If you review several agents’ changes on Linux or an Apple silicon Mac.
- ❌ **Skip:** If you need Windows or Intel Mac support.
