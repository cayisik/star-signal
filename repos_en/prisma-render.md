# Prisma Engine — an experimental CPU renderer for 3D product scenes defined in code

**Repo:** https://github.com/Mdx2025/prisma-render · **Language:** C++ · **License:** Apache-2.0

## What does it do?
Prisma Engine describes a product through dimensions, parts and materials. Change a finish or camera angle in the same scene to produce new images, or animate individual parts.

The scene guide moves from triangles to pixels. The optics guide discusses closed meshes and surface choice. Inspect mesh closure before raising sample counts to treat unexpected dark regions in transparent objects. Relevant files — [docs/optics.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/docs/optics.md) and [docs/scenes.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/docs/scenes.md).

**Repository layout.** Of 672 files in the [inspected Git tree](https://github.com/Mdx2025/prisma-render/tree/0a71834a10b4bb33f41b75ec307cea1378454b02), 11 sit at the root. Leading directories by file count include `benchmarks/` (385), `tests/` (77) and `examples/` (56). The most frequent extensions under `benchmarks/` account for 152 `.json`, 75 `.py` and 49 `.png` files. 60 source files match test naming patterns, including [tests/obj.cpp](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/tests/obj.cpp) and [tests/core.cpp](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/tests/core.cpp). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/.github/workflows/ci.yml) and [.github/workflows/design-checks.yml](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/.github/workflows/design-checks.yml) for triggers and runner environments.

The Espresso V2 example shows morning, studio and macro views of one product. It illustrates reuse across camera changes. Studio defaults to CPU. The optional WebGPU path requires a separate local Node.js binding. Check the device list and compare a small scene on both paths before a long render.

One shared material can affect every cap variant. Save a thumbnail from each version to spot unintended changes.

## Use cases
- Compare product colors under identical lighting.
- Show how a mechanical lever works.
- Render catalog images on a machine without a GPU.

## Pros
- JSON scenes can be compared in version control.
- Prisma Studio lets you change materials without recompiling.
- Fast mode provides an early framing check.

## Cons
- The experimental engine’s file format may change.
- Source builds require C++20 tooling.
- High-quality CPU animation renders can take a long time.
- Turning natural language into a scene requires a separate coding agent.

## Repo health
- **Data as of 2026-12-28:** Stars: **471** · Forks: **35** · Open issues/PRs: **1** · Last commit: [2026-12-23](https://github.com/Mdx2025/prisma-render/commit/0120ca410642b7a448cd37db126dc7c11bc44dc4) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/Mdx2025/prisma-render)
- Assessment (2026-12-27): active and experimental. The latest change concerns textured GLB support.

**Development history.** The [30 commits examined on the default branch](https://github.com/Mdx2025/prisma-render/commits/0a71834a10b4bb33f41b75ec307cea1378454b02/) span 6 distinct dates from 2026-12-21 through 2026-12-30. Of these, 15 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · 0a71834](https://github.com/Mdx2025/prisma-render/commit/0a71834a10b4bb33f41b75ec307cea1378454b02) — 59936 additions and 445 deletions across 231 files. The largest line changes were in `benchmarks/next/results/t4-48-field-overlap.json` and `benchmarks/next/results/t4-48-perfume-overlap.json`.

- [2026-12-29 · 364cf25](https://github.com/Mdx2025/prisma-render/commit/364cf25e349f0ce5886e7b2b65adbe1838d40636) — 15911 additions and 551 deletions across 127 files. The largest line changes were in `tests/check_advance.py` and `examples/compute/photo.wgsl`.

- [2026-12-29 · d33da29](https://github.com/Mdx2025/prisma-render/commit/d33da299d886a724bd4a91308222404ea4bfea87) — 57 additions and 13 deletions across 4 files. The largest line changes were in `tests/check_gltf_uvs.py` and `studio/gltf_import.py`.

## Best practices

**Keeping scene comparisons meaningful**

Keep two revisions of a Prisma Studio scene to isolate material edits. Lock camera position, target and field of view. A close wide-angle shot exaggerates the foreground. Backing away and narrowing the field preserves framing but changes perspective. A reference object helps distinguish perspective from proportion or surface problems. Remove it before delivery.

Compare a sharp edge and a small bevel in close-up. A thin highlight follows the geometry and may not be reproducible by increasing gloss alone. Save a common camera definition across product colors and vary distance only after comparing surfaces.

- **Scenario:** First trial → **How to use:** Preview Espresso V2 in Fast mode and change the camera angle.
- **Scenario:** Product line → **How to use:** Lock the camera and lights and save a JSON variant for each finish.
- **Scenario:** Animation → **How to use:** Time the first, middle and last frames to estimate total render time.

**Worked example.** Change only a bottle cap from matte to gloss. Lock the camera, lights and body. A shifted silhouette breaks the material comparison. Verify geometry with a low-cost preview and reserve reflection and edge-noise judgments for final quality. This avoids paying full rendering cost for each edit.

**Scope.** We inspected [README.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/CHANGELOG.md) and [docs/testing.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/docs/testing.md).

## Alternatives
OpenSCAD prioritizes dimensions while Blender offers visual camera controls. Compare how many scene files a product-family color change touches in Prisma.

- **Blender** — for visual modeling and extensive animation tools.
- **OpenSCAD** — when dimension-driven solid modeling comes first.

## Verdict summary
- ✅ **Use:** If you want CPU-rendered catalog variants from one product definition.
- ❌ **Skip:** If you need real-time GPU rendering or built-in text-to-model generation.
