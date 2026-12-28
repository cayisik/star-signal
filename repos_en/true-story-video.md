# true-story-video — An agent skill for editing short documentaries from primary sources

**Repo:** https://github.com/EH-bitcoin/true-story-video · **Language:** Python · **License:** MIT

## What does it do?
The skill guides an agent to open with a question and give viewers time to find a clue in a document. The sample film asks viewers to spot a moth taped into the Harvard Mark II logbook.

## Use cases
- Turn an archive page into a short film.
- Highlight a small detail in a museum video.
- Hand a cut to another editor.

## Pros
- Default delivery includes an MP4 and an edit pack.
- Clean picture and separate audio layers simplify redubbing.
- The review script extracts frames from the exported film.

## Cons
- A text-only agent cannot finish the render.
- Local checks require Python 3.8+ and FFmpeg.
- Archive image rights require separate review.
- Technical reports cannot verify historical interpretation.

## Repo health
- **Data as of 2026-12-28:** Stars: **202** · Forks: **13** · Open issues/PRs: **0** · Last commit: [2026-12-11](https://github.com/EH-bitcoin/true-story-video/commit/80d23ce60f2333afbfe858aa9a474c4d97ee22cb) · Latest release: [v1.2.1](https://github.com/EH-bitcoin/true-story-video/releases/tag/v1.2.1) (2026-12-08) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/EH-bitcoin/true-story-video)
- Assessment (2026-12-28): Recently updated. The sample film supports a delivery check.

## Best practices
- **Scenario:** Readability → **How to use:** Flag frames where subtitles obscure the clue.
- **Scenario:** Verification → **How to use:** Distinguish the moth incident from the first use of the term bug.
- **Scenario:** Handoff → **How to use:** Unpack in a separate folder and export again with narration muted.

## Alternatives
- **DaVinci Resolve** — for manual frame-level editing.
- **Remotion** — for recurring video templates in React.

## Verdict summary
- ✅ **Use:** If you want editable shorts that keep documentary evidence visible.
- ❌ **Skip:** If you want a standalone video editor.
