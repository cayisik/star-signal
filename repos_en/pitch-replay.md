# pitch-replay — interactive football replays from tracking data

**Repo:** https://github.com/Sujar-Henry/pitch-replay · **Language:** Python · **License:** MIT

## What does it do?
Plots players and the ball as moving dots on a pitch. Trails and team shape reveal runs away from the ball.

## Use cases
- Inspect gaps between lines during a press.
- Export a 1080p MP4 for a coaching session.

## Pros
- Existing tracks need no GPU or match footage.
- The window and exported video share a renderer.

## Cons
- The nearest player may lack control of the ball.
- Pass counts inferred from possession changes are approximate.

## Repo health
- **Data as of 2026-12-28:** Stars: **511** · Forks: **91** · Open issues/PRs: **5** · Last commit: [2026-12-15](https://github.com/Sujar-Henry/pitch-replay/commit/ad04c016ee34b46ac389d6dbb6d4b2e926fe9077) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/Sujar-Henry/pitch-replay)
- Assessment (2026-12-28): No packaged release yet. The synthetic demo provides a repeatable baseline.

## Best practices
- **Scenario:** First run → **How to use:** Use `demo --offline` for synthetic play.
- **Scenario:** Pass analysis → **How to use:** Count passes manually over ten seconds and compare with the display.

## Alternatives
- **mplsoccer** — for static pitch diagrams.
- **kloppy** — for reading multiple tracking formats.

## Verdict summary
- ✅ **Use:** You want to explain team movement from existing coordinates.
- ❌ **Skip:** You need verified match statistics.
