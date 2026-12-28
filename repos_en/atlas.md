# atlas — an interactive map of code and changes for Claude Code

**Repo:** https://github.com/papapitufo/atlas · **Language:** JavaScript · **License:** MIT

## What does it do?
With /atlas, Claude groups files by function. The plugin adds imports, tables and Git history to those groups.

## Use cases
- Trace connections from checkout to the orders table.
- Review files touched in Claude’s last turn.

## Pros
- Arrows follow visible components as you expand boxes in place.
- The timeline distinguishes added and removed connections.

## Cons
- Dynamic SQL can obscure table links.
- Prompts persist locally in .git/atlas.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,013** · Forks: **78** · Open issues/PRs: **1** · Last commit: [2026-12-28](https://github.com/papapitufo/atlas/commit/392e75ed76d45ae051cda3636285b52426644fe0) · Latest release: [v0.9.0](https://github.com/papapitufo/atlas/releases/tag/v0.9.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/papapitufo/atlas)
- Assessment (2026-12-28): Recent release. Check generated groups against team terminology.

## Best practices
- **Scenario:** Review → **How to use:** Select two commits and expand changed boxes.
- **Scenario:** Schema check → **How to use:** Verify an arrow against the actual query.

## Alternatives
- **Mermaid** — hand-authored flows.
- **git log** — file history.

## Verdict summary
- ✅ **Use:** You review Claude edits in architectural context.
- ❌ **Skip:** You need runtime traces.
