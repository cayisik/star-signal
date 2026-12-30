# re-pixel — Local image upscaling and restoration on the desktop

**Repo:** https://github.com/juansebsol/re-pixel · **Language:** Rust · **License:** MIT / Apache-2.0

## What does it do?
RePixel is a free app that enlarges and restores photos on your own computer. It offers separate models for blurry photos, web images, art and text, along with face restoration, dust and scratch removal and colorizing. You can queue many images and save them as PNG or JPEG. It never overwrites the original file.

## Use cases
- Restore old family photos.
- Enlarge low-resolution product images.
- Sharpen scanned text and screenshots.
- Bring a drawing up to print size.
- Process a folder with the same settings.

## Pros
- **Local, with no account:** photos are not sent to the cloud.
- **A model for the job:** there are separate choices for photos, art, text, compression and faces.
- **Comparison view:** inspect the original and result side by side.
- **Large image support:** it works in tiles and stops when you ask.
- **A command line and presets** make batches easier.

## Cons
- **Generated detail is not real:** Fine detail invents hair, skin and texture, and face restoration can change a person's features.
- **Risk of freezing on Windows:** a graphics timeout and frozen desktop were reported during Fine detail ([#71](https://github.com/juansebsol/re-pixel/issues/71)).
- **It needs space:** full Fine detail downloads 8.1 GB and needs 13 GB free during installation.
- **Mixed weight licenses:** GFPGAN was trained on non-commercial data and its weights have no clearly stated license.
- **The app is unsigned:** Mac and Windows warn at first launch. There is no Intel Mac package.
- **No Turkish interface;** English and Simplified Chinese are available.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,956** · Forks: **139** · Open issues/PRs: **13** · Last commit: [2026-12-30](https://github.com/juansebsol/re-pixel/commit/a74471d2946544307581be76dcbcfbf868cdc96c) · Latest release: [v0.7.0](https://github.com/juansebsol/re-pixel/releases/tag/v0.7.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/juansebsol/re-pixel)
- Assessment (2026-12-30): **active** — opened on November 24, 2026, with 0.7.0 released. There are open contributions on graphics card support. The documentation and reports were reviewed; no image was processed.

## Best practices
- **Scenario:** Family archive → **How to use:** Try Photo or General first, use the face model only when needed and compare the eyes with the original.
- **Scenario:** Printing → **How to use:** Test one picture at print size, then process the whole folder.
- **Scenario:** Commercial work → **How to use:** Record the license of every model you use; do not use GFPGAN if unsure.
- **Scenario:** Heavy model → **How to use:** Save your work and start with one image. If Windows freezes, use Photo instead of Fine detail.

## Alternatives
- **Upscayl** — If simple enlargement with few choices is enough.
- **GIMP** — If you will repair damage by hand under full control.
- **Topaz Photo AI** — If you prefer a paid, supported desktop product.

## Verdict summary
- ✅ **Use:** If you want to enlarge photos without the cloud and try different restoration models.
- ❌ **Skip:** If historical or legal accuracy matters, disk space is short, or you do not want to deal with model licenses.
