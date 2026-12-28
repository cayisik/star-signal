# ProcThreeTree — TreeGen Studio for editable trees and forest scenes in the browser

**Repo:** https://github.com/SamG-Coder/ProcThreeTree · **Language:** JavaScript · **License:** MIT

## What does it do?
TreeGen Studio stores age, height and branching in a tree recipe. Generate several ages of one tree, place them on terrain or export them to a game engine.

## Use cases
- Plant vegetation along a trail.
- Draw branches by hand for a close-up.
- Generate sprites for distant trees.

## Pros
- Geometry and textures are generated locally. An offline edition is available.
- Paint bark and leaf textures directly on the model.
- Export options include GLB and FBX.

## Cons
- Requires a WebGL2 browser.
- Running from source requires Node.js 22.12+ or 24.
- Library search uses original names and scientific names, so translated queries may miss entries.

## Repo health
- Last commit: [2026-12-27](https://github.com/SamG-Coder/ProcThreeTree/commit/c7b5fd57b5a43af0daf56aab553f4e7918e08a28) · Stars: **1968** · Forks: 264 · Open issues/PRs: 2 · Latest release: [v2.30.0](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.30.0) (2026-12-27)
- Assessment (2026-12-28): The latest commit and release coincide. Record the version used for each project.

## Best practices
- **Scenario:** Forest → **How to use:** Test one tree’s detail levels on the target device first.
- **Scenario:** Revisions → **How to use:** Keep the editable recipe alongside the exported mesh.

## Alternatives
- **SpeedTree** — for dedicated game vegetation tooling.
- **Blender Geometry Nodes** — for building plant rules inside Blender.

## Verdict summary
- ✅ **Use:** If you need quick variations of one species.
- ❌ **Skip:** If you lack WebGL2 or need a scientific growth simulation.
