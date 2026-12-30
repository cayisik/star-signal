# PaperDraw — An agent workflow for figures and tables in LaTeX papers

**Repo:** https://github.com/xzx34/PaperDraw · **Language:** Python · **License:** Apache-2.0

## What does it do?
PaperDraw is an agent workflow that prepares figures and tables for academic papers written in LaTeX. Four separate artists make independent drafts of the paper's first main figure, and you pick one. The chosen draft is refined, checked once and placed in the paper. The remaining charts and tables follow the same colors and type. It works with Claude Code and Codex.

The flow settles the main figure before the rest. Four artists receive the same text and data without seeing one another's work. After one is chosen, later displays follow its text and colors. This reduces the chance that figure one and figure two look borrowed from different papers.

Web pages, Python scripts or LaTeX tables can make a display. The first draft is viewed at actual printed width, not only on a large screen. This helps catch small text early.

## Use cases
- Prepare the main figure that explains a method.
- Turn experiment results into charts or tables.
- Use the same colors and type across a paper.
- Tidy scattered visuals in an appendix.
- Compare design ideas from different models.
- Discuss how two methods should appear on the same axis.
- See whether one set of data suits a table or graph better.
- Remove repeated chart types from an old paper.

## Pros
- **People make the final choice:** the agent shows four options instead of imposing one.
- **It sees the paper as a whole:** figures are planned together, not made attractive one by one.
- **Tasks are separate:** drawing, checking and placement happen in different calls.
- **Taste can be adjusted:** you can change rules for color, type and density.
- **Apache 2.0 licensed.**
- **Drafts stay independent:** agents can suggest different content and layout without copying, giving a person more than a color choice.
- **The source command remains:** a figure's rebuild command enters LaTeX beside its image and caption.
- **Repairs are focused:** an author's notes can be followed by separate color, layer and detail work.
- **The appendix stays simpler:** not every display needs the same four-artist cost.
- **Author conversation stays separate:** the main chat remembers choices while the drawing agent receives only needed text, reducing old irrelevant drawing instructions in later edits.

## Cons
- **Many model calls:** four drafts plus corrections raise quota use or API cost.
- **One check may not be enough:** a wrong axis, reversed arrow or incorrect number can be missed.
- **It expects a finished paper:** if method and results are unclear, a figure only decorates the confusion.
- **It needs setup:** Python 3.10+, Chrome/Chromium and a working LaTeX environment.
- **Reproduction can be hard:** an agent's drawing may differ on every run, so keep the source code for data charts.
- **No guarantee of journal rules:** you must check font size, color and AI disclosure terms.
- **Four drafts can repeat one mistake:** different colors may hide that all read the wrong unit. Independent drawing is not proof.
- **Reference rights matter:** use a sample for style without copying another paper's drawing. Publisher permission may still be separate.
- **Last-minute work is expensive:** if method text changes, main figure, tables and captions age together; adding a new method on delivery day will not end well.
- **One chosen style may repeat too much:** colors from the main figure do not choose the right chart type. Do not give up clear lines, bars and tables only to make them match.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,327** · Forks: **72** · Open issues/PRs: **1** · Last commit: [2026-12-23](https://github.com/xzx34/PaperDraw/commit/a35dad39ad33a7f6e1b14fcfeea69d45e2c4a09d) · Latest release: [v1.1](https://github.com/xzx34/PaperDraw/releases/tag/v1.1) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/xzx34/PaperDraw)
- Assessment (2026-12-30): **active, small team** — opened on December 16, 2026, with 1.1 released and the last change on December 23. The README was reviewed; it was not tried on a paper.

## Best practices
- **Scenario:** Main figure → **How to use:** Compare the four drafts at the paper's real width and in black and white.
- **Scenario:** Experiment chart → **How to use:** Have a second person check every number and axis against the original CSV, and keep the drawing code.
- **Scenario:** Budget → **How to use:** Try one figure and measure the cost before planning the whole paper.
- **Scenario:** Submission → **How to use:** Make a clean LaTeX build and check figure references and the journal's AI rule.
- **Scenario:** Preparation → **How to use:** Write claim, data, unit and first reader conclusion on one figure plan. Give the same document to all agents.
- **Scenario:** Choosing a draft → **How to use:** Do not score only colors. Ask an independent reader what a figure says before they read the related paragraph.
- **Scenario:** Data chart → **How to use:** Show outliers, uncertainty and zero. Rebuild it from CSV and confirm no number was drawn from memory.
- **Scenario:** Final print → **How to use:** View the PDF at normal size and in black and white. Another person should check citations, captions and axis units again.
- **Scenario:** Feedback → **How to use:** Instead of "make it prettier", say which claim is misunderstood and which data cannot be seen. Let the agent choose design while you set the accuracy rule.

## Alternatives
- **Matplotlib** — If you want data charts in code that reproduce exactly.
- **PGFPlots** — If you want charts to stay inside LaTeX.
- **Inkscape** — If you will draw the diagram yourself with full control.
- **Figma** — If you want to draw a figure through step-by-step human choices.
- **TikZ** — If keeping a paper diagram in LaTeX and adjusting by hand is enough.

## Verdict summary
- ✅ **Use:** If you want visual consistency in a nearly finished LaTeX paper and will choose among drafts yourself.
- ❌ **Skip:** If you need only one chart, do not want model costs, or have no time to check the numbers.
