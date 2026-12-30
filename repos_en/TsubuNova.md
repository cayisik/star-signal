# TsubuNova — Offline browser editor for 3D game effects

**Repo:** https://github.com/HarukiExplorer/TsubuNova · **Language:** JavaScript · **License:** MIT

## What does it do?
TsubuNova is a browser editor for game effects such as sparks, smoke, beams and spells. Combine 256 parts or start from 88 ready effects. You can orbit an effect, watch it in slow motion and add sound. Results come as an Unreal, Unity or Godot package, or transparent PNG frames. The downloaded version works offline.

Work is built from parts. Open a ready combination, change color, speed or layers, and turn it to see every side. In Playtest you hold to charge, aim and release, learning whether an effect is readable in play as well as pretty. Slow a shot afterward and repeat its same hit.

The web page is for trying; the download is for producing. Engine packages, PNG frames and agent links need the downloaded edition. Windows has a ready launcher, while other systems start a small local server with Node.js.

## Use cases
- Prepare smoke animation for a 2D game.
- Design the charge, shot and impact of a spell.
- Try one effect in three game engines.
- Produce effect variations with an agent over MCP.
- Put a transparent effect sample in a game design document.
- Compare ice, water reflection and lightning impacts.
- Let a designer test timing without programming.

## Pros
- **Plenty to start from:** there are 88 combinations and 10 editable skills.
- **Engine independent:** it outputs Unreal, Unity, Godot and PNG.
- **Shots can be replayed:** save the same input and study the impact.
- **Basic use is offline with no key;** the license is MIT.
- **Ready frames can be downloaded:** the archive includes a transparent 64-frame PNG for all 88 combinations, so a 2D game trial need not open the editor.
- **Projects remain editable:** keep JSON or an editable PNG and continue on another computer instead of receiving only finished video.
- **Sound sits in the same place:** optional Stable Audio 3 creates local sound for each skill stage and lets you hear it with the image.
- **Engine samples run:** an Unreal Blueprint, Unity Prefab and Godot scene let you confirm transfer before touching your game.

## Cons
- **The web demo is limited:** engine packages, PNG sheets and MCP need the local version.
- **It needs WebGL 2;** on Mac and Linux it starts with Node.js 22.15+.
- **Recordings cannot exceed 30 seconds,** and PNG frames fix the camera angle.
- **AI sound is a separate setup:** it needs Python, model access and extra disk space.
- **The compatibility check does not test your game:** check speed and looks in the engine. There is no Turkish interface.
- **Layers are limited:** a project holds up to 24. Divide a multi-stage finale into several effects.
- **Frame files grow:** 64 high-resolution frames quickly use memory; fewer frames or engine particles may suit phones better.
- **The shot pool is small:** a sample pool handles up to eight. Crowded combat needs your own management code.
- **Do not rely on browser data:** favorite sounds and settings may live there. Clearing it can remove work you did not export.

## Repo health
- **Data as of 2026-12-30:** Stars: **522** · Forks: **56** · Open issues/PRs: **1** · Last commit: [2026-12-30](https://github.com/HarukiExplorer/TsubuNova/commit/67954b354f3043e28263e00df5db0811a2352315) · Latest release: [v5.1.0](https://github.com/HarukiExplorer/TsubuNova/releases/tag/v5.1.0) (2026-12-26) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/HarukiExplorer/TsubuNova)
- Assessment (2026-12-30): **very active** — opened on December 15, 2026, with 5.1.0 released and one open PR. The documentation was reviewed; no effect was exported.

## Best practices
- **Scenario:** First effect → **How to use:** Open Moon Garden, change one color and speed, then save it as JSON.
- **Scenario:** 2D game → **How to use:** Fix the camera to the game's view and measure memory for the 64-frame PNG.
- **Scenario:** Engine test → **How to use:** Run the supplied scene first, then check frame rate with 20 effects at once.
- **Scenario:** Readability → **How to use:** Watch on light, dark and crowded backgrounds. If a player cannot notice the hit in half a second, change brightness and timing rather than adding particles.
- **Scenario:** Three stages → **How to use:** Write separate times for charge, shot and impact. Connect the hit marker to game damage instead of waiting for animation to end.
- **Scenario:** 2D export → **How to use:** Try 32 frames beside 64. Use the smaller file if no difference shows, and check empty space around its edges.
- **Scenario:** Agent use → **How to use:** Request one change through MCP and keep the prior project. An open PR repairs loss of some hand-written fields in full-project answers.
- **Scenario:** Sound model → **How to use:** Check model access, disk and license first. If a sound goes into a game, record its model and prompt beside the file.
- **Scenario:** Version → **How to use:** Verify the archive with `SHA256SUMS.txt` and fix it with your game. Compare the same project in a new version before updating.

## Alternatives
- **Niagara** — If you will make detailed effects only in Unreal.
- **Unity VFX Graph** — If all production is in Unity.
- **pixelfx** — If 2D effects in a pixel style are enough.
- **EffekseerForWebGL** — If you will play Effekseer effects directly in a web game.
- **PopcornFX** — If a studio with several engines wants a commercially supported tool.

## Verdict summary
- ✅ **Use:** If you want to carry one effect across engines or generate game effect ideas quickly.
- ❌ **Skip:** If you want packages from the web demo alone, long scenes, or engine-specific fine tuning.
