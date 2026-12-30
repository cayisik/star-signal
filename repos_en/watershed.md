# Watershed — a 40-second landscape film built with Python and GLSL

**Repo:** https://github.com/Leonxlnx/watershed · **Language:** Python · **License:** None — no permission stated for the code; music under a separate Mixkit license

## What does it do?
Watershed is the source project for a 40-second nature film from a snowy river to islands at sunset. Mountains, water, trees and birds are calculated with Python, ModernGL and GLSL. The eight-shot film can be downloaded in 4K at 60 fps. It is a detailed example of camera, musical rhythm, water and bird motion.

Water connects a snowy gorge, mountain lake, reef and islands at sunset. Eight shots are timed to a 118-beat track. Design here includes when cuts happen and how a water line moves into the next place, not only pretty frames.

The source contains about 3,503 Python and 3,325 shader lines. It is readable, but not a small template. Production copies live apart from the edited version. Because there is no license, studying it and copying it into your product are especially different actions.

## Use cases
- Study a nature film made in code.
- Learn to tie camera cuts to music.
- See water, snow and light work in GLSL.
- Understand a longer production made with an agent.
- Compare music beats and shot starts in a table.
- Learn how flock birds move from three wing joints.
- Show why a large render keeps finished parts.

## Pros
- **All geometry is code:** no generated images, stock footage or texture packs are reported.
- **The process is visible:** camera, rhythm and shaders have separate files.
- **It can resume:** completed parts are read from cache.
- **The finished film gives a comparison;** Full HD and 4K are available.
- **Setup has a check:** `build.py check` examines driver and hardware before a 4K job runs for hours.
- **Selected frames are possible:** `stills` makes proof from four different shots without rendering a film.
- **A smaller edit exists:** `pilot` shows music and cuts before final picture work.
- **Audio source is named:** a 40-second section starts at 91.537 seconds and its file hash is checked.

## Cons
- **There is no license file:** public source does not grant permission to copy or change it; a request is open ([#1](https://github.com/Leonxlnx/watershed/issues/1)).
- **Music has separate terms:** games, television and physical distribution may fall outside Mixkit's permission.
- **Long, large production:** 4K output may need hours and tens of GB of working space.
- **Technical setup:** it needs Python 3.13, OpenGL 4.5 and specific ffmpeg features.
- **A one-day release:** there have been no changes since December 12.
- **Production files are not a clean lesson:** folders used in the film are separate from edited source, so read and run the right copy.
- **An integrated graphics card is not easy work:** using a laptop does not promise short time or enough memory on every similar device.
- **Commands favor PowerShell:** Mac and Linux users must adjust paths and check OpenGL support.
- **Nature is visual, not measured:** water, trees and birds do not form a scientific environment or flight model.

## Repo health
- **Data as of 2026-12-30:** Stars: **313** · Forks: **42** · Open issues/PRs: **1** · Last commit: [2026-12-12](https://github.com/Leonxlnx/watershed/commit/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb) · Latest release: [v1.0.0](https://github.com/Leonxlnx/watershed/releases/tag/v1.0.0) (2026-12-12) · Last push: 2026-12-12 · Archived: no · [GitHub](https://github.com/Leonxlnx/watershed)
- Assessment (2026-12-30): **finished example** — opened on December 12, 2026 with 1.0.0 released. The documentation was reviewed; the film was not rendered again.

## Best practices
- **Scenario:** Watching → **How to use:** Open Full HD first and match camera moves with the project's shot list.
- **Scenario:** Learning → **How to use:** Instead of copying code, rewrite one water idea yourself and credit the source.
- **Scenario:** Reuse → **How to use:** Get clear permission from the author before using code in a product, and replace the music with your licensed recording.
- **Scenario:** Watching → **How to use:** Pause at eight starts from the table. Note camera direction, water and sound at the cut before playing straight through.
- **Scenario:** Setup → **How to use:** Begin with `check` and two stills. Record driver version when a shader fails instead of changing every package.
- **Scenario:** Rendering parts → **How to use:** Keep pilot, final 4K and sound in separate folders. List what will be made again before clearing the cache.
- **Scenario:** Learning project → **How to use:** Rebuild one river section from notes. Renaming copied lines does not solve a missing license.
- **Scenario:** Film planning → **How to use:** Give snow, lake and sea different color while keeping horizon and flow direction. Eight scenes should not feel unrelated.
- **Scenario:** Publishing → **How to use:** Give source and music credit with the original film. If your work contains its code or audio, store permission separately.

## Alternatives
- **mote** — If you want to study interactive MIT-licensed terrain code.
- **cpp-3d-styles** — If you want short film examples open to reuse.
- **Blender** — If you will build a similar scene by hand with your assets.
- **Unreal Landmass** — If you want an interactive mountain and water scene in a visual game engine.
- **Nuke** — If you need professional final color, air and layer composition.

## Verdict summary
- ✅ **Use:** If you want to watch the finished film and learn production ideas.
- ❌ **Skip:** If you would copy source into a commercial project without permission, or want a quick small template.
