# TsubuNova — Offline browser editor for 3D game effects

**Repo:** https://github.com/HarukiExplorer/TsubuNova · **Language:** JavaScript · **License:** MIT

## What does it do?
TsubuNova is a browser editor for game effects such as sparks, smoke, beams and spells. Combine 256 parts or start from 88 ready effects. You can orbit an effect, watch it in slow motion and add sound. Results come as an Unreal, Unity or Godot package, or transparent PNG frames. The downloaded version works offline.

## Use cases
- Prepare smoke animation for a 2D game.
- Design the charge, shot and impact of a spell.
- Try one effect in three game engines.
- Produce effect variations with an agent over MCP.

## Pros
- **Plenty to start from:** there are 88 combinations and 10 editable skills.
- **Engine independent:** it outputs Unreal, Unity, Godot and PNG.
- **Shots can be replayed:** save the same input and study the impact.
- **Basic use is offline with no key;** the license is MIT.

## Cons
- **The web demo is limited:** engine packages, PNG sheets and MCP need the local version.
- **It needs WebGL 2;** on Mac and Linux it starts with Node.js 22.15+.
- **Recordings cannot exceed 30 seconds,** and PNG frames fix the camera angle.
- **AI sound is a separate setup:** it needs Python, model access and extra disk space.
- **The compatibility check does not test your game:** check speed and looks in the engine. There is no Turkish interface.

## Repo health
- **Data as of 2026-12-30:** Stars: **522** · Forks: **56** · Open issues/PRs: **1** · Last commit: [2026-12-30](https://github.com/HarukiExplorer/TsubuNova/commit/67954b354f3043e28263e00df5db0811a2352315) · Latest release: [v5.1.0](https://github.com/HarukiExplorer/TsubuNova/releases/tag/v5.1.0) (2026-12-26) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/HarukiExplorer/TsubuNova)
- Assessment (2026-12-30): **very active** — opened on December 15, 2026, with 5.1.0 released and one open PR. The documentation was reviewed; no effect was exported.

## Best practices
- **Scenario:** First effect → **How to use:** Open Moon Garden, change one color and speed, then save it as JSON.
- **Scenario:** 2D game → **How to use:** Fix the camera to the game's view and measure memory for the 64-frame PNG.
- **Scenario:** Engine test → **How to use:** Run the supplied scene first, then check frame rate with 20 effects at once.

## Alternatives
- **Niagara** — If you will make detailed effects only in Unreal.
- **Unity VFX Graph** — If all production is in Unity.
- **pixelfx** — If 2D effects in a pixel style are enough.

## Verdict summary
- ✅ **Use:** If you want to carry one effect across engines or generate game effect ideas quickly.
- ❌ **Skip:** If you want packages from the web demo alone, long scenes, or engine-specific fine tuning.
