# nocamera — A MacBook light sensor tool that estimates object colors

**Repo:** https://github.com/os6/nocamera · **Language:** Swift · **License:** MIT

## What does it do?
nocamera is a small experiment that tries to measure the color of an object held to a MacBook screen without opening the camera. The screen lights the object in white and the True Tone sensor reads the reflection. A brief black interval measures room light and subtracts it. The color is copied to the clipboard. The idea is creative, but many MacBooks are reported to give no result at all.

## Use cases
- Take an approximate color from fabric, paper or a leaf.
- Show how a light sensor works.
- Teach why color calibration is needed.
- Adapt sensor settings to your own MacBook model.

## Pros
- **The camera stays off;** the light sensor does the measurement.
- **It leaves no installation:** the run script uses a temporary folder.
- **A signed release:** the ready program is notarized by Apple.
- **Short, MIT-licensed source;** a good example for sensor experiments.

## Cons
- **It fails on many Macs:** "Nothing came back" is reported on models including M1, M2 Pro and M4 Pro ([#3](https://github.com/os6/nocamera/issues/3), [#9](https://github.com/os6/nocamera/issues/9)).
- **Calibrated on one model:** the developer tested only an M5 Max MacBook Pro.
- **A fix is waiting:** PR #10 aims to support most Macs but is not merged.
- **Not a precise measurement:** shiny, transparent or black objects can mislead it, and it does not suit print approval.
- **It uses an undocumented Apple interface;** a macOS update could break it.

## Repo health
- **Data as of 2026-12-30:** Stars: **617** · Forks: **35** · Open issues/PRs: **16** · Last commit: [2026-12-15](https://github.com/os6/nocamera/commit/8ba735699183468fe8ce8e969a29dd7aa392cb52) · Latest release: [v1.0](https://github.com/os6/nocamera/releases/tag/v1.0) (2026-12-15) · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/os6/nocamera)
- Assessment (2026-12-30): **quiet** — opened on December 15, 2026 and last changed the same day. Most open bugs concern basic measurement not working. The code notes and items were reviewed; no color was measured.

## Best practices
- **Scenario:** Before trying → **How to use:** Look for your Mac model in open items; if you see "Nothing came back", do not assume it is your mistake.
- **Scenario:** A compatible device → **How to use:** Set brightness to at least half, use `w` with plain white paper and press a matte object to the glass.
- **Scenario:** Checking → **How to use:** Measure the same object three times and compare with a known color card.

## Alternatives
- **A phone camera and color card** — If a more common route to an approximate color is enough.
- **Digital Color Meter** — If you want the color of a pixel on screen.
- **A spectrophotometer** — If paint or print needs reliable measurement.

## Verdict summary
- ✅ **Use:** If the sensor idea interests you and you are ready to adapt the code to your MacBook.
- ❌ **Skip:** If you expect reliable results on first run or will use them for design, paint or print decisions.
