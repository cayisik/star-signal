# cpp-motion-guide — C++ scenes for rehearsing camera moves before AI video generation

**Repo:** https://github.com/cth9191/cpp-motion-guide · **Language:** C++ · **License:** MIT

## What does it do?
C++ Motion Guide lets you test camera and edit timing before generating AI video. A coding agent writes a simple 3D scene and your computer renders a silent 1080p MP4. You give that clip to a video model as a motion guide and describe the look with separate images. This lets you fix shot length and cuts without spending credits.

This project does not make a final AI video; it makes a rough film that tells a video model when things move. Camera distance, lens and cuts use simple shapes. A separate picture later gives a real face, clothes and texture. Solving how far someone runs before paid work matters more here.

Mac uses `mac_guide.py`, while Windows uses `guide.py`. An agent adapts a shot list in `film.cpp`. Because the hardest view can run alone, you can repair framing and order without waiting for the full film.

## Use cases
- Try a camera path for following a plane or car.
- Compare two cutting rhythms for the same scene.
- Give a video model a clear timing reference.
- Prepare a short shot list with an agent.
- Show how many seconds a game screen change needs.
- Give a team simple character and camera direction in video.
- Test one motion with three looks in a paid model.

## Pros
- **Local rehearsal without credits:** the examples need no API key.
- **Mac and Windows support:** it uses Metal and Direct3D 11, and can fall back to CPU on a Mac.
- **Fix one shot:** render it without producing the whole film again.
- **Practical teaching:** real prompts and a mistake from the film WHITEOUT are shown; the license is MIT.
- **Mac has a fallback:** if Metal fails, the same scene can run on CPU, and command output says which path was used.
- **Lens learning is quick:** change one alpine value to see a wider view, a useful first lesson for people new to C++.
- **Cuts receive a real check:** an agent should inspect the beginning, middle and end of shots and both sides of a cut, not one good frame.
- **A mistake is included:** WHITEOUT describes an early reveal and a short repair shot instead of only showing the finished film.
- **Speed is compared:** Windows C++, Three.js and Blender have separate results; no tool is called fastest for all work.

## Cons
- **Not the final film:** output is silent and simple; the look needs a separate video model.
- **A model may not follow motion exactly;** the guide only gives direction.
- **C++ knowledge helps:** if an agent errs in a custom scene, you need to read the code.
- **Linux is not supported on main;** CPU contributions wait as PRs.
- **A timing fix for partial MP4s is open:** single-shot timing is addressed in PR #3.
- **There is no sound:** even if a door matches a frame, place its noise and music in the final edit later.
- **Scene care is manual:** if an agent damages C++, asking for more changes without reading code may make the fault larger.
- **A guide is not real footage:** a plain cube cannot fully explain light, hands or a facing direction.
- **Partial timing can mislead:** an open PR seeks to repair how a selected MP4 plays, so check real duration.

## Repo health
- **Data as of 2026-12-30:** Stars: **531** · Forks: **70** · Open issues/PRs: **4** · Last commit: [2026-12-14](https://github.com/cth9191/cpp-motion-guide/commit/59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d) · Latest release: [v1.1.0](https://github.com/cth9191/cpp-motion-guide/releases/tag/v1.1.0) (2026-12-14) · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/cth9191/cpp-motion-guide)
- Assessment (2026-12-30): **quiet** — opened on December 13, 2026, released 1.1.0 and unchanged since the next day. The documentation was reviewed; no video was produced.

## Best practices
- **Scenario:** First try → **How to use:** Run the five-second `alpine` scene, change the lens from 38 to 32 and see the difference.
- **Scenario:** Your film → **How to use:** Render the hardest single shot first with `--shot`; skip shadows and detail and fix silhouettes.
- **Scenario:** Video model → **How to use:** Use the MP4 for timing and photos for looks, and keep the first paid job short.
- **Scenario:** Five-second trial → **How to use:** Render alpine without changes. Record time and Metal/CPU so a first fault is not blamed on a new scene.
- **Scenario:** Shot list → **How to use:** Write subject, camera side, lens, start and end frames. Say "move two meters right to left", not only "make it dramatic".
- **Scenario:** Hard shot → **How to use:** Test a close face or fast turn with `--shot` first. Rendering 25 seconds before its middle works does not save time.
- **Scenario:** Cut check → **How to use:** Place frames before and after a transition together. If a hero suddenly changes direction, repair camera line before adding detail.
- **Scenario:** Moving to a model → **How to use:** Give motion video for timing and a separate image for look. If both show different characters, you cannot tell which reference failed.
- **Scenario:** Finishing → **How to use:** Keep the guide, first generated version and chosen repair. You can then see whether a paid model or your plan caused a fault.

## Alternatives
- **cpp-3d-styles** — If you want finished visual styles rather than motion.
- **Blender** — If you want to edit the camera by hand in a visual interface.
- **Unreal Sequencer** — If you will edit a larger real-time scene.
- **PreVizPro** — If you want a visual tool for scene and camera guides instead of code.
- **Unreal Previs** — If your team already uses Unreal and wants real-time cameras and actors.

## Verdict summary
- ✅ **Use:** If you want to settle camera, motion and cuts in code before paid video generation.
- ❌ **Skip:** If you expect a finished film with sound from one tool, Linux support or a timeline without code.
