# Caldera — 24 Blender materials derived from one bathhouse image

**Repo:** https://github.com/gokayfem/caldera · **Language:** GLSL · **License:** MIT

## What does it do?
Caldera traces 24 surfaces, from hammered copper to woven willow, back to their location in the source image. You can inspect six texture maps per surface and see how each material responds to changing light.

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

## Best practices
- **Scenario:** Material selection → **How to use:** Pick copper in Scene and move the light to one side in Relight.
- **Scenario:** Final render → **How to use:** Use the full-resolution PNG files from the Blender package.
- **Scenario:** Tiling test → **How to use:** Repeat the texture four times across a plane and inspect the edges.

## Alternatives
- **Poly Haven** — For a wider collection of scanned surfaces.
- **Substance 3D Designer** — For building custom materials in a node editor.

## Verdict summary
- ✅ **Use:** If you want coordinated surfaces for Blender or want to study GLSL texture generation.
- ❌ **Skip:** If you need measured surface data for a specific real product.
