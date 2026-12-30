# ohmyGO — checks for agent edits in Go projects

**Repo:** https://github.com/boracomet/ohmyGO · **Language:** Go · **License:** MIT

## What does it do?
ohmyGO is a command line tool and agent skill that looks for common faults in Go code written by AI agents. It checks 18 rules, such as ignored errors, goroutines that never stop and `panic` inside libraries. The `gate` command runs tests and other checks in one sequence.

`audit` reads Go structure, not only the word "panic". It knows which function and type contain a line. It still cannot see every wrong database result or missing user permission, so use its report to begin a review rather than finish one.

`gate` runs other tools in order. If golangci-lint is missing, it says "degraded", not "passed". When moving old code, it suggests a profile and then comparison on equal inputs. This is safer than rewriting a program only because Go is popular.

The sample has two errors and seven warnings. Fixing them moves its score from 70 to 100, although `go vet` accepts both versions. The tool therefore looks for code that builds but may be hard to maintain. A score of 100 only says these rules pass, not that the program gives correct answers.

## Use cases
- Check Go code written by an agent.
- Set a shared quality gate in CI.
- Move an old app to Go piece by piece.
- Measure space used by the Go cache.
- Try a new team rule before adopting a large package.
- Catch an outside module an agent added in a PR.
- Learn what filled a build cache before clearing it.

## Pros
- **Reads code structure:** rules use the Go syntax tree instead of plain text search.
- **Does not hide missing tools:** an unavailable check appears as `degraded`, not `pass`.
- **Notices new dependencies:** packages added by an agent are compared with the previous `go.mod`.
- **Works without an agent:** it is one Go program with a GitHub Action and JSON output.
- **Its example is tested:** the before and after code keep expected warnings and a score moving from 70 to 100.
- **Automatic repairs stay narrow:** `fix --apply` handles two exact formatting edits and leaves risky panic decisions to judgment.
- **It is one program:** use Homebrew, a GitHub package or `go install`; an agent skill has its own setup command.
- **CI can read it:** exit codes and JSON avoid relying on colored terminal text.

## Cons
- **Hook setup may crash:** `hooks.Install` fails when a settings file contains only `null`; the fix list is open ([#3](https://github.com/boracomet/ohmyGO/issues/3)).
- **A Windows test has trouble:** `hooks.TestStop` failed in the same review.
- **The score does not prove quality:** getting 100 does not show that business logic is right.
- **Old projects may produce many warnings;** fixing all of them in one day is risky.
- **Maintenance was short:** main has not changed since December 8.
- **Rules may age:** new Go syntax can create false warnings or missed faults in an older checker.
- **A repair may change meaning:** correct `fmt.Errorf` syntax can preserve an error detail you intended to hide.
- **Setup changes agent files:** people installing hooks must review which existing settings are altered.

## Repo health
- **Data as of 2026-12-30:** Stars: **146** · Forks: **6** · Open issues/PRs: **1** · Last commit: [2026-12-08](https://github.com/boracomet/ohmyGO/commit/da37be8e19d9a715259c2c26d3ee485f0db5c95f) · Latest release: [v0.3.1](https://github.com/boracomet/ohmyGO/releases/tag/v0.3.1) (2026-12-07) · Last push: 2026-12-08 · Archived: no · [GitHub](https://github.com/boracomet/ohmyGO)
- Assessment (2026-12-30): **quiet** — opened on December 5, 2026, last changed on December 8; v0.3.1 was released. The documentation and item were reviewed; no audit was run.

## Best practices
- **Scenario:** First audit → **How to use:** Get a report only with `ohmygo audit --cwd` and leave automatic fixes for later.
- **Scenario:** CI → **How to use:** If `gate` says `degraded`, install the missing tool; do not count it as success.
- **Scenario:** Porting → **How to use:** Save real outputs from the old program and compare each Go part with them.
- **Scenario:** Reducing a report → **How to use:** Choose one package and five serious warnings. Fixing one hundred old notes in a day can create new faults.
- **Scenario:** Exceptions → **How to use:** Write reason and date for a deliberate `init()`. Do not silence it without explanation.
- **Scenario:** Moving into CI → **How to use:** Keep reports informational for a week, then block important rules. Do not stop a team with all 18 at once.
- **Scenario:** New module → **How to use:** Read `go.mod` difference, package owner and real use. A warning asks you to look; it does not prove the package is bad.
- **Scenario:** Speed → **How to use:** Collect two real workloads before a rewrite. One fast function does not mean the service became twice as fast.
- **Scenario:** Hook → **How to use:** Back up Claude or Codex settings. Test setup separately until the crash with a `null` file is fixed.
- **Scenario:** Pull request → **How to use:** Use `--base origin/main` to inspect changed work. Keep old problems on another list instead of making one contributor clean all history.
- **Scenario:** Cache → **How to use:** Read `doctor` before running `clean`. Removing a large build cache frees space but also explains why the next build may be slower.

## Alternatives
- **golangci-lint** — If you want many rule choices and a mature Go checker.
- **go vet** — If basic checks supplied with Go are enough.
- **Staticcheck** — If you want strong static review without an agent flow.
- **Revive** — If you want more flexible style and behavior rules for Go.
- **govulncheck** — If you mainly need known security faults in used modules.

## Verdict summary
- ✅ **Use:** If agents write your Go code and you want the same checks on every change.
- ❌ **Skip:** If golangci-lint, race tests and security scans already run regularly in CI.
