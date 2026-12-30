# nightglass-afterstrike — 11 timed attack effects for Three.js

**Repo:** https://github.com/kevintngo/nightglass-afterstrike · **Language:** JavaScript · **License:** MIT

## What does it do?
Nightglass Afterstrike provides 11 game attack effects made in Three.js with source code. Sword trails, blasts and camera moves run on timelines. It is not a ready game; it is a sample pack you can study and adapt to your scene.

## Use cases
- Adapt attack effects to a browser game.
- Learn hit timing.
- Try a short action scene.
- Study Three.js light and particle code.

## Pros
- **Eleven examples:** compare light and heavy attacks side by side.
- **Hit moments are written down:** 90 markers help add damage and sound.
- **Offline viewer:** effects can be watched without internet.
- **MIT license:** you can change and use them in your game.

## Cons
- **It contains bright light:** fast flashes and camera motion can harm some people.
- **Coordinates are not shared:** attacks II and III use different layouts, so a direct swap may shift them.
- **There is no sound:** find and match hit sounds yourself.
- **Versions matter:** examples target three 0.187.0 and Node 22.12+.
- **Maintenance is uncertain:** the whole history covers one day.

## Repo health
- **Data as of 2026-12-30:** Stars: **180** · Forks: **29** · Open issues/PRs: **0** · Last commit: [2026-12-17](https://github.com/kevintngo/nightglass-afterstrike/commit/f79f9874764a84ff2ccf8a0191d762327a26aa7e) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/kevintngo/nightglass-afterstrike)
- Assessment (2026-12-30): **quiet** — opened on December 17, 2026 and last changed the same day. The documentation was reviewed; the effects were not run.

## Best practices
- **Scenario:** First adaptation → **How to use:** Put one attack in an empty scene, then attach it to a character once position and scale are right.
- **Scenario:** Damage time → **How to use:** Connect damage to the hit marker, not animation length.
- **Scenario:** Accessibility → **How to use:** Add a setting that disables flashes and screen shake.

## Alternatives
- **three.quarks** — If you want a general particle system in Three.js.
- **Unity VFX Graph** — If you use a visual editor in Unity.
- **Effekseer** — If you will move effects between game engines.

## Verdict summary
- ✅ **Use:** If you know Three.js and want to adapt attack timing from real code.
- ❌ **Skip:** If you want a game pack with sound, characters and lasting maintenance.
