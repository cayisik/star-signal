# mov2rig — transferring motion from footage to character rigs

**Repo:** https://github.com/dextune/mov2rig · **Language:** Python · **License:** MIT (core); Blender adapter GPL-3.0-or-later

## What does it do?
MOV2RIG transfers human movement in video to a 3D character skeleton. It tracks 33 body points per person, applies chosen motion to a robot or humanoid and shows it beside the original. An agent can mark uncertain parts. Output is an MP4 or an offline HTML player.

## Use cases
- Try dance footage on a game character.
- Track two people's movement separately.
- Prepare reference before hand animation.
- Study human video for robot motion.

## Pros
- **It isolates errors:** retry uncertain tracking without repeating the whole clip.
- **Foot and torso checks:** sliding, sudden twists and arms entering the body are measured.
- **Failed examples too:** hard crossings appear alongside easy clips.
- **Character and source play together** offline.

## Cons
- **People can be swapped:** correct IDs by eye when dancers overlap.
- **Single-camera depth is an estimate;** it does not give real measurements or injury analysis.
- **Limited hand and finger detail:** 33 points cannot capture all fine motion.
- **Split licenses:** the Blender part is GPL, while sample music, model and video have separate terms.
- **No release and no recent maintenance:** last changed December 21, so pin the Python setup.

## Repo health
- **Data as of 2026-12-30:** Stars: **227** · Forks: **26** · Open issues/PRs: **1** · Last commit: [2026-12-21](https://github.com/dextune/mov2rig/commit/281a6af68d2d57ccc6634e59f1d495ce6e43113b) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/dextune/mov2rig)
- Assessment (2026-12-30): **quiet, usable** — opened on December 13, 2026. A license request remains open although MIT information is in the repo. The documentation was reviewed; no motion was transferred.

## Best practices
- **Scenario:** First video → **How to use:** Use five seconds of one person, full body, a fixed camera and plain background.
- **Scenario:** Check → **How to use:** Watch `take/qa.json`, foot contact and person IDs at crossings.
- **Scenario:** Publishing → **How to use:** Get the person's permission and add separate model and music licenses to the project.

## Alternatives
- **MediaPipe Pose** — If you only need body points for your own tool.
- **Mixamo** — If ready motion is enough without video.
- **Blender** — If you will do final correction by hand.

## Verdict summary
- ✅ **Use:** If you want to transfer a short clear performance and correct problem frames by eye.
- ❌ **Skip:** If you need flawless tracking in crowds, health measurements or automatic production approval.
