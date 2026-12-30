# ProcThreeTree — TreeGen Studio for editable trees and forest scenes in the browser

**Repo:** https://github.com/SamG-Coder/ProcThreeTree · **Language:** JavaScript · **License:** MIT

## What does it do?
TreeGen Studio is a browser tool for making trees, plants, rocks and forest scenes. Each tree comes from a recipe that stores its height, age, branches, bark and leaves, so you can change it later. The library has 2,277 models. Results can be exported to Unity, Unreal, Godot, Blender, Roblox or Three.js.

## Use cases
- Add original trees to a game scene.
- Produce young and old versions of the same tree.
- Prepare light sprites and detail levels for distant views.
- Build a full scene with terrain, grass and ivy.
- Create trees that sway in the wind in Three.js.

## Pros
- **An editable recipe:** you can regrow and change a tree even after export.
- **It works locally:** models and textures are not uploaded, and there is an offline version.
- **Broad export:** GLB, FBX, OBJ, USDZ, LOD, collision, wind and Nanite support.
- **Engine add-ons are ready:** separate packages exist for Unity, Unreal, Godot and Blender.
- **The MIT license** lets you use the plants you make in commercial projects.

## Cons
- **No Turkish:** it is not in the offline version's language list, and library search uses original and scientific names.
- **WebGL2 is required;** large scenes can strain a weak graphics card.
- **Not a scientific simulation:** it produces a look similar to a real species and does not verify growth.
- **Tied to engine versions:** scene projects target Unity 6, Unreal 5.9, Godot 4.5+ and Blender 5.2+.
- **A license notice is needed:** the README asks you to include the MIT text with files. Imported textures keep their own license.
- **Very fast releases:** it reached 2.33 in a short time, so pin the package version in a project.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,231** · Forks: **311** · Open issues/PRs: **3** · Last commit: [2026-12-30](https://github.com/SamG-Coder/ProcThreeTree/commit/0a246aff3b4439c457edbe6ea6d10490749690b3) · Latest release: [v2.33.0](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.33.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/SamG-Coder/ProcThreeTree)
- Assessment (2026-12-30): **very active** — opened on December 11, 2026, with only a few open items. The documentation was reviewed; export was not tried.

## Best practices
- **Scenario:** Game forest → **How to use:** Start with three or four trees, measure LOD and frame rate on the target phone, then add more.
- **Scenario:** Editing → **How to use:** Store the recipe and seed along with the GLB.
- **Scenario:** Engine export → **How to use:** Check wind, collision and leaf transparency on a single tree.
- **Scenario:** Three.js → **How to use:** Pin the version in the npm command and compare screenshots from the same seed.

## Alternatives
- **SpeedTree** — If you want an established vegetation pipeline in a large studio.
- **Blender Geometry Nodes** — If you will build the rules yourself in Blender.
- **A ready asset pack** — If you will not change the trees and have little time.

## Verdict summary
- ✅ **Use:** If you want editable, free and very varied plants for a game or web scene.
- ❌ **Skip:** If you need botanical accuracy, a Turkish interface, or devices without WebGL2.
