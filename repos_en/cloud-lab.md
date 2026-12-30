# Cloud Lab — real-time volumetric clouds in WebGL 2

**Repo:** https://github.com/lovisdotio/cloud-lab · **Language:** JavaScript · **License:** MIT

## What does it do?
Cloud Lab is a small WebGL 2 engine that draws three-dimensional clouds you can fly through in a browser. It combines eight cloud types with seven lighting setups, and you can keep the same shape while changing only the light. Your app controls wind and camera movement. It can be copied into a web page without a build or npm package.

## Use cases
- Add a moving sky to a web page.
- Make a short promo scene that flies through a cloud.
- Apply sunset and moonlight to the same cloud.
- Teach volumetric rendering with cutaways.
- Supply a separate sky texture to a Three.js scene.

## Pros
- **Easy to move:** copy the engine folder, with no package or build step.
- **Repeatable shape:** the same seed gives the same cloud.
- **Light and form are separate:** the composition stays while the look changes.
- **Educational:** density, lighting and starting shapes can be viewed separately.
- **The license is now clear:** the old "no license" item is open, but the repo contains an MIT file.

## Cons
- **It needs WebGL 2 and a good graphics card;** sampling continues even in empty sky.
- **Known lighting and flicker problems:** fixes are in [PR #7](https://github.com/lovisdotio/cloud-lab/pull/7), not yet merged.
- **Not a fluid simulation:** motion is a visual approximation and gives no weather forecast.
- **Files must be served together:** it fails without its shaders and noise data, and local use needs an HTTP server.
- **Tone mapping can be applied twice:** colors may break when it is used as a texture in another renderer.
- **Maintenance has slowed:** main has not changed since December 14.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,066** · Forks: **109** · Open issues/PRs: **6** · Last commit: [2026-12-14](https://github.com/lovisdotio/cloud-lab/commit/ca81df11147cdfc32b9a65cac83fc8c7dc6e5ba3) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/lovisdotio/cloud-lab)
- Assessment (2026-12-30): **quiet** — opened on December 12, 2026. It is an attractive starting engine, but useful fixes wait in PRs. The documentation was reviewed; frame rate was not measured.

## Best practices
- **Scenario:** Web background → **How to use:** Start with a fixed camera and low resolution, and stop drawing when the tab is hidden.
- **Scenario:** Comparison → **How to use:** Fix the seed, time and camera and change only the lighting name.
- **Scenario:** Three.js → **How to use:** Use a separate canvas as a texture and leave tone mapping on one side only.
- **Scenario:** Release → **How to use:** Measure heat and frame rate on a mid-range phone; show a still image when reduced motion is set.

## Alternatives
- **Three.js Sky** — If atmosphere and sun alone are enough.
- **Blender Cycles** — If you need high-quality clouds that are not real time.
- **A ready video or image** — If the user will not move the camera.

## Verdict summary
- ✅ **Use:** If you want to build an interactive cloud scene in a browser or learn volumetric rendering.
- ❌ **Skip:** If weak phones are your main target, you need weather simulation, or want assured maintenance.
