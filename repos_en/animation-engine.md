# animation-engine — an agent skill for timing 3D camera moves to narration

**Repo:** https://github.com/nocodehack/animation-engine · **Language:** Python · **License:** Apache-2.0

## What does it do?
Claude Code or Codex breaks a story into eight beats and plans camera moves around speech. It renders the hardest shot first using Python and ModernGL.

## Use cases
- Vertical shorts
- Narrated reenactments
- Continuous tracking shots
- Camera timing tests

## Pros
- Uses word timings.
- Accepts your recording.
- Requires no Blender installation.
- Separates setup checks from test renders.

## Cons
- Requires Python 3.10+.
- GPU must support OpenGL 3.3.
- The team has tested only Windows.
- Your recording needs supplied word timings.

## Repo health
- **Data as of 2026-12-28:** Stars: **305** · Forks: **62** · Open issues/PRs: **1** · Last commit: [2026-12-17](https://github.com/nocodehack/animation-engine/commit/6f317821e63c1afcaac873d3973aebe5cab3b87d) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/nocodehack/animation-engine)
- Assessment (2026-12-28): Recently updated with no packaged release.

## Best practices
- **Scenario:** Tracking → **How to use:** Check framing at the fastest turn.
- **Scenario:** Narration → **How to use:** Finalize audio before planning camera moves.
- **Scenario:** New machine → **How to use:** Run doctor and the quick test separately before a full video.

## Alternatives
- **Blender** — for manual posing and camera edits.
- **Remotion** — for React graphics.

## Verdict summary
- ✅ **Use:** If you want to code short 3D scenes around narration.
- ❌ **Skip:** If you need manual editing on a visual timeline.
