# infinitary-apps — A desktop app for coordinating multiple AI agents

**Repo:** https://github.com/infinitary-labs/infinitary-apps · **Language:** TypeScript · **License:** MIT

## What does it do?
Tell a coordinator what you need by voice or text. Infinitary delegates tasks to agents and presents decisions alongside supporting evidence on cards.

## Use cases
- Prepare tests while investigating a bug.
- Schedule recurring research.
- Compare architecture options.

## Pros
- Mix model providers.
- Agents can run the project’s own tests.
- Decision cards summarize risks and changes.

## Cons
- Windows support is experimental.
- Requests go to your provider and may consume quota.
- Summaries can omit details of code changes.

## Repo health
- Last commit: [2026-12-27](https://github.com/infinitary-labs/infinitary-apps/commit/0fc3c2bf0f63fbdbe0d23d0f3872152f208e7fe2) · Stars: **1976** · Forks: 436 · Open issues/PRs: 1566 · Latest release: [v0.8.22](https://github.com/infinitary-labs/infinitary-apps/releases/tag/v0.8.22) (2026-12-26)
- Assessment (2026-12-28): Active. Alpha builds of v0.8.23 are also available.

## Best practices
- **Scenario:** Bug → **How to use:** Ask for a failing test and rerun it after the fix.
- **Scenario:** Review → **How to use:** Compare the risks on the card with the file changes.

## Alternatives
- **Codex CLI** — for a single terminal task.
- **LangGraph** — for programming custom workflows.

## Verdict summary
- ✅ **Use:** If you want to review multiple agents’ work in one place.
- ❌ **Skip:** If you need stable Windows support.
