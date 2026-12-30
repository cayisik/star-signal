# open-scenes — interactive WebGPU scenes from a single image

**Repo:** https://github.com/egeozin/open-scenes · **Language:** Python · **License:** MIT

## What does it do?
Open Scenes prepares moving, interactive browser scenes from one image. It keeps unchanged parts of a photo and adds plants, rain, light, vehicles and a walking person through estimated depth. Three ready scenes open directly. Converting your own image is a longer process with models, Blender and manual adjustments.

Moving parts and the photo stay separate. Walls, road and house use original pixels. Behind them sits a rough 3D copy aligned to the same camera. A vehicle disappears behind a wall, reflects in a puddle and casts a shadow on the photographed road, so the eye reads two worlds as one.

Preparation is the cost. MoGe-2 estimates depth and camera, the sky is masked down to thin wires, lights become layers and Blender aligns the scene. Seeing only the browser result can hide this work.

## Use cases
- Make an interactive exhibition or portfolio scene.
- Change lamps and weather in a photo.
- Learn WebGPU lighting and plant motion.
- Add a drone or vehicle to one image.
- Let visitors change a shop front to night or rain.
- Turn a photographer's single frame into a short experience.
- Study how plants and cables answer wind.

## Pros
- **A rich demo:** light, rain, sound and vehicles work together.
- **The original photo remains;** the entire scene is not reinvented.
- **Phone support:** WebGL 2 fallback and touch panning are included.
- **Ready scenes can be edited without a key;** the license is MIT.
- **Turning lights off does not damage the photo:** lamp layers add back to the original at 100% instead of only placing darkness on top.
- **Scenes differ:** a snowy street, wet laundry and green cottage show different limits of one engine.
- **Interaction has meaning:** ferns bend below a drone and a pedestrian avoids a vehicle; effects do not play alone as decoration.
- **Two image modes help:** switch between a security camera and clean 60 fps to see which faults an effect hides.

## Cons
- **Not a one-click converter:** depth, masks, materials and Blender geometry must be prepared.
- **New content may need services:** Gemini repairs images and fal creates sound.
- **True 3D movement is limited:** surfaces hidden from the photo are guesses.
- **Three custom scenes do not prove general use;** complex photos need long manual correction.
- **Maintenance stopped:** no changes since December 9 and no release.
- **Files and memory are heavy:** 4K maps, plant geometry and sound load together, so phone visitors may leave before the first view.
- **Not every photo fits:** crowds, mirrors, fine branches and unclear light quickly increase manual masking.
- **Code contains scene-specific rules:** a drone hangar or laundry door will not move to a new photo by itself.
- **The camera is limited:** visitors cannot walk behind the house; think of one living picture rather than open 3D space.

## Repo health
- **Data as of 2026-12-30:** Stars: **301** · Forks: **38** · Open issues/PRs: **1** · Last commit: [2026-12-09](https://github.com/egeozin/open-scenes/commit/d02d4e110444ad64c0930fad98c2be6a3312b549) · Latest release: none · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/egeozin/open-scenes)
- Assessment (2026-12-30): **quiet, strong demo** — opened on December 7, 2026. The documentation was reviewed; our own image was not converted.

## Best practices
- **Scenario:** First look → **How to use:** Compare Highland and Laundry on desktop and phone.
- **Scenario:** Your project → **How to use:** Pick a simple facade or room, fix depth and camera first, then add motion.
- **Scenario:** Release → **How to use:** Test WebGL 2 fallback, file size and reduced motion on a real phone.
- **Scenario:** Choosing a frame → **How to use:** Use a level horizon, clear light and simple foreground. Add one lamp and light rain before vehicles or people.
- **Scenario:** Alignment → **How to use:** Place Blender's pavement line half-transparent over the photo. Do not add plants or shadows while distant lines drift.
- **Scenario:** Light test → **How to use:** Set all lamps to 100 percent and compare pixels with the original. Repair layers before a switch effect if differences appear.
- **Scenario:** Phone plan → **How to use:** Show a small still first. Download the full scene after a tap and state its data size.
- **Scenario:** Content rights → **How to use:** Ask the photo owner for interactive derivative use. The MIT code license does not cover your chosen image.
- **Scenario:** Care → **How to use:** Record a working browser version and keep a short video, so a WebGPU change does not leave an exhibit blank.

## Alternatives
- **playbanana3** — If a simpler photo scene with ready depth is enough.
- **Three.js** — If you will build your own scene architecture.
- **A short video** — If the same look is enough without interaction.
- **PlayCanvas** — If you want interactive web scenes with a visual editor and team workflow.
- **A short looping video** — If gentle wind and light are enough and visitors need not choose anything.

## Verdict summary
- ✅ **Use:** If you have time for a careful single-image demo with WebGPU and Blender.
- ❌ **Skip:** If you want to upload a photo and immediately receive a real walkable 3D place.
