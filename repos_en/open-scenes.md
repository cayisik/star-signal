# open-scenes — interactive WebGPU scenes from a single image

**Repo:** https://github.com/egeozin/open-scenes · **Language:** Python · **License:** MIT

## What does it do?
Open Scenes prepares moving, interactive browser scenes from one image. It keeps unchanged parts of a photo and adds plants, rain, light, vehicles and a walking person through estimated depth. Three ready scenes open directly. Converting your own image is a longer process with models, Blender and manual adjustments.

## Use cases
- Make an interactive exhibition or portfolio scene.
- Change lamps and weather in a photo.
- Learn WebGPU lighting and plant motion.
- Add a drone or vehicle to one image.

## Pros
- **A rich demo:** light, rain, sound and vehicles work together.
- **The original photo remains;** the entire scene is not reinvented.
- **Phone support:** WebGL 2 fallback and touch panning are included.
- **Ready scenes can be edited without a key;** the license is MIT.

## Cons
- **Not a one-click converter:** depth, masks, materials and Blender geometry must be prepared.
- **New content may need services:** Gemini repairs images and fal creates sound.
- **True 3D movement is limited:** surfaces hidden from the photo are guesses.
- **Three custom scenes do not prove general use;** complex photos need long manual correction.
- **Maintenance stopped:** no changes since December 9 and no release.

## Repo health
- **Data as of 2026-12-30:** Stars: **301** · Forks: **38** · Open issues/PRs: **1** · Last commit: [2026-12-09](https://github.com/egeozin/open-scenes/commit/d02d4e110444ad64c0930fad98c2be6a3312b549) · Latest release: none · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/egeozin/open-scenes)
- Assessment (2026-12-30): **quiet, strong demo** — opened on December 7, 2026. The documentation was reviewed; our own image was not converted.

## Best practices
- **Scenario:** First look → **How to use:** Compare Highland and Laundry on desktop and phone.
- **Scenario:** Your project → **How to use:** Pick a simple facade or room, fix depth and camera first, then add motion.
- **Scenario:** Release → **How to use:** Test WebGL 2 fallback, file size and reduced motion on a real phone.

## Alternatives
- **playbanana3** — If a simpler photo scene with ready depth is enough.
- **Three.js** — If you will build your own scene architecture.
- **A short video** — If the same look is enough without interaction.

## Verdict summary
- ✅ **Use:** If you have time for a careful single-image demo with WebGPU and Blender.
- ❌ **Skip:** If you want to upload a photo and immediately receive a real walkable 3D place.
