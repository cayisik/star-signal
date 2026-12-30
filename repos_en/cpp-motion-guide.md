# cpp-motion-guide — C++ scenes for rehearsing camera moves before AI video generation

**Repo:** https://github.com/cth9191/cpp-motion-guide · **Language:** C++ · **License:** MIT

## What does it do?
C++ Motion Guide lets you test camera and edit timing before generating AI video. A coding agent writes a simple 3D scene and your computer renders a silent 1080p MP4. You give that clip to a video model as a motion guide and describe the look with separate images. This lets you fix shot length and cuts without spending credits.

## Use cases
- Try a camera path for following a plane or car.
- Compare two cutting rhythms for the same scene.
- Give a video model a clear timing reference.
- Prepare a short shot list with an agent.

## Pros
- **Local rehearsal without credits:** the examples need no API key.
- **Mac and Windows support:** it uses Metal and Direct3D 11, and can fall back to CPU on a Mac.
- **Fix one shot:** render it without producing the whole film again.
- **Practical teaching:** real prompts and a mistake from the film WHITEOUT are shown; the license is MIT.

## Cons
- **Not the final film:** output is silent and simple; the look needs a separate video model.
- **A model may not follow motion exactly;** the guide only gives direction.
- **C++ knowledge helps:** if an agent errs in a custom scene, you need to read the code.
- **Linux is not supported on main;** CPU contributions wait as PRs.
- **A timing fix for partial MP4s is open:** single-shot timing is addressed in PR #3.

## Repo health
- **Data as of 2026-12-30:** Stars: **531** · Forks: **70** · Open issues/PRs: **4** · Last commit: [2026-12-14](https://github.com/cth9191/cpp-motion-guide/commit/59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d) · Latest release: [v1.1.0](https://github.com/cth9191/cpp-motion-guide/releases/tag/v1.1.0) (2026-12-14) · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/cth9191/cpp-motion-guide)
- Assessment (2026-12-30): **quiet** — opened on December 13, 2026, released 1.1.0 and unchanged since the next day. The documentation was reviewed; no video was produced.

## Best practices
- **Scenario:** First try → **How to use:** Run the five-second `alpine` scene, change the lens from 38 to 32 and see the difference.
- **Scenario:** Your film → **How to use:** Render the hardest single shot first with `--shot`; skip shadows and detail and fix silhouettes.
- **Scenario:** Video model → **How to use:** Use the MP4 for timing and photos for looks, and keep the first paid job short.

## Alternatives
- **cpp-3d-styles** — If you want finished visual styles rather than motion.
- **Blender** — If you want to edit the camera by hand in a visual interface.
- **Unreal Sequencer** — If you will edit a larger real-time scene.

## Verdict summary
- ✅ **Use:** If you want to settle camera, motion and cuts in code before paid video generation.
- ❌ **Skip:** If you expect a finished film with sound from one tool, Linux support or a timeline without code.
