# bob — A scriptable 3D engine with feedback for coding agents

**Repo:** https://github.com/Bndrwe/bob · **Language:** Python · **License:** MIT

## What does it do?
Bob turns a short scene script into geometry or an image. An agent designing a pipe bracket can use the line and column in a diagnostic to revise the script.

## Use cases
- Prepare an STL for printing.
- Compare lighting setups for a product shot.

## Pros
- The engine ships as a standalone binary.
- GLB and OBJ exports work in external editors.

## Cons
- Manual edits require a separate 3D tool.
- CPU path tracing can take time on long animations.

## Repo health
- Last commit: [2026-12-27](https://github.com/Bndrwe/bob/commit/689603988d84789473f795b675bbe93106859ee0) · Stars: **4378** · Forks: 401 · Open issues/PRs: 70 · Latest release: [v1.3.2](https://github.com/Bndrwe/bob/releases/tag/v1.3.2) (2026-12-27)
- Assessment (2026-12-28): Active. The speed comparison covers a 31-part benchmark.

## Best practices
- **Scenario:** Bracket → **How to use:** Measure the bore for a 25 mm pipe in your slicer before printing.
- **Scenario:** Lighting → **How to use:** Check the scene with --preview, then render one frame.

## Alternatives
- **OpenSCAD** — for parametric parts.
- **Blender** — for interactive modeling.

## Verdict summary
- ✅ **Use:** If an agent will generate model variants from scripts.
- ❌ **Skip:** If you want to sculpt geometry directly with a mouse.
