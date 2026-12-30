# ohmyGO — checks for agent edits in Go projects

**Repo:** https://github.com/boracomet/ohmyGO · **Language:** Go · **License:** MIT

## What does it do?
ohmyGO is a command line tool and agent skill that looks for common faults in Go code written by AI agents. It checks 18 rules, such as ignored errors, goroutines that never stop and `panic` inside libraries. The `gate` command runs tests and other checks in one sequence.

## Use cases
- Check Go code written by an agent.
- Set a shared quality gate in CI.
- Move an old app to Go piece by piece.
- Measure space used by the Go cache.

## Pros
- **Reads code structure:** rules use the Go syntax tree instead of plain text search.
- **Does not hide missing tools:** an unavailable check appears as `degraded`, not `pass`.
- **Notices new dependencies:** packages added by an agent are compared with the previous `go.mod`.
- **Works without an agent:** it is one Go program with a GitHub Action and JSON output.

## Cons
- **Hook setup may crash:** `hooks.Install` fails when a settings file contains only `null`; the fix list is open ([#3](https://github.com/boracomet/ohmyGO/issues/3)).
- **A Windows test has trouble:** `hooks.TestStop` failed in the same review.
- **The score does not prove quality:** getting 100 does not show that business logic is right.
- **Old projects may produce many warnings;** fixing all of them in one day is risky.
- **Maintenance was short:** main has not changed since December 8.

## Repo health
- **Data as of 2026-12-30:** Stars: **146** · Forks: **6** · Open issues/PRs: **1** · Last commit: [2026-12-08](https://github.com/boracomet/ohmyGO/commit/da37be8e19d9a715259c2c26d3ee485f0db5c95f) · Latest release: [v0.3.1](https://github.com/boracomet/ohmyGO/releases/tag/v0.3.1) (2026-12-07) · Last push: 2026-12-08 · Archived: no · [GitHub](https://github.com/boracomet/ohmyGO)
- Assessment (2026-12-30): **quiet** — opened on December 5, 2026, last changed on December 8; v0.3.1 was released. The documentation and item were reviewed; no audit was run.

## Best practices
- **Scenario:** First audit → **How to use:** Get a report only with `ohmygo audit --cwd` and leave automatic fixes for later.
- **Scenario:** CI → **How to use:** If `gate` says `degraded`, install the missing tool; do not count it as success.
- **Scenario:** Porting → **How to use:** Save real outputs from the old program and compare each Go part with them.

## Alternatives
- **golangci-lint** — If you want many rule choices and a mature Go checker.
- **go vet** — If basic checks supplied with Go are enough.
- **Staticcheck** — If you want strong static review without an agent flow.

## Verdict summary
- ✅ **Use:** If agents write your Go code and you want the same checks on every change.
- ❌ **Skip:** If golangci-lint, race tests and security scans already run regularly in CI.
