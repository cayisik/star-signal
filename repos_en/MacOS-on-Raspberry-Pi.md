# MacOS-on-Raspberry-Pi — a macOS user-space experiment on Raspberry Pi 5

**Repo:** https://github.com/yrlmz14/MacOS-on-Raspberry-Pi · **Language:** C · **License:** GPL-3.0-or-later (README)

## What does it do?
This project tries to run macOS 27 user programs as Linux processes on a Raspberry Pi 5. Finder, Terminal and System Settings can open; the Pi executes ARM instructions while a compatibility layer handles macOS system calls. It can display over HDMI or a browser. The project clearly describes itself as a proof of concept.

## Use cases
- Research macOS and Linux system calls.
- Study Metal and Vulkan limits on a Pi 5.
- Learn how a compatibility layer is built.
- Prepare a technical demonstration.

## Pros
- **Honest about its state:** it says which parts use the processor and which use the GPU.
- **Two display routes:** HDMI and remote desktop in a browser.
- **An open log:** problems remain in the engineering notes.
- **Apple files are not in the repo;** required software is downloaded separately.

## Cons
- **Not a daily computer:** the main desktop runs at about 20-28 FPS and some parts draw on the processor.
- **Hard setup:** it needs an x86-64 Linux/WSL machine, cross-compiling, 16 KB pages and 32 GB+ storage.
- **A 4 GB Pi struggles:** swap is requested and 8 GB recommended.
- **License risk:** assess the terms for Apple software on non-Apple hardware separately.
- **iCloud support is unclear:** an open question has no answer, and there is no safety assurance for using an Apple account.

## Repo health
- **Data as of 2026-12-30:** Stars: **378** · Forks: **43** · Open issues/PRs: **1** · Last commit: [2026-12-16](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi/commit/3ca124e9c4be802692a1f314edb1091ef157a396) · Latest release: none · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)
- Assessment (2026-12-30): **quiet experiment** — opened on December 13, 2026, last changed December 16. GPL-3.0-or-later is stated in the README without a separate license file. The documentation was reviewed; it was not installed on a Pi.

## Best practices
- **Scenario:** Research → **How to use:** Use a separate disk and do not add your personal Apple account or files.
- **Scenario:** Performance → **How to use:** Record Pi model, temperature, processor speed and display mode with each measurement.
- **Scenario:** Debugging → **How to use:** Run only system calls and Terminal first; add the Dock and GPU later.

## Alternatives
- **Raspberry Pi OS** — If you will use the Pi as a daily desktop.
- **iDroid** — If you will study only the basic compatibility layer.
- **Mac mini** — If you need supported macOS and Apple services.

## Verdict summary
- ✅ **Use:** If you research operating system compatibility and can set aside a Pi 5 that may break.
- ❌ **Skip:** If you want a cheap Mac, iCloud, a smooth desktop or a supported daily system.
