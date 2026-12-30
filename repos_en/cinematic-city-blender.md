# cinematic-city-blender — Building a ten-second Manhattan shot with Blender and Python

**Repo:** https://github.com/Prithvi-Web/cinematic-city-blender · **Language:** Python · **License:** MIT

## What does it do?
This repo is a Blender project that builds a ten-second 8K shot over Manhattan entirely in Python. It includes the finished film, scene file, source, a 15-chapter guide and a Claude Code skill for applying the method to other shots. It shows step by step how the camera and sun were found from a reference and how surfaces and haze were made.

The most useful lesson is solving the camera before details. The first scene is only gray boxes, yet its direction, lens and sun are right. Bricks, tanks, cars, people and air come later. If the camera is wrong, more detail only sits in the wrong place.

The ten-second film contains 1,311 people and 150 vehicles. Road rules and stride set their movement instead of copying points by hand. Final color and light in air are separate, so the gray Blender view does not look like the finished film.

## Use cases
- Study a large Blender scene built in code.
- Learn to find a camera path and sun direction from reference video.
- Prepare your own short shot with the skill.
- See techniques for crowds, traffic and varied buildings.
- Compare sun direction in real video and a code scene.
- Learn from one tank or sign rather than the full film.
- Test traffic and walking before final work.

## Pros
- **The process, not only the result:** mistakes have their own chapter.
- **It can be rebuilt:** the team reports that the code reproduces the same 7,496,077 triangles.
- **No outside models:** buildings, people and signs are made in code.
- **Several ways in:** watch the film, open the scene or start from code.
- **Mistakes are visible:** lost textures, glass hidden by deep ribs and noise have their own repair notes rather than staying behind a video.
- **Source can be checked quickly:** textures take about 50 seconds and city geometry about 45. You can test them before huge 8K work.
- **Small rules create variety:** parts shift color and position slightly, reducing copied walls without thousands of unique models.
- **There are three starts:** separate links help someone watch, open a scene or build it from code.
- **Details were compared:** the team describes finding and fixing about 50 faults across a final frame instead of trusting one nice screenshot.

## Cons
- **Large files:** the finished scene is 1.2 GB and the 8K film 193 MB.
- **Commands were tested only on a Mac;** Blender 5.3+ is needed.
- **The final look is not one click:** haze and color are processed after Blender.
- **Not for close-ups:** pedestrians have no faces and traffic lights do not change.
- **A long render:** full production took a night and the next day, and 8K processing used about 17 GB of memory.
- **Camera learning needs time:** `./assemble.sh` does not find the right camera for a new video. Pick tracking points from your own footage.
- **8K may be too much:** if 1080p is enough for review, downloading and rendering all of it uses space and time.
- **Local setup may differ:** if Python packages or Homebrew use another Python on a Mac, the first command may fail and need separate checks.
- **This is not a real city map:** streets that look like Manhattan are not verified for navigation or building measures.
- **Signs are fictional:** do not use them as real advertisements or a licensed brand collection.

## Repo health
- **Data as of 2026-12-30:** Stars: **701** · Forks: **81** · Open issues/PRs: **0** · Last commit: [2026-12-16](https://github.com/Prithvi-Web/cinematic-city-blender/commit/e507bb439a4e7f8b549265dad5738ed6b8b5b3d0) · Latest release: [v1.0](https://github.com/Prithvi-Web/cinematic-city-blender/releases/tag/v1.0) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/Prithvi-Web/cinematic-city-blender)
- Assessment (2026-12-30): **finished example** — opened as 1.0 on December 16, 2026 and unchanged since. That is normal for a teaching project. The documentation was reviewed; the scene was not rendered.

## Best practices
- **Scenario:** Learning → **How to use:** Read the camera, shadow and surface chapters first; download the large scene later.
- **Scenario:** Your own shot → **How to use:** Ask the skill only for a camera match with gray boxes, and add detail after approval.
- **Scenario:** Long render → **How to use:** Open the first frame at full size, check textures and measure time before giving it a whole night.
- **Scenario:** First scene → **How to use:** Check computer memory before opening Blender. Show the main camera, then turn on building, traffic and people collections one by one.
- **Scenario:** Building source → **How to use:** Confirm `lib/textures.py` finishes before the city script. A gray view may be normal; check display mode and camera.
- **Scenario:** Matching camera → **How to use:** Mark a fixed sign, a foot and shadow end in your clip. Do not decorate the city before its lens is known.
- **Scenario:** Checking a frame → **How to use:** Open the first full frame. Zoom into text, faces, tanks and vehicle shadows before spending a night.
- **Scenario:** Memory plan → **How to use:** Render a short 1080p range first and record graphics memory. Do not guess 8K from object count alone.
- **Scenario:** Delivery → **How to use:** Keep sun direction, command and scene version beside the film, so a later change does not depend only on MP4.

## Alternatives
- **bob** — If you want smaller scenes without Blender.
- **BlenderGIS** — If you need real map and elevation data.
- **Houdini** — If you will build an adjustable city system for a large production.
- **ScatterCity** — If you want a more visual city from ready building variations.
- **Blosm** — If you need a Blender neighborhood start from real open map data.

## Verdict summary
- ✅ **Use:** If you want to learn how a detailed city shot was built with an agent.
- ❌ **Skip:** If you want a ready game map, real Manhattan data or close-up characters.
