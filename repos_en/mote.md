# mote — WebGPU terrain engine that renders planets from a density field

**Repo:** https://github.com/3merillon/mote · **Language:** TypeScript · **License:** MIT

## What does it do?
mote draws terrain using Gaussian splats generated from a density field. The same world can be viewed at different scales as the camera descends from orbit.

## Use cases
- Inspect rocky overhangs up close.
- Study procedural terrain rendering in WGSL.

## Pros
- No photo capture or model training is required.
- The ground renderer avoids triangle meshes and splat sorting.

## Cons
- The project requires desktop Chrome or Edge 157+. Phones, Safari and Firefox are unsupported.
- At 1080p the project estimates 4.2 GB of GPU memory and requires 25 KB of workgroup storage.

## Repo health
- **Data as of 2026-12-28:** Stars: **418** · Forks: **41** · Open issues/PRs: **0** · Last commit: [2026-12-25](https://github.com/3merillon/mote/commit/fedd04126c348c56aa9ec6435c20f9572a2c4c79) · Latest release: none · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/3merillon/mote)
- Assessment (2026-12-28): No packaged release. The latest change links to a community branch.

## Best practices
- **Scenario:** Compatibility → **How to use:** Check the adapter’s maxComputeWorkgroupStorageSize limit first.
- **Scenario:** Memory pressure → **How to use:** Use ?room=1 to halve ground storage and repeat the same route.

## Alternatives
- **CesiumJS** — for geographic datasets on a globe.
- **Three.js** — for general-purpose web scenes.

## Verdict summary
- ✅ **Use:** If you study procedural terrain on a capable desktop GPU.
- ❌ **Skip:** If you need mobile browser support.
