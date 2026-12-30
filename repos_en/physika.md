# physika — fracture and physics simulation for Blender and Python

**Repo:** https://github.com/voyager-so/physika · **Language:** C++ · **License:** Engine MIT or Apache-2.0, Blender add-on GPL-3.0

## What does it do?
Physika is a physics engine for Blender and Python that calculates fracture, rigid bodies, cloth, soft bodies, hair, particles, gas and liquids. It can read existing Blender settings and save motion to the scene. It also offers ready commands and check reports for agents. With Python you can build a scene without Blender and export USD, Alembic or glTF.

## Use cases
- Prepare a wall, building or tower destruction scene.
- Calculate cloth and soft bodies with existing Blender settings.
- Build scenes with many dominoes or rocks.
- Produce different seeds of the same fracture in a batch.
- Export motion for a game engine.

## Pros
- **It keeps the Blender setup:** many settings can be calculated without rebuilding them.
- **Broad scope:** physics types from fracture to liquid are in one engine.
- **Results without the add-on:** once rigid motion is saved, the scene renders without Physika.
- **Checks for agents:** short trials and JSON inspection are supported.
- **A flexible engine license:** Python and the engine are MIT or Apache 2.0.

## Cons
- **The Blender add-on has another license:** GPL-3.0-or-later; check the distinction before making it part of a product.
- **Hardware needs vary:** gas and liquid need Metal or Vulkan, and cloth has its own system table.
- **It may not match Blender exactly:** some settings are refused and results can differ by solver.
- **Hair and fur are previews;** their motion may change later.
- **Not every scene is much faster:** one Windows example without a graphics card shows only a 1.25x gain.
- **Not an engineering calculation:** do not use building collapse or part strength for safety decisions.

## Repo health
- **Data as of 2026-12-30:** Stars: **952** · Forks: **65** · Open issues/PRs: **4** · Last commit: [2026-12-30](https://github.com/voyager-so/physika/commit/6f44e4c79b9a0908db9e74eb79b541f6fdeb0ec2) · Latest release: [v0.5.0](https://github.com/voyager-so/physika/releases/tag/v0.5.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/voyager-so/physika)
- Assessment (2026-12-30): **active** — opened on December 16, 2026, now at 0.5.0 with few open items. The documentation was reviewed; no simulation was run.

## Best practices
- **Scenario:** Setup → **How to use:** Run `physika doctor --json`, then try the `--tiny` version of the `tower-split` example.
- **Scenario:** Existing scene → **How to use:** Calculate a short range on a copy and check settings that could not be converted one by one.
- **Scenario:** Fracture variants → **How to use:** Put the seed and piece count in the file name and change only one at a time.
- **Scenario:** Delivery → **How to use:** Open the scene with the Physika add-on disabled and check the first collision frames.

## Alternatives
- **Blender Rigid Body** — If built-in tools handle a few simple collisions.
- **Houdini** — If you need node-based effects control in a large production.
- **Bullet / Rapier** — If you want real-time rigid body physics in a game.

## Verdict summary
- ✅ **Use:** If you want to try complex fracture or soft body scenes in Blender quickly and check results by eye.
- ❌ **Skip:** If you need engineering accuracy, real-time game physics, or exact support for every Blender setting.
