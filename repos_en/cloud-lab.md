# Cloud Lab — real-time volumetric clouds in WebGL 2

**Repo:** https://github.com/lovisdotio/cloud-lab · **Language:** JavaScript · **License:** MIT

## What does it do?
Cloud Lab generates a three-dimensional cloud from a seed. Fly inside it or keep the shape fixed and change the light.

## Use cases
- Add a moving sky to a web page.
- Compare one cloud under seven lighting setups.
- Teach density fields through cross sections.

## Pros
- Eight cloud families work independently of lighting.
- No build step or runtime packages are required.
- The host application controls time and camera position.

## Cons
- Requires WebGL 2. Sampling continues even in clear air.
- Motion is approximated without a fluid solver.
- The renderer owns its canvas context.
- GLSL files and the noise volume must ship alongside the modules.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,026** · Forks: **107** · Open issues/PRs: **6** · Last commit: [2026-12-14](https://github.com/lovisdotio/cloud-lab/commit/ca81df11147cdfc32b9a65cac83fc8c7dc6e5ba3) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/lovisdotio/cloud-lab)
- Assessment (2026-12-28): active. Record the commit for reproducible renders.

## Best practices
- **Scenario:** Lighting test → **How to use:** Fix the seed at 18, freeze time and camera position and vary only the light.
- **Scenario:** Cutaway → **How to use:** Inspect the interior with `pass = 2` and `slice = 0.45`.
- **Scenario:** Engine integration → **How to use:** Use a separate canvas as a texture and avoid applying tone mapping twice.

## Alternatives
- **Blender Cycles** — for offline volume rendering.
- **Three.js Sky** — if you only need atmosphere and sunlight.

## Verdict summary
- ✅ **Use:** If you want independent control of cloud lighting and motion in a browser.
- ❌ **Skip:** If you need weather prediction or support for devices without WebGL 2.
