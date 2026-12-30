# mov2rig — transferring motion from footage to character rigs

**Repo:** https://github.com/dextune/mov2rig · **Language:** Python · **License:** MIT (core); Blender adapter GPL-3.0-or-later

## What does it do?
MOV2RIG transfers human movement in video to a 3D character skeleton. It tracks 33 body points per person, applies chosen motion to a robot or humanoid and shows it beside the original. An agent can mark uncertain parts. Output is an MP4 or an offline HTML player.

Video does not become bone motion directly. The tool finds 33 body points per person, gives IDs from left to right and follows them through frames. It then calculates turns that suit the character's arm and leg lengths. If a dancer is tall and a robot short, it tries to keep direction and contact rather than copy points.

Human review comes last. Source and character play together; `qa.json` marks unclear areas, sliding feet and sudden turns. Sharing a sample in "review" with two warnings shows that not every motion is called finished.

## Use cases
- Try dance footage on a game character.
- Track two people's movement separately.
- Prepare reference before hand animation.
- Study human video for robot motion.
- Move an actor's greeting to a game character.
- Capture two attempts and choose the cleaner part.
- Show an animator only broken frames instead of a full clip.

## Pros
- **It isolates errors:** retry uncertain tracking without repeating the whole clip.
- **Foot and torso checks:** sliding, sudden twists and arms entering the body are measured.
- **Failed examples too:** hard crossings appear alongside easy clips.
- **Character and source play together** offline.
- **Hard parts can be retried:** shifted and mirrored crops help uncertain joints, with a return to reviewed motion if results become worse.
- **Foot repair has numbers:** average sole drift fell from 9.13 to 3.56 mm in the sample, with before and after recorded.
- **Group positions can remain:** `--formation` estimates order and airborne time to prepare one shared stage.
- **Results travel alone:** an offline HTML player shows source and character for director feedback.

## Cons
- **People can be swapped:** correct IDs by eye when dancers overlap.
- **Single-camera depth is an estimate;** it does not give real measurements or injury analysis.
- **Limited hand and finger detail:** 33 points cannot capture all fine motion.
- **Split licenses:** the Blender part is GPL, while sample music, model and video have separate terms.
- **No release and no recent maintenance:** last changed December 21, so pin the Python setup.
- **A camera cut breaks tracking:** IDs may change after another angle even if a person looks the same. Use one continuous shot.
- **Loose clothes hide joints:** wide trousers and sleeves may move knees and elbows away from their true place.
- **Music has separate rights:** generated sample sound is not under MIT; check its terms before a game.
- **Do not send motion straight to a robot:** real speed, balance and collision limits differ from an attractive animation.

## Repo health
- **Data as of 2026-12-30:** Stars: **227** · Forks: **26** · Open issues/PRs: **1** · Last commit: [2026-12-21](https://github.com/dextune/mov2rig/commit/281a6af68d2d57ccc6634e59f1d495ce6e43113b) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/dextune/mov2rig)
- Assessment (2026-12-30): **quiet, usable** — opened on December 13, 2026. A license request remains open although MIT information is in the repo. The documentation was reviewed; no motion was transferred.

## Best practices
- **Scenario:** First video → **How to use:** Use five seconds of one person, full body, a fixed camera and plain background.
- **Scenario:** Check → **How to use:** Watch `take/qa.json`, foot contact and person IDs at crossings.
- **Scenario:** Publishing → **How to use:** Get the person's permission and add separate model and music licenses to the project.
- **Scenario:** Filming → **How to use:** Leave space above head and below feet and record 50 or 60 fps. Capture one empty second first so the floor is clear.
- **Scenario:** Choosing people → **How to use:** Check numbers in the first clean frame. Inspect five frames after every crossing by hand.
- **Scenario:** Target character → **How to use:** Test bone names and rest pose with a blank move. Fix the rig map rather than process video again if arms turn backward.
- **Scenario:** Foot contact → **How to use:** Watch for shaking knees as `contact_mm` falls. Locking a foot may ruin the body's natural weight.
- **Scenario:** Final edit → **How to use:** Do not animate everything again. Isolate the warned range in Blender and keep poses at both ends.
- **Scenario:** Publishing → **How to use:** Consider rights to choreography too. A distinctive dance may belong to someone even when no face appears.

## Alternatives
- **MediaPipe Pose** — If you only need body points for your own tool.
- **Mixamo** — If ready motion is enough without video.
- **Blender** — If you will do final correction by hand.
- **Rokoko Video** — If uploading video to a ready motion capture service is enough.
- **FreeMoCap** — If you will build stronger research motion capture with several cameras.

## Verdict summary
- ✅ **Use:** If you want to transfer a short clear performance and correct problem frames by eye.
- ❌ **Skip:** If you need flawless tracking in crowds, health measurements or automatic production approval.
