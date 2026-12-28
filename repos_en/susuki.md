# susuki — A Rust game engine for stacked pixel art

**Repo:** https://github.com/Baylel-Games/susuki · **Language:** Rust · **License:** MIT

## What does it do?
Susuki stacks flat slices at different heights. Rotating the camera reveals different sides of an object. The same game can run on desktop and in a WebGPU browser.

## Use cases
- Draw rotating vehicles
- Build forest scenes
- Make browser demos
- Test for visual regressions

## Pros
- Integer scaling preserves pixels
- Scenery can share layers
- Scenes are text editable
- Headless captures are supported

## Cons
- Browser requires WebGPU
- No visual editor
- Slicing each object takes work
- Dense scenes need GPU profiling

## Repo health
- **Data as of 2026-12-28:** Stars: **312** · Forks: **28** · Open issues/PRs: **1** · Last commit: [2026-12-28](https://github.com/Baylel-Games/susuki/commit/d68c1d9093112b049121bd8db80f5a70a1e65a8d) · Latest release: [v0.2.1](https://github.com/Baylel-Games/susuki/releases/tag/v0.2.1) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Baylel-Games/susuki)
- Assessment (2026-12-28): Active, v0.2.0 is an early release.

## Best practices
- **Scenario:** Vehicles → **How to use:** Check silhouettes from four angles.
- **Scenario:** Forest → **How to use:** Share tree layers.
- **Scenario:** Testing → **How to use:** Compare before and after shots from a fixed camera.

## Alternatives
- Godot — visual scene editing
- Bevy — general Rust game development

## Verdict summary
- ✅ **Use:** You want to build and test a pixel world in code.
- ❌ **Skip:** Your team needs a drag-and-drop editor.
