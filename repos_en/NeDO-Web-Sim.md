# NeDO-Web-Sim — Cloth and soft body simulation with WebGPU

**Repo:** https://github.com/scottstts/NeDO-Web-Sim · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Pretrained NeDO models compute how objects deform on contact. A Three.js adapter transfers motion to the visible mesh.

## Use cases
- Drape a cape over a character’s shoulders.
- Show how a surface stretches when dragged.

## Pros
- The core works independently of Three.js.
- Substep interpolation smooths abrupt changes in animated collider poses.

## Cons
- Target devices need WebGPU.
- Volumetric deformation requires a tetrahedral simulation mesh.

## Repo health
- **Data as of 2026-12-28:** Stars: **254** · Forks: **28** · Open issues/PRs: **1** · Last commit: [2026-12-22](https://github.com/scottstts/NeDO-Web-Sim/commit/c212dd2e7b111f5761053e7db6a81b5aaef56c4c) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/scottstts/NeDO-Web-Sim)
- Assessment (2026-12-28): Recent commits but no GitHub release. Record the revision you test.

## Best practices
- **Scenario:** Performance → **How to use:** Measure frame time with coarse cloth first.
- **Scenario:** Contact → **How to use:** Step through a fast arm swing and check for clipping.

## Alternatives
- **Rapier** — for rigid bodies.
- **Blender** — for baked cloth animation.

## Verdict summary
- ✅ **Use:** You need interactive cloth in a WebGPU scene.
- ❌ **Skip:** The same simulation must run without WebGPU.
