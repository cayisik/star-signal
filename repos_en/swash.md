# swash — a real-time WebGPU beach simulation in the browser

**Repo:** https://github.com/Zicore/swash · **Language:** TypeScript · **License:** MIT

## What does it do?
Swash is a live beach simulation you can walk through in a browser. Waves run ashore, leave foam and wet the sand. Dig, throw stones, carry water in a bucket or fly above the coast. three.js and WebGPU draw it, while surf sound is generated live from the simulation.

A beach joins several layers. Distant waves break near shore, a thin sheet runs up, leaves a dark mark and returns. Sand changes too: water follows a channel you dig, wet sand forms a ball and dry sand runs away. The project is named after that thin water after a wave.

Use feels like a first-person game. Click to capture the mouse, then choose shovel, stick, ball or bucket by number. `Esc` releases the mouse and stops all calculation, reducing graphics use when a page is forgotten.

## Use cases
- Study interactive water and sand.
- Offer a short beach experience on the web.
- Dig a channel and watch water flow.
- Learn to produce sound and picture from one source of data.
- Let an exhibit visitor dig a small channel and wait for a wave.
- Study stone motion and its splash sound together.
- Show separate sand, water and sky times in a WebGPU class.

## Pros
- **Rich interaction:** shovel, bucket, stones, stick and ball share a scene.
- **Sound is not a separate loop:** it follows motion on the shore.
- **Touch and mouse support** with photo mode.
- **MIT-licensed source** and a ready live demo.
- **Timing can appear:** press `T` to see which parts use time and begin separating water from image work.
- **Stones have a limit:** the newest hundred remain and another replaces the oldest, so curious users cannot add objects without end.
- **Controls are explained:** one table covers mouse, keyboard and touch rather than hiding actions.
- **Photo mode is separate:** remove the interface and take a calm image of the same scene.

## Cons
- **It does not work everywhere:** one user reports being unable to interact with sand (#2).
- **Sand or water may disappear on some cards:** a fix for a 16-texture limit waits in PR #1.
- **WebGPU is required;** older browsers have no fallback picture.
- **A local copy needs Git LFS;** without it, stones and textures are missing.
- **Not a physical coast tool:** do not use it for real erosion or wave safety.
- **Many controls may tire visitors:** lifting stones, shaping sand and pouring water use different actions. An exhibit should teach only a few.
- **It gives no real wave advice:** do not use its height or return speed to judge swimming safety.
- **Phone heat may be hidden:** a page fast for one minute can slow after ten, and long use was not measured.
- **A repair is waiting:** because missing-texture work is not in main, one link may remain broken for some users.

## Repo health
- **Data as of 2026-12-30:** Stars: **245** · Forks: **44** · Open issues/PRs: **3** · Last commit: [2026-12-18](https://github.com/Zicore/swash/commit/339d120f44c268ef43c3d9b30b94b7cc63fcadc8) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/Zicore/swash)
- Assessment (2026-12-30): **quiet demo** — opened on December 18, 2026 and last changed the same day. The documentation and reports were reviewed; live speed was not measured.

## Best practices
- **Scenario:** First try → **How to use:** Dig a channel across the waterline; if nothing moves, check WebGPU support.
- **Scenario:** Development → **How to use:** Run `git lfs install` before cloning, then verify textures are real files.
- **Scenario:** Your project → **How to use:** Give old devices a video or image fallback and start sound on request.
- **Scenario:** Presentation → **How to use:** Show only three actions at first: walk, choose shovel and dig. Leave other keys in help.
- **Scenario:** Compatibility → **How to use:** Check sand, water and stones separately on Safari, Chrome and a target phone. Opening a page does not prove all textures work.
- **Scenario:** Speed → **How to use:** Run calm sea, one hundred stones and a dug beach for five minutes each. Record frame time and heat.
- **Scenario:** Source work → **How to use:** Start with one color or foam setting. Changing flow and sand equations together hides a fault's cause.
- **Scenario:** LFS check → **How to use:** Look at stone file size after cloning. A few hundred bytes of text mean the real model did not arrive.
- **Scenario:** Sound → **How to use:** A browser may block audio before interaction. Keep an enable-sound button and make the experience clear without it.

## Alternatives
- **Three.js Water** — If you only need a moving water surface.
- **watershed** — If you want a noninteractive nature film.
- **Blender Mantaflow** — If you will prepare a controlled offline fluid scene.
- **WebGL Water** — If Evan Wallace's smaller water example is enough to learn reflection.
- **Taichi** — If you will study water and sand in Python with less focus on a browser show.

## Verdict summary
- ✅ **Use:** If you want to study sand, water and sound together on a WebGPU device.
- ❌ **Skip:** If you must support every browser or need scientific coastal simulation.
