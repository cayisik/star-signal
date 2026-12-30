# mote — WebGPU terrain engine that renders planets from a density field

**Repo:** https://github.com/3merillon/mote · **Language:** TypeScript · **License:** MIT

## What does it do?
mote is an experimental WebGPU engine that draws an Earth-sized planet in a browser. You can descend from space, pass rocks and walk on a stone tree 138 kilometres high. Terrain is not a photo or triangle model but small colored points produced by the graphics card as you move. Rock types and light can be changed.

## Use cases
- Study techniques for large procedural terrain.
- Learn WebGPU and WGSL.
- Test a browser's graphics card with a real load.
- Create visual ideas for a science-fiction planet.

## Pros
- **One world from orbit to pebble:** move across scales without a break.
- **A consistent surface:** walking, shadows and appearance use the same field.
- **Changeable:** try rock properties from the browser console.
- **A measurement tool:** frame time can be taken on a fixed route; the license is MIT.

## Cons
- **It needs a strong desktop:** only compatible Chrome or Edge 157+; phones, Safari and Firefox are unsupported.
- **It uses about 4.18 GB of graphics memory,** and the first launch waits for shaders.
- **Not a ready game engine:** physics, content editing and distribution tools are limited.
- **The main version has no oceans, forests or clouds;** they are tried in a community branch.
- **Speed comes from one example:** a median 6.79 ms on an RTX 3080 does not generalize.

## Repo health
- **Data as of 2026-12-30:** Stars: **470** · Forks: **52** · Open issues/PRs: **0** · Last commit: [2026-12-29](https://github.com/3merillon/mote/commit/c1b024094695a64382b2f29a1a66534f7f07f42d) · Latest release: none · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/3merillon/mote)
- Assessment (2026-12-30): **young** — opened on December 19, 2026, last changed December 29. The documentation was reviewed; the engine was not run.

## Best practices
- **Scenario:** Compatibility → **How to use:** Open the live page first; on error, check for 25 KB of workgroup memory.
- **Scenario:** Speed → **How to use:** Run the built-in test three times at one window size with the tab visible.
- **Scenario:** Low memory → **How to use:** Reduce terrain storage with `?room=1` and look for missing areas.

## Alternatives
- **CesiumJS** — If you need real-world maps and coordinates.
- **Three.js** — If you want a general 3D scene for different devices.
- **terrabanana** — If terrain ideas from a colored sketch are enough.

## Verdict summary
- ✅ **Use:** If you want to learn or show new terrain rendering on a strong desktop.
- ❌ **Skip:** If you need mobile visitors, real geography or ready game development tools.
