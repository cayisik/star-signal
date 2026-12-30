# NeDO-Web-Sim — Cloth and soft body simulation with WebGPU

**Repo:** https://github.com/scottstts/NeDO-Web-Sim · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
NeDO Web Sim calculates cloth, soft body and rigid motion in a browser with WebGPU. A cape can settle on a character's shoulder and a soft object can deform. The core is not tied to one 3D engine; Three.js and plain WebGPU examples exist. It uses a pretrained NeDO model in the calculation.

Think of cloth as small points joined by triangles. Each frame decides where a point goes, how far cloth stretches and whether it enters another surface. Ordinary methods use many small repeats. NeDO uses a step from a trained network to seek a better starting direction.

It is not only loose cloth. A moving character's skin can yield below a tight belt or clothing. A solid cushion also needs its inside divided into tetrahedra. A visible model does not include this inner mesh by itself.

## Use cases
- Use interactive cloth in a web scene.
- Add contact motion to character clothing.
- Simulate a soft toy or cushion.
- Research WebGPU physics.
- Show a short interactive movement of clothing in a shop.
- Let a game flag react when a character passes.
- Study a learned method beside classic cloth.

## Pros
- **Cloth and soft bodies together;** a moving character can collide too.
- **An independent core:** Three.js or a machine learning library is not required.
- **Written for common WebGPU limits:** it needs no special high storage count.
- **Apache 2.0** and usable examples.
- **You choose the renderer:** the core does not know Three.js or page elements, so use physics with your own WebGPU drawing.
- **There are guards against failure:** invalid numbers, turned volumes and extreme stretch have checks beyond a pretty example.
- **Sleeping objects can reduce work:** separate still parts may be skipped to lower needless collision checks.
- **Several display paths work:** physics stays in WebGPU while results may enter Three.js's WebGL renderer.

## Cons
- **A serious Quest 3 bug is open:** default fp32 cloth can go out of control; the f16 path is reported to work ([#27](https://github.com/scottstts/NeDO-Web-Sim/issues/27)).
- **WebGPU is required;** WebGL can help only with drawing, not replace the physics.
- **Volumetric bodies need a special mesh:** prepare a tetrahedral model.
- **Long, technical documentation:** many settings are too much for a small effect.
- **Realistic looks are not production measurements;** do not judge fabric strength from it.
- **Many settings complicate choice:** stiffness, damping, thickness, time and collision interact. Knowing one name does not make natural cloth.
- **Learning is not always better:** a small curtain may be faster and clearer with simple springs.
- **Drivers can change results:** the Quest report shows one code path failing on another graphics chip, so desktop checks are not enough.
- **There is no package release:** record a commit or later settings and paths may break your work.

## Repo health
- **Data as of 2026-12-30:** Stars: **260** · Forks: **28** · Open issues/PRs: **1** · Last commit: [2026-12-22](https://github.com/scottstts/NeDO-Web-Sim/commit/c212dd2e7b111f5761053e7db6a81b5aaef56c4c) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/scottstts/NeDO-Web-Sim)
- Assessment (2026-12-30): **active research library** — opened on December 7, 2026, last changed December 22, with no release. The documentation and item were reviewed; no simulation was run.

## Best practices
- **Scenario:** First scene → **How to use:** Start with low-resolution cloth, a fixed time step and simple sphere collision.
- **Scenario:** Clothing → **How to use:** Move an arm quickly and check frames for fabric entering the body and floor contact.
- **Scenario:** Quest 3 → **How to use:** Do not release fp32; test the same scene for a long time with f16 on the device.
- **Scenario:** Units → **How to use:** Bring a character in meters and check gravity. Treating centimeters as meters makes cloth seem too light or stiff.
- **Scenario:** Simple comparison → **How to use:** Run one handkerchief with low, middle and high point counts. Stop adding detail when the eye sees no difference.
- **Scenario:** Collision → **How to use:** Begin with one sphere, then a torso, then an arm. The first failed stage finds the surface causing trouble.
- **Scenario:** Hard movement → **How to use:** Test teleporting, a fast turn and hiding the tab separately. Decide whether returning should reset cloth.
- **Scenario:** Device list → **How to use:** Run five minutes on two graphics families and target phones. Return to fixed animation for invalid numbers or heavy heat.
- **Scenario:** Delivery → **How to use:** Package network files, WGSL, commit and settings together. Show video instead of an empty canvas without WebGPU.

## Alternatives
- **Rapier** — If you only need boxes, vehicles and rigid bodies.
- **Physika** — If you will calculate motion in advance in Blender.
- **Prepared animation** — If cloth will not react to users.
- **ammo.js** — If simple soft bodies from an older common browser physics tool are enough.
- **Cannon-es** — If a small Three.js game needs light collision without cloth.

## Verdict summary
- ✅ **Use:** If you are researching real-time cloth or soft bodies in a desktop WebGPU scene.
- ❌ **Skip:** If you need stable fp32 on Quest, devices without WebGPU, or engineering accuracy.
