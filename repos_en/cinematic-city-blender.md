# cinematic-city-blender — Building a ten-second Manhattan shot with Blender and Python

**Repo:** https://github.com/Prithvi-Web/cinematic-city-blender · **Language:** Python · **License:** MIT

## What does it do?
This repo is a Blender project that builds a ten-second 8K shot over Manhattan entirely in Python. It includes the finished film, scene file, source, a 15-chapter guide and a Claude Code skill for applying the method to other shots. It shows step by step how the camera and sun were found from a reference and how surfaces and haze were made.

## Use cases
- Study a large Blender scene built in code.
- Learn to find a camera path and sun direction from reference video.
- Prepare your own short shot with the skill.
- See techniques for crowds, traffic and varied buildings.

## Pros
- **The process, not only the result:** mistakes have their own chapter.
- **It can be rebuilt:** the team reports that the code reproduces the same 7,496,077 triangles.
- **No outside models:** buildings, people and signs are made in code.
- **Several ways in:** watch the film, open the scene or start from code.

## Cons
- **Large files:** the finished scene is 1.2 GB and the 8K film 193 MB.
- **Commands were tested only on a Mac;** Blender 5.3+ is needed.
- **The final look is not one click:** haze and color are processed after Blender.
- **Not for close-ups:** pedestrians have no faces and traffic lights do not change.
- **A long render:** full production took a night and the next day, and 8K processing used about 17 GB of memory.

## Repo health
- **Data as of 2026-12-30:** Stars: **701** · Forks: **81** · Open issues/PRs: **0** · Last commit: [2026-12-16](https://github.com/Prithvi-Web/cinematic-city-blender/commit/e507bb439a4e7f8b549265dad5738ed6b8b5b3d0) · Latest release: [v1.0](https://github.com/Prithvi-Web/cinematic-city-blender/releases/tag/v1.0) (2026-12-16) · Last push: 2026-12-22 · Archived: no · [GitHub](https://github.com/Prithvi-Web/cinematic-city-blender)
- Assessment (2026-12-30): **finished example** — opened as 1.0 on December 16, 2026 and unchanged since. That is normal for a teaching project. The documentation was reviewed; the scene was not rendered.

## Best practices
- **Scenario:** Learning → **How to use:** Read the camera, shadow and surface chapters first; download the large scene later.
- **Scenario:** Your own shot → **How to use:** Ask the skill only for a camera match with gray boxes, and add detail after approval.
- **Scenario:** Long render → **How to use:** Open the first frame at full size, check textures and measure time before giving it a whole night.

## Alternatives
- **bob** — If you want smaller scenes without Blender.
- **BlenderGIS** — If you need real map and elevation data.
- **Houdini** — If you will build an adjustable city system for a large production.

## Verdict summary
- ✅ **Use:** If you want to learn how a detailed city shot was built with an agent.
- ❌ **Skip:** If you want a ready game map, real Manhattan data or close-up characters.
