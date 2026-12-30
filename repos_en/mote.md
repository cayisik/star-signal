# mote — WebGPU terrain engine that renders planets from a density field

**Repo:** https://github.com/3merillon/mote · **Language:** TypeScript · **License:** MIT

## What does it do?
mote is an experimental WebGPU engine that draws an Earth-sized planet in a browser. You can descend from space, pass rocks and walk on a stone tree 138 kilometres high. Terrain is not a photo or triangle model but small colored points produced by the graphics card as you move. Rock types and light can be changed.

Game land is usually made from prepared triangles. mote uses a mathematical field that answers whether rock exists at a point. The graphics card builds small parts near you and draws them with tiny colored splats that have direction and roughness. Eight child parts add detail as you approach, allowing a smooth flight from orbit to a pebble.

The tour has ten stops. Walk with `F`, hold `L` to move the sun and press `Y` for seasons. The huge World Tree can be turned off, so terrain work can be measured alone.

## Use cases
- Study techniques for large procedural terrain.
- Learn WebGPU and WGSL.
- Test a browser's graphics card with a real load.
- Create visual ideas for a science-fiction planet.
- Research scenes made from Gaussian splats rather than triangles.
- Show season, snow and light on one rock.
- Test WebGPU support in a graphics driver with a real scene.

## Pros
- **One world from orbit to pebble:** move across scales without a break.
- **A consistent surface:** walking, shadows and appearance use the same field.
- **Changeable:** try rock properties from the browser console.
- **A measurement tool:** frame time can be taken on a fixed route; the license is MIT.
- **Sixteen materials can change:** alter sandstone color and erosion in the console and see new land in moments. Sixteen of 32 places remain free for your rocks.
- **Large-number trouble is handled:** positions use whole steps plus a remainder so tiny details do not shake on a 6,371 km radius planet, and the guide explains this.
- **There is no training:** splats do not come from a photo collection. Rules recreate the scene on each computer without a giant image file.
- **Slow frames are included:** it reports 8.51 ms at the 95th percentile as well as the median, a more honest sign of stutter.

## Cons
- **It needs a strong desktop:** only compatible Chrome or Edge 157+; phones, Safari and Firefox are unsupported.
- **It uses about 4.18 GB of graphics memory,** and the first launch waits for shaders.
- **Not a ready game engine:** physics, content editing and distribution tools are limited.
- **The main version has no oceans, forests or clouds;** they are tried in a community branch.
- **Speed comes from one example:** a median 6.79 ms on an RTX 3080 does not generalize.
- **Physical snow is disabled:** snow changes color and sparkle; do not mistake its look for simulated buildup.
- **The planet is not a real place:** it carries no city, coordinate or elevation data. In geography it can teach scale and surface only.
- **Much is missing for a team game:** characters, missions, saves and multiplayer are not part of the engine.
- **Console changes do not last:** save a favorite rock setting in source or notes before refreshing the page.

## Repo health
- **Data as of 2026-12-30:** Stars: **470** · Forks: **52** · Open issues/PRs: **0** · Last commit: [2026-12-29](https://github.com/3merillon/mote/commit/c1b024094695a64382b2f29a1a66534f7f07f42d) · Latest release: none · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/3merillon/mote)
- Assessment (2026-12-30): **young** — opened on December 19, 2026, last changed December 29. The documentation was reviewed; the engine was not run.

## Best practices
- **Scenario:** Compatibility → **How to use:** Open the live page first; on error, check for 25 KB of workgroup memory.
- **Scenario:** Speed → **How to use:** Run the built-in test three times at one window size with the tab visible.
- **Scenario:** Low memory → **How to use:** Reduce terrain storage with `?room=1` and look for missing areas.
- **Scenario:** First visit → **How to use:** Start at low Boulder meadow, then climb to Edge of space. If a tab freezes, try a smaller window.
- **Scenario:** Fair measurement → **How to use:** Run with World tree on and off. Keep resolution, browser and power mode equal, and record whether a laptop is charging.
- **Scenario:** Material trial → **How to use:** Save `mote.rock()` before editing. Change only color or erosion and take a picture from the same stop.
- **Scenario:** Reading code → **How to use:** Follow light or one rock guide first. Draw the steps of a frame instead of reading every WGSL file together.
- **Scenario:** Exhibit → **How to use:** Finish shader compilation before opening and keep the tab running. Have a short video backup instead of assuming visitors' computers will work.
- **Scenario:** Product idea → **How to use:** Treat the community ocean and forest branch as another project. Do not assume main tests and maintenance apply to it.

## Alternatives
- **CesiumJS** — If you need real-world maps and coordinates.
- **Three.js** — If you want a general 3D scene for different devices.
- **terrabanana** — If terrain ideas from a colored sketch are enough.
- **Outerra** — If you want to study large Earth terrain in a ready desktop engine.
- **Babylon.js** — If you need wider browser game tools with WebGPU.

## Verdict summary
- ✅ **Use:** If you want to learn or show new terrain rendering on a strong desktop.
- ❌ **Skip:** If you need mobile visitors, real geography or ready game development tools.
