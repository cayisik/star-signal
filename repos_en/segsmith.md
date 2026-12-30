# segsmith — Local photo segmentation from text prompts

**Repo:** https://github.com/savefimvasil/segsmith · **Language:** Python · **License:** MIT

## What does it do?
segsmith labels objects in a photo folder from words you type. Say "sofa, rug, lamp"; SAM 3 finds their edges and OneFormer checks suitable classes again. It produces PNG, COCO, YOLO and Label Studio files.

Labeling teaches an image model which pixels are a sofa and which are a rug. Drawing every edge by hand takes time. segsmith makes a first drawing and leaves corrections to you. Use `|` for several names in one class; `floor|carpet`, for example, helps count fitted carpet as floor.

Pixels where two models disagree become `ignore`, meaning training should not judge them. In 30 room photos this averaged 11%, with 2 to 34% in single photos. An empty area can show uncertainty rather than a failed program.

The first run downloads about 4 GB: 3.4 GB for SAM 3, 0.4 GB for MoGe-2 area work and 0.2 GB for OneFormer. The M4 room test took 6.8 seconds per photo, or 5.8 with `--half`. One thousand photos still need more than an hour, so begin small.

## Use cases
- Prepare first labels for an image model.
- Separate furniture and room surfaces.
- Send draft labels to Label Studio.
- Sort an old photo archive.
- Estimate floor and wall area from a room photo.
- Save one folder as COCO and YOLO.
- Clean a folder with blurred or broken photos first.

## Pros
- **Photos stay local:** images and labels are not sent to the cloud.
- **Continues after a stop:** run the same command to resume.
- **Poor results come first:** `segsmith review` places low-confidence photos at the front.
- **Uncertain areas are separated:** when models disagree, a pixel becomes `ignore` instead of a firm label.
- **Keyboard review is included:** begin with the least certain result and accept, reject or fix it.
- **Classes can be checked first:** `segsmith classes` shows how words are understood without processing pictures.
- **One bad file does not stop work:** it is skipped, and models load once for the folder.
- **You can test without a card:** a Colab notebook runs a small sample, though photos then leave your computer.

## Cons
- **Model access is required:** SAM 3 needs Meta's form and Hugging Face sign-in, and approval may take time.
- **MIT does not cover the model:** read the separate license for SAM weights.
- **Not every class gets a second check:** OneFormer covers only objects that exist in ADE20K.
- **It needs memory:** the M4 room preset reached 9.4 GB, or 5.9 GB with `--half`.
- **CPU use is slow:** the guide says about 10 hours for 1,000 photos; no CUDA result is given.
- **Testing was small:** the developer used tens of photos on an M4, with no results for thousands, Windows or CUDA.
- **Area is not exact:** square meters from one photo grow wrong with depth errors and cannot include hidden surface.
- **Reflections and thin objects are hard:** leave time to fix glass, chair legs and crowded shelves.

## Repo health
- **Data as of 2026-12-30:** Stars: **134** · Forks: **1** · Open issues/PRs: **1** · Last commit: [2026-12-16](https://github.com/savefimvasil/segsmith/commit/fa482e616f1479f76790be11a86534cb64af97f7) · Latest release: [v0.1.0](https://github.com/savefimvasil/segsmith/releases/tag/v0.1.0) (2026-12-15) · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/savefimvasil/segsmith)
- Assessment (2026-12-30): **quiet** — v0.1.0 is available, last changed on December 16, 2026. No items are open. The documentation was reviewed; no photo was labelled.

## Best practices
- **Scenario:** Pilot → **How to use:** Try synonym classes such as `sofa|couch, rug, lamp` on ten photos.
- **Scenario:** Large folder → **How to use:** Measure memory on a small sample with `--half`, then start the whole folder.
- **Scenario:** Training data → **How to use:** Check the lowest-confidence results and 50 random photos by hand.
- **Scenario:** Access → **How to use:** Run `segsmith check` before preparing the job, so missing model permission is not discovered at the last minute.
- **Scenario:** Class names → **How to use:** "Door" may also choose cabinet doors. Define the limit with written examples on five photos.
- **Scenario:** Training → **How to use:** Do not turn `ignore` into background. Check that your training tool leaves those pixels out of error.
- **Scenario:** Splitting → **How to use:** Keep photos of one room on one side of training and test. Similar images on both sides make a model look too good.
- **Scenario:** Measuring → **How to use:** Compare floor area with a tape in three rooms. Do not use it for a quote if the difference is large.
- **Scenario:** License → **How to use:** Check uses allowed by SAM and note when you accepted them. The MIT code license does not replace this.
- **Scenario:** Broken folder → **How to use:** Try `segsmith clean` on a copy. Check which photos it separates before changing the original archive.
- **Scenario:** Format → **How to use:** Choose the one output your training tool needs. Do not later fix COCO by hand and leave YOLO with old labels.
- **Scenario:** Similar classes → **How to use:** "Lamp" also accepts chandeliers and wall lights. Change matching before a bulk run if you need them separate.

## Alternatives
- **Label Studio** — If several people will create or correct labels by hand.
- **CVAT** — If you need detailed polygons and video labels.
- **Autodistill** — If you want automatic labels with different base models.
- **Roboflow Annotate** — If you want cloud teamwork and dataset versions.
- **labelme** — If drawing a few photos by hand on your computer is enough.

## Verdict summary
- ✅ **Use:** If you want first labels without sending photos away and will check them by hand.
- ❌ **Skip:** If you lack model access or expect definitive training data without human review.
