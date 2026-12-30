# supergif — Rust GIF encoder that weighs compression cost when choosing colors

**Repo:** https://github.com/jordanful/supergif · **Language:** Rust, Python · **License:** MIT

## What does it do?
Supergif is a command line tool that tries to make smaller GIFs from video. It chooses colors by storage cost as well as appearance and reuses unchanged regions from the last frame. Change the size and detail balance with `--rate`. Output is a normal GIF that opens in common apps.

GIF uses up to 256 colors at a time and stores pixels as repeating patterns. Many tools choose nearest colors first and compress afterward. Supergif also asks how much each choice will add to the file. Picking the cheaper of two close colors may save space without greatly harming quality.

This does not change GIF itself. People receive a normal file without a special player, while encoding uses more careful work and temporary disk. MP4 or WebP may still be much smaller when a site accepts them.

## Use cases
- Put a small screen recording in a README.
- Reduce size when email requires GIF.
- Compare three quality versions of a clip.
- Study GIF compression.
- Add a short looping screen recording to a bug report.
- Rebuild old document GIFs from their source.
- Compare color palettes chosen per scene.

## Pros
- **Clear published savings:** files averaged 26-32% smaller than rivals across 11 clips.
- **One main setting:** a low `rate` favors detail and a high one favors size.
- **Raw results and reproduction are open;** the report gives more than a headline.
- **Homebrew installation** and the MIT license.
- **Comparisons share one clip:** the sunset example gives file, time, size and settings rather than two unlike pictures.
- **Scenes have separate palettes:** new colors after a cut need not fit one palette for the full video.
- **The encoder stands alone:** Rust performs compression while FFmpeg only reads video in the front end.
- **Experiments are shared:** technical guide, raw values, clip list and review notes stay in one repo, including failed trials.

## Cons
- **Savings vary by video:** colorful footage and screen recordings behave differently.
- **Small text can break:** a general quality score may miss thin letters.
- **It needs temporary space:** about 1.5 GB per minute at 854 × 480 and 20 FPS.
- **A Windows package is not listed;** manual use needs Python 3.11+ and ffmpeg.
- **Variable frame rate support is in a PR;** check timing on phone footage.
- **30 fps may not fit exactly:** GIF timing uses hundredths of a second. Twenty or 25 fps is easier to predict.
- **Transparent video is not covered:** the encoder expects opaque RGB, so choose a background for a transparent logo.
- **Five-second results do not describe long work:** palette and disk needs may change in a several-minute screen lesson.
- **Manual setup needs several programs:** keep Python, FFmpeg and both executables where commands can find them.

## Repo health
- **Data as of 2026-12-30:** Stars: **244** · Forks: **7** · Open issues/PRs: **2** · Last commit: [2026-12-25](https://github.com/jordanful/supergif/commit/0ef2ad85e8d61cf0df1fc37758349c32ef53e5e6) · Latest release: [v0.1.2](https://github.com/jordanful/supergif/releases/tag/v0.1.2) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/jordanful/supergif)
- Assessment (2026-12-30): **active, early release** — opened on December 18, 2026, with 0.1.2 released and last changed December 25. The documentation was reviewed; we did not make our own GIF test.

## Best practices
- **Scenario:** Screen recording → **How to use:** Stay under 5 seconds and start at 640 pixels with `--rate 0.5`, then read small text.
- **Scenario:** File limit → **How to use:** Compare `rate` 1 and 2.5 at the same width.
- **Scenario:** Phone video → **How to use:** Convert to fixed-FPS MP4 first, then compare GIF duration with the original.
- **Scenario:** Choosing format → **How to use:** Check whether the site accepts MP4 or animated WebP. Use GIF only when it is truly required.
- **Scenario:** Preparing a clip → **How to use:** Cut still parts at both ends. A 640-pixel width and 20 fps often save more before changing `rate`.
- **Scenario:** Text trial → **How to use:** Read the smallest menu on a phone. Lower `rate` or record a larger window if letters break.
- **Scenario:** Loop → **How to use:** Compare first and last frames. Recording again is better than compression settings if a cursor jumps.
- **Scenario:** Disk → **How to use:** Leave several gigabytes before a one-minute clip. Check for temporary files if work stops.
- **Scenario:** Delivery → **How to use:** View on light and dark pages. Offer a still image because constant motion can distract even when the file is small.

## Alternatives
- **gifski** — If you want a more established, quality-focused tool.
- **WebP / AVIF** — If the target site accepts modern animated formats.
- **MP4** — If you need sound, a small file or longer video.
- **gifsicle** — If you want to cut, shrink and quickly improve an existing GIF.
- **LICEcap** — If recording a short screen area directly as GIF is enough.

## Verdict summary
- ✅ **Use:** If GIF is required and you want to reduce a short clip through real comparisons.
- ❌ **Skip:** If video formats are allowed, recordings are long, or you need a ready Windows install.
