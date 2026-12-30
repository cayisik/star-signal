# git-mq — tests and merges parallel Git work through a shared queue

**Repo:** https://github.com/stefanpenner/git-mq · **Language:** Rust · **License:** MIT

## What does it do?
git-mq is a local merge queue that brings changes into main in order after tests. A developer or agent sends work with `git mq submit`. The queue tries it with the current main branch and merges if tests pass. It runs something like GitHub's merge queue on your own computer.

## Use cases
- Merge changes from several agents in order.
- Block direct pushes to main.
- Run tests on the merged result.
- Try a queue in a local Git repo.

## Pros
- **Protects main:** tests run after a change joins the current branch.
- **Quick start:** begin with `git mq init` and `hook install`.
- **You can wait:** `submit --wait` returns the result to the agent.
- **The queue is visible:** `git mq ui` shows jobs on screen.

## Cons
- **Tests are not isolated by default:** submitted code runs on your computer with your access.
- **GitHub integration is unfinished:** do not count on it as a ready team solution.
- **The local block can be bypassed:** a hook does not replace server branch protection.
- **It depends on one machine:** the queue stops when that computer is off.
- **First release:** data and commands may change at v0.1.0.

## Repo health
- **Data as of 2026-12-30:** Stars: **163** · Forks: **7** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/stefanpenner/git-mq/commit/f0096a68a2bc5f470a73af02ed179961ff7fcf5b) · Latest release: [v0.1.0](https://github.com/stefanpenner/git-mq/releases/tag/v0.1.0) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/stefanpenner/git-mq)
- Assessment (2026-12-30): **active** — v0.1.0 is available, last changed on December 29, 2026. The documentation was reviewed; no queue was run on a repo.

## Best practices
- **Scenario:** First trial → **How to use:** In a small backed-up repo, submit one good change and one that breaks tests.
- **Scenario:** Agent flow → **How to use:** Tell the agent to use `submit --wait` instead of pushing to main.
- **Scenario:** Unknown code → **How to use:** Do not run tests without a separate environment such as Firecracker.

## Alternatives
- **GitHub Merge Queue** — If your team uses GitHub and its plan supports it.
- **Mergify** — If you want cloud rules and queue management.
- **bors-ng** — If you want to study a tested self-hosted merge approach.

## Verdict summary
- ✅ **Use:** If you test and merge changes from several trusted agents on your own machine.
- ❌ **Skip:** If you would run outside code without isolation or need a ready GitHub team queue.
