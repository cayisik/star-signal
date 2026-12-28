# Gym3D — 68 gym equipment models generated in code for Three.js scenes

**Repo:** https://github.com/devteamdrew/gym3d · **Language:** JavaScript · **License:** MIT

## What does it do?
Gym3D builds each piece in metres and returns a THREE.Group object. Add models to your own scene or explore a sample gym with 155 pieces in place.

## Use cases
- Compare gym floor plans.
- Show moving machines in a browser.
- Render promotional stills from several viewpoints.

## Pros
- All models share units and an up axis.
- Change colours at runtime.
- One text file describes room dimensions and equipment positions.

## Cons
- The full gym can reach 135 million triangles per frame.
- The integrated GPU example in the README achieves only 2–4 fps at 720p.
- Startup can take one to two minutes on similar hardware.
- Tour video needs FFmpeg and a full render can take hours.

## Repo health
- **Data as of 2026-12-28:** Stars: **188** · Forks: **26** · Open issues/PRs: **0** · Last commit: [2026-12-24](https://github.com/devteamdrew/gym3d/commit/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e) · Latest release: [warehouse-v1](https://github.com/devteamdrew/gym3d/releases/tag/warehouse-v1) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/devteamdrew/gym3d)
- Assessment (2026-12-27): active, with the sample gym in warehouse-v1.

## Best practices
- **Scenario:** Scale check → **How to use:** Set one scene unit to one metre with Y pointing up.
- **Scenario:** Performance → **How to use:** Start with one machine and measure frame rate on the target device.
- **Scenario:** Shot planning → **How to use:** Check named views with warehouse:stills before rendering a long tour.

## Alternatives
- **Blender** — For modelling custom equipment by hand.
- **Sweet Home 3D** — For drawing general interior layouts visually.

## Verdict summary
- ✅ **Use:** If you build animated gym scenes to scale in Three.js.
- ❌ **Skip:** If the full gym must run smoothly on low-powered devices.
