# dsh_workflow — Orchestration layer turning DSH's one-off multi-agent calls into persistent, manageable workflows

**Repo:** https://github.com/omdsh-dev/dsh_workflow · **Language:** TypeScript · **License:** MIT

## What does it do?
DSH's built-in `workflow` tool essentially says "run a few tasks in parallel this once"; `dsh_workflow` adds naming, persistence, reruns, pausing, cost tracking, and auditing on top of it. It is not a separate agent engine, but an orchestration layer using DSH's `ctx.subagents`, Session, jobs, and approval mechanisms. Workflows are defined as "capsules" consisting of manifest + source + inputs + requirements; generated scripts run in a QuickJS/WASM sandbox with JSON-only capabilities.

**Setup.** See [package.json](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/package.json) for the declared environment. Version constraint — `node >=24.9.0`. The dependency list includes `quickjs-emscripten`. Package scripts include `build`, `check:compatibility`, `check:dsh-load` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 83 files in the [inspected Git tree](https://github.com/omdsh-dev/dsh_workflow/tree/2c4d263ead8f3931721f46b7f4349cdc06764949), 17 sit at the root. Leading directories by file count include `lib/` (26), `src/` (13) and `tests/` (13). The most frequent extensions under `lib/` account for 13 `.ts` and 13 `.js` files. 13 source files match test naming patterns, including [tests/dsh.spec.ts](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/tests/dsh.spec.ts) and [tests/store.spec.ts](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/tests/store.spec.ts). This counts files, not test cases or coverage.

## Use cases
- Saving recurring parallel research/synthesis patterns as named workflows such as `parallel-investigation`.
- Wiring code review into a packeted flow with `/workflow review --risk high --test-evidence "pnpm test"`.
- Pausing a long-running job by `run id` and resuming from cache with `resume-run`.
- Sharing team workflows under `.dsh/workflows` while keeping personal ones in `$DSH_HOME/workflows`.
- Enforcing cost and permission limits via `maxAgents`, `maxConcurrency`, token budgets, and `approvalMode`.
- Inspecting `.dsh/workflow-runs/<id>/events.jsonl`, `results/`, and `artifacts/` logs for auditing.

## Pros
- **Serious sandbox:** generated scripts run in QuickJS/WASM; imports, `process`, filesystem, shell, network, and timers are rejected by static policy, exposing only JSON RPC to the host.
- **Persistent run store:** `run.json`, `events.jsonl`, result cache, and artifacts live on disk; `resume-run` skips completed steps, and `prune` cleans them up.
- **Built-in content:** includes two built-ins (`parallel-investigation` and `scoped-review`) plus six standard patterns.
- **Concrete verification claims:** the README cites 179 tests, 80% coverage, and typecheck; `pnpm check` runs them all.
- **Does not patch core:** packaged in the official bundle format, MIT-licensed, and installed via `dsh plugin`.
- **Governance:** includes `approvalMode`, preflight checks, agent/token caps, and "fail loud" behavior when an adapter is missing.

## Cons
- **Default branch is frozen:** last commit on `main` was August 13, 2026; the October 14 adaptation for 0.2.1-alpha.2 sits unmerged on the `codex/default-english-readme` branch.
- **Stale compatibility target:** `compatibility.json` was verified on August 13 for DSH 0.0.1-rc.2, and the README badge also states 0.0.1-rc.2. Issue #9 requests six changes for 0.2.1-rc.2 with no response.
- **Single-maintainer project:** the only contributor is `icetomoyo` with just 5 commits. None of the 7 open items (6 issues + 1 PR) have been closed; PR #6 has been open since September.
- **Inconsistent release trail:** a `v0.1.4` tag exists with no GitHub release; `package.json` and CHANGELOG on `main` are at 0.1.2, while the release is `v0.1.3`.
- **Install friction:** the git source requires a `prepare` build; pnpm's `allowBuilds` block breaks installation (issue #8, and a similar #7). No CI workflow is visible in the repo.
- **Fragile with a steep learning curve:** suffers from a `session.events` crash on 0.1.2-rc.1 (#5) and a missing `inject` error on newer Cordis (#2); meanwhile, trusted-local workflows run with Node host privileges and no sandbox protection.

## Repo health
- **Data as of 2026-12-22:** Stars: **160** · Forks: **13** · Open issues/PRs: **6** · Last commit: **2026-11-22** · Latest release: **v0.1.3** (2026-08-13) · Last push: 2026-11-22 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and last push 2026-11-22, while the latest release stayed at v0.1.3 on 2026-08-13; the 6 open issues have had no new release, looking like light/intermittent maintenance only.

## Best practices
- **Scenario:** Pre-install compatibility check → **How to use:** Compare `dsh --version` output against the 0.0.1-rc.2 target in `compatibility.json` (the v0.1.3 release notes say 0.1.0-rc.5); if you're on 0.2.x, don't install it or test the branch in a separate profile.
- **Scenario:** Isolated trial → **How to use:** Run `dsh plugin --profile test add ...`, then verify the `@dsh-external/workflow` entry with `dsh --profile test --dump-config`; only move it to the web profile if nothing breaks.
- **Scenario:** First workflow → **How to use:** Start with `/workflow list` and the built-in `parallel-investigation`; commit your own capsule to git as `.dsh/workflows/<name>.workflow.json`.
- **Scenario:** Security → **How to use:** Set `approvalMode: always` with low `maxAgents`/`maxConcurrency`; avoid trusted-local `.ts` and run generated capsules only.
- **Scenario:** Debugging and disk cleanup → **How to use:** Inspect runs with `/workflow show --full` and `events.jsonl`; try `resume-run`; for cleanup, run `prune --dry-run` first, then `prune --keep 50`.

**Worked example.** Interrupt stage two of three. Check whether stage one persists and which version stage three consumes. Define retry limits before actions with external effects.

Related source — [compatibility.json](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/compatibility.json).

## Alternatives
- **DSH's built-in `workflow` tool** — sufficient for one-off parallel tasks, with no setup or compatibility risk.
- **KodaX** — the behavioral reference for this plugin, if you're looking for a standalone workflow product outside DSH.
- **DSH `subagents`/`jobs` API** — writing a script is cheaper for work that isn't repeated often.
- **Makefile/CI** — if expressing the flow as code is enough and agent orchestration isn't needed.

## Verdict summary
- ✅ **Use:** If you can pin DSH to an older rc line to make recurring multi-agent workflows auditable, and are prepared to read the code and take over maintenance.
- ❌ **Skip:** If you are running current DSH 0.2.x in production; expect issue responses or releases; or plan to run untrusted trusted-local workflows.
