# OpenPiano — Browser player that performs MIDI files on a 3D piano

**Repo:** https://github.com/qiao/openpiano · **Language:** TypeScript · **License:** MIT

## What does it do?
The player calculates fingering from MIDI notes and synchronizes keys and hammers with audio. You can render the performance to video in the browser.

## Use cases
- Chord demonstrations
- Teaching piano mechanics
- Previewing compositions
- Producing lesson videos

## Pros
- Files are processed locally.
- Includes 332 works.
- Six camera angles are available.
- Supports MP4 and WebM export.

## Cons
- Requires WebGL 2.
- Video export depends on WebCodecs.
- The local device handles 4K rendering.
- Computed fingering may differ from the pianist’s choices.

## Repo health
- **Data as of 2026-12-28:** Stars: **181** · Forks: **27** · Open issues/PRs: **5** · Last commit: [2026-12-18](https://github.com/qiao/openpiano/commit/e868211014a4e4963b6491fc2f164488f46d2d39) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/qiao/openpiano)
- Assessment (2026-12-28): Active with no published GitHub release.

## Best practices
- **Scenario:** Lesson → **How to use:** Inspect a difficult bar from above.
- **Scenario:** Video → **How to use:** Try a short 720p clip before a long 4K export.
- **Scenario:** Mechanics → **How to use:** Use a close view to show how one note moves a hammer.

## Alternatives
- **MuseScore Studio** — for notation editing.
- **Pianoteq** — for detailed piano sound design.

## Verdict summary
- ✅ **Use:** When turning a MIDI composition into a visual lesson.
- ❌ **Skip:** If you need to recover actual finger movements from audio.
