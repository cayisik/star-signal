# MacOS-on-Raspberry-Pi — a macOS user-space experiment on Raspberry Pi 5

**Repo:** https://github.com/yrlmz14/MacOS-on-Raspberry-Pi · **Language:** C · **License:** GPL-3.0-or-later (README)

## What does it do?
The project demonstrates macOS apps running as Linux processes on a Pi 5. The CPU executes ARM code while iDroid handles the system calls applications expect.

## Use cases
- Study OS compatibility layers.
- Investigate CPU load from desktop rendering.

## Pros
- Display options include HDMI and a browser viewer.
- The documentation distinguishes app rendering from desktop composition.

## Cons
- WindowServer still uses the CPU in hybrid mode.
- Experimental GPU rendering can break blur effects and Dock visuals.

## Repo health
- **Data as of 2026-12-28:** Stars: **373** · Forks: **43** · Open issues/PRs: **1** · Last commit: [2026-12-16](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi/commit/3ca124e9c4be802692a1f314edb1091ef157a396) · Latest release: none · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)
- Assessment (2026-12-28): No release yet. Performance figures come from the author's experiments.

## Best practices
- **Scenario:** Architecture → **How to use:** Compare the documented rendering paths for Finder and Terminal.
- **Scenario:** Measurement → **How to use:** Record CPU frequency and display mode alongside frame rates.

## Alternatives
- **Raspberry Pi OS** — for everyday desktop use.
- **iDroid** — for studying the underlying compatibility layer.

## Verdict summary
- ✅ **Use:** You study system calls and graphics compatibility on ARM.
- ❌ **Skip:** You need a stable, fully accelerated macOS desktop.
