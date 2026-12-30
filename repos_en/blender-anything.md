# blender-anything — An agent skill for building Blender scenes to scale from phone footage

**Repo:** https://github.com/TiElixir/blender-anything · **Language:** Python · **License:** MIT

## What does it do?
blender-anything is an agent skill that turns a real place filmed on a phone into a Blender scene. The agent marks corners and lines in frames; scripts calculate the camera path, walls and object sizes. One known length converts the scene to metres. You get editable geometry and a list showing whether each object was measured or guessed.

The work is more than image generation: camera path, walls, floor and objects are linked in one geometry solution. Give one tile, brick or door size and output uses meters; without it proportions may look right but real size stays unknown. LiDAR and a robot vacuum map provide a second check. Halfdesk also has a separate desktop app for people who avoid the terminal, but another team maintains it.

Read results more like a controlled measurement trial than decorative drawing. The delivery list should not hide which surfaces were seen and which rear faces were guessed.

## Use cases
- Try furniture layouts in a room before moving.
- Model a film location in advance.
- Add virtual objects to phone footage.
- Compare a room plan with a robot vacuum map.
- Document a shop, facade or courtyard at approximate size.
- Share a rented home's layout with a remote architect.
- Teach camera movement, focus and light solving with a real example.

## Pros
- **It shows uncertainty:** objects are separated into measured, estimated and guessed.
- **An editable result:** you get Blender objects instead of a single scan surface.
- **It matches light too:** the phone's changing exposure and lens glow are taken into account.
- **It can use other sources:** LiDAR, RealityScan and a robot vacuum plan can serve as checks.
- **The scripts work without an agent** and are MIT licensed.
- **The robot map check is useful:** two sources gave wall angles of 19 and 18 degrees in the sample, so one view was not trusted alone.
- **A courtyard sample is ready:** test the full flow with the repo's clip before giving private footage.
- **Python is separated:** packages go into the project's `.venv` folder without changing other work.
- **Scan limits are honest:** typical iPad LiDAR distance error is 2.2 cm, and 95% of readings fall within 5 cm.
- **Agent work and calculation are separate:** local Python runs repeated geometry solving. The agent finds points and reviews results instead of inventing all lengths in words.

## Cons
- **Not one-click:** a detailed room can take more than an hour, with repeated marking and fixing.
- **Error grows on real footage:** position error is 0.8-1.6 cm in controlled samples. In a real room, sizes came within about 5% of a hand-tuned solve.
- **Some places do not suit it:** mirrors, glass, water, trees and crowds work badly.
- **A wrong reference spoils everything:** an incorrect door or tile size shifts the whole scale.
- **Frames go to the provider:** the agent looks at images, so privacy is not fully local even though the scripts are.
- **Only tried in Claude Code;** it needs Blender 5, ffmpeg and Python 3.10+.
- **Phone LiDAR is not fully tested:** no results are given for iPhone or third-party app exports, so do not apply iPad figures directly.
- **A shiny bathroom is hard:** RealityScan placed only one third of its frames, and many mirrors require another recording.
- **A map can mistake furniture for walls:** the side of a cabinet blocked to a robot looks like a room edge, not certain structure.
- **Edge correction is still waiting:** PR #19 improves lens inversion near image edges but is not merged. Avoid placing important corners at the very edge of a frame.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,831** · Forks: **241** · Open issues/PRs: **2** · Last commit: [2026-12-26](https://github.com/TiElixir/blender-anything/commit/04adc9f1490c1af231711d3dea0bd6f707900f00) · Latest release: none · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/TiElixir/blender-anything)
- Assessment (2026-12-30): **young** — opened on December 16, 2026, last changed December 26. Fixes for edge distortion and PLY reading wait as PRs. The documentation was reviewed; no scene was produced.

## Best practices
- **Scenario:** Filming → **How to use:** Walk slowly instead of turning on the spot, show the floor and an object of known size, and finish where you began.
- **Scenario:** Scale → **How to use:** Set it with a tile size, then check a second wall you did not use with a tape measure.
- **Scenario:** First try → **How to use:** Start with the courtyard video in the repo; move to the longer work of a real room later.
- **Scenario:** Privacy → **How to use:** Remove documents, photos and faces before filming.
- **Scenario:** Filming → **How to use:** Walk under the same light without changing lens automatically, then repeat blurred or reflective sections.
- **Scenario:** Furniture trial → **How to use:** Measure door openings and two distant walls before placement; do not order from the model without allowing for error.
- **Scenario:** Delivery → **How to use:** Send the measurement list and guessed objects with `.blend` so another person does not treat every surface as exact.
- **Scenario:** Accuracy report → **How to use:** Choose three lengths that were not used for setup. Give meters and percent error for each, and do not hide the largest miss behind an average.
- **Scenario:** Large place → **How to use:** Divide a courtyard into short parts, keep shared fixed objects in each video and do not process the rest until the first two agree.

## Alternatives
- **RealityScan** — If you want a real surface mesh from many photos.
- **Gaussian splatting** — If realistic walkthroughs are enough without editable geometry.
- **Sweet Home 3D** — If you want to measure a plan by hand and furnish it quickly.
- **Polycam** — If quick phone LiDAR scanning and sharing matter more than scripts.
- **COLMAP** — If you want an open camera and point solution and will make Blender objects yourself.

## Verdict summary
- ✅ **Use:** If you want to turn a room or facade into an editable Blender model and see the measurement error.
- ❌ **Skip:** If you need manufacturing dimensions, one-click results, or places full of trees and reflections.
