# holodisc — Burn iridescent artwork onto optical discs

**Repo:** https://github.com/blosmo/holodisc · **Language:** Swift · **License:** Apache-2.0

## What does it do?
HoloDisc is a Mac app that tries to write patterns visible in light onto a blank optical disc. It turns an image into data tracks and writes them with a USB burner. The result is not a true floating hologram; it is a diffraction pattern that appears at certain light angles.

## Use cases
- Write a logo or simple drawing on a disc.
- Show light diffraction in class.
- Try an optical object for an exhibit.
- Compare burners and disc types.

## Pros
- **Uses ordinary hardware:** a compatible USB Blu-ray burner may be enough.
- **Design before writing:** prepare the image and settings in the app.
- **The disc advice is clear:** 25 GB HTL BD-R is named as the best choice.
- **The code is open to inspection:** the repo uses Apache-2.0.

## Cons
- **You may see no image:** three reports with different burners and discs are open (#2, #3, [#6](https://github.com/blosmo/holodisc/issues/6)).
- **Each trial uses a disc:** an error on write-once BD-R cannot be undone.
- **Disc choice matters:** LTH, BD-RE and dual-layer discs are not advised.
- **Production batches change results:** track radius can vary within one brand, so calibration is needed.
- **DVD-R is softer** and CD is weak; a DVD-R session error is also reported (#4).

## Repo health
- **Data as of 2026-12-30:** Stars: **195** · Forks: **15** · Open issues/PRs: **10** · Last commit: [2026-12-28](https://github.com/blosmo/holodisc/commit/e6e3f777420de3d9be2eb6182a433d52602ae79f) · Latest release: [v2.3.7](https://github.com/blosmo/holodisc/releases/tag/v2.3.7) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/blosmo/holodisc)
- Assessment (2026-12-30): **active** — v2.3.7 is available. The documentation and user reports were reviewed; no disc was written.

## Best practices
- **Scenario:** First disc → **How to use:** Use a compatible burner and 25 GB HTL BD-R from the guide, and write only the test line.
- **Scenario:** Calibration → **How to use:** Record burner, disc batch, speed and radius for every trial.
- **Scenario:** Viewing → **How to use:** Use one small light in a dark room and turn the disc slowly.

## Alternatives
- **LightScribe** — If you want labels with old compatible burners and special discs.
- **Laser engraving** — If you need a permanent, repeatable surface image.
- **Ready-made diffraction film** — If showing the light effect is enough.

## Verdict summary
- ✅ **Use:** If you have a compatible burner and accept spending several discs on trials.
- ❌ **Skip:** If you expect a certain result on the first disc, a true 3D hologram or data storage.
