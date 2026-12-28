# mesh-2-hair — Editable hair and beard strands from single-mesh GLB portraits

**Repo:** https://github.com/vibegameengine/mesh-2-hair · **Language:** TypeScript · **License:** MIT

## What does it do?
The tool separates green-masked skin from hair and rebuilds the scalp beneath it. You can groom the resulting curves with brushes in the browser and export them as Alembic.

## Use cases
- Separate hair fused to a bust.
- Redirect eyebrows.
- Adjust beard length.
- Prepare hair cards for games.

## Pros
- Handles five zones separately.
- Seven brushes include comb and cut.
- Motion previews are interactive.
- JSON export feeds custom tools.

## Cons
- Skin and clothing need a color mask.
- Preview requires WebGPU.
- Hidden scalp geometry is inferred.
- Dense strands need profiling on target hardware.

## Repo health
- **Data as of 2026-12-28:** Stars: **631** · Forks: **86** · Open issues/PRs: **11** · Last commit: [2026-12-23](https://github.com/vibegameengine/mesh-2-hair/commit/7024f0399b3382e0c490a2a0fcf12e113f9886e9) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/vibegameengine/mesh-2-hair)
- Assessment (2026-12-28): Active, with recent updates to tied hair and accessory fitting.

## Best practices
- **Scenario:** Masking → **How to use:** Zoom in on eyebrow edges to check for green spill.
- **Scenario:** Transfer → **How to use:** Verify scale and root positions on a small Alembic sample first.
- **Scenario:** Games → **How to use:** Compare frame times for strands and cards from the same camera.

## Alternatives
- **Blender Hair Curves** — for manual grooming.
- **Maya XGen** — for Maya character pipelines.

## Verdict summary
- ✅ **Use:** If you need editable hair from a masked GLB bust.
- ❌ **Skip:** If you need automatic conversion of unprepared portraits.
