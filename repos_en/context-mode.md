# context-mode — Local search over tool output for coding agents

**Repo:** https://github.com/mksglu/context-mode · **Language:** JavaScript · **License:** Elastic License 2.0

## What does it do?
Context Mode stores long command results in a SQLite database for each project. An agent can search for an error name and retrieve matching lines without reading the entire test log.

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

## Best practices
- **Scenario:** Debugging → **How to use:** Find the first error and inspect preceding warnings.
- **Scenario:** Evaluation → **How to use:** Compare total tokens for the same task with the plugin enabled and disabled.

## Alternatives
- **ripgrep** — for one-off text searches.
- **jq** — for filtering JSON with a known structure.

## Verdict summary
- ✅ **Use:** If your agent repeatedly revisits large results.
- ❌ **Skip:** If retaining raw output locally is prohibited.
