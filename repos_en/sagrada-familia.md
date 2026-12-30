# sagrada-familia — a two-minute Blender film about the construction of Sagrada Família

**Repo:** https://github.com/krishnerkar/sagrada-familia · **Language:** Python · **License:** No general license; music is CC BY 4.0

## What does it do?
This repo shares the sources of a two-minute 4K Blender film about the building of the Sagrada Família. Python scripts create the structure and camera moves. It is not a ready app; it mainly shows how to organize a large scene made in code. The part after 01:43:16 depicts an imagined future.

## Use cases
- Learn to build architectural scenes in code.
- Recreate one film frame.
- Study camera planning in a long Blender film.
- Design an animation of construction stages.

## Pros
- **The source layout is visible:** scene scripts and 19 camera studies are shared.
- **You can start with one frame:** `tools/frame.py` lets you check without waiting for the film.
- **The imagined part is separated:** the exact time and frame where the future begins are stated.
- **The version is clear:** it targets Blender 4.5 LTS.

## Cons
- **There is no general license:** permission to use code or models in a product is unclear; CC BY 4.0 is stated only for the music.
- **The repo alone cannot make the full film:** a complete render needs extra files and separately licensed models.
- **Historical accuracy is questioned:** an open item passes on criticism of building details ([#1](https://github.com/krishnerkar/sagrada-familia/issues/1)).
- **4K rendering is heavy:** two minutes means thousands of frames, so start at low resolution.
- **It was a one-day release:** main has not changed since December 13.

## Repo health
- **Data as of 2026-12-30:** Stars: **206** · Forks: **17** · Open issues/PRs: **1** · Last commit: [2026-12-13](https://github.com/krishnerkar/sagrada-familia/commit/71d87ccac83fa75a53e5ab8b6de709be894d070e) · Latest release: [v1.0.0](https://github.com/krishnerkar/sagrada-familia/releases/tag/v1.0.0) (2026-12-13) · Last push: 2026-12-13 · Archived: no · [GitHub](https://github.com/krishnerkar/sagrada-familia)
- Assessment (2026-12-30): **quiet** — opened on December 13, 2026 and last changed the same day; v1.0.0 was released. The documentation was reviewed; the film was not rendered again.

## Best practices
- **Scenario:** Setup check → **How to use:** Make one frame with `tools/frame.py` and find missing files.
- **Scenario:** Camera study → **How to use:** Pick one of the 19 studies and note its focal length and path.
- **Scenario:** Teaching material → **How to use:** Verify building dates elsewhere and label the imagined part on screen.

## Alternatives
- **Three.js** — If you want an interactive architectural scene in the browser.
- **cinematic-city-blender** — If you are making a general city scene in Blender.
- **BlenderGIS** — If you want to start from real map and terrain data.

## Verdict summary
- ✅ **Use:** If you want to learn how a large Blender film can be divided in code.
- ❌ **Skip:** If you want clearly licensed models, a one-click full film or a definitive historical reconstruction.
