# segsmith — Local photo segmentation from text prompts

**Repo:** https://github.com/savefimvasil/segsmith · **Language:** Python · **License:** MIT

## What does it do?
segsmith labels objects in a photo folder from words you type. Say "sofa, rug, lamp"; SAM 3 finds their edges and OneFormer checks suitable classes again. It produces PNG, COCO, YOLO and Label Studio files.

## Use cases
- Prepare first labels for an image model.
- Separate furniture and room surfaces.
- Send draft labels to Label Studio.
- Sort an old photo archive.

## Pros
- **Photos stay local:** images and labels are not sent to the cloud.
- **Continues after a stop:** run the same command to resume.
- **Poor results come first:** `segsmith review` places low-confidence photos at the front.
- **Uncertain areas are separated:** when models disagree, a pixel becomes `ignore` instead of a firm label.

## Cons
- **Model access is required:** SAM 3 needs Meta's form and Hugging Face sign-in, and approval may take time.
- **MIT does not cover the model:** read the separate license for SAM weights.
- **Not every class gets a second check:** OneFormer covers only objects that exist in ADE20K.
- **It needs memory:** the M4 room preset reached 9.4 GB, or 5.9 GB with `--half`.
- **CPU use is slow:** the guide says about 10 hours for 1,000 photos; no CUDA result is given.

## Repo health
- **Data as of 2026-12-30:** Stars: **134** · Forks: **1** · Open issues/PRs: **1** · Last commit: [2026-12-16](https://github.com/savefimvasil/segsmith/commit/fa482e616f1479f76790be11a86534cb64af97f7) · Latest release: [v0.1.0](https://github.com/savefimvasil/segsmith/releases/tag/v0.1.0) (2026-12-15) · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/savefimvasil/segsmith)
- Assessment (2026-12-30): **quiet** — v0.1.0 is available, last changed on December 16, 2026. No items are open. The documentation was reviewed; no photo was labelled.

## Best practices
- **Scenario:** Pilot → **How to use:** Try synonym classes such as `sofa|couch, rug, lamp` on ten photos.
- **Scenario:** Large folder → **How to use:** Measure memory on a small sample with `--half`, then start the whole folder.
- **Scenario:** Training data → **How to use:** Check the lowest-confidence results and 50 random photos by hand.

## Alternatives
- **Label Studio** — If several people will create or correct labels by hand.
- **CVAT** — If you need detailed polygons and video labels.
- **Autodistill** — If you want automatic labels with different base models.

## Verdict summary
- ✅ **Use:** If you want first labels without sending photos away and will check them by hand.
- ❌ **Skip:** If you lack model access or expect definitive training data without human review.
