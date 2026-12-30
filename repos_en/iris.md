# iris — 17 agent skills for scientific plots and illustrations

**Repo:** https://github.com/JLSteenwyk/iris · **Language:** Python · **License:** MIT

## What does it do?
Iris is an agent pack of 17 skills for scientific charts, anatomical drawings and graphical abstracts. It works with Claude Code, Codex, OpenCode and others. Each example has its prompt, source data and a repeatable check. You can save preferences such as light lines for paired measurements and use them in new figures.

## Use cases
- Prepare a distribution chart from research data.
- Redraw a paper panel with open data.
- Show anatomical measurements in a diagram.
- Prepare figures suitable for color blindness.

## Pros
- **Examples can be verified:** original panels, numbers and editable files are compared.
- **Install in parts;** take only the skill you need.
- **Preferences stay in local files:** Iris Memory is on your computer by default.
- **It teaches false interpretation:** a penguin example shows direction reversing in pooled data; the license is MIT.

## Cons
- **A good chart is not a correct analysis:** it does not judge tests, causes or sampling.
- **Setup is needed:** Python packages and, for some work, R.
- **Example data licenses vary;** check permission before reusing published images.
- **Anatomical drawing needs an expert:** an agent may show a structure incorrectly.
- **Shared preferences can mix:** agents using one profile may see the saved style, so separate new projects.

## Repo health
- **Data as of 2026-12-30:** Stars: **309** · Forks: **10** · Open issues/PRs: **0** · Last commit: [2026-12-29](https://github.com/JLSteenwyk/iris/commit/893cf1bdb83708a56e788ed7a5b46e806cbc55fa) · Latest release: [v2.2.1](https://github.com/JLSteenwyk/iris/releases/tag/v2.2.1) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/JLSteenwyk/iris)
- Assessment (2026-12-30): **active** — opened on December 18, 2026, with 2.2.1 released and no open items visible. The documentation was reviewed; no figure was produced.

## Best practices
- **Scenario:** Paper chart → **How to use:** Compare record counts, missing data and axes with the table before choosing a style.
- **Scenario:** Color → **How to use:** Add point shapes or direct labels to color and print in black and white.
- **Scenario:** Memory → **How to use:** Separate projects with `IRIS_MEMORY_DIR` and test lab choices on two examples before sharing.

## Alternatives
- **ggplot2** — If you will write every chart layer in R.
- **Matplotlib** — If you want full reproduction in a Python data flow.
- **PaperDraw** — If you will plan all figures in a LaTeX paper together.

## Verdict summary
- ✅ **Use:** If you want scientific figures with sources and checking steps.
- ❌ **Skip:** If you want a statistics adviser, one-click publication approval or anatomical drawings without an expert.
