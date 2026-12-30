# blender-anything — An agent skill for building Blender scenes to scale from phone footage

**Repo:** https://github.com/TiElixir/blender-anything · **Language:** Python · **License:** MIT

## What does it do?
blender-anything is an agent skill that turns a real place filmed on a phone into a Blender scene. The agent marks corners and lines in frames; scripts calculate the camera path, walls and object sizes. One known length converts the scene to metres. You get editable geometry and a list showing whether each object was measured or guessed.

## Use cases
- Try furniture layouts in a room before moving.
- Model a film location in advance.
- Add virtual objects to phone footage.
- Compare a room plan with a robot vacuum map.
- Document a shop, facade or courtyard at approximate size.

## Pros
- **It shows uncertainty:** objects are separated into measured, estimated and guessed.
- **An editable result:** you get Blender objects instead of a single scan surface.
- **It matches light too:** the phone's changing exposure and lens glow are taken into account.
- **It can use other sources:** LiDAR, RealityScan and a robot vacuum plan can serve as checks.
- **The scripts work without an agent** and are MIT licensed.

## Cons
- **Not one-click:** a detailed room can take more than an hour, with repeated marking and fixing.
- **Error grows on real footage:** position error is 0.8-1.6 cm in controlled samples. In a real room, sizes came within about 5% of a hand-tuned solve.
- **Some places do not suit it:** mirrors, glass, water, trees and crowds work badly.
- **A wrong reference spoils everything:** an incorrect door or tile size shifts the whole scale.
- **Frames go to the provider:** the agent looks at images, so privacy is not fully local even though the scripts are.
- **Only tried in Claude Code;** it needs Blender 5, ffmpeg and Python 3.10+.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,831** · Forks: **241** · Open issues/PRs: **2** · Last commit: [2026-12-26](https://github.com/TiElixir/blender-anything/commit/04adc9f1490c1af231711d3dea0bd6f707900f00) · Latest release: none · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/TiElixir/blender-anything)
- Assessment (2026-12-30): **young** — opened on December 16, 2026, last changed December 26. Fixes for edge distortion and PLY reading wait as PRs. The documentation was reviewed; no scene was produced.

## Best practices
- **Scenario:** Filming → **How to use:** Walk slowly instead of turning on the spot, show the floor and an object of known size, and finish where you began.
- **Scenario:** Scale → **How to use:** Set it with a tile size, then check a second wall you did not use with a tape measure.
- **Scenario:** First try → **How to use:** Start with the courtyard video in the repo; move to the longer work of a real room later.
- **Scenario:** Privacy → **How to use:** Remove documents, photos and faces before filming.

## Alternatives
- **RealityScan** — If you want a real surface mesh from many photos.
- **Gaussian splatting** — If realistic walkthroughs are enough without editable geometry.
- **Sweet Home 3D** — If you want to measure a plan by hand and furnish it quickly.

## Verdict summary
- ✅ **Use:** If you want to turn a room or facade into an editable Blender model and see the measurement error.
- ❌ **Skip:** If you need manufacturing dimensions, one-click results, or places full of trees and reflections.
