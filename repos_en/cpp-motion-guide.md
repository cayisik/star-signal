# cpp-motion-guide — C++ scenes for rehearsing camera moves before AI video generation

**Repo:** https://github.com/cth9191/cpp-motion-guide · **Language:** C++ · **License:** MIT

## What does it do?
Define camera paths and cuts in code and export a silent 1080p MP4. The clip conveys timing to a video model while separate stills convey the intended look.

## Use cases
- Test banking speed in a plane chase.
- Compare two editing rhythms before spending generation credits.

## Pros
- Includes two sample scenes and WHITEOUT prompts.
- Supports Metal on Mac and Direct3D 11 on Windows.

## Cons
- Custom scenes require editing C++.
- WHITEOUT production files are separate. Final generation requires another tool.

## Repo health
- **Data as of 2026-12-28:** Stars: **508** · Forks: **67** · Open issues/PRs: **4** · Last commit: [2026-12-14](https://github.com/cth9191/cpp-motion-guide/commit/59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d) · Latest release: [v1.1.0](https://github.com/cth9191/cpp-motion-guide/releases/tag/v1.1.0) (2026-12-14) · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/cth9191/cpp-motion-guide)
- Assessment (2026-12-28): Recent release. An open patch addresses timing in partial exports.

## Best practices
- **Scenario:** First rehearsal → **How to use:** Render the five-second alpine example and check which processor handled it.
- **Scenario:** Cut timing → **How to use:** Compare an isolated shot frame by frame against the full sequence.

## Alternatives
- **Blender** — visual camera editing.
- **Unreal Sequencer** — real-time scene sequencing.

## Verdict summary
- ✅ **Use:** If you want repeatable motion references defined in code.
- ❌ **Skip:** If you need a finished film with audio in one tool.
