# foil — a Rust tool that turns triangle meshes into packed UV atlases

**Repo:** https://github.com/codepawl/foil · **Language:** Rust · **License:** MIT

## What does it do?
foil is a UV tool that opens a 3D model's surface into flat pieces for texturing. It chooses seams, flattens pieces and places them in a square texture. It comes as a Blender add-on, command line, Rust library and Three.js/WebAssembly package. You can mark seams yourself or only repack existing UVs.

A texture is like flat cloth fitted over a 3D object, and seams decide where it is cut. Few cuts mean fewer pieces but more stretching; many keep a pattern even but show seams while painting. foil offers four presets: `balanced` for general use, `fewer-islands`, `low-stretch` and `compact`.

It need not unwrap again each time. Rearrange pieces, improve area inside fixed outlines or join tiny parts. Knowing which operation you choose matters when a texture is already painted.

## Use cases
- Prepare automatic UVs for a game object.
- Texture a model generated in a browser.
- Arrange existing UV pieces more neatly.
- Find stretched or overlapping faces.
- Place several small game objects on one shared texture.
- Keep a character's left and right halves paired and symmetrical.
- Catch UV faults in generated models automatically.

## Pros
- **It tries to hide seams:** it prefers creases and rarely seen surfaces.
- **Manual control remains:** supply forced seams and protected edges.
- **Inspection tools:** it can show flipped, overlapping and stretched faces.
- **One core in different environments;** the license is MIT.
- **It can start from a broken mesh:** loose triangles and vertices split at one place can join, so a model exported face by face need not become hundreds of pieces.
- **You can name the visible side:** `front` makes cuts facing the viewer more expensive.
- **Production sizes work:** set pixels per meter and several UDIM tiles rather than only one square.
- **Bad faces can be selected:** Blender separates overlapping, flipped and stretched faces, making repair faster than a long number list.

## Cons
- **Packing does not fix everything:** overlaps within one piece can remain.
- **Fewer pieces trade against less stretch;** one setting will not suit every model.
- **Keeping quads needs extra data:** triangles must share a polygon ID.
- **Fixed texture density may not fit:** the job stops if space runs out.
- **A 12-model test is limited:** inspect a complex character's face by eye.
- **Symmetry needs preparation:** polygons crossing the middle must be split, and different edge layouts may not match.
- **New UVs move old paint:** unwrapping changes piece positions, so a finished texture may land on the wrong surface.
- **Zero-area triangles can stop work:** packing and optimization reject UV faces collapsed into a line; clean them first.
- **Visibility depends on the game:** an automatic hidden side may be the part players see on a weapon. Set direction yourself.

## Repo health
- **Data as of 2026-12-30:** Stars: **338** · Forks: **36** · Open issues/PRs: **1** · Last commit: [2026-12-25](https://github.com/codepawl/foil/commit/c4185b1353ae920685c4a483a28529b784417b46) · Latest release: [v0.2.0](https://github.com/codepawl/foil/releases/tag/v0.2.0) (2026-12-20) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/codepawl/foil)
- Assessment (2026-12-30): **active** — opened on December 7, 2026, with 0.2.0 released and last changed December 25. The documentation was reviewed; no model was unwrapped.

## Best practices
- **Scenario:** First model → **How to use:** Use `balanced`, apply a checker texture and inspect close areas such as face and hands.
- **Scenario:** Painting → **How to use:** Choose `fewer-islands` for fewer seams, then compare the stretch map.
- **Scenario:** Existing UVs → **How to use:** If shapes must stay, do not unwrap again; use only `pack`.
- **Scenario:** Backup → **How to use:** Copy the file and name a new UV layer. Keep both maps so you know which one old paint belongs to.
- **Scenario:** Four presets → **How to use:** Unwrap one model four ways. Record islands, largest stretch and empty space instead of assuming fewer pieces are best.
- **Scenario:** Checker pattern → **How to use:** Inspect faces, hands, logos and straight edges. Add seams before painting if squares become long.
- **Scenario:** Three.js → **How to use:** Test a large model in a Web Worker so the page does not freeze. Measure WebAssembly loading on your slowest phone too.
- **Scenario:** Shared atlas → **How to use:** Match pixel density first so a small screw does not take as much space as a wall.
- **Scenario:** Acceptance → **How to use:** Save `diagnose` output and a preview. After a model changes, check whether overlaps grew instead of reading only "finished".

## Alternatives
- **xatlas** — If you want a common atlas library in a C++ project.
- **Blender UV Editor** — If you will manage important character seams by hand.
- **RizomUV** — If you want a detailed, paid production tool.
- **UVPackmaster** — If fast, dense placement of existing pieces in Blender is your main need.
- **Ministry of Flat** — If you will compare another automatic unwrap method for hard-surface models.

## Verdict summary
- ✅ **Use:** If you will add automatic but correctable UV preparation to Blender, Rust or a browser workflow.
- ❌ **Skip:** If you will never check character seams or expect packing alone to repair broken UVs.
