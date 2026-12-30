# git-mq — tests and merges parallel Git work through a shared queue

**Repo:** https://github.com/stefanpenner/git-mq · **Language:** Rust · **License:** MIT

## What does it do?
git-mq is a local merge queue that brings changes into main in order after tests. A developer or agent sends work with `git mq submit`. The queue tries it with the current main branch and merges if tests pass. It runs something like GitHub's merge queue on your own computer.

Two agents may pass tests alone but break a project when joined. A queue tries each task on the newest main branch in order. Green work lands and broken work enters quarantine. If a group fails, it can split the group to find the cause.

Source stays in another working tree. `git mq submit --wait` waits and returns success or failure by number, so an agent knows whether its work truly landed. Then `git mq sync` moves other trees to current main.

The project says queue control adds about 40 milliseconds. That is not test time: a five-minute test still needs five minutes. The gain is keeping broken work off main and avoiding repeated manual checks by agents. Work across several machines is still a proposal.

## Use cases
- Merge changes from several agents in order.
- Block direct pushes to main.
- Run tests on the merged result.
- Try a queue in a local Git repo.
- Leave a working main branch after agents run overnight.
- Notice two tasks touching one file before sending.
- Return a short failure note to an agent.

## Pros
- **Protects main:** tests run after a change joins the current branch.
- **Quick start:** begin with `git mq init` and `hook install`.
- **You can wait:** `submit --wait` returns the result to the agent.
- **The queue is visible:** `git mq ui` shows jobs on screen.
- **Folders may be reused:** ready working trees reduce setup before each task.
- **Impact can be asked:** `git mq impact` says which targets need checking and whether two branches clash.
- **Status is visible:** waiting, checking, landed and quarantined work are separate, with a read-only screen option.
- **Some rules were modeled:** Lean and TLA+ study queue, lease and split behavior, though this does not prove the full program faultless.

## Cons
- **Tests are not isolated by default:** submitted code runs on your computer with your access.
- **GitHub integration is unfinished:** do not count on it as a ready team solution.
- **The local block can be bypassed:** a hook does not replace server branch protection.
- **It depends on one machine:** the queue stops when that computer is off.
- **First release:** data and commands may change at v0.1.0.
- **Bad tests make a bad queue:** two faulty changes will land in order if nobody checks their result.
- **Local work needs care:** full disk, a sleeping computer or a stuck test may stop every agent.
- **Tree rules take practice:** the project keeps its main folder for queue work and changes code in separate trees.

## Repo health
- **Data as of 2026-12-30:** Stars: **163** · Forks: **7** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/stefanpenner/git-mq/commit/f0096a68a2bc5f470a73af02ed179961ff7fcf5b) · Latest release: [v0.1.0](https://github.com/stefanpenner/git-mq/releases/tag/v0.1.0) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/stefanpenner/git-mq)
- Assessment (2026-12-30): **active** — v0.1.0 is available, last changed on December 29, 2026. The documentation was reviewed; no queue was run on a repo.

## Best practices
- **Scenario:** First trial → **How to use:** In a small backed-up repo, submit one good change and one that breaks tests.
- **Scenario:** Agent flow → **How to use:** Tell the agent to use `submit --wait` instead of pushing to main.
- **Scenario:** Unknown code → **How to use:** Do not run tests without a separate environment such as Firecracker.
- **Scenario:** First rule → **How to use:** Use quick lint and one important test. A command such as `echo ok` cannot measure queue value.
- **Scenario:** Conflict trial → **How to use:** Make two small branches change one function. Check that the second is tested again after the first lands.
- **Scenario:** Quarantine → **How to use:** Give an agent failed commit and repeat command, not only error text. Do not merge quarantined work by hand.
- **Scenario:** Computer restart → **How to use:** Stop with two tasks waiting. Confirm neither disappears nor lands twice after opening again.
- **Scenario:** Remote repo → **How to use:** Block direct pushes on GitHub as well as with a local hook. Try from another computer.
- **Scenario:** Isolation → **How to use:** Use a short-lived runner without network for outside code. Do not mount home, SSH key or cloud settings.
- **Scenario:** Agent connection → **How to use:** Open the queue with `git mq mcp`, first in a test repo. Sending work and changing main-branch rules should not be the same permission.
- **Scenario:** Dashboard → **How to use:** Set `GIT_MQ_UI_READ_ONLY=1` when others will watch, so a viewer cannot cancel work by mistake.
- **Scenario:** Weekly summary → **How to use:** Use `git mq stats` for waiting, failures and quarantine. If quarantine grows, repair the test that breaks most often before adding another agent.

## Alternatives
- **GitHub Merge Queue** — If your team uses GitHub and its plan supports it.
- **Mergify** — If you want cloud rules and queue management.
- **bors-ng** — If you want to study a tested self-hosted merge approach.
- **GitLab Merge Trains** — If your team uses GitLab and leaves the order to a server.
- **Trunk Merge** — If a managed queue for several PRs is enough.

## Verdict summary
- ✅ **Use:** If you test and merge changes from several trusted agents on your own machine.
- ❌ **Skip:** If you would run outside code without isolation or need a ready GitHub team queue.
