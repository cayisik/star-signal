# Sphinx — local hook that tests your understanding of code changes before git push

**Repo:** https://github.com/parthh01/sphinx · **Language:** JavaScript · **License:** MIT

## What does it do?
As a Git hook, Sphinx generates questions from an AI reviewer about the pending changes before a push; the user answers questions about the code's behavior, failure modes, or invariants (conditions that must hold). After passing the check, the queued push proceeds. This is not a code security scanner or a system that proves authorship—it is a practice tool that encourages the developer to understand the change.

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
- **Live (2026-12-03):** Stars: **512** · Forks: **25** · Open issues/PRs: **7** · Last push: 2026-11-28 · Latest release: none
- Last commit: 22 October 2026 · Stars: 354 · Open issues: 4 · Latest release: None
- Assessment: **Active, early stage** — repo created on 14 October 2026, last commit on 22 October. Active changes are happening, but long-term maintenance and scaled usage history are limited. Data taken from the GitHub API snapshot on 23 October 2026.

## Best practices
- **Scenario:** Installing on a personal dev machine → **How to use:** Review the global hook scope and your existing hook chain; install in a test repo first and run `sphinx doctor`.
- **Scenario:** Repo with sensitive source code → **How to use:** Configure `.sphinxignore` before the first push; inspect which files and context will be sent to the model provider, and never leave secrets in ordinary source files in the repo.
- **Scenario:** Paid reviewer → **How to use:** Set a model call limit and provider budget; don't make it an automatic routine without a spend threshold.
- **Scenario:** Team CI/deploy security → **How to use:** Do not treat Sphinx as a standalone merge/deploy security gate; keep standard tests, code review, and permission checks in place.

## Alternatives
- GitHub pull request review / CODEOWNERS — for server-side team review and merge governance.
- Git hooks + test/lint commands — for deterministic checks without sending code to a model provider.
- Aider/Codex/Claude Code explanation and testing workflows — for understanding changes conversationally without installing a separate global push hook.

## Verdict summary
- ✅ **Use:** If you want a pre-push learning/self-awareness step in agent-assisted development and are comfortable sending code to a model provider.
- ❌ **Skip:** If you need strict security verification, zero cost, code never leaving the machine, or pushes that must never be blocked.
