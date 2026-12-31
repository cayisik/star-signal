# Bento — An IDE that runs parallel coding agents in separate Git worktrees

**Repo:** https://github.com/ThreeDotsLabs/bento · **Language:** Go · **License:** GPL-3.0-only

## What does it do?
Bento creates a branch and worktree for each task and starts an agent. You can review changes, leave comments for the agent and open a pull request in the same window.

The threat model discusses runtime boundaries. Release verification addresses who produced a package and where. Confirming package origin does not establish the trustworthiness of each project it will run. Relevant files — [THREAT-MODEL.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/THREAT-MODEL.md) and [VERIFYING.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/VERIFYING.md).

**Repository layout.** Of 3953 files in the [inspected Git tree](https://github.com/ThreeDotsLabs/bento/tree/6d609c07da6cf4af5006776958286d14beb0d565), 11 sit at the root. Leading directories by file count include `internal/` (3407), `third_party/` (348) and `cmd/` (72). The most frequent extensions under `internal/` account for 3257 `.go`, 51 `.ttf` and 30 `.md` files. 8 source files match test naming patterns, including [backend/analytics/internal/bq/bq_test.go](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/backend/analytics/internal/bq/bq_test.go) and [backend/analytics/internal/views/views_test.go](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/backend/analytics/internal/views/views_test.go). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/build.yml](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/.github/workflows/build.yml) and [.github/workflows/reopen.yml](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/.github/workflows/reopen.yml) for triggers and runner environments.

If a task keeps a machine awake, observe lid closure, power changes and cleanup at completion. Separate a session waiting hours for human input from a build using the processor. On a laptop, this distinction affects battery life and whether unattended work can finish.

Include the repository in task labels when branch names repeat across projects. This makes selecting the right diff easier.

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

**Development history.** The [17 commits examined on the default branch](https://github.com/ThreeDotsLabs/bento/commits/6d609c07da6cf4af5006776958286d14beb0d565/) span 11 distinct dates from 2026-11-12 through 2026-12-30. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-22 · df43e10](https://github.com/ThreeDotsLabs/bento/commit/df43e102e5c221f3c1b9c97a36e0cd774dba925f) — 9338 additions and 943 deletions across 104 files. The largest line changes were in `internal/docs/pages/reference/settings.md` and `internal/docs/pages/reference/space-yml.md`.

- [2026-12-22 · 945b202](https://github.com/ThreeDotsLabs/bento/commit/945b2027f7f6d6c6369de0b2390547ba3d8cc7d9) — 10440 additions and 2442 deletions across 297 files. The largest line changes were in `internal/analytics/reportpb/usage.pb.go` and `internal/remenvapi/remenvv1/stream.pb.go`.

## Best practices

**Accounting for shared resources**

For Bento tasks, track branch, worktree and service address together. Keep original identifiers when combining records. Equal names may refer to different tasks and distinct names to the same resource. Double counting inflates daily totals and obscures origin. Keep per-source summaries alongside combined totals.

Feed the revised data example from one worktree into the component in another. Independent passing tests can miss renamed keys, missing fields and null values. Record dependencies in task descriptions before both agents build against an obsolete contract.

- **Scenario:** Task assignment → **How to use:** Give each agent its own module and acceptance test.
- **Scenario:** Review → **How to use:** Flag a missing error case in the diff and request a regression test.
- **Scenario:** Integration → **How to use:** Update the second branch after merging the first and rerun tests.

**Worked example.** Have two tasks edit distinct files in separate worktrees and start the same development server. Git changes can stay isolated while ports collide. Assign each task a distinct address and temporary data directory. Test the merged branch after both individual checks pass. Shared configuration conflicts may surface only then.

**Scope.** We inspected [README.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/CONTRIBUTING.md) and [SECURITY.md](https://github.com/ThreeDotsLabs/bento/blob/6d609c07da6cf4af5006776958286d14beb0d565/SECURITY.md).

## Alternatives

- **[orca](https://star-signal.winternai.workers.dev/en/repos/orca/)** — An open-source agent IDE for running and managing multiple coding agents in parallel.
- **[t3code](https://star-signal.winternai.workers.dev/en/repos/t3code/)** — control panel to manage coding agents like Claude Code / Codex from a single UI on any device.

## Verdict summary
- ✅ **Use:** If you review several agents’ changes on Linux or an Apple silicon Mac.
- ❌ **Skip:** If you need Windows or Intel Mac support.
