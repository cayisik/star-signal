# git-mq — tests and merges parallel Git work through a shared queue

**Repo:** https://github.com/stefanpenner/git-mq · **Language:** Rust · **License:** MIT

## What does it do?
Commits from separate worktrees enter one queue. git-mq tests changes, quarantines failures and pushes passing changes to the target branch.

## Use cases
- Integrate work from several coding agents.
- Distribute builds across remote workers.

## Pros
- The local queue works without GitHub.
- A shared build cache can reduce repeated work.

## Cons
- A hook blocking direct pushes changes team workflows.
- Remote workers and Firecracker isolation require additional infrastructure.

## Repo health
- **Data as of 2026-12-28:** Stars: **159** · Forks: **7** · Open issues/PRs: **1** · Last commit: [2026-12-27](https://github.com/stefanpenner/git-mq/commit/18e878bf480be46053a33203630eda9a5c47fb5c) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/stefanpenner/git-mq)
- Assessment (2026-12-28): Under active development. Pin a commit for reproducible installs.

## Best practices
- **Scenario:** Pilot → **How to use:** Observe how the queue handles a deliberately failing test in a scratch repo.
- **Scenario:** Automation → **How to use:** Use `git mq submit --wait` and inspect the exit status.

## Alternatives
- **GitHub Merge Queue** — hosted queue management.
- **Bors** — review-driven merging.

## Verdict summary
- ✅ **Use:** You want one local test queue across parallel worktrees.
- ❌ **Skip:** You want your hosting provider to operate the entire queue.
