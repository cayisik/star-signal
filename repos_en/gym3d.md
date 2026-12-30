# Gym3D — 68 gym equipment models generated in code for Three.js scenes

**Repo:** https://github.com/devteamdrew/gym3d · **Language:** JavaScript · **License:** MIT

## What does it do?
Gym3D builds each piece in metres and returns a THREE.Group object. Add models to your own scene or explore a sample gym with 155 pieces in place.

Choose a bar and rack in the equipment list and trace getBarRests and restPose. Bar dimensions and resting pose are separate data. A visual comparison can miss a misaligned attachment point. Relevant files — [EQUIPMENT.md](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/EQUIPMENT.md) and [src/core/fit.js](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/src/core/fit.js).

**Setup.** See [package.json](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/package.json) for the declared environment. The dependency list includes `three`. Package scripts include `dev`, `build`, `check:geometry` and `check:finish`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 645 files in the [inspected Git tree](https://github.com/devteamdrew/gym3d/tree/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e), 15 sit at the root. Leading directories by file count include `src/` (253), `concepts/` (197) and `docs/` (154). The most frequent extensions under `src/` account for 179 `.js`, 69 `.json` and 5 `.mjs` files.

Each equipment function returns a THREE.Group with Y up. Rotate two machines independently and put coordinate conversion on the outer group. This preserves the local axes used by moving parts when importing into a scene with a different orientation.

Profile one machine separately from the full gym. Increase visible equipment gradually to see how scene complexity affects frame time.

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

**Development history.** The [6 commits examined on the default branch](https://github.com/devteamdrew/gym3d/commits/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/) span 3 distinct dates from 2026-12-18 through 2026-12-24. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-24 · d846553](https://github.com/devteamdrew/gym3d/commit/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e) — 9808 additions and 14 deletions across 81 files. The largest line changes were in `src/scene/warehouse/building.js` and `src/assets/half-rack/kit.js`.

- [2026-12-19 · 6d4d318](https://github.com/devteamdrew/gym3d/commit/6d4d3183bb5e8739a1fef5063fe048bd7049dfdf) — 4027 additions and 5 deletions across 67 files. The largest line changes were in `src/assets/hvls-fan/index.js` and `src/assets/lockers/index.js`.

- [2026-12-19 · fd7485a](https://github.com/devteamdrew/gym3d/commit/fd7485a4af440b347bd4492d6f753382f7178063) — 5 additions and 5 deletions across 107 files. The largest line changes were in `README.md` and `EQUIPMENT.md`.

## Best practices

**Keeping scene comparisons meaningful**

In Gym3D, keep doorway width fixed as you vary equipment spacing. Lock camera position, target and field of view. A close wide-angle shot exaggerates the foreground. Backing away and narrowing the field preserves framing but changes perspective. A reference object helps distinguish perspective from proportion or surface problems. Remove it before delivery.

Place ten copies of a machine. Change one color and check for shared material state across the other nine. Isolate per-instance properties and reuse stable geometry where possible. Compare animation enabled and disabled to separate update overhead from rendering.

- **Scenario:** Scale check → **How to use:** Set one scene unit to one metre with Y pointing up.
- **Scenario:** Performance → **How to use:** Start with one machine and measure frame rate on the target device.
- **Scenario:** Shot planning → **How to use:** Check named views with warehouse:stills before rendering a long tour.

**Worked example.** When placing a bench near a wall, include the arm's furthest travel and approach space in addition to the resting bounds. Dropping a metre-based model into a centimetre scene can make aisles look much wider than they are. Check scale against a one-metre guide before placing a second instance.

**Scope.** We inspected [README.md](https://github.com/devteamdrew/gym3d/blob/d8465534f23d1d1cca2dac5b8b4826ea5bbfc98e/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Sweet Home 3D suits room planning and Blender custom objects. Evaluate Gym3D by repeatedly placing and recoloring equipment in a browser editor without exports.

- **Blender** — For modelling custom equipment by hand.
- **Sweet Home 3D** — For drawing general interior layouts visually.

## Verdict summary
- ✅ **Use:** If you build animated gym scenes to scale in Three.js.
- ❌ **Skip:** If the full gym must run smoothly on low-powered devices.
