# animation-engine — an agent skill for timing 3D camera moves to narration

**Repo:** https://github.com/nocodehack/animation-engine · **Language:** Python · **License:** Apache-2.0

## What does it do?
animation-engine is an agent skill that prepares camera and scene for a narrated 3D short around spoken words. Claude Code or Codex writes an eight-part story, prepares the voice, then shows the hardest shot as a draft. Python and ModernGL render it without Blender. Use ElevenLabs or your own recording with word times.

Sound comes before images. Narration returns a time for each letter, which becomes word timing, and the camera is planned with goals such as reaching a door on one word. Once voice is locked, the agent does not make the full video. It renders the hardest shot at 540 x 960 and waits.

Checks do not rely only on sight. The tool measures how many pixels a planted foot slips, whether a head keeps its shape and where the camera jumps. These find certain faults but do not say whether a story is interesting.

## Use cases
- Prepare a vertical story or history video.
- Align a camera with words in narration.
- Try your character on the same skeleton.
- Check one difficult shot before full production.
- Make one event with several characters and choose the clearest.
- Build a vertical cartoon around your recording.
- Study with numbers why an agent made poor camera motion.

## Pros
- **Voice is locked first:** picture is planned around speech, reducing later drift.
- **It stops at a draft:** approve one shot before the full video.
- **Measurable checks:** foot sliding, face proportions and camera jumps are tested.
- **Examples and prompts** with the Apache 2.0 license.
- **Character changes have an example:** Dew, Pip and Ren share camera and light, separating a new character's faults from the scene.
- **Prompts are visible:** story, voice, direction, test and review texts are separate, so you may take only the useful step.
- **Captions and export are included:** word times make captions and frames become H.264 video.
- **It uses its own environment:** Python packages go into `.venv`, reducing conflicts with other projects.

## Cons
- **The team tested only Windows;** Mac and Linux installers exist without the same assurance.
- **Voice may cost money:** it uses ElevenLabs, or you must provide word times for your recording.
- **A fixed story pattern:** formats beyond the eight-part surprise short need adaptation.
- **It needs an OpenGL 3.3 graphics card;** comfortable CPU use is not claimed.
- **Maintenance stopped:** it has not changed since December 17.
- **Text changes are costly:** one late correction can alter sound, captions and several shots because camera follows words.
- **Other languages need timing tests:** the sample is based on English. Long words may affect captions and pace.
- **Simple characters have limits:** code-made faces may not carry close acting or detailed cloth movement.
- **The story pattern does not suit all:** disasters and twists can feel false in teaching or serious news.

## Repo health
- **Data as of 2026-12-30:** Stars: **328** · Forks: **69** · Open issues/PRs: **1** · Last commit: [2026-12-17](https://github.com/nocodehack/animation-engine/commit/6f317821e63c1afcaac873d3973aebe5cab3b87d) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/nocodehack/animation-engine)
- Assessment (2026-12-30): **quiet** — opened on December 16, 2026 with no release. The documentation was reviewed; no video was produced.

## Best practices
- **Scenario:** Setup → **How to use:** After `doctor`, actually render the six-second `quick-test`.
- **Scenario:** Voice → **How to use:** Finalize text and recording before the camera path; retime it if even one word changes.
- **Scenario:** Your character → **How to use:** Pass foot and face checks before placing it in the story.
- **Scenario:** Your recording → **How to use:** Remove extra silence, then verify start and end of each word. Even a 100 ms shift can hurt captions.
- **Scenario:** Hard shot → **How to use:** Choose the one with character, crowd and camera turn first. A good easy close-up does not prove the rest will work.
- **Scenario:** Contact sheet → **How to use:** Match one frame per second to story text. Repair only where the picture stops following speech.
- **Scenario:** Foot check → **How to use:** Keep contact below two pixels but also watch walking speed. Do not freeze a step unnaturally only to pass a number.
- **Scenario:** Voice cost → **How to use:** Use a short part while testing. Avoid repeated ElevenLabs calls before text is approved and keep a date with audio.
- **Scenario:** Story check → **How to use:** Link each claim to a source for history or news. Do not add people or quotes to a real event for drama.

## Alternatives
- **cinecode** — If you want broader staged production from ads to films.
- **stickman-video-director** — If simple storytelling with stick figures is enough.
- **Blender** — If you will control characters and camera by hand.
- **Remotion** — If you want 2D scenes timed to speech in React code.
- **Manim** — If you are making lessons and math rather than character stories.

## Verdict summary
- ✅ **Use:** If you want to make short narrated 3D videos in code on Windows and check each shot.
- ❌ **Skip:** If you need a long film, trouble-free Mac support, free voice or a visual timeline.
