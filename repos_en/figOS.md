# figOS — An operating system for round touchscreen ESP32-S3 boards

**Repo:** https://github.com/lcoutodemos/figOS · **Language:** C · **License:** Apache-2.0

## What does it do?
figOS is a small operating system for ESP32-S3 devices with round touchscreens. It provides a clock face, launcher, notifications, quick settings and interface parts. Apps can be written in C or installed over USB as WebAssembly. Before buying a board, you can try the whole system in a simulator on macOS or Windows.

There are four main directions. From the watch face, swipe up for apps, right for alerts, left for tiles and down for quick settings. The top button returns to the face from anywhere. Shared movement saves each small app from inventing its own way back.

Apps come in two forms. C apps are built and written with the full system. WebAssembly apps can be installed over USB without replacing firmware. Before a board arrives, the simulator opens the same app in a computer window.

## Use cases
- Make a desktop controller or smart knob.
- Show clock, weather and timers on a round screen.
- Try a thermostat interface.
- Develop a small device app with an agent.
- Make a desk device that sets Pomodoro time with a knob.
- Try a motion sensor in a small tilt game.
- Show a product team the screen flow in video before hardware.

## Pros
- **Start without a board:** the simulator runs the same system with a mouse.
- **Made for round screens:** eight controls are designed around a circle.
- **Eleven example apps:** adapt working code.
- **No cloud needed:** a computer connects over the same network with per-app permission; the license is Apache 2.0.
- **The simulator is more than a window:** scripts save screens as PNG, one sheet, film and GIF, making design changes easy to compare.
- **Controls suit a circle:** two wheels, a thermostat, slice chart and completing ring are not square controls forced to fit.
- **Computer access is separate:** pair once, then choose which app may reach your network.
- **Board facts are visible:** sensors, speakers, microphones and a missing clock battery are named before purchase.
- **Agents have a work order:** `AGENTS.md` goes from building to checking images.

## Cons
- **Only two boards are supported on main;** other M5Stack and LilyGO models are PRs or requests.
- **Not a finished smartwatch:** it lacks Bluetooth, phone notifications and wireless updates.
- **The C interface may change:** the 0.1 developer preview gives no compatibility promise.
- **Board details matter:** the 32 MB Waveshare version is required, with no clock battery or vibration.
- **The Linux simulator is little tested;** main last changed on December 18.
- **A simulator is not a finger:** a tiny mouse target may be hard to press. Edges and gloves need the real device.
- **Time may need a network:** without a clock battery, decide how the app restores time after losing power.
- **Case and wiring remain:** an operating system does not make a knob or battery into a safe product; heat and charging are your work.
- **Text space is small:** unused corners on a 240-pixel circle quickly cut long names.

## Repo health
- **Data as of 2026-12-30:** Stars: **372** · Forks: **39** · Open issues/PRs: **17** · Last commit: [2026-12-18](https://github.com/lcoutodemos/figOS/commit/b82f0420d1c4a9c386278a0101a6349d3eb4d0fb) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/lcoutodemos/figOS)
- Assessment (2026-12-30): **early stage** — opened on December 15, 2026. New board contributions continue but there is no stable release. The documentation and items were reviewed; it was not flashed to a board.

## Best practices
- **Scenario:** Before buying → **How to use:** Use `bin/figos sim` to try your app at 240 and 466 pixels.
- **Scenario:** First app → **How to use:** Make one button from the `bin/figos new app` template and check that long titles are not cut at the edge.
- **Scenario:** Controller → **How to use:** Compare the six-digit pairing code on both screens and grant only needed computer permissions.
- **Scenario:** Buying a board → **How to use:** Check for 32 MB and the right screen model. A similar 16 MB board may not fit the ready build.
- **Scenario:** Simulator day → **How to use:** Run 240 and 466 pixel profiles, then save empty, error and long-text screens. A happy path is not enough.
- **Scenario:** Finger test → **How to use:** Print the main button at real size and try your thumb. Enlarge its touch area instead of changing only color if it is small.
- **Scenario:** Power loss → **How to use:** Turn off the board during a timer. Clearly choose whether work resets, continues or asks the user.
- **Scenario:** Link permission → **How to use:** Allow only media control for a remote. Do not join it to a server that controls files, terminal and the full computer.
- **Scenario:** Sharing WASM → **How to use:** Name app version, size and needed figOS version. If the 0.x interface changes, tell users why an old app will not open.

## Alternatives
- **LVGL** — If you need interfaces across different boards and screen shapes.
- **ESPHome** — If home automation sensors are the main job.
- **ZSWatch** — If you want an open watch project with Bluetooth and phone notifications.
- **Pebble** — If battery life and daily wrist use matter more than a custom desk controller.
- **M5Unified** — If a small direct C++ app for one M5Stack board is enough.

## Verdict summary
- ✅ **Use:** If you want to develop your own small interface on a supported round ESP32-S3 board.
- ❌ **Skip:** If you need a daily smartwatch, phone notifications or an unchanging app interface.
