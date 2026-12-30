# Sphinx — local hook that tests your understanding of code changes before git push

**Repo:** https://github.com/parthh01/sphinx · **Language:** JavaScript · **License:** MIT

## What does it do?
As a Git hook, Sphinx generates questions from an AI reviewer about the pending changes before a push; the user answers questions about the code's behavior, failure modes, or invariants (conditions that must hold). After passing the check, the queued push proceeds. This is not a code security scanner or a system that proves authorship—it is a practice tool that encourages the developer to understand the change.

**Setup.** See [package.json](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/package.json) for the declared environment. Version constraint — `node >=22.19.0`. The dependency list includes `@earendil-works/pi-ai` and `@earendil-works/pi-coding-agent`. Package scripts include `test` and `check`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 268 files in the [inspected Git tree](https://github.com/parthh01/sphinx/tree/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25), 14 sit at the root. Leading directories by file count include `site/` (64), `test/` (60) and `src/` (56). The most frequent extensions under `site/` account for 46 `.png`, 5 `.mjs` and 4 `.jsx` files. 59 source files match test naming patterns, including [test/cli.test.js](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/test/cli.test.js) and [test/git.test.js](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/test/git.test.js). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/test.yml](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/.github/workflows/test.yml) and [.github/workflows/sphinx.yml](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/.github/workflows/sphinx.yml) for triggers and runner environments.

## Use cases
- Encouraging developers to grasp agent-written changes before pushing them
- Adding a question step on pushes targeting specific branches or events
- Using with Claude Code, Codex, Cursor, OpenCode, Pi, or plain `git push`
- Configuring question depth, model provider, and repository policy
- Using as a learning check during onboarding or within a team

## Pros
- Questions aim to focus on behavior and failure scenarios rather than memorizing file names
- The reviewer model reads the commit without seeing the agent conversation that produced the change
- Local browser or terminal UI; supports pause, resume, challenge/appeal, and one-time skip
- Excludes sensitive file types by default and lets you block additional paths via `.sphinxignore`
- MIT licensed; local tests can run without making live model calls

## Cons
- Installation modifies the global `core.hooksPath` setting and by default affects main/master pushes across multiple repos; you need to understand the scope before installing
- Blocks the push; reviews can take up to 25 minutes, and coding-agent shell timeouts may fire sooner
- Changed code and related files are sent to the chosen model provider; `.sphinxignore` is path-based and cannot automatically catch secrets pasted into ordinary source files
- No default cap on model calls; on paid providers you need to set a cost limit
- The LLM may ask flawed questions or misgrade an answer; Sphinx's own README frames it as practice rather than a security gate
- Requires Node.js 22.19+, Git, and macOS/Linux/WSL; native Windows is not supported, and there are no published Releases

## Repo health
- **Data as of 2026-12-22:** Stars: **518** · Forks: **24** · Open issues/PRs: **7** · Last commit: **2026-12-12** · Latest release: **none** · Last push: 2026-12-12 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-12 and stars rose from 512 to 518 in 3 weeks; however there is still no GitHub release and the repo is a one-person project.

**Development history.** The [30 commits examined on the default branch](https://github.com/parthh01/sphinx/commits/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/) span 12 distinct dates from 2026-10-30 through 2026-12-12. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-12 · ca3cd7b](https://github.com/parthh01/sphinx/commit/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25) — 3 additions and 3 deletions across 2 files. Files touched — `package-lock.json` and `package.json`.

- [2026-12-12 · 8297960](https://github.com/parthh01/sphinx/commit/8297960f095596e909a8b9365310558bf93c3d4d) — 79 additions and 3 deletions across 3 files. The largest line changes were in `test/git.test.js` and `src/git.js`.

- [2026-12-11 · 3d9c7cf](https://github.com/parthh01/sphinx/commit/3d9c7cf3e990477b3028caa643f06334fc5588eb) — 3 additions and 3 deletions across 2 files. Files touched — `package-lock.json` and `package.json`.

## Best practices
- **Scenario:** Installing on a personal dev machine → **How to use:** Review the global hook scope and your existing hook chain; install in a test repo first and run `sphinx doctor`.
- **Scenario:** Repo with sensitive source code → **How to use:** Configure `.sphinxignore` before the first push; inspect which files and context will be sent to the model provider, and never leave secrets in ordinary source files in the repo.
- **Scenario:** Paid reviewer → **How to use:** Set a model call limit and provider budget; don't make it an automatic routine without a spend threshold.
- **Scenario:** Team CI/deploy security → **How to use:** Do not treat Sphinx as a standalone merge/deploy security gate; keep standard tests, code review, and permission checks in place.

**Worked example.** Ask the author to explain what must remain unchanged before reviewing the generated questions. Check whether those questions cover the invariant. Keep team review for contributions arriving from clients where the local hook does not run.

Related source — [WORKFLOW.md](https://github.com/parthh01/sphinx/blob/ca3cd7bb3fa033cf97bcb94e16b1f91557af1e25/WORKFLOW.md).

## Alternatives
- GitHub pull request review / CODEOWNERS — for server-side team review and merge governance.
- Git hooks + test/lint commands — for deterministic checks without sending code to a model provider.
- Aider/Codex/Claude Code explanation and testing workflows — for understanding changes conversationally without installing a separate global push hook.

## Verdict summary
- ✅ **Use:** If you want a pre-push learning/self-awareness step in agent-assisted development and are comfortable sending code to a model provider.
- ❌ **Skip:** If you need strict security verification, zero cost, code never leaving the machine, or pushes that must never be blocked.
