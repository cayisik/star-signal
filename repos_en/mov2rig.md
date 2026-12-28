# mov2rig — transferring motion from footage to character rigs

**Repo:** https://github.com/dextune/mov2rig · **Language:** Python · **License:** MIT

## What does it do?
MOV2RIG tracks 33 landmarks per person and maps a selected performance onto a robot or custom character. You can watch the animation in sync with the source.

## Use cases
- Try a dance step on different characters.
- Check tracking when two dancers cross paths.

## Pros
- The offline HTML viewer lets you orbit the stage.
- Seven sample clips include difficult captures.

## Cons
- Identity switches may require manual corrections.
- The Blender adapter uses GPL-3.0-or-later. Models and media have separate terms.

## Repo health
- **Data as of 2026-12-28:** Stars: **225** · Forks: **26** · Open issues/PRs: **1** · Last commit: [2026-12-21](https://github.com/dextune/mov2rig/commit/281a6af68d2d57ccc6634e59f1d495ce6e43113b) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/dextune/mov2rig)
- Assessment (2026-12-28): No release yet. Documented failure cases help evaluate fit.

## Best practices
- **Scenario:** Tracking → **How to use:** Inspect identities at the crossing and decisions in `take/qa.json`.
- **Scenario:** Rendering → **How to use:** Compare hand timing in flagged intervals first.

## Alternatives
- **MediaPipe Pose** — for raw landmarks.
- **Blender** — for manual animation cleanup.

## Verdict summary
- ✅ **Use:** You want a quick character preview of a short performance.
- ❌ **Skip:** You require unattended tracking through occlusions.
