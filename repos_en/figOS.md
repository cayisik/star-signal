# figOS — An operating system for round touchscreen ESP32-S3 boards

**Repo:** https://github.com/lcoutodemos/figOS · **Language:** C · **License:** Apache-2.0

## What does it do?
figOS is a small operating system for ESP32-S3 devices with round touchscreens. It provides a clock face, launcher, notifications, quick settings and interface parts. Apps can be written in C or installed over USB as WebAssembly. Before buying a board, you can try the whole system in a simulator on macOS or Windows.

## Use cases
- Make a desktop controller or smart knob.
- Show clock, weather and timers on a round screen.
- Try a thermostat interface.
- Develop a small device app with an agent.

## Pros
- **Start without a board:** the simulator runs the same system with a mouse.
- **Made for round screens:** eight controls are designed around a circle.
- **Eleven example apps:** adapt working code.
- **No cloud needed:** a computer connects over the same network with per-app permission; the license is Apache 2.0.

## Cons
- **Only two boards are supported on main;** other M5Stack and LilyGO models are PRs or requests.
- **Not a finished smartwatch:** it lacks Bluetooth, phone notifications and wireless updates.
- **The C interface may change:** the 0.1 developer preview gives no compatibility promise.
- **Board details matter:** the 32 MB Waveshare version is required, with no clock battery or vibration.
- **The Linux simulator is little tested;** main last changed on December 18.

## Repo health
- **Data as of 2026-12-30:** Stars: **372** · Forks: **39** · Open issues/PRs: **17** · Last commit: [2026-12-18](https://github.com/lcoutodemos/figOS/commit/b82f0420d1c4a9c386278a0101a6349d3eb4d0fb) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/lcoutodemos/figOS)
- Assessment (2026-12-30): **early stage** — opened on December 15, 2026. New board contributions continue but there is no stable release. The documentation and items were reviewed; it was not flashed to a board.

## Best practices
- **Scenario:** Before buying → **How to use:** Use `bin/figos sim` to try your app at 240 and 466 pixels.
- **Scenario:** First app → **How to use:** Make one button from the `bin/figos new app` template and check that long titles are not cut at the edge.
- **Scenario:** Controller → **How to use:** Compare the six-digit pairing code on both screens and grant only needed computer permissions.

## Alternatives
- **LVGL** — If you need interfaces across different boards and screen shapes.
- **ESPHome** — If home automation sensors are the main job.
- **ZSWatch** — If you want an open watch project with Bluetooth and phone notifications.

## Verdict summary
- ✅ **Use:** If you want to develop your own small interface on a supported round ESP32-S3 board.
- ❌ **Skip:** If you need a daily smartwatch, phone notifications or an unchanging app interface.
