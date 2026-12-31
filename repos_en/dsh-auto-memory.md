# dsh-auto-memory — An ambitious, alpha-maturity memory system that recalls proactively on its own

**Repo:** https://github.com/Aik358/dsh-auto-memory · **Language:** JavaScript · **License:** BSD-3-Clause

## What does it do?
A plugin for DSH claiming "proactive associative memory." Without waiting for the model to invoke a tool, it monitors the conversation host-side and injects relevant memories across a fixed boundary before the next turn. It features a four-tier file store (`~/.dsh/memory/MEMORY.md`, workspace notes, daily logs, reflections), a subagent that decides what to store on every turn, and a four-part handoff note (`handoff` + `PLAN.md` whiteboard) generated instead of "summary compaction" when context fills up.

## Use cases
- Preserving state, attempted approaches, and next steps across window switches in multi-week projects.
- Time-oriented recall like "why did we hit this bug last week" (`memory_recall`, 30-day window).
- Turning recurring workflows into skills and having them suggested as checklists on similar work.
- Extracting deadlines from conversation, writing them to a calendar, and reminding until completed.
- Inheriting memory from Claude Code, Codex, WorkBuddy, and CodeBuddy sessions (path pointers only).
- Suppressing greetings and small talk during overnight/unattended long runs (unattended mode).

## Pros
- Model-agnostic and local-first: memory is plain Markdown on disk, no cloud; no mandatory dependencies (`@huggingface/transformers` is optional).
- Prefix-cache friendly: the system prompt is byte-stable while changing parts live in a runtime snapshot; history isn't re-encoded on every turn.
- Benchmarked three-tier retrieval: lexical BM25 R@5 0.200, e5-small (~130 MB) 0.850, BGE-M3 (563 MB) 0.925; the 0 GB tier always works.
- Auditability: every activation decision has an evidence chain; entries can be graded A/P/S/H/E in the Recall review tab.
- Serious write hygiene: gates for mojibake (34-feature table), duplication, JSON injection, and base64 remnants; 8,000-char append and 200,000-char rewrite limits.
- BSD-3-Clause license and 186 stars / 18 forks / 6 contributors: genuine community interest for a plugin this age.

## Cons
- **Maturity risk is the biggest issue.** Latest release is `v3.4.0-alpha.5` on GitHub only; npm's stable release is 3.3.17. Alpha.3 closed 21 of 48 open issues down to 17; alpha.4 mentions "12 new bugs" and "loading chain 100% broken"; alpha.5 fixes a single "silently polluting other workspaces" bug. Data-loss-class bugs are still active.
- **Clean-install fragility:** the latest commit (Oct 31) notes that two modules statically imported by `lib/index.js` were missing from the repo, causing `ERR_MODULE_NOT_FOUND` after cloning. The tagged release didn't work on a clean clone.
- **Size and complexity:** repo is 356,899 KB (≈349 MB): screenshots, GIFs, articles, skins, and a Python side. The panel has 12 tabs, 19 tools, 73 routes, and 160 config keys; `MemoryEngine` is a ~11,900-line single file (#468), and 443 smoke tests build their own harness (#469).
- **Data privacy:** memory is plain Markdown; despite secret filters, a mistyped token can land in a file. External source scanning claims "path pointers only," yet accesses other AIs' session directories.
- **Heavy marketing tone:** the README uses dense metaphors ("she remembers, unbidden"); benchmark claims rely on the author's own articles with no independent verification.
- No `engines` field, DSH version compatibility isn't guaranteed in the README; the Python layer requires a separate venv and a 563 MB model, and uninstalling requires manual `rm -rf ~/.dsh/python-engine`.

## Repo health
- **Data as of 2026-12-22:** Stars: **217** · Forks: **24** · Open issues/PRs: **30** · Last commit: **2026-12-16** · Latest release: **v3.4.10** (2026-12-16) · Last push: 2026-12-19 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and latest release on 16 December 2026 (v3.4.10, 2026-12-16), last push on 19 December; four patch steps from v3.4.6 on 26 November to v3.4.10, a queue of 30 open issues/PRs continues.

## Best practices
- **Scenario:** First trial → **How to use:** Install stable 3.3.17 from npm (`pnpm add @a9i5k4/dsh-auto-memory@latest`); try alpha only in a separate, backed-up profile.
- **Scenario:** Installation → **How to use:** Run `pnpm add` inside `~/.dsh/profiles/web`, add it to the `dsh.profile.bundles` array in `package.json`, restart `dsh web`; if you see `ERR_PNPM_IGNORED_BUILDS`, run `pnpm approve-builds`.
- **Scenario:** Rollback → **How to use:** Back up `~/.dsh/memory` and `~/.dsh/dsh-auto-memory.json`; keep both when leaving alpha; for Python run `rm -rf ~/.dsh/python-engine`.
- **Scenario:** Reducing noise → **How to use:** Dial down proactive recall in settings, lower `injectBudgetChars` 8000 → 4000, set `recentDaysInjected: 1`; keep the handoff threshold at 0.75 (host compacts at 0.80).
- **Scenario:** Auditing → **How to use:** Review deliveries marked H (harmful) in the Recall review tab weekly; scan with `Scan dirty tokens`.

Use the same term with different meanings in two workspaces. Start a new session and ask for its meaning. Check that the answer draws on the right directory’s history without leaking details from the other project.

## Alternatives

- **[dsh-memento](https://star-signal.winternai.workers.dev/en/repos/dsh-memento/)** — Choose this to approve what moves between DSH sessions, limit the memory budget and audit records in local SQLite storage.
- **[dsh-memory](https://star-signal.winternai.workers.dev/en/repos/dsh-memory/)** — Review information extracted from DSH sessions as linked Markdown files you can inspect by hand.

## Verdict summary
- ✅ **Use:** If you're willing to test in a backed-up profile, context continuity across long-running single-machine projects is critical, and you want local, free semantic retrieval.
- ❌ **Skip:** In production or confidential workloads; if you have zero tolerance for data loss; if you don't want a 350 MB repo and a 12-tab panel; or if you want a stable release and low issue count.
