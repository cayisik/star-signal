# open-scenes — interactive WebGPU scenes from a single image

**Repo:** https://github.com/egeozin/open-scenes · **Language:** Python · **License:** MIT

## What does it do?
Open Scenes adds moving vegetation, vehicles and sound to a still image for browser exploration. The Highland example includes a miniature jeep and a drone.

## Use cases
- Exhibit an interactive landscape.
- Test touch navigation on phones.

## Pros
- Edit bundled scenes locally without keys.
- WebGL2 provides a fallback when WebGPU is unavailable.

## Cons
- Image repair needs Gemini access and sound generation needs fal.
- A single view cannot establish the accuracy of occluded surfaces.

## Repo health
- **Data as of 2026-12-28:** Stars: **293** · Forks: **39** · Open issues/PRs: **1** · Last commit: [2026-12-09](https://github.com/egeozin/open-scenes/commit/d02d4e110444ad64c0930fad98c2be6a3312b549) · Latest release: none · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/egeozin/open-scenes)
- Assessment (2026-12-28): Recent examples but no published release. Measure performance on the target phone.

## Best practices
- **Scenario:** First trial → **How to use:** Watch vegetation edges while panning in Highland.
- **Scenario:** Publishing → **How to use:** Compare the same camera movement in WebGPU and WebGL2.

## Alternatives
- **Three.js** — for a custom viewer.
- **Godot** — for scenes driven by game logic.

## Verdict summary
- ✅ **Use:** If you want to animate a landscape inside the browser.
- ❌ **Skip:** If you need a dimensionally accurate model from every angle.
