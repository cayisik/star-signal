# playbanana3 — browser-based 3D scenes from photos and depth maps

**Repo:** https://github.com/xikhar/playbanana3 · **Language:** JavaScript · **License:** MIT

## What does it do?
Builds a surface from a photo and matching depth map. Move the camera and adjust lighting in the browser.

## Use cases
- Try room lighting.
- Export a GLB for Blender.

## Pros
- Viewing requires no model calls.
- Offers point cloud and mesh views.

## Cons
- You supply depth in advance.
- Hidden surfaces can leave gaps from side angles.

## Repo health
- **Data as of 2026-12-28:** Stars: **476** · Forks: **49** · Open issues/PRs: **0** · Last commit: [2026-12-09](https://github.com/xikhar/playbanana3/commit/1a67d7073330ab672b8b3acebbeb9b16fbbd3458) · Latest release: none · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/xikhar/playbanana3)
- Assessment (2026-12-28): No GitHub release. Record the commit for repeatable trials.

## Best practices
- **Scenario:** Alignment → **How to use:** Compare object edges across inputs.
- **Scenario:** Export → **How to use:** Inspect corners in Blender after opening the GLB.

## Alternatives
- **Blender** — manual modeling.
- **Meshroom** — multi-view photogrammetry.

## Verdict summary
- ✅ **Use:** You want slight camera moves around one photo.
- ❌ **Skip:** You need a complete model with verified dimensions.
