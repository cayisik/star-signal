# MacOS-on-Raspberry-Pi — a macOS user-space experiment on Raspberry Pi 5

**Repo:** https://github.com/yrlmz14/MacOS-on-Raspberry-Pi · **Language:** C · **License:** GPL-3.0-or-later (README)

## What does it do?
This project tries to run macOS 27 user programs as Linux processes on a Raspberry Pi 5. Finder, Terminal and System Settings can open; the Pi executes ARM instructions while a compatibility layer handles macOS system calls. It can display over HDMI or a browser. The project clearly describes itself as a proof of concept.

The basic idea is not to translate ARM instructions. Raspberry Pi also uses ARM, so a Mac program's instructions run directly. The difficulty is operating system requests: when a program asks to open a file or draw a window, there is no macOS kernel. `ikernel` catches requests and tries to send them to Linux.

Display is another challenge. Pi graphics lack some Vulkan features macOS expects. Main desktop parts are therefore drawn by the CPU, while some apps use the GPU. Hundreds of frames in a small 3D test do not mean the full desktop has that speed.

## Use cases
- Research macOS and Linux system calls.
- Study Metal and Vulkan limits on a Pi 5.
- Learn how a compatibility layer is built.
- Prepare a technical demonstration.
- Teach how Mach system calls map to Linux.
- Study a small remote desktop viewed in a browser.
- Compare one Metal test on CPU and GPU paths.

## Pros
- **Honest about its state:** it says which parts use the processor and which use the GPU.
- **Two display routes:** HDMI and remote desktop in a browser.
- **An open log:** problems remain in the engineering notes.
- **Apple files are not in the repo;** required software is downloaded separately.
- **A long log is shared:** it includes attempts and barriers, not only the last working command, which may save time in similar projects.
- **The viewer is small and separate:** the HDMI program is about 71 KB, and the browser panel is apart from the system-call layer.
- **Speed includes conditions:** it says 20-28 FPS used a 2.8 GHz processor and names parts that do not use the GPU.
- **Automatic starting has examples:** systemd files begin the experiment in the same order each time.

## Cons
- **Not a daily computer:** the main desktop runs at about 20-28 FPS and some parts draw on the processor.
- **Hard setup:** it needs an x86-64 Linux/WSL machine, cross-compiling, 16 KB pages and 32 GB+ storage.
- **A 4 GB Pi struggles:** swap is requested and 8 GB recommended.
- **License risk:** assess the terms for Apple software on non-Apple hardware separately.
- **iCloud support is unclear:** an open question has no answer, and there is no safety assurance for using an Apple account.
- **Do not miss the overclock effect:** normal Pi speed and cooling may give fewer frames. Heat can slow the processor further.
- **Endurance was not measured:** opening an app does not prove long, loss-free use. Swap may wear an SD card.
- **The chain is fragile:** compatibility layer, fonts, graphics and one macOS version must fit; it will not follow Apple updates by itself.
- **Hardware support is limited:** do not assume Wi-Fi, sound, sleep, camera and Apple services work as on a Mac.

## Repo health
- **Data as of 2026-12-30:** Stars: **378** · Forks: **43** · Open issues/PRs: **1** · Last commit: [2026-12-16](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi/commit/3ca124e9c4be802692a1f314edb1091ef157a396) · Latest release: none · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)
- Assessment (2026-12-30): **quiet experiment** — opened on December 13, 2026, last changed December 16. GPL-3.0-or-later is stated in the README without a separate license file. The documentation was reviewed; it was not installed on a Pi.

## Best practices
- **Scenario:** Research → **How to use:** Use a separate disk and do not add your personal Apple account or files.
- **Scenario:** Performance → **How to use:** Record Pi model, temperature, processor speed and display mode with each measurement.
- **Scenario:** Debugging → **How to use:** Run only system calls and Terminal first; add the Dock and GPU later.
- **Scenario:** Choosing hardware → **How to use:** Use an 8 GB Pi 5, active cooling and NVMe. Do not erase an SD card with important data.
- **Scenario:** Before setup → **How to use:** Read scripts, patches and how Apple files are obtained. Check local license and workplace rules too.
- **Scenario:** Starting in stages → **How to use:** Confirm page size and kernel, then open Terminal. Record system-call faults before adding Finder or GPU.
- **Scenario:** Remote panel → **How to use:** Do not expose port 8081. Use a local network or SSH tunnel because typed passwords may pass through the page.
- **Scenario:** Frame measurement → **How to use:** Measure idle, scrolling and a small 3D app separately. Do not call one 487 FPS result desktop speed.
- **Scenario:** Going back → **How to use:** Make a full disk image first. Record swap and systemd changes, then prepare the board with a clean system afterward.

## Alternatives
- **Raspberry Pi OS** — If you will use the Pi as a daily desktop.
- **iDroid** — If you will study only the basic compatibility layer.
- **Mac mini** — If you need supported macOS and Apple services.
- **Asahi Linux** — If you want supported Linux on Mac hardware, the opposite direction.
- **Darling** — If you want to research macOS programs on Linux without tying it to a Pi.

## Verdict summary
- ✅ **Use:** If you research operating system compatibility and can set aside a Pi 5 that may break.
- ❌ **Skip:** If you want a cheap Mac, iCloud, a smooth desktop or a supported daily system.
