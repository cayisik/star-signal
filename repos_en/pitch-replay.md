# pitch-replay — interactive football replays from tracking data

**Repo:** https://github.com/Sujar-Henry/pitch-replay · **Language:** Python · **License:** MIT

## What does it do?
pitch-replay turns football tracking data into a replay on a pitch. Players and ball appear as dots, with trails, heatmaps, team shape, defensive lines, speed and approximate possession. The same picture can be exported as a 1080p MP4. It does not analyze match video; it works with ready coordinates.

This tool does not find players inside video. A tracking system must already provide ball and player positions in meters. The app places them on a pitch, plays their time and adds simple figures. Sending only a match clip leaves the first step missing.

Begin with open Metrica or SkillCorner data, or use the synthetic offline sample. Unseen positions appear faint, so predicted places need not be mistaken for measured ones. Possession and passes still come from a nearest-player rule and are not official club statistics.

## Use cases
- Show team length and gaps in training.
- Study open Metrica or SkillCorner data.
- Follow one player's runs and speed.
- Prepare a short video for a tactical talk.
- Show how much space a player leaves in one attack.
- Repeat an MP4 of a coach's chosen seconds.
- Spot wrong pitch direction in exported data.

## Pros
- **Light:** it needs no graphics card, trained model or footage.
- **An offline example:** start with `demo --offline` without looking for data.
- **Observed and estimated are separate:** unobserved positions appear as faded rings.
- **Window and video match:** export does not draw a different picture; the license is MIT.
- **Drawing and video match:** the MP4 is not arranged again after you approve a view. Check heat and trails in the same playback.
- **Keyboard study is close at hand:** slow play, go back five seconds and pick a player without staying on the mouse.
- **Unknown sight is separate:** missing-visibility marks from SkillCorner are restored, so unseen positions do not silently become measured.
- **A small part is enough:** start with seconds from an open file instead of loading a full match.
- **Failed export is safer:** it aims not to leave a broken file over an older video.

## Cons
- **The pass count is not real pass data:** a change of nearest player within a team counts as a pass.
- **It does not find players in video:** coordinates must come from another system.
- **Player names do not appear in every dataset;** a request for names and shirt numbers is open (#3).
- **Jumps may follow occlusion:** a tracking cleanup fix waits in PR #2.
- **Data terms are separate:** check permission to publish open data or club recordings.
- **Wrong pitch units ruin all results:** pixels or percentages used as meters make speed, distance and shape look neat but not scientific.
- **Two people may be mixed:** if a tracking source changes a hidden player's identity, this viewer cannot know the real person.
- **A pass needs context:** moving near another player may count, while touch, foul or interception must be checked separately.
- **Club data needs permission:** a player's run may be personal or contracted. MIT code does not grant rights to publish match data.

## Repo health
- **Data as of 2026-12-30:** Stars: **525** · Forks: **92** · Open issues/PRs: **5** · Last commit: [2026-12-15](https://github.com/Sujar-Henry/pitch-replay/commit/ad04c016ee34b46ac389d6dbb6d4b2e926fe9077) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/Sujar-Henry/pitch-replay)
- Assessment (2026-12-30): **not active, still usable** — opened on December 8, 2026, last changed December 15. Futsal support waits as a contribution. The documentation was reviewed; the demo was not run.

## Best practices
- **Scenario:** First try → **How to use:** Open the offline demo, then count by hand the passes reported by `stats`.
- **Scenario:** Meeting → **How to use:** Choose one ten-second moment and show only trails and team shape instead of every overlay.
- **Scenario:** Your data → **How to use:** Check metres, pitch direction and frame rate, then match ball and players with footage for ten seconds.
- **Scenario:** Choosing a sample → **How to use:** Learn pitch direction and controls in the offline demo. Repeat with ten open seconds before converting half a match.
- **Scenario:** Coordinate check → **How to use:** Compare center spot, two goals and kickoff with real video. Do not publish speed if players run the wrong way.
- **Scenario:** Tactical talk → **How to use:** Use at most two figures in one frame. Heat, trails, defense and speed together can hide the coach's point.
- **Scenario:** Pass check → **How to use:** Mark five possible passes by hand, then compare the approximate count. Call it "estimated" in an official report.
- **Scenario:** Missing position → **How to use:** Mark time with faint rings. Ask whether a player really sped up or tracking guessed the gap.
- **Scenario:** Sharing → **How to use:** Write source, time range and license beside MP4. If club data remains, check permission before sending the file.

## Alternatives
- **mplsoccer** — If you will make static pitch charts in Python.
- **kloppy** — If you want to read different tracking data in a common form.
- **Professional analysis software** — If you need tagged video, player detection and teamwork.
- **TacticalPad** — If ready training drawings and a club board matter more than tracking data.
- **StatsBomb 360** — If you will buy broad player positions and event records from a provider.

## Verdict summary
- ✅ **Use:** If you have tracking coordinates and want to show team movement in a clear replay.
- ❌ **Skip:** If you only have match video or need official pass and possession statistics.
