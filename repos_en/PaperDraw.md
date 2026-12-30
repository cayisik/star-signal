# PaperDraw — An agent workflow for figures and tables in LaTeX papers

**Repo:** https://github.com/xzx34/PaperDraw · **Language:** Python · **License:** Apache-2.0

## What does it do?
PaperDraw is an agent workflow that prepares figures and tables for academic papers written in LaTeX. Four separate artists make independent drafts of the paper's first main figure, and you pick one. The chosen draft is refined, checked once and placed in the paper. The remaining charts and tables follow the same colors and type. It works with Claude Code and Codex.

## Use cases
- Prepare the main figure that explains a method.
- Turn experiment results into charts or tables.
- Use the same colors and type across a paper.
- Tidy scattered visuals in an appendix.
- Compare design ideas from different models.

## Pros
- **People make the final choice:** the agent shows four options instead of imposing one.
- **It sees the paper as a whole:** figures are planned together, not made attractive one by one.
- **Tasks are separate:** drawing, checking and placement happen in different calls.
- **Taste can be adjusted:** you can change rules for color, type and density.
- **Apache 2.0 licensed.**

## Cons
- **Many model calls:** four drafts plus corrections raise quota use or API cost.
- **One check may not be enough:** a wrong axis, reversed arrow or incorrect number can be missed.
- **It expects a finished paper:** if method and results are unclear, a figure only decorates the confusion.
- **It needs setup:** Python 3.10+, Chrome/Chromium and a working LaTeX environment.
- **Reproduction can be hard:** an agent's drawing may differ on every run, so keep the source code for data charts.
- **No guarantee of journal rules:** you must check font size, color and AI disclosure terms.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,327** · Forks: **72** · Open issues/PRs: **1** · Last commit: [2026-12-23](https://github.com/xzx34/PaperDraw/commit/a35dad39ad33a7f6e1b14fcfeea69d45e2c4a09d) · Latest release: [v1.1](https://github.com/xzx34/PaperDraw/releases/tag/v1.1) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/xzx34/PaperDraw)
- Assessment (2026-12-30): **active, small team** — opened on December 16, 2026, with 1.1 released and the last change on December 23. The README was reviewed; it was not tried on a paper.

## Best practices
- **Scenario:** Main figure → **How to use:** Compare the four drafts at the paper's real width and in black and white.
- **Scenario:** Experiment chart → **How to use:** Have a second person check every number and axis against the original CSV, and keep the drawing code.
- **Scenario:** Budget → **How to use:** Try one figure and measure the cost before planning the whole paper.
- **Scenario:** Submission → **How to use:** Make a clean LaTeX build and check figure references and the journal's AI rule.

## Alternatives
- **Matplotlib** — If you want data charts in code that reproduce exactly.
- **PGFPlots** — If you want charts to stay inside LaTeX.
- **Inkscape** — If you will draw the diagram yourself with full control.

## Verdict summary
- ✅ **Use:** If you want visual consistency in a nearly finished LaTeX paper and will choose among drafts yourself.
- ❌ **Skip:** If you need only one chart, do not want model costs, or have no time to check the numbers.
