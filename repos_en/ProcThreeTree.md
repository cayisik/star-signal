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
- **Data as of 2026-12-28:** Stars: **2,082** · Forks: **287** · Open issues/PRs: **1** · Last commit: [2026-12-28](https://github.com/SamG-Coder/ProcThreeTree/commit/bbe13c79278018be4f96082447a7b3b89479cad7) · Latest release: [v2.30.2](https://github.com/SamG-Coder/ProcThreeTree/releases/tag/v2.30.2) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/SamG-Coder/ProcThreeTree)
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
