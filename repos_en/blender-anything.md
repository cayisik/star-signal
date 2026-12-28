# blender-anything — An agent skill for building Blender scenes to scale from phone footage

**Repo:** https://github.com/TiElixir/blender-anything · **Language:** Python · **License:** MIT

## What does it do?
The agent uses corresponding points across frames to solve camera motion and object positions. A known length sets the scale in metres. A Python script builds the Blender scene.

## Use cases
- Try furniture layouts before moving.
- Previsualize a filming location.
- Match a virtual camera to phone footage.
- Compare a room layout with a robot vacuum map.

## Pros
- Labels measured objects separately from estimates and guesses.
- Reports errors in centimetres when available.
- Accounts for exposure changes.
- Can incorporate additional 3D scans.

## Cons
- Requires Blender 5, ffmpeg and Python 3.10+.
- Panning in place gives insufficient depth cues.
- A wrong reference length distorts the entire scale.
- The agent provider can see frames under review.

## Repo health
- **Data as of 2026-12-28:** Stars: **2,666** · Forks: **226** · Open issues/PRs: **1** · Last commit: [2026-12-26](https://github.com/TiElixir/blender-anything/commit/04adc9f1490c1af231711d3dea0bd6f707900f00) · Latest release: none · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/TiElixir/blender-anything)
- Assessment (2026-12-28): active beta. Verify critical dimensions on site.

## Best practices
- **Scenario:** Small room → **How to use:** Walk slowly and film the same corners from several angles.
- **Scenario:** Scale → **How to use:** Supply the door height and check against a separate wall measurement.
- **Scenario:** Privacy → **How to use:** Remove personal documents from view before filming.

## Alternatives
- **RealityScan** — for building a mesh from many photos.
- **Sweet Home 3D** — for furnishing a manually measured plan.

## Verdict summary
- ✅ **Use:** If you want an editable draft from footage and a reference length.
- ❌ **Skip:** If fabrication requires verified precision measurements.
