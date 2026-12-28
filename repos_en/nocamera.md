# nocamera — A MacBook light sensor tool that estimates object colors

**Repo:** https://github.com/os6/nocamera · **Language:** Swift · **License:** MIT

## What does it do?
nocamera lights a surface with the display and measures reflected light with the True Tone sensor. A brief black interval lets it subtract ambient light. It copies the resulting sRGB hex code to the clipboard.

## Use cases
- Build a palette from fabric.
- Compare matte paper with a digital design.
- Sample the shade of a leaf.
- Demonstrate how glare affects readings.

## Pros
- Leaves the camera off.
- Saves a white reference for the device.
- Requests another reading if it detects movement.
- Lists readings in Terminal on exit.

## Cons
- Requires a True Tone MacBook, its internal display and macOS 12+.
- The developer tested one M5 Max model.
- Glossy packaging can appear washed out.
- Updates could break the undocumented sensor interface.

## Repo health
- **Data as of 2026-12-28:** Stars: **609** · Forks: **35** · Open issues/PRs: **16** · Last commit: [2026-12-15](https://github.com/os6/nocamera/commit/8ba735699183468fe8ce8e969a29dd7aa392cb52) · Latest release: [v1.0](https://github.com/os6/nocamera/releases/tag/v1.0) (2026-12-15) · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/os6/nocamera)
- Assessment (2026-12-28): recent v1.0 release. Validation on other models is limited.

## Best practices
- **Scenario:** Calibration → **How to use:** Press w and use plain white paper.
- **Scenario:** Fabric → **How to use:** Set brightness to at least halfway and hold fabric flush against the glass.
- **Scenario:** Comparison → **How to use:** Take three readings at the same brightness and compare codes.

## Alternatives
- **Digital Color Meter** — for pixels on screen.
- **Spectrophotometer** — for verifying print colors.

## Verdict summary
- ✅ **Use:** If you need a quick color estimate from a matte object.
- ❌ **Skip:** If print approval requires precise, repeatable readings.
