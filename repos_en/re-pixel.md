# re-pixel — Local image upscaling and restoration on the desktop

**Repo:** https://github.com/juansebsol/re-pixel · **Language:** Rust · **License:** MIT / Apache-2.0

## What does it do?
RePixel is a free app that enlarges and restores photos on your own computer. It offers separate models for blurry photos, web images, art and text, along with face restoration, dust and scratch removal and colorizing. You can queue many images and save them as PNG or JPEG. It never overwrites the original file.

Its eleven models do more than enlarge. Eight handle detail in photos, web images, art or text; three work on faces, compression and old-photo damage. General is only 10 MB, Photo is 140 MB and full Fine detail is 8.1 GB. Trying the small model first and moving only if needed saves time and disk space.

Fine detail does not restore a real face; it creates new hair, lace and skin that look plausible. An archive should therefore label "restored" and "guessed" work separately.

## Use cases
- Restore old family photos.
- Enlarge low-resolution product images.
- Sharpen scanned text and screenshots.
- Bring a drawing up to print size.
- Process a folder with the same settings.
- Clean scan dust and save it beside an original in a digital archive.
- Bring a small product image to an exact pixel width.
- Enlarge letters in an old document scan while leaving paper texture alone.

## Pros
- **Local, with no account:** photos are not sent to the cloud.
- **A model for the job:** there are separate choices for photos, art, text, compression and faces.
- **Comparison view:** inspect the original and result side by side.
- **Large image support:** it works in tiles and stops when you ask.
- **A command line and presets** make batches easier.
- **You can request an exact size:** choose width or height for print or web instead of only a general factor such as four times.
- **Photo details can stay:** exporting offers to keep dates and EXIF, which matters for an old-photo archive.
- **Common settings can be saved:** use the same model and sharpness in both the window and `repixel-cli`.
- **Preparation is included:** cropping, straightening and rotating live in one app, reducing trips to another editor.
- **Fine detail has two sizes:** a 4.2 GB lighter option is described for computers with 8 GB RAM. The app warns before downloading a version that does not fit.

## Cons
- **Generated detail is not real:** Fine detail invents hair, skin and texture, and face restoration can change a person's features.
- **Risk of freezing on Windows:** a graphics timeout and frozen desktop were reported during Fine detail ([#71](https://github.com/juansebsol/re-pixel/issues/71)).
- **It needs space:** full Fine detail downloads 8.1 GB and needs 13 GB free during installation.
- **Mixed weight licenses:** GFPGAN was trained on non-commercial data and its weights have no clearly stated license.
- **The app is unsigned:** Mac and Windows warn at first launch. There is no Intel Mac package.
- **No Turkish interface;** English and Simplified Chinese are available.
- **Color is not historical evidence:** clothes, buildings and eyes receive guesses. Do not write that real colors are known in a family story.
- **Blur has different causes:** while repairing motion or focus faults, a model can turn noise into new lines; enlargement is not always recovery.
- **Models download separately:** the app is small, but enabling everything fills disk quickly and you must track what remains.
- **Linux and graphics selection are still developing:** choosing a card on a two-GPU computer remains open (#50), so slow work may be using the wrong one.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,956** · Forks: **139** · Open issues/PRs: **13** · Last commit: [2026-12-30](https://github.com/juansebsol/re-pixel/commit/a74471d2946544307581be76dcbcfbf868cdc96c) · Latest release: [v0.7.0](https://github.com/juansebsol/re-pixel/releases/tag/v0.7.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/juansebsol/re-pixel)
- Assessment (2026-12-30): **active** — opened on November 24, 2026, with 0.7.0 released. There are open contributions on graphics card support. The documentation and reports were reviewed; no image was processed.

## Best practices
- **Scenario:** Family archive → **How to use:** Try Photo or General first, use the face model only when needed and compare the eyes with the original.
- **Scenario:** Printing → **How to use:** Test one picture at print size, then process the whole folder.
- **Scenario:** Commercial work → **How to use:** Record the license of every model you use; do not use GFPGAN if unsure.
- **Scenario:** Heavy model → **How to use:** Save your work and start with one image. If Windows freezes, use Photo instead of Fine detail.
- **Scenario:** Right model → **How to use:** Make a short crop with General, Photo and Fine detail. Compare eyes, text and clothing edges before processing the full image.
- **Scenario:** Folder work → **How to use:** Check filename, date and EXIF with ten samples. Choose a separate output folder even though originals are not overwritten.
- **Scenario:** Family sharing → **How to use:** Give the original scan, repaired copy and list of models together. If a face changed, do not leave only the new picture without explanation.
- **Scenario:** Print check → **How to use:** Do not only zoom on screen. Print a small piece at final size, view it normally and judge whether invented skin texture is noticeable.
- **Scenario:** Stopping test → **How to use:** Stop a long job halfway and restart. Check the output folder so an incomplete file is not mistaken for a finished one.

## Alternatives
- **Upscayl** — If simple enlargement with few choices is enough.
- **GIMP** — If you will repair damage by hand under full control.
- **Topaz Photo AI** — If you prefer a paid, supported desktop product.
- **Real-ESRGAN** — If you want one model at the command line without an app.
- **darktable** — If raw photo color and light matter more than enlargement.

## Verdict summary
- ✅ **Use:** If you want to enlarge photos without the cloud and try different restoration models.
- ❌ **Skip:** If historical or legal accuracy matters, disk space is short, or you do not want to deal with model licenses.
