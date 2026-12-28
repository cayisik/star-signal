# pectin — experimental project that runs macOS directly on Raspberry Pi 5, Compute Module 5 and Pi 500+ with hardware-accelerated Metal, no virtual machine

**Repo:** https://github.com/Cosmo/pectin · **Language:** C · **License:** MIT

## What does it do?
Pectin runs macOS directly on a Raspberry Pi 5, Compute Module 5 (CM5) or Raspberry Pi 500+ with no virtual machine: macOS boots from its own drive, so going back is as easy as unplugging it. The documented results cover macOS 27.2.1 (26B131) — hardware-accelerated Metal graphics up to 120 fps, dual displays, Wi-Fi and Bluetooth, USB, GPIO and NVMe are shown working. Setup is a single `./pectin-prepare` command on an Apple silicon Mac that prepares a spare drive.

## Use cases
- A cheap, palm-sized Mac desktop: real macOS on a Pi 5 (8 GB) or Pi 500+ (16 GB) for everyday writing, browsing and light work
- Dual-display setups: 4K at 60 Hz plus 1440p at 144 Hz, or ultrawide at 120 Hz, with resolution and scaling in System Settings and hot-plugging
- Development and test bench: building and running ARM macOS apps and trying the Swift/Xcode chain without Apple hardware
- Hardware playthings for tinkerers: the 40-pin GPIO header, UART/I²C/SPI, hardware HEVC decoding, the Pi camera module, and fan-curve and Stats monitoring
- Reversible experiments: each system lives on its own drive, so abandoning Pectin means unplugging that drive and returning to a normal Pi install — your main disk is untouched
- Choosing between siblings: pick Pectin for picked-for-you defaults, Malum for tuning it your way; both aim at the same real desktop from separate drives

## Pros
- Real macOS, no virtualization: the system boots from its own drive, with hardware Metal on VideoCore VII up to 120 fps and a hardware cursor on both displays
- Most ports work: Apple's own USB driver, dual HDMI, Gigabit Ethernet, WPA2/WPA3 Wi-Fi, Bluetooth, PCIe NVMe (over 500 MB/s), microSD, and an eMMC trial on CM5
- Easy to undo: `pectin-prepare` downloads from Apple, checks the image and writes the drive; one system per drive means you can experiment without fear of bricking the Pi
- Transparent three-person, two-project setup: Cosmo (Pectin), Cam396 (Project Malum) and Jeff Geerling work together, share code and test results, and the README says plainly which one to pick
- Honest status tables: every feature is labeled works / partial / ongoing, and the known limits (partial Metal, missing Safari icons, stutter moving large windows) are not hidden
- MIT license for the original Pectin code and docs (third-party components keep their own terms)

## Cons
- Experimental and very new: created December 16, 2026 with results documented only on macOS 27.2.1; 8 contributors but the core rests on a small team
- No release: there is no published binary or image on GitHub, you run the process yourself — and `./pectin-prepare` erases the entire target drive, so picking the wrong one means data loss
- Narrow hardware requirements: only Pi 5, CM5 on the IO Board and Pi 500+ are supported; preparation needs an Apple silicon Mac and a spare drive of at least 32 GB, and the NVMe controller must support 4 KiB memory pages
- Non-working features are spelled out: Apple Pay, FairPlay-protected media and anything needing the Secure Enclave are absent, and the Neural Engine physically does not exist on the Pi; Rosetta 2 support is tracked in a separate doc
- Partial graphics maturity: Metal apps and rendering are partial, compiling new shaders can pause, Safari misses some icons (issue #29 has a workaround), and moving large windows can still stutter
- Slow first boot: a fresh install's first startup can take a quarter of an hour; UART/I²C/SPI have only their first pins available with more "ongoing," and a few rows were demonstrated on an earlier build (footnote ¹)

## Repo health
- **Data as of 2026-12-27:** Stars: **2378** · Forks: **150** · Open issues: **14** · Last commit: [2026-12-27](https://github.com/Cosmo/pectin/commit/03ea77ba20b14832c48d4f58e1d1756a1b1821a8) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/Cosmo/pectin)
- Assessment (2026-12-27): **active but experimental** — an intense tempo with 2,378 stars and 8 contributors in 11 days; but no release, a small core team, and results tied to a single macOS version.

## Best practices
- **Scenario:** A safe first try → **How to use:** Read the `tools/prepare/README.md` installer guide first and prepare onto a spare USB SSD, NVMe or SD card (at least 32 GB); never pick your main drive — `./pectin-prepare` erases the whole drive
- **Scenario:** Picking the right boot drive → **How to use:** USB SSD or microSD on the Pi 5, PCIe NVMe or USB SSD on CM5, internal NVMe on the Pi 500+; verify 4 KiB page support and the PCIe HAT requirement up front
- **Scenario:** Displays and cooling → **How to use:** Set resolution, refresh rate and scaling in System Settings (with no display connected macOS uses a virtual 1080p desktop); follow your `config.txt` fan curve and watch temperature, clock and fan speed in Stats
- **Scenario:** Safari's missing icons → **How to use:** Apply the issue #29 workaround; for Metal stutters, accept that first shader compiles pause and leave the first launches idle (first boot can take ~15 minutes)
- **Scenario:** Malum or Pectin → **How to use:** Choose Pectin for ready defaults and simplicity, Malum if you want to tune everything yourself; since each runs from its own drive, you can try both in turn

## Alternatives
- **Project Malum (Cam396)** — if you want the same goal with more options and tuning your way; it trades Pectin's simple defaults for deep tinkering, and the two projects share code
- **A real Mac mini / second-hand Apple silicon Mac** — if macOS is your daily workhorse; you skip Pectin's experimental driver and partial-Metal issues at a much higher price
- **A macOS virtual machine (UTM/Parallels on Apple silicon)** — if you already own a Mac; no Pi hardware toys like GPIO, dual HDMI or fan control, but a mature, reversible install
- **Asahi Linux (Linux on Apple silicon)** — if your curiosity runs the other way; a Linux experience on Apple hardware instead of a macOS desktop on a Pi

## Verdict summary
- ✅ **Use:** If you want to try real macOS on a Pi 5/CM5/500+ on a separate spare drive with an easy way back, enjoy dual displays, Metal and GPIO hardware playthings, or prefer the simpler of the two sibling projects.
- ❌ **Skip:** If this experimental, single-macOS-version setup would carry your daily work; if you need Apple Pay, FairPlay or the Neural Engine; if you cannot risk writing to the wrong drive; or if you expect a signed, released, one-command product.
