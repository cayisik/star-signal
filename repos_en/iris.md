# iris — 17 agent skills for scientific plots and illustrations

**Repo:** https://github.com/JLSteenwyk/iris · **Language:** Python · **License:** MIT

## What does it do?
Iris is an agent pack of 17 skills for scientific charts, anatomical drawings and graphical abstracts. It works with Claude Code, Codex, OpenCode and others. Each example has its prompt, source data and a repeatable check. You can save preferences such as light lines for paired measurements and use them in new figures.

Decide the question before making a chart. A slope across the same 342 penguin records may reverse after species are separated. Iris uses this as a lesson about wrong meaning, not only good color. Source rows, marked observations and the redrawn figure can be followed on one page.

Iris Memory separates a one-time request for thinner lines from a lab rule. An approved personal choice may move to another chart, while a single-figure change need not spread. In a shared folder, check whose approval made a preference.

## Use cases
- Prepare a distribution chart from research data.
- Redraw a paper panel with open data.
- Show anatomical measurements in a diagram.
- Prepare figures suitable for color blindness.
- Move color and label rules between two team papers.
- Show how removing one observation changes a result.
- Turn a 3D form into a labelled drawing for a book.

## Pros
- **Examples can be verified:** original panels, numbers and editable files are compared.
- **Install in parts;** take only the skill you need.
- **Preferences stay in local files:** Iris Memory is on your computer by default.
- **It teaches false interpretation:** a penguin example shows direction reversing in pooled data; the license is MIT.
- **Published data can be traced:** Cell, Nature and Science examples compare original panels, numbers and editable output.
- **Forgetting is tested:** memory examples check that a deleted preference does not return in an unrelated figure.
- **Edits remain possible:** 22 projects give researchers source for later color and labels rather than only PNG.
- **Offline source is considered:** keeping the repo lets you see sample data, prompt and image without depending on another page.

## Cons
- **A good chart is not a correct analysis:** it does not judge tests, causes or sampling.
- **Setup is needed:** Python packages and, for some work, R.
- **Example data licenses vary;** check permission before reusing published images.
- **Anatomical drawing needs an expert:** an agent may show a structure incorrectly.
- **Shared preferences can mix:** agents using one profile may see the saved style, so separate new projects.
- **Memory can grow a poor choice:** a bad first axis can move into five later figures if approved as a rule. Read what will be saved.
- **Journal requirements change:** size, type and color follow present publisher rules; a neat sample does not promise acceptance.
- **Dots can still disappear:** crowded observations may hide uncertainty or density under a stylish drawing.
- **Numeric checks have limits:** another analysis can have correct table numbers but still fail to answer the research question.

## Repo health
- **Data as of 2026-12-30:** Stars: **309** · Forks: **10** · Open issues/PRs: **0** · Last commit: [2026-12-29](https://github.com/JLSteenwyk/iris/commit/893cf1bdb83708a56e788ed7a5b46e806cbc55fa) · Latest release: [v2.2.1](https://github.com/JLSteenwyk/iris/releases/tag/v2.2.1) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/JLSteenwyk/iris)
- Assessment (2026-12-30): **active** — opened on December 18, 2026, with 2.2.1 released and no open items visible. The documentation was reviewed; no figure was produced.

## Best practices
- **Scenario:** Paper chart → **How to use:** Compare record counts, missing data and axes with the table before choosing a style.
- **Scenario:** Color → **How to use:** Add point shapes or direct labels to color and print in black and white.
- **Scenario:** Memory → **How to use:** Separate projects with `IRIS_MEMORY_DIR` and test lab choices on two examples before sharing.
- **Scenario:** Explaining data → **How to use:** Write rows, units, repeats and independent sample count first. Do not draw repeated measures as separate people.
- **Scenario:** Planning panels → **How to use:** Give one claim one figure. If a line is enough, move anatomy and decoration elsewhere and tell readers which values to compare.
- **Scenario:** Memory test → **How to use:** Save "light lines" in a new folder, use it once, then forget it. Confirm it stays out of a third chart.
- **Scenario:** Source check → **How to use:** Open original table and row for each redrawn number. Do not analyze values guessed from pixels.
- **Scenario:** Accessible output → **How to use:** Test red-green differences, black-and-white print and screen reader text. Do not leave meaning only in a tiny color key.
- **Scenario:** Expert review → **How to use:** Show anatomy and disease drawings to a researcher in that field. Check organ form and claims, not only visual neatness.

## Alternatives
- **ggplot2** — If you will write every chart layer in R.
- **Matplotlib** — If you want full reproduction in a Python data flow.
- **PaperDraw** — If you will plan all figures in a LaTeX paper together.
- **Plotly** — If you want to pick points and explore scientific charts on the web.
- **BioRender** — If ready biology parts and diagrams without code are enough.

## Verdict summary
- ✅ **Use:** If you want scientific figures with sources and checking steps.
- ❌ **Skip:** If you want a statistics adviser, one-click publication approval or anatomical drawings without an expert.
