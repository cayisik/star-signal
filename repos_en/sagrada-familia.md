# sagrada-familia — a two-minute Blender film about the construction of Sagrada Família

**Repo:** https://github.com/krishnerkar/sagrada-familia · **Language:** Python · **License:** No general license; music is CC BY 4.0

## What does it do?
This repo shares the sources of a two-minute 4K Blender film about the building of the Sagrada Família. Python scripts create the structure and camera moves. It is not a ready app; it mainly shows how to organize a large scene made in code. The part after 01:43:16 depicts an imagined future.

The film fits 17 sequences and 2,880 frames into two minutes at 24 fps. A first stone settles into lime, fields become Barcelona's grid and the last part of the cross moves into place. Crew, platform and load each have their own timing instead of sliding as one object.

The repo has more than Blender files. A site compares 12 cameras with the film, includes a 2022 LiDAR survey, 132 references and notes on conflicting dates. The author clearly says workers, weather and street life were dramatized.

## Use cases
- Learn to build architectural scenes in code.
- Find which scene frame matches a moment in the film.
- Study camera planning in a long Blender film.
- Design an animation of construction stages.
- Compare a LiDAR survey with a made model in architecture class.
- Study choices that fit decades of work into two minutes.
- See how a film records sources and rights.

## Pros
- **The source layout is visible:** scene scripts and 19 camera studies are shared.
- **Every moment can be traced:** `tools/frame.py` turns film time into a scene frame number; it finds the record rather than making an image.
- **The imagined part is separated:** the exact time and frame where the future begins are stated.
- **The version is clear:** it targets Blender 4.5 LTS.
- **Checking needs no packages:** the frame finder uses only Python 3 and compares main frames with cuts and render records.
- **You can start small:** a 17 MB apse opens camera and geometry without the full film setup.
- **Sources are plentiful:** plans, aerial photos and drawings sit in a catalogue, so you need not trust only the final picture.
- **Comparisons are ready:** film and Blender views share one camera, helping separate light from geometry.

## Cons
- **There is no general license:** permission to use code or models in a product is unclear; CC BY 4.0 is stated only for the music.
- **The repo alone cannot make the full film:** a complete render needs extra files and separately licensed models.
- **Historical accuracy is questioned:** an open item passes on criticism of building details ([#1](https://github.com/krishnerkar/sagrada-familia/issues/1)).
- **4K rendering is heavy:** two minutes means thousands of frames, so start at low resolution.
- **It was a one-day release:** main has not changed since December 13.
- **Time notation can confuse:** 01:43:16 means minutes, seconds and frames, not hours.
- **The year counter is not a measurement:** it smoothly fills known dates. Do not use it to say which stone was placed in one month.
- **The editable timeline contains finished pictures:** changing a camera does not automatically render every sequence again.

## Repo health
- **Data as of 2026-12-30:** Stars: **206** · Forks: **17** · Open issues/PRs: **1** · Last commit: [2026-12-13](https://github.com/krishnerkar/sagrada-familia/commit/71d87ccac83fa75a53e5ab8b6de709be894d070e) · Latest release: [v1.0.0](https://github.com/krishnerkar/sagrada-familia/releases/tag/v1.0.0) (2026-12-13) · Last push: 2026-12-13 · Archived: no · [GitHub](https://github.com/krishnerkar/sagrada-familia)
- Assessment (2026-12-30): **quiet** — opened on December 13, 2026 and last changed the same day; v1.0.0 was released. The documentation was reviewed; the film was not rendered again.

## Best practices
- **Scenario:** First check → **How to use:** Test the records with `python3 tools/frame.py --verify`, then open the 17 MB apse file in Blender.
- **Scenario:** Camera study → **How to use:** Pick one of the 19 studies and note its focal length and path.
- **Scenario:** Teaching material → **How to use:** Verify building dates elsewhere and label the imagined part on screen.
- **Scenario:** Watching → **How to use:** See the full film, then open 12 camera pairs. Turn a favorite time into a frame number with `tools/frame.py`.
- **Scenario:** Studying Blender → **How to use:** Turn stones, camera and light off separately in the small apse. Note which part gives a feeling of size.
- **Scenario:** Matching sources → **How to use:** Find two photos and one drawing for a building year. Call the film date approximate if sources disagree.
- **Scenario:** Your building → **How to use:** Choose ten key dates and three cameras. Start where visible change happens rather than animate all 144 years.
- **Scenario:** Rights → **How to use:** Separate models, textures, photos and music from `CREDITS.md`. Do not apply one CC BY note to the full repo.

## Alternatives
- **Three.js** — If you want an interactive architectural scene in the browser.
- **cinematic-city-blender** — If you are making a general city scene in Blender.
- **BlenderGIS** — If you want to start from real map and terrain data.
- **Heritage 3D archives** — If you need measured historic building data rather than a dramatized film.
- **SketchUp** — If showing construction stages with simple blocks is enough.

## Verdict summary
- ✅ **Use:** If you want to learn how a large Blender film can be divided in code.
- ❌ **Skip:** If you want clearly licensed models, a one-click full film or a definitive historical reconstruction.
