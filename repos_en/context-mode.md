# context-mode — Local search over tool output for coding agents

**Repo:** https://github.com/mksglu/context-mode · **Language:** JavaScript · **License:** Elastic License 2.0

## What does it do?
Context Mode stores long command results in a SQLite database for each project. An agent can search for an error name and retrieve matching lines without reading the entire test log.

The tools guide separates ctx_execute and batch work. Offline replay in the benchmark helps compare output volumes under fixed inputs. Live trials also capture when an agent decides to search. Relevant files — [docs/tools.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/docs/tools.md) and [bench/RESULTS.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/bench/RESULTS.md).

**Setup.** See [package.json](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/package.json) for the declared environment. Version constraint — `node >=24.15.0`. Package scripts include `build`, `build:release` and `typecheck`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 896 files in the [inspected Git tree](https://github.com/mksglu/context-mode/tree/e50fccc267e9628b595dedbc66704bd542ac12c8), 11 sit at the root. Leading directories by file count include `e2e/` (252), `bench/` (177) and `src/` (149). The most frequent extensions under `e2e/` account for 160 `.json`, 76 `.mjs` and 15 `.txt` files. 48 source files match test naming patterns, including [tests/0019-cli.test.mjs](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/tests/0019-cli.test.mjs) and [tests/0002-store.test.mjs](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/tests/0002-store.test.mjs). This counts files, not test cases or coverage. There are 6 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/.github/workflows/ci.yml) and [.github/workflows/weekly.yml](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/.github/workflows/weekly.yml) for triggers and runner environments.

Distinguish the job timeout from that of the calling tool. Extending one deadline cannot keep an outer client from ending its own wait sooner.

Keep project directories visible when searching two logs in one session. Different codebases often share exception names.

## Use cases
- Count failing tests by error type.
- Extract just the changed fields from an API response.
- Search the same document for several questions.

## Pros
- FTS5 search works offline after setup.
- Code Mode lets the agent process data and print only the computed result.
- Separate project indexes narrow the search scope.

## Cons
- Requires Node.js 24.15.0 or later.
- Raw results persist on disk, potentially including secrets in logs.
- The reported reduction in response bytes does not measure total token savings.

## Repo health
- **Data as of 2026-12-28:** Stars: **44,960** · Forks: **2,960** · Open issues/PRs: **51** · Last commit: [2026-12-28](https://github.com/mksglu/context-mode/commit/7477d88f8c48c28bf9e672254bc431e60c1d8717) · Latest release: [v2.2.25](https://github.com/mksglu/context-mode/releases/tag/v2.2.25) (2026-12-25) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/mksglu/context-mode)
- Assessment (2026-12-28): Frequently updated. Check compatibility in a sample session with your agent.

**Development history.** The [30 commits examined on the default branch](https://github.com/mksglu/context-mode/commits/e50fccc267e9628b595dedbc66704bd542ac12c8/) span 5 distinct dates from 2026-12-26 through 2026-12-30. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · e50fccc](https://github.com/mksglu/context-mode/commit/e50fccc267e9628b595dedbc66704bd542ac12c8) — 58 additions and 31 deletions across 22 files. The largest line changes were in `e2e/golden/GP4/timeout-line-names-a-route-that-returns-the-output.json` and `docs/architecture/modules/04-tools-exec.md`.

- [2026-12-30 · dfc1097](https://github.com/mksglu/context-mode/commit/dfc10970495a5baf1966015ab75ea8c49e6e1c1a) — 53 additions and 0 deletions across 2 files. Files touched — `tests/prd9-sandbox.test.mjs` and `e2e/cases/GP4-execute.e2e.mjs`.

- [2026-12-30 · a83ffa2](https://github.com/mksglu/context-mode/commit/a83ffa2990c9edf24938900ad706f21929f4cdfa) — 6 additions and 6 deletions across 8 files. The largest line changes were in `stats.json` and `README.md`.

## Best practices

**Checking retrieval against the source**

For context-mode, query the build log alongside the test summary from the preceding run. Build a small reference set with one unique answer, one ambiguous term and one answer absent from the source. The last case matters because a system that always returns something can pass off a nearby match as a correct answer. Record the expected empty result in advance.

Rerun a fixed command and check that an earlier failure is not reported as current. A timestamp or task label can distinguish runs. Ask about the latest run at session end and preserve ordering in handoff notes.

- **Scenario:** Debugging → **How to use:** Find the first error and inspect preceding warnings.
- **Scenario:** Evaluation → **How to use:** Compare total tokens for the same task with the plugin enabled and disabled.

**Worked example.** A build log with a thousand lines may name different files in the first error and the closing summary. Query the first error, preceding command and exit code separately. Locate each answer in the original file. A small context footprint helps only when all three facts remain retrievable. Reuse the error name in a second build to check for stale matches.

**Scope.** We inspected [README.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/CONTRIBUTING.md) and [install.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/install.md).

## Alternatives
Known strings suit ripgrep and stable JSON fields suit jq. An index helps when later queries depend on earlier answers. Amortize ingestion across the whole session.

- **ripgrep** — for one-off text searches.
- **jq** — for filtering JSON with a known structure.

## Verdict summary
- ✅ **Use:** If your agent repeatedly revisits large results.
- ❌ **Skip:** If retaining raw output locally is prohibited.
