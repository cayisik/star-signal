# PaperDraw — An agent workflow for figures and tables in LaTeX papers

**Repo:** https://github.com/xzx34/PaperDraw · **Language:** Python · **License:** Apache-2.0

## What does it do?
PaperDraw commissions four independent drafts for the opening figure. The author picks one and directs revisions. The selected design is checked and inserted into the paper.

## Use cases
- Explain a method in one diagram.
- Plot experimental results.
- Present a few measurements in a table.
- Organize appendix figures.

## Pros
- Includes interfaces for Claude Code and Codex.
- Later charts inherit the first figure’s palette.
- Drawing and proofreading run in separate calls.
- Authors can customize visual guidelines.

## Cons
- Multiple drafts increase model usage.
- The method and results need to be largely settled.
- Requires Python 3.10+, Chrome or Chromium and a LaTeX compiler.
- A single proofreading pass can miss numerical errors.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,289** · Forks: **71** · Open issues/PRs: **1** · Last commit: [2026-12-23](https://github.com/xzx34/PaperDraw/commit/a35dad39ad33a7f6e1b14fcfeea69d45e2c4a09d) · Latest release: [v1.1](https://github.com/xzx34/PaperDraw/releases/tag/v1.1) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/xzx34/PaperDraw)
- Assessment (2026-12-28): active. Version v1.1 is available.

## Best practices
- **Scenario:** Opening figure → **How to use:** Compare all four drafts at the paper’s actual column width.
- **Scenario:** Experiment → **How to use:** Check axis units and best results against the source table.
- **Scenario:** Submission → **How to use:** Verify figure numbers and cross-references in the final PDF.

## Alternatives
- **PGFPlots** — for hand-coded plots within LaTeX.
- **Matplotlib** — for regenerating a plot as data changes.

## Verdict summary
- ✅ **Use:** If you want to plan a paper’s visuals together and choose among drafts.
- ❌ **Skip:** If you need one plot without model calls.
