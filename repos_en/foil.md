# foil — a Rust tool that turns triangle meshes into packed UV atlases

**Repo:** https://github.com/codepawl/foil · **Language:** Rust · **License:** MIT

## What does it do?
foil chooses where to cut a 3D mesh and flattens the pieces. By default it packs the resulting UV islands into one square texture.

## Use cases
- Prepare UVs for game props in Blender.
- Prepare generated Three.js geometry for texturing.
- Repack existing UV islands.

## Pros
- Favors creases and less visible surfaces for cuts.
- Respects manually specified seams.
- The WebAssembly core has no JavaScript dependencies.

## Cons
- Packing cannot fix overlaps within one island.
- Packing stops if the tiles cannot accommodate a fixed texel density.
- Preserving quads requires polygon IDs per triangle.
- Fast mode skips the final area optimization.

## Repo health
- **Data as of 2026-12-28:** Stars: **335** · Forks: **34** · Open issues/PRs: **0** · Last commit: [2026-12-25](https://github.com/codepawl/foil/commit/c4185b1353ae920685c4a483a28529b784417b46) · Latest release: [v0.2.0](https://github.com/codepawl/foil/releases/tag/v0.2.0) (2026-12-20) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/codepawl/foil)
- Assessment (2026-12-28): active on the 0.2 series. Compare the published 12-mesh test results with your own assets.

## Best practices
- **Scenario:** Character face → **How to use:** Mark critical seams manually and check stretch with a checker texture.
- **Scenario:** Existing UVs → **How to use:** Use Rust’s `pack_uvs` to rearrange islands without recutting them.
- **Scenario:** Area distortion → **How to use:** Compare checker proportions inside each island before and after `optimize_uvs`.

## Alternatives
- **xatlas** — for atlas generation in native C++ projects.
- **Blender UV Editor** — for manual island editing.

## Verdict summary
- ✅ **Use:** If you need automated cutting and packing in Rust or the browser.
- ❌ **Skip:** If you expect packing alone to remove overlaps within islands.
