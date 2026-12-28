# GeoMeshy — building 3D game assets in code

**Repo:** https://github.com/LucasLuchetta/GeoMeshy · **Language:** Rust · **License:** MIT

## What does it do?
GeoMeshy combines geometric parts using volumetric operations to build assets for game engines. An agent can work through MCP and compare variants on one sheet.

## Use cases
- Generate roof variants for one building.
- Build a vehicle with a moving door.

## Pros
- GLB preserves part names, pivots and PBR materials.
- Automatic UV unwrapping and normal map baking are available.

## Cons
- Describing shapes in code takes practice.
- Automatic UVs and joint weights need visual checks in the target engine.

## Repo health
- **Data as of 2026-12-28:** Stars: **330** · Forks: **37** · Open issues/PRs: **0** · Last commit: [2026-12-27](https://github.com/LucasLuchetta/GeoMeshy/commit/768e60556d993fe4c73654ce45ce9b436d0ba829) · Latest release: [v0.2.1](https://github.com/LucasLuchetta/GeoMeshy/releases/tag/v0.2.1) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/LucasLuchetta/GeoMeshy)
- Assessment (2026-12-28): Active 0.2 series. Match examples to the installed version.

## Best practices
- **Scenario:** Variants → **How to use:** Use vary to change only roof pitch and compare silhouettes.
- **Scenario:** Import → **How to use:** Rotate the door 90 degrees in the engine to verify hinge placement.

## Alternatives
- **Blender** — for manual modeling.
- **OpenSCAD** — for parametric mechanical parts.

## Verdict summary
- ✅ **Use:** If you need repeatable families of game props from code.
- ❌ **Skip:** If you prefer sculpting directly with brushes.
