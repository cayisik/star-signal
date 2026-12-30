# foil — a Rust tool that turns triangle meshes into packed UV atlases

**Repo:** https://github.com/codepawl/foil · **Language:** Rust · **License:** MIT

## What does it do?
foil is a UV tool that opens a 3D model's surface into flat pieces for texturing. It chooses seams, flattens pieces and places them in a square texture. It comes as a Blender add-on, command line, Rust library and Three.js/WebAssembly package. You can mark seams yourself or only repack existing UVs.

## Use cases
- Prepare automatic UVs for a game object.
- Texture a model generated in a browser.
- Arrange existing UV pieces more neatly.
- Find stretched or overlapping faces.

## Pros
- **It tries to hide seams:** it prefers creases and rarely seen surfaces.
- **Manual control remains:** supply forced seams and protected edges.
- **Inspection tools:** it can show flipped, overlapping and stretched faces.
- **One core in different environments;** the license is MIT.

## Cons
- **Packing does not fix everything:** overlaps within one piece can remain.
- **Fewer pieces trade against less stretch;** one setting will not suit every model.
- **Keeping quads needs extra data:** triangles must share a polygon ID.
- **Fixed texture density may not fit:** the job stops if space runs out.
- **A 12-model test is limited:** inspect a complex character's face by eye.

## Repo health
- **Data as of 2026-12-30:** Stars: **338** · Forks: **36** · Open issues/PRs: **1** · Last commit: [2026-12-25](https://github.com/codepawl/foil/commit/c4185b1353ae920685c4a483a28529b784417b46) · Latest release: [v0.2.0](https://github.com/codepawl/foil/releases/tag/v0.2.0) (2026-12-20) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/codepawl/foil)
- Assessment (2026-12-30): **active** — opened on December 7, 2026, with 0.2.0 released and last changed December 25. The documentation was reviewed; no model was unwrapped.

## Best practices
- **Scenario:** First model → **How to use:** Use `balanced`, apply a checker texture and inspect close areas such as face and hands.
- **Scenario:** Painting → **How to use:** Choose `fewer-islands` for fewer seams, then compare the stretch map.
- **Scenario:** Existing UVs → **How to use:** If shapes must stay, do not unwrap again; use only `pack`.

## Alternatives
- **xatlas** — If you want a common atlas library in a C++ project.
- **Blender UV Editor** — If you will manage important character seams by hand.
- **RizomUV** — If you want a detailed, paid production tool.

## Verdict summary
- ✅ **Use:** If you will add automatic but correctable UV preparation to Blender, Rust or a browser workflow.
- ❌ **Skip:** If you will never check character seams or expect packing alone to repair broken UVs.
