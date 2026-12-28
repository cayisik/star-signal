# TsubuNova — Offline browser editor for 3D game effects

**Repo:** https://github.com/HarukiExplorer/TsubuNova · **Language:** JavaScript · **License:** MIT

## What does it do?
TsubuNova combines particles with animated shaders. Orbit the effect and export it to a game engine or pack the frames into a transparent PNG atlas.

## Use cases
- Inspect a spell impact in slow motion.
- Create a smoke animation for a 2D game.

## Pros
- The 88 presets are editable without an API key.
- Exports packages for Unreal, Unity and Godot.

## Cons
- Engine packages and flipbooks require the download. The editor needs WebGL 2.
- Replay and video stop at 30 seconds. A flipbook locks in the camera angle.

## Repo health
- **Data as of 2026-12-28:** Stars: **490** · Forks: **48** · Open issues/PRs: **2** · Last commit: [2026-12-26](https://github.com/HarukiExplorer/TsubuNova/commit/52c2360857e164c4d931556f3a893ff9c561864d) · Latest release: [v5.1.0](https://github.com/HarukiExplorer/TsubuNova/releases/tag/v5.1.0) (2026-12-26) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/HarukiExplorer/TsubuNova)
- Assessment (2026-12-28): v5.1.0 expands replay and sound tools.

## Best practices
- **Scenario:** Impact → **How to use:** Save the Shot replay input JSON separately from the project.
- **Scenario:** Engine test → **How to use:** Run the sample scene in the target engine after checking compatibility.

## Alternatives
- **Unity VFX Graph** — edit directly in Unity.
- **Niagara** — build effects inside Unreal.

## Verdict summary
- ✅ **Use:** If you want to try one effect across engines.
- ❌ **Skip:** If you need engine exports from the web demo alone.
