# Prisma Engine — an experimental CPU renderer for 3D product scenes defined in code

**Repo:** https://github.com/Mdx2025/prisma-render · **Language:** C++ · **License:** Apache-2.0

## What does it do?
Prisma Engine describes a product through dimensions, parts and materials. Change a finish or camera angle in the same scene to produce new images, or animate individual parts.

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

## Best practices
- **Scenario:** First trial → **How to use:** Preview Espresso V2 in Fast mode and change the camera angle.
- **Scenario:** Product line → **How to use:** Lock the camera and lights and save a JSON variant for each finish.
- **Scenario:** Animation → **How to use:** Time the first, middle and last frames to estimate total render time.

## Alternatives
- **Blender** — for visual modeling and extensive animation tools.
- **OpenSCAD** — when dimension-driven solid modeling comes first.

## Verdict summary
- ✅ **Use:** If you want CPU-rendered catalog variants from one product definition.
- ❌ **Skip:** If you need real-time GPU rendering or built-in text-to-model generation.
