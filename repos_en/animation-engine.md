# animation-engine — an agent skill for timing 3D camera moves to narration

**Repo:** https://github.com/nocodehack/animation-engine · **Language:** Python · **License:** Apache-2.0

## What does it do?
animation-engine is an agent skill that prepares camera and scene for a narrated 3D short around spoken words. Claude Code or Codex writes an eight-part story, prepares the voice, then shows the hardest shot as a draft. Python and ModernGL render it without Blender. Use ElevenLabs or your own recording with word times.

## Use cases
- Prepare a vertical story or history video.
- Align a camera with words in narration.
- Try your character on the same skeleton.
- Check one difficult shot before full production.

## Pros
- **Voice is locked first:** picture is planned around speech, reducing later drift.
- **It stops at a draft:** approve one shot before the full video.
- **Measurable checks:** foot sliding, face proportions and camera jumps are tested.
- **Examples and prompts** with the Apache 2.0 license.

## Cons
- **The team tested only Windows;** Mac and Linux installers exist without the same assurance.
- **Voice may cost money:** it uses ElevenLabs, or you must provide word times for your recording.
- **A fixed story pattern:** formats beyond the eight-part surprise short need adaptation.
- **It needs an OpenGL 3.3 graphics card;** comfortable CPU use is not claimed.
- **Maintenance stopped:** it has not changed since December 17.

## Repo health
- **Data as of 2026-12-30:** Stars: **328** · Forks: **69** · Open issues/PRs: **1** · Last commit: [2026-12-17](https://github.com/nocodehack/animation-engine/commit/6f317821e63c1afcaac873d3973aebe5cab3b87d) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/nocodehack/animation-engine)
- Assessment (2026-12-30): **quiet** — opened on December 16, 2026 with no release. The documentation was reviewed; no video was produced.

## Best practices
- **Scenario:** Setup → **How to use:** After `doctor`, actually render the six-second `quick-test`.
- **Scenario:** Voice → **How to use:** Finalize text and recording before the camera path; retime it if even one word changes.
- **Scenario:** Your character → **How to use:** Pass foot and face checks before placing it in the story.

## Alternatives
- **cinecode** — If you want broader staged production from ads to films.
- **stickman-video-director** — If simple storytelling with stick figures is enough.
- **Blender** — If you will control characters and camera by hand.

## Verdict summary
- ✅ **Use:** If you want to make short narrated 3D videos in code on Windows and check each shot.
- ❌ **Skip:** If you need a long film, trouble-free Mac support, free voice or a visual timeline.
