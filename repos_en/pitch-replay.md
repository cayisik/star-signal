# pitch-replay — interactive football replays from tracking data

**Repo:** https://github.com/Sujar-Henry/pitch-replay · **Language:** Python · **License:** MIT

## What does it do?
pitch-replay turns football tracking data into a replay on a pitch. Players and ball appear as dots, with trails, heatmaps, team shape, defensive lines, speed and approximate possession. The same picture can be exported as a 1080p MP4. It does not analyze match video; it works with ready coordinates.

## Use cases
- Show team length and gaps in training.
- Study open Metrica or SkillCorner data.
- Follow one player's runs and speed.
- Prepare a short video for a tactical talk.

## Pros
- **Light:** it needs no graphics card, trained model or footage.
- **An offline example:** start with `demo --offline` without looking for data.
- **Observed and estimated are separate:** unobserved positions appear as faded rings.
- **Window and video match:** export does not draw a different picture; the license is MIT.

## Cons
- **The pass count is not real pass data:** a change of nearest player within a team counts as a pass.
- **It does not find players in video:** coordinates must come from another system.
- **Player names do not appear in every dataset;** a request for names and shirt numbers is open (#3).
- **Jumps may follow occlusion:** a tracking cleanup fix waits in PR #2.
- **Data terms are separate:** check permission to publish open data or club recordings.

## Repo health
- **Data as of 2026-12-30:** Stars: **525** · Forks: **92** · Open issues/PRs: **5** · Last commit: [2026-12-15](https://github.com/Sujar-Henry/pitch-replay/commit/ad04c016ee34b46ac389d6dbb6d4b2e926fe9077) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/Sujar-Henry/pitch-replay)
- Assessment (2026-12-30): **not active, still usable** — opened on December 8, 2026, last changed December 15. Futsal support waits as a contribution. The documentation was reviewed; the demo was not run.

## Best practices
- **Scenario:** First try → **How to use:** Open the offline demo, then count by hand the passes reported by `stats`.
- **Scenario:** Meeting → **How to use:** Choose one ten-second moment and show only trails and team shape instead of every overlay.
- **Scenario:** Your data → **How to use:** Check metres, pitch direction and frame rate, then match ball and players with footage for ten seconds.

## Alternatives
- **mplsoccer** — If you will make static pitch charts in Python.
- **kloppy** — If you want to read different tracking data in a common form.
- **Professional analysis software** — If you need tagged video, player detection and teamwork.

## Verdict summary
- ✅ **Use:** If you have tracking coordinates and want to show team movement in a clear replay.
- ❌ **Skip:** If you only have match video or need official pass and possession statistics.
