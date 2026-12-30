# playbanana3 — browser-based 3D scenes from photos and depth maps

**Repo:** https://github.com/xikhar/playbanana3 · **Language:** JavaScript · **License:** MIT

## What does it do?
playbanana3 combines one photo with a depth map to make a 3D scene you can move around in a browser. You can move the camera, change light, throw balls or paint and export GLB. It does not produce depth itself; you need it beforehand from a model such as Nano Banana 3. Viewing needs no server or AI call.

The app gives every photo point a distance and joins neighbors into a thin surface. It cuts that surface where distance jumps, so a table does not stretch into the wall behind it. A normal map also corrects which way it faces. The result is like a relief made from one view, not a true room model.

There is a playful side: basketballs bounce, paint runs down walls and glowing balls light nearby surfaces. This also finds bad depth quickly; if a ball rests in the air, the map is wrong there.

## Use cases
- Try light directions in a room photo.
- Prepare a short camera move from one image.
- Get a rough GLB starting point for Blender.
- Teach what depth and normal maps do.
- Compare morning and evening light in a hotel or home picture.
- Find weak edges from a depth model by eye.
- Record a slow three-second camera move for social media.

## Pros
- **Try it at once:** there is a live demo and 12 sample scenes.
- **Viewing is local:** once maps are ready, the photo is not sent again.
- **Interactive light:** use the sun, a flashlight and eight colored lights.
- **It can reduce missing surfaces:** a separate background and depth fill some gaps; the license is MIT.
- **Files are sorted for you:** drop an image and maps on the page and it tries to place color, depth and normals. A first trial needs little setup.
- **Another depth model may work:** gray maps are accepted. Try output from a free local model and choose its encoding by hand.
- **The method has five clear steps:** decode, correct shift, refine with normals, build a surface and add light. This makes good teaching material.
- **Source is short and divided:** scene, maps, balls and paint have separate files, so someone interested in light need not read everything.

## Cons
- **A photo alone is not enough:** color and depth maps are required and normals help.
- **There is no back side:** edges tear when the camera turns too far.
- **Do not treat it as real measurement:** model depth can be wrong.
- **Wide landscapes are weak:** rooms and corridors work better.
- **No maintenance:** it has not changed since December 9, and making maps may require a paid service.
- **Distance may look like meters but is guessed:** scale from one image can shift. Use a tape measure before deciding whether a cabinet fits.
- **Busy shelves and thin objects break:** books, leaves and chair legs may stick to surfaces behind them, and paint smears there.
- **Exported GLB is not a clean model:** do not expect hidden sides, neat parts or few triangles for a game.
- **Glowing balls cast no shadows:** light may appear behind a wall, so this is not an architectural lighting calculation.

## Repo health
- **Data as of 2026-12-30:** Stars: **478** · Forks: **51** · Open issues/PRs: **0** · Last commit: [2026-12-09](https://github.com/xikhar/playbanana3/commit/1a67d7073330ab672b8b3acebbeb9b16fbbd3458) · Latest release: none · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/xikhar/playbanana3)
- Assessment (2026-12-30): **small finished experiment** — opened on December 8, 2026 and last changed the next day. The documentation was reviewed; it was not tried with our own photo.

## Best practices
- **Scenario:** First try → **How to use:** Use a supplied room, move the camera slightly and see where it tears.
- **Scenario:** Your image → **How to use:** Compare color and depth edges, and choose an indoor room first.
- **Scenario:** Blender → **How to use:** Treat the GLB as a rough draft and fix holes and scale by hand.
- **Scenario:** Map check → **How to use:** Place color and half-transparent depth together. If a door edge is several pixels off, make the map again or match sizes first.
- **Scenario:** Camera limit → **How to use:** Turn slowly right and note the first tear. Stay below half that angle in a recording; small motion looks more convincing.
- **Scenario:** Light trial → **How to use:** Find the shadow direction already in the photo. A new sun from the other side causes two conflicting shadows, so prefer cloudy, soft light.
- **Scenario:** Filling gaps → **How to use:** Supply both an empty background and its depth. A clean picture alone does not say how far the missing surface is.
- **Scenario:** Moving to Blender → **How to use:** Use GLB only as a camera and layout guide. Rebuild wall and floor with flat surfaces, then hide it.
- **Scenario:** Publishing → **How to use:** Make a static folder with `npm run build` and check photo rights. Visitors download both picture and maps.

## Alternatives
- **blender-anything** — If you want a more measured, editable scene from video.
- **Meshroom** — If you have many photos of the same object.
- **Blender** — If you will build all geometry by hand.
- **Depth Anything** — If you first need to make a depth map on your computer.
- **Immersity AI** — If a short moving image from a photo is enough without preparing maps.

## Verdict summary
- ✅ **Use:** If you want interactive light and small camera moves from one photo.
- ❌ **Skip:** If you expect a full 3D model, real measurements or one-click depth from a photo.
