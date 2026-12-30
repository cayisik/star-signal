# physika — fracture and physics simulation for Blender and Python

**Repo:** https://github.com/voyager-so/physika · **Language:** C++ · **License:** Engine MIT or Apache-2.0, Blender add-on GPL-3.0

## What does it do?
Physika is a physics engine for Blender and Python that calculates fracture, rigid bodies, cloth, soft bodies, hair, particles, gas and liquids. It can read existing Blender settings and save motion to the scene. It also offers ready commands and check reports for agents. With Python you can build a scene without Blender and export USD, Alembic or glTF.

Calculating a scene and turning it into images are separate. Physika works out breaks, cloth folds or water and stores them by frame. Blender shows these records and creates images with light. An agent receives a small JSON report about breaks or a stable start.

Python mode may not need a Blender file. Build objects with meter sizes, calculate a short motion and export a suitable format. Not every physics type fits every output, so choose a target for cloth or liquid early.

## Use cases
- Prepare a wall, building or tower destruction scene.
- Calculate cloth and soft bodies with existing Blender settings.
- Build scenes with many dominoes or rocks.
- Produce different seeds of the same fracture in a batch.
- Export motion for a game engine.
- Animate a model before and after an earthquake.
- Try cloth, hair and an object together in one scene.
- Prepare fast and slow versions of one collision.

## Pros
- **It keeps the Blender setup:** many settings can be calculated without rebuilding them.
- **Broad scope:** physics types from fracture to liquid are in one engine.
- **Results without the add-on:** once rigid motion is saved, the scene renders without Physika.
- **Checks for agents:** short trials and JSON inspection are supported.
- **A flexible engine license:** Python and the engine are MIT or Apache 2.0.
- **Small trials exist:** the `--tiny` example checks setup before a building runs for a long time.
- **Breakage has controls:** cloth can tear along marked edges and links may break under load, giving more control than a ready explosion video.
- **Reports are machine-readable:** an agent can receive motion and state instead of only deciding from a picture that something broke.
- **Results can be shared:** recorded movement may play without an extension, though you must still check material and format.

## Cons
- **The Blender add-on has another license:** GPL-3.0-or-later; check the distinction before making it part of a product.
- **Hardware needs vary:** gas and liquid need Metal or Vulkan, and cloth has its own system table.
- **It may not match Blender exactly:** some settings are refused and results can differ by solver.
- **Hair and fur are previews;** their motion may change later.
- **Not every scene is much faster:** one Windows example without a graphics card shows only a 1.25x gain.
- **Not an engineering calculation:** do not use building collapse or part strength for safety decisions.
- **A good picture is not correct engineering:** guessed mass, speed and link strength do not calculate a real building's safety.
- **Many pieces strain hardware:** a million-domino example does not promise that speed on an ordinary computer.
- **Unsupported settings may be confusing:** a Blender option can lead to little or no motion. Read the report before rebuilding the whole scene.

## Repo health
- **Data as of 2026-12-30:** Stars: **952** · Forks: **65** · Open issues/PRs: **4** · Last commit: [2026-12-30](https://github.com/voyager-so/physika/commit/6f44e4c79b9a0908db9e74eb79b541f6fdeb0ec2) · Latest release: [v0.5.0](https://github.com/voyager-so/physika/releases/tag/v0.5.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/voyager-so/physika)
- Assessment (2026-12-30): **active** — opened on December 16, 2026, now at 0.5.0 with few open items. The documentation was reviewed; no simulation was run.

## Best practices
- **Scenario:** Setup → **How to use:** Run `physika doctor --json`, then try the `--tiny` version of the `tower-split` example.
- **Scenario:** Existing scene → **How to use:** Calculate a short range on a copy and check settings that could not be converted one by one.
- **Scenario:** Fracture variants → **How to use:** Put the seed and piece count in the file name and change only one at a time.
- **Scenario:** Delivery → **How to use:** Open the scene with the Physika add-on disabled and check the first collision frames.
- **Scenario:** Units → **How to use:** Work in meters and check gravity. A two-centimeter piece treated as two meters may break nicely but move wrongly.
- **Scenario:** Building in steps → **How to use:** Start with one wall, then a small building and add dust last. Turn dust off to see whether main parts fall correctly.
- **Scenario:** Cloth → **How to use:** Calculate a short range with two pins. If it enters a character, fix resolution and attachment in a small example first.
- **Scenario:** Repeating → **How to use:** Write start break, time range and version beside files. If a new setting differs, check whether object scale changed before blaming the engine.
- **Scenario:** Film delivery → **How to use:** Open first and last frames without the extension. Fix missing textures, broken parts and collision frames before creating images.

## Alternatives
- **Blender Rigid Body** — If built-in tools handle a few simple collisions.
- **Houdini** — If you need node-based effects control in a large production.
- **Bullet / Rapier** — If you want real-time rigid body physics in a game.
- **RBDLab** — If you want more visual controls for Blender breakage scenes.
- **PhysX** — If you need instant collision and rigid-body physics in a game engine.

## Verdict summary
- ✅ **Use:** If you want to try complex fracture or soft body scenes in Blender quickly and check results by eye.
- ❌ **Skip:** If you need engineering accuracy, real-time game physics, or exact support for every Blender setting.
