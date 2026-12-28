# segsmith — Local photo segmentation from text prompts

**Repo:** https://github.com/savefimvasil/segsmith · **Language:** Python · **License:** MIT

## What does it do?
SAM 3 locates named objects and OneFormer provides a second check. Each photo gets a mask and a visual overlay.

## Use cases
- Separate furniture in room photos.
- Prepare COCO training data.
- Prelabel images for Label Studio.

## Pros
- Photos are processed locally.
- Interrupted runs can resume.
- PNG and YOLO exports are also available.

## Cons
- SAM 3 requires approved access.
- Initial model downloads total about 4 GB.
- Both models can miss the same object.

## Repo health
- **Data as of 2026-12-28:** Stars: **134** · Forks: **1** · Open issues/PRs: **0** · Last commit: [2026-12-16](https://github.com/savefimvasil/segsmith/commit/fa482e616f1479f76790be11a86534cb64af97f7) · Latest release: [v0.1.0](https://github.com/savefimvasil/segsmith/releases/tag/v0.1.0) (2026-12-15) · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/savefimvasil/segsmith)
- Assessment (2026-12-28): An initial release is available. Main includes unreleased changes.

## Best practices
- **Scenario:** Pilot → **How to use:** Try sofa and rug on ten photos.
- **Scenario:** Review → **How to use:** Inspect overlapping boundaries in the overlay.
- **Scenario:** Export → **How to use:** Reopen the COCO file and count classes before training.

## Alternatives
- **CVAT** — manual mask correction.
- **Label Studio** — collaborative label review.

## Verdict summary
- ✅ **Use:** If you want a local first pass.
- ❌ **Skip:** If you lack model access or need verified labels immediately.
