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
- **Data as of 2026-12-28:** Stars: **4,521** · Forks: **412** · Open issues/PRs: **72** · Last commit: [2026-12-28](https://github.com/Bndrwe/bob/commit/7534cf796d80b7f8e25a39d527825c07d521bb35) · Latest release: [v1.3.3](https://github.com/Bndrwe/bob/releases/tag/v1.3.3) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Bndrwe/bob)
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
