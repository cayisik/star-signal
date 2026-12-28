# nanolize — Agent tools for simplifying codebases and producing Blender scenes

**Repo:** https://github.com/NVlabs/nanolize · **Language:** Python · **License:** Apache-2.0

## What does it do?
Nanolize rewrites a project with less code and compares its output with the original. Nano Code2Video coordinates agents that turn a scene brief into Blender code, review the result and render it.

## Use cases
- Trim a sample project for a class.
- Reduce duplication in video generation code.
- Compare output across resolutions.
- Generate a short product shot from a brief.

## Pros
- The simplification skills work independently.
- Checks support visual similarity and exact matching.
- The default video check compares audio bit for bit.
- A CPU trial uses no model credits.

## Cons
- The full film example requires Linux and Slurm.
- The example uses four CUDA GPUs on one node.
- Agent sessions incur charges.
- The single-size default can miss errors at other aspect ratios.

## Repo health
- **Data as of 2026-12-28:** Stars: **4,288** · Forks: **341** · Open issues/PRs: **17** · Last commit: [2026-12-28](https://github.com/NVlabs/nanolize/commit/b4292d07a5d67f74cca8da7407df8e01201b9c31) · Latest release: none · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/NVlabs/nanolize)
- Assessment (2026-12-28): active

## Best practices
- **Scenario:** First run → **How to use:** Check dependencies with nanolize doctor.
- **Scenario:** Multiple formats → **How to use:** Select sizes=all for portrait and landscape delivery.
- **Scenario:** Archiving → **How to use:** Use accept=exact when output must match exactly.

## Alternatives
- Blender Python API — For programming scenes by hand.
- Remotion — For templated video in React.

## Verdict summary
- ✅ **Use:** You can compare rendered output as you simplify code.
- ❌ **Skip:** You want to run the full film example on CPU alone.
