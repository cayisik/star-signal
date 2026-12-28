# physika — fracture and physics simulation for Blender and Python

**Repo:** https://github.com/voyager-so/physika · **Language:** C++ · **License:** Engine MIT or Apache-2.0, Blender add-on GPL-3.0

## What does it do?
Physika can split a wall into bonded pieces and simulate how impacts break those bonds. Bake the motion into a Blender scene to reuse the shot across renders.

## Use cases
- Stage an impact against a concrete wall.
- Simulate a flag in wind.
- Study a box falling into water.
- Prepare an animated GLB for Godot.

## Pros
- Python workflows can run outside Blender.
- A fixed seed controls fracture patterns.
- Baked rigid motion renders without the add-on.
- Examples support comparisons with Blender’s solver.

## Cons
- Blender workflows require 4.5 or later.
- Gas and liquids require Metal or Vulkan.
- Hair and fur are in preview.
- The project’s speed claim cannot be generalized to every scene.

## Repo health
- **Data as of 2026-12-28:** Stars: **754** · Forks: **50** · Open issues/PRs: **2** · Last commit: [2026-12-28](https://github.com/voyager-so/physika/commit/0f85b4b79f680903b0f3dda217656692e07072c0) · Latest release: [v0.4.1](https://github.com/voyager-so/physika/releases/tag/v0.4.1) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/voyager-so/physika)
- Assessment (2026-12-28): Active. Benchmark v0.4.0 on your shot for both time and contact accuracy.

## Best practices
- **Scenario:** Setup check → **How to use:** Start with the four-frame tower-split sample.
- **Scenario:** Fracture → **How to use:** Fix the seed and vary only the piece count.
- **Scenario:** Handoff → **How to use:** Open the scene without the add-on and render the first impact frame.

## Alternatives
- **Blender Rigid Body** — For basic collisions with built-in tools.
- **Houdini RBD** — For node-based fracture workflows.

## Verdict summary
- ✅ **Use:** If you need many scripted fracture variations.
- ❌ **Skip:** If you only need a few boxes to topple.
