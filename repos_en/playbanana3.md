# playbanana3 — browser-based 3D scenes from photos and depth maps

**Repo:** https://github.com/xikhar/playbanana3 · **Language:** JavaScript · **License:** MIT

## What does it do?
playbanana3 combines one photo with a depth map to make a 3D scene you can move around in a browser. You can move the camera, change light, throw balls or paint and export GLB. It does not produce depth itself; you need it beforehand from a model such as Nano Banana 3. Viewing needs no server or AI call.

## Use cases
- Try light directions in a room photo.
- Prepare a short camera move from one image.
- Get a rough GLB starting point for Blender.
- Teach what depth and normal maps do.

## Pros
- **Try it at once:** there is a live demo and 12 sample scenes.
- **Viewing is local:** once maps are ready, the photo is not sent again.
- **Interactive light:** use the sun, a flashlight and eight colored lights.
- **It can reduce missing surfaces:** a separate background and depth fill some gaps; the license is MIT.

## Cons
- **A photo alone is not enough:** color and depth maps are required and normals help.
- **There is no back side:** edges tear when the camera turns too far.
- **Do not treat it as real measurement:** model depth can be wrong.
- **Wide landscapes are weak:** rooms and corridors work better.
- **No maintenance:** it has not changed since December 9, and making maps may require a paid service.

## Repo health
- **Data as of 2026-12-30:** Stars: **478** · Forks: **51** · Open issues/PRs: **0** · Last commit: [2026-12-09](https://github.com/xikhar/playbanana3/commit/1a67d7073330ab672b8b3acebbeb9b16fbbd3458) · Latest release: none · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/xikhar/playbanana3)
- Assessment (2026-12-30): **small finished experiment** — opened on December 8, 2026 and last changed the next day. The documentation was reviewed; it was not tried with our own photo.

## Best practices
- **Scenario:** First try → **How to use:** Use a supplied room, move the camera slightly and see where it tears.
- **Scenario:** Your image → **How to use:** Compare color and depth edges, and choose an indoor room first.
- **Scenario:** Blender → **How to use:** Treat the GLB as a rough draft and fix holes and scale by hand.

## Alternatives
- **blender-anything** — If you want a more measured, editable scene from video.
- **Meshroom** — If you have many photos of the same object.
- **Blender** — If you will build all geometry by hand.

## Verdict summary
- ✅ **Use:** If you want interactive light and small camera moves from one photo.
- ❌ **Skip:** If you expect a full 3D model, real measurements or one-click depth from a photo.
