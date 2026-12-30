# mesh-2-hair — Editable hair and beard strands from single-mesh GLB portraits

**Repo:** https://github.com/vibegameengine/mesh-2-hair · **Language:** TypeScript · **License:** MIT (main code); 3D editor submodule GPL-3.0-only

## What does it do?
mesh-2-hair creates editable hair and beard strands from a one-piece 3D portrait whose hair is fused to the surface. You first separate skin and clothing with a green mask; the tool completes the head beneath and makes curves for hair, eyebrows, mustache and beard. You can comb, cut and test movement in the browser, then export Alembic for Unreal or Blender.

## Use cases
- Separate hair from a bust made with Tripo or Meshy.
- Prepare original hair for a MetaHuman character.
- Correct beard and eyebrow direction by hand.
- Preview game hair physics in a browser.

## Pros
- **Five separate zones:** head, eyebrows, mustache, beard and stubble are handled differently.
- **Manual correction:** seven brushes include combing, cutting, growing and smoothing.
- **Direct output:** it writes Alembic, OBJ, JSON and GLB.
- **It completes the missing head,** aiming to leave no open hole when hair is removed.

## Cons
- **Not fully automatic:** do not expect reliable results without preparing a green skin mask.
- **The interface can freeze:** about 30 seconds per regeneration is reported ([#4](https://github.com/vibegameengine/mesh-2-hair/issues/4)).
- **Strands can be wrong:** hooks at roots, hair over an ear and a messy parting are open items.
- **Unreal 5.8 needs another plugin:** Alembic Groom Importer must be installed (#6).
- **There is more than one license:** the visual editor submodule is GPL, so review it before distribution.

## Repo health
- **Data as of 2026-12-30:** Stars: **655** · Forks: **87** · Open issues/PRs: **11** · Last commit: [2026-12-23](https://github.com/vibegameengine/mesh-2-hair/commit/7024f0399b3382e0c490a2a0fcf12e113f9886e9) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/vibegameengine/mesh-2-hair)
- Assessment (2026-12-30): **active, early stage** — opened on December 14, 2026 with no release; last changed December 23. The documentation and reports were reviewed; no hair was produced.

## Best practices
- **Scenario:** Preparation → **How to use:** Clean green at the hair edge up close and try short, simple hair first.
- **Scenario:** Export → **How to use:** Verify scale, roots and group names in the target engine with a small Alembic file.
- **Scenario:** Game → **How to use:** Compare frame time for real strands and hair cards from the same camera.

## Alternatives
- **humanoit** — If you will design hair together with a character's face and clothing.
- **Blender Hair Curves** — If you will make hair from scratch by hand.
- **Maya XGen** — If your production is based on Maya.

## Verdict summary
- ✅ **Use:** If you want to separate hair from a generated bust and can spend time correcting it.
- ❌ **Skip:** If you need one-click conversion without a mask, flawless production output or low-end hardware support.
