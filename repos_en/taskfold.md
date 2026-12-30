# taskfold — plugin that summarizes finished tasks and folds the context window in DSH sessions

**Repo:** https://github.com/yindf/taskfold · **Language:** JavaScript · **License:** MIT

## What does it do?
In long DSH sessions, it splits completed work into named tasks and collapses the raw conversation into a short summary. The agent opens a span with `task_begin("...")` and closes it with `task_end("...")`; on close, that span folds into a single titled summary. The original messages are written to disk and can be restored verbatim with `fold_recall({fold: N})`. DSH's built-in todo list is a planning checklist, whereas taskfold shrinks conversation history—so the two aren't competitors.

**Setup.** See [package.json](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/package.json) for the declared environment. The dependency list includes `dsh-taskfold-client`. Package scripts include `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 77 files in the [inspected Git tree](https://github.com/yindf/taskfold/tree/25288a518194596e7bb3c46f54dd5462f99fd032), 9 sit at the root. Leading directories by file count include `docs/` (19), `test/` (16) and `plugins/` (15). The most frequent extensions under `docs/` account for 19 `.md` files. 16 source files match test naming patterns, including [test/release.test.mjs](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/test/release.test.mjs) and [test/fold-drain.test.mjs](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/test/fold-drain.test.mjs). This counts files, not test cases or coverage.

## Use cases
- Folding completed attempts and tool outputs during multi-hour debugging sessions.
- Opening and closing subtasks like tests, refactors, and docs under separate names.
- Lowering token bills by not re-sending old outputs on every request.
- Checking "What did we do?" via `list_folds` and summary titles.
- Recalling the exact details of an earlier decision with `fold_recall`.
- Viewing the stack of open tasks above the composer with `showTaskBar`.

## Pros
- **Measured savings:** In the README's single-session benchmark, prompt tokens dropped from 142.7M → 52.1M (−63.5%), peak context dropped from 59.5% → 20.7%; 441,100 tokens were pulled out of the surface context.
- **Simple model:** four tools (`task_begin`, `task_end`, `list_folds`, `fold_recall`); agent instructions take only a few lines.
- **Reversible:** every fold's original transcript stays on disk; if a summary is wrong, `fold_recall` retrieves the full text without re-summarizing.
- **Compatible with built-in compaction:** early folding delays context pressure while automatic compaction still runs.
- **Maturity signals:** 31 releases in 2 months, 15 test files, a CHANGELOG, and `docs/adr`; verified up to DSH 0.2.1-rc.5, MIT licensed.
- **Visibility:** an optional task bar displays nested, closed, and pending tasks; thresholds are configurable via `minSpanTokens`.

## Cons
- **Solo developer:** both contributor entries belong to `yindf`; 11 stars and 0 forks give it a low bus factor.
- **Summary quality depends on the model:** a bad summary decision can't be patched retroactively; even though the original stays on disk, the model doesn't see it in the surface context.
- **Below-threshold tasks stay unfolded:** `minSpanTokens` defaults to 2000; smaller tasks close "unfolded" and cannot be retroactively folded.
- **Cache-sensitive:** if DSH's summarization input changes, the savings vanish; this has to be verified against live logs using `verify-cache.mjs`.
- **Install gotchas:** 0.37.7 and 0.38.0 fail to install; npm packages newer than 24 hours don't resolve by bare name; upgrading requires uninstalling and reinstalling.
- **Rapid churn and no CI:** 31 releases shipped in quick succession; interaction with auto-compaction is tricky (e.g., a stuck "folding…" line fixed in 0.40.1). No CI workflow is visible in the repo.

## Repo health
- **Data as of 2026-12-22:** Stars: **12** · Forks: **0** · Open issues/PRs: **0** · Last commit: **2026-12-03** · Latest release: **v0.40.1** (2026-11-03) · Last push: 2026-12-03 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-03, so within the threshold; however latest release v0.40.1 came out 2026-11-03 and visibility is low with 12 stars / 0 forks / 0 issues.

**Development history.** The [30 commits examined on the default branch](https://github.com/yindf/taskfold/commits/25288a518194596e7bb3c46f54dd5462f99fd032/) span 12 distinct dates from 2026-09-30 through 2026-12-24. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Installation → **How to use:** `dsh plugin --profile desktop add dsh-taskfold@0.40.1` (`--profile web` for Web); pin the version to bypass the 24-hour rule and broken 0.37.7/0.38.0 releases, then restart the host.
- **Scenario:** Agent discipline → **How to use:** wrap every work block with `task_begin("<short name>")` and `task_end` when finished; close nested tasks inside-out.
- **Scenario:** Threshold tuning → **How to use:** leave `minSpanTokens` at its 2000 default; don't try to fold tiny tasks, as the fixed summarization overhead eats the savings.
- **Scenario:** Visibility → **How to use:** enable the `showTaskBar` toggle on the Taskfold card on the Plugins page; turn it off when done so you don't leave unnecessary dock clutter.
- **Scenario:** After a DSH upgrade → **How to use:** run `node scripts/verify-cache.mjs --since-restart`; audit summaries with `list_folds` and use `fold_recall` if needed.

**Worked example.** Mark an unresolved question and a path before folding. Ask for the outstanding task afterward. A compact summary that implies resolution can misdirect subsequent work.

Related source — [client/taskfold-client.mjs](https://github.com/yindf/taskfold/blob/25288a518194596e7bb3c46f54dd5462f99fd032/client/taskfold-client.mjs).

## Alternatives
- **DSH built-in auto-compaction** — if you want zero user intervention; pressure-driven and automatic.
- **Built-in todo list** — if you only need planning/tracking; does not shrink context.
- **`/compact` + new session** — lowest-tech option, but breaks continuity across tasks.
- **dsh-memento** — persistent memory across sessions; taskfold is scoped to in-session context.

## Verdict summary
- ✅ **Use:** If you run long coding sessions, can get the agent to reliably open and close tasks, and care about token costs.
- ❌ **Skip:** For short/one-off jobs; if you can't accept summary loss; or if you frequently switch DSH versions without being able to verify cache behavior.
