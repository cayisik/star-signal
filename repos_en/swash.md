# swash — a real-time WebGPU beach simulation in the browser

**Repo:** https://github.com/Zicore/swash · **Language:** TypeScript · **License:** MIT

## What does it do?
Swash is a live beach simulation you can walk through in a browser. Waves run ashore, leave foam and wet the sand. Dig, throw stones, carry water in a bucket or fly above the coast. three.js and WebGPU draw it, while surf sound is generated live from the simulation.

## Use cases
- Study interactive water and sand.
- Offer a short beach experience on the web.
- Dig a channel and watch water flow.
- Learn to produce sound and picture from one source of data.

## Pros
- **Rich interaction:** shovel, bucket, stones, stick and ball share a scene.
- **Sound is not a separate loop:** it follows motion on the shore.
- **Touch and mouse support** with photo mode.
- **MIT-licensed source** and a ready live demo.

## Cons
- **It does not work everywhere:** one user reports being unable to interact with sand (#2).
- **Sand or water may disappear on some cards:** a fix for a 16-texture limit waits in PR #1.
- **WebGPU is required;** older browsers have no fallback picture.
- **A local copy needs Git LFS;** without it, stones and textures are missing.
- **Not a physical coast tool:** do not use it for real erosion or wave safety.

## Repo health
- **Data as of 2026-12-30:** Stars: **245** · Forks: **44** · Open issues/PRs: **3** · Last commit: [2026-12-18](https://github.com/Zicore/swash/commit/339d120f44c268ef43c3d9b30b94b7cc63fcadc8) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/Zicore/swash)
- Assessment (2026-12-30): **quiet demo** — opened on December 18, 2026 and last changed the same day. The documentation and reports were reviewed; live speed was not measured.

## Best practices
- **Scenario:** First try → **How to use:** Dig a channel across the waterline; if nothing moves, check WebGPU support.
- **Scenario:** Development → **How to use:** Run `git lfs install` before cloning, then verify textures are real files.
- **Scenario:** Your project → **How to use:** Give old devices a video or image fallback and start sound on request.

## Alternatives
- **Three.js Water** — If you only need a moving water surface.
- **watershed** — If you want a noninteractive nature film.
- **Blender Mantaflow** — If you will prepare a controlled offline fluid scene.

## Verdict summary
- ✅ **Use:** If you want to study sand, water and sound together on a WebGPU device.
- ❌ **Skip:** If you must support every browser or need scientific coastal simulation.
