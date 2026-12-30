# Caldera — 24 Blender materials derived from one bathhouse image

**Repo:** https://github.com/gokayfem/caldera · **Language:** GLSL · **License:** MIT

## What does it do?
Caldera traces 24 surfaces, from hammered copper to woven willow, back to their location in the source image. You can inspect six texture maps per surface and see how each material responds to changing light.

The library describes available examples and the bake script produces derived assets. Distinguish source parameters from baked files. Reloading an older output can conceal a parameter change. Relevant files — [LIBRARY.md](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/LIBRARY.md) and [scripts/bake.py](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/scripts/bake.py).

**Setup.** See [requirements.txt](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/requirements.txt) for the declared environment. The dependency list includes `moderngl`, `numpy`, `opencv-python-headless`, `Pillow` and `scipy`.

**Repository layout.** Of 94 files in the [inspected Git tree](https://github.com/gokayfem/caldera/tree/fdb4531883a0b3e6bc83e0d16bfedba756676626), 5 sit at the root. Leading directories by file count include `materials/` (30), `source/` (25) and `scripts/` (15). The most frequent extensions under `materials/` account for 24 `.frag` and 6 `.png` files.

The source scene is a generated 10,880 by 6,120 image. The catalogue stores crop coordinates and color statistics. Broad lighting changes are suppressed before procedural rules shape copper impressions or marble veins. Browser previews are compressed. Inspect the full-resolution PNG files from the Blender library for close views. Moss and similar materials alter surface detail while retaining the silhouette of the underlying object. A plant visible in profile still needs separate geometry.

Inspect metallic response separately from height for copper and marble. A strong pigment change in marble need not create an equally prominent ridge.

## Use cases
- Choose matching surfaces for a Blender interior.
- Demonstrate how hammer marks scatter light on copper.
- Inspect seams in repeating textures.

## Pros
- The offline HTML viewer lets you select materials directly from the scene.
- Relight provides separate relief and roughness controls.
- Compare original crops with the GLSL code to see how patterns are constructed.

## Cons
- The source image is AI-generated. Surface properties are not physically measured.
- The browser uses compressed previews.
- The selection covers a single interior.
- New surfaces require region selection and custom material code.

## Repo health
- **Data as of 2026-12-28:** Stars: **129** · Forks: **10** · Open issues/PRs: **0** · Last commit: [2026-12-20](https://github.com/gokayfem/caldera/commit/fdb4531883a0b3e6bc83e0d16bfedba756676626) · Latest release: [v1.0.0](https://github.com/gokayfem/caldera/releases/tag/v1.0.0) (2026-12-20) · Last push: 2026-12-20 · Archived: no · [GitHub](https://github.com/gokayfem/caldera)
- Assessment (2026-12-27): active, with 144 maps in the first release.

**Development history.** The [2 commits examined on the default branch](https://github.com/gokayfem/caldera/commits/fdb4531883a0b3e6bc83e0d16bfedba756676626/) fall on a single date, 2026-12-20. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-12-20 · fdb4531](https://github.com/gokayfem/caldera/commit/fdb4531883a0b3e6bc83e0d16bfedba756676626) — 65 additions and 38 deletions across 3 files. The largest line changes were in `film/direct.py` and `README.md`.

## Best practices

**Keeping scene comparisons meaningful**

When examining hammered copper in Caldera, save a Blender view from the same angle. Lock camera position, target and field of view. A close wide-angle shot exaggerates the foreground. Backing away and narrowing the field preserves framing but changes perspective. A reference object helps distinguish perspective from proportion or surface problems. Remove it before delivery.

Compare frontal lighting for color and grazing light for surface defects. Inspect full resolution and final display size. Fine details can turn into shimmering lines at small sizes. Check adjacent frames for reflection jumps. Measure scene setup separately from steady-state frame time.

- **Scenario:** Material selection → **How to use:** Pick copper in Scene and move the light to one side in Relight.
- **Scenario:** Final render → **How to use:** Use the full-resolution PNG files from the Blender package.
- **Scenario:** Tiling test → **How to use:** Repeat the texture four times across a plane and inspect the edges.

**Worked example.** Apply the same surface to a sphere and a wide floor. Natural-looking veins on the sphere may repeat regularly across the floor. Lock lighting and vary texture scale. Then rotate the light to see whether shadows from the source appear painted on. A small material preview can conceal these differences at architectural scale.

**Scope.** We inspected [README.md](https://github.com/gokayfem/caldera/blob/fdb4531883a0b3e6bc83e0d16bfedba756676626/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Poly Haven offers variety and Substance 3D Designer visual authorship. Caldera lends itself to comparing related surfaces from a single source under common lighting.

- **Poly Haven** — For a wider collection of scanned surfaces.
- **Substance 3D Designer** — For building custom materials in a node editor.

## Verdict summary
- ✅ **Use:** If you want coordinated surfaces for Blender or want to study GLSL texture generation.
- ❌ **Skip:** If you need measured surface data for a specific real product.
