# NeDO-Web-Sim — Cloth and soft body simulation with WebGPU

**Repo:** https://github.com/scottstts/NeDO-Web-Sim · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
NeDO Web Sim calculates cloth, soft body and rigid motion in a browser with WebGPU. A cape can settle on a character's shoulder and a soft object can deform. The core is not tied to one 3D engine; Three.js and plain WebGPU examples exist. It uses a pretrained NeDO model in the calculation.

## Use cases
- Use interactive cloth in a web scene.
- Add contact motion to character clothing.
- Simulate a soft toy or cushion.
- Research WebGPU physics.

## Pros
- **Cloth and soft bodies together;** a moving character can collide too.
- **An independent core:** Three.js or a machine learning library is not required.
- **Written for common WebGPU limits:** it needs no special high storage count.
- **Apache 2.0** and usable examples.

## Cons
- **A serious Quest 3 bug is open:** default fp32 cloth can go out of control; the f16 path is reported to work ([#27](https://github.com/scottstts/NeDO-Web-Sim/issues/27)).
- **WebGPU is required;** WebGL can help only with drawing, not replace the physics.
- **Volumetric bodies need a special mesh:** prepare a tetrahedral model.
- **Long, technical documentation:** many settings are too much for a small effect.
- **Realistic looks are not production measurements;** do not judge fabric strength from it.

## Repo health
- **Data as of 2026-12-30:** Stars: **260** · Forks: **28** · Open issues/PRs: **1** · Last commit: [2026-12-22](https://github.com/scottstts/NeDO-Web-Sim/commit/c212dd2e7b111f5761053e7db6a81b5aaef56c4c) · Latest release: none · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/scottstts/NeDO-Web-Sim)
- Assessment (2026-12-30): **active research library** — opened on December 7, 2026, last changed December 22, with no release. The documentation and item were reviewed; no simulation was run.

## Best practices
- **Scenario:** First scene → **How to use:** Start with low-resolution cloth, a fixed time step and simple sphere collision.
- **Scenario:** Clothing → **How to use:** Move an arm quickly and check frames for fabric entering the body and floor contact.
- **Scenario:** Quest 3 → **How to use:** Do not release fp32; test the same scene for a long time with f16 on the device.

## Alternatives
- **Rapier** — If you only need boxes, vehicles and rigid bodies.
- **Physika** — If you will calculate motion in advance in Blender.
- **Prepared animation** — If cloth will not react to users.

## Verdict summary
- ✅ **Use:** If you are researching real-time cloth or soft bodies in a desktop WebGPU scene.
- ❌ **Skip:** If you need stable fp32 on Quest, devices without WebGPU, or engineering accuracy.
