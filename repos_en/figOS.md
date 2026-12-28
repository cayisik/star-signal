# figOS — An operating system for round touchscreen ESP32-S3 boards

**Repo:** https://github.com/lcoutodemos/figOS · **Language:** C · **License:** Apache-2.0

## What does it do?

It combines a clock face, app launcher and notifications. A desktop simulator lets you try app flows before buying a board.

## Use cases

- Design a desk controller
- Prototype a circular thermostat
- Test swipe gestures
- Learn C app development from examples

## Pros

- Eight controls fit circular displays.
- Eleven example apps are included.
- The simulator runs the whole system.
- Link provides per-app access controls.

## Cons

- Documented hardware support covers two boards.
- The C SDK is experimental.
- Apps compile into firmware.
- The web flasher is untested on hardware.

## Repo health

- **Data as of 2026-12-28:** Stars: **221** · Forks: **26** · Open issues/PRs: **15** · Last commit: [2026-12-18](https://github.com/lcoutodemos/figOS/commit/b82f0420d1c4a9c386278a0101a6349d3eb4d0fb) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/lcoutodemos/figOS)
- Assessment (2026-12-28): active.

## Best practices

- **Scenario:** Menus → **How to use:** Check long labels for clipping at the circular edge in the simulator.
- **Scenario:** Controller → **How to use:** Match both pairing codes and grant access only to Controller.
- **Scenario:** Board choice → **How to use:** Choose CrowPanel for the lamp example.

## Alternatives

- **LVGL** — For custom interfaces across display shapes.
- **ESPHome** — For integrating sensors into home automation.

## Verdict summary

- ✅ **Use:** If you build C apps for the supported round boards.
- ❌ **Skip:** If you need separately installable app packages.
