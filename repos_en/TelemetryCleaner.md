# TelemetryCleaner — a tool that removes carrier telemetry/tracking components on Chinese-market Android phones via Shizuku, Dhizuku, or Root

**Repo:** https://github.com/Eynnzerr/TelemetryCleaner · **Language:** Kotlin · **License:** MIT

## What does it do?
Detects data-collection components pre-installed by carriers/OEMs—such as `SystemHelper`, `RegService`, `AutoRegistration`, and `OTA`—on phones sold for the Chinese market (国行) across OPPO/OnePlus/realme, Xiaomi/Redmi, Huawei/Honor, vivo/iQOO, Samsung, Meizu, and Motorola. It displays installation status and permissions across every user space (primary user, XSpace, work profile, etc.), and can uninstall or restore those components if needed. No Root required: it uses Shizuku (a shell bridge started via ADB or wireless debugging), optional Dhizuku (Device Owner) elevation, or direct Root. Supports Android 9 and above; APKs are downloaded from GitHub Releases.

## Use cases
- Finding and removing silent background carrier/OEM data-collection components on Chinese-market phones
- Inspecting installation status per user space and disabling/uninstalling components via Shizuku without rooting the device
- Rolling back from risky removals by restoring uninstalled components from the system-retained APK
- Attempting to remove ROM-protected packages like `com.oplus.olc` on ColorOS or `com.vivo.devicereg` on vivo using Dhizuku elevation
- Optional scheduled auto-clean: scanning selected spaces on a set interval to re-clean previously removed components
- Checking community records (`docs/user-feedback.md`) to see which packages are safe to remove on a given model

## Pros
- Root-free; works with Shizuku and Dhizuku, with a Root mode also available for rooted devices
- Built-in package list (Huawei/Honor, Xiaomi, OPPO/OnePlus/realme, vivo, Samsung, Meizu, Motorola) plus a direct Binder/`app_process` fallback that bypasses `pm` CLI blocks
- Supports restoring uninstalled components and toggling scheduled auto-clean
- MIT license; Kotlin source code and per-package analysis reports are open in the repo
- Rapid, active development: launched 2026-11-11, reached 10,921 stars in 5 weeks, latest release v1.7

## Cons
- Risk sits with the user: some components may tie into VoLTE/APN or SIM registration; `docs/user-feedback.md` logs 1 case on realme where removing a mobile component slowed data throughput after reboot, and 1 case on Hunan Telecom where the SIM became unrecognized 3 days after removing `CTAutoRegist`
- Doesn't work on all devices: most open issues concern inability to remove protected components like `com.vivo.devicereg` and `com.oplus.olc` on vivo/iQOO and ColorOS; enabling Dhizuku may require prerequisites like signing out of accounts or disabling cloned apps/private spaces
- Limited verification coverage: the author personally verified only `SystemHelper` and OPPO components on their own device, while others rely on community testing; the list includes "未验证" (unverified) packages
- ROM updates or app store updates can reinstall removed components (reported for Xiaomi `com.miui.analytics`)
- Young, fast-moving project: fragile UI/device compatibility; 10.9K stars in 5 weeks owes largely to news/viral sharing rather than proven maturity

## Repo health
- **Data as of 2026-12-22:** Stars: **11,019** · Forks: **658** · Open issues/PRs: **12** · Last commit: **2026-12-16** · Latest release: **v1.7** (2026-12-16) · Last push: 2026-12-16 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and latest release v1.7 came out the same day 2026-12-16; since its opening on 2026-11-11 it has gathered 11,019 stars and 658 forks in 6 weeks.

## Best practices
- **Scenario:** Chinese-market phone, Root-free cleanup → **How to use:** Activate Shizuku first (v11+ wireless debugging or ADB), install the app, and scan the full list; uninstall only verified packages first (e.g., `SystemHelper`), reboot, and verify calls/data/VoLTE.
- **Scenario:** Protected package won't uninstall → **How to use:** Activate Dhizuku as Device Owner and enable "Dhizuku增强" (Dhizuku elevation) under Settings → permission source; note that this applies only to the primary user (user 0).
- **Scenario:** Rollback plan → **How to use:** Before removing anything, note the working state of system-facing components; if unexpected SIM/data issues appear, use the app's restore (恢复) feature and reboot the device.
- **Scenario:** Avoiding unintended breakage → **How to use:** Leave auto-clean off by default; if enabling it, add only packages already verified for your device to the auto-clean list.
- **Scenario:** Checking device compatibility → **How to use:** Read the model/ROM entries in `docs/user-feedback.md` and open issues before uninstalling; for unlisted packages, attach your device model, ROM version, and error text to an issue.

## Alternatives
- **Canta (samolego)** — Shizuku-based and focused on removing a wide range of pre-installed apps with "bloat" recommendations; however, it also warns of bootloop/factory-reset risk on critical packages and isn't specialized in carrier telemetry like this project
- **ADB (`pm uninstall --user 0`)** — if one-off manual CLI commands are enough and connecting to a computer isn't an issue
- **`pm disable-user` / freezing tools (within what the OEM's ADB/Shizuku allows)** — if you only want to disable packages, though some ROMs refuse to disable system packages
- **Root-based debloat tools (e.g., Magisk modules)** — if you want broader control on an already-rooted device; this project's Root mode covers similar ground

## Verdict summary
- ✅ **Use if:** You use a Chinese-market Android phone and want to detect and reversibly remove carrier/OEM telemetry components without Root; you can set up Shizuku and have verified your device model in the community test logs.
- ❌ **Skip if:** You can't tolerate the consequences of removing critical system components (SIM/VoLTE/data loss or bootloop risk); your ROM blocks Dhizuku setup for protected packages; you need a device-specific, verified guarantee without Root.
