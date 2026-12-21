# DroidDeck — Open-source Steam/Proton launcher bringing a rootless SteamOS-like gaming experience to Android phones and handhelds

**Repo:** https://github.com/Droid-Deck/DroidDeck · **Language:** Kotlin · **License:** GPL-3.0

## What does it do?
DroidDeck runs as its own launcher on Android and uses a bundled Linux runtime + Proton/FEX layer to launch the real Steam client and Windows PC games directly on the device. It bundles Steam's gaming mode (Big Picture) UI, a full Linux desktop, third-party stores like GOG/Epic Games/Xbox/Battle.net, emulators, and experimental SteamVR/Android XR support in one package. There are no ads, subscriptions, telemetry, or closed-source components; setup starts by installing the APK and downloading the Linux runtime (~3 GB, plus ~1.1 GB free space for desktop mode).

## Use cases
- Turning a Snapdragon/Adreno 730+ phone or handheld (AYN Thor, Retroid, etc.) into a Steam Deck-like device
- Playing Windows games from your Steam library offline via local installs (synced with cloud saves)
- Managing games from non-Steam stores like GOG, Epic Games, Xbox, Battle.net, and Humble Bundle in one UI
- Switching out of gaming mode on the same device into a Kubuntu-based Linux desktop for terminal/app use
- Tinkering/development: experimenting with FEX, DXVK, VKD3D-Proton, and Proton patches, or testing XR/VR setups (Quest, smart glasses)

## Pros
- 100% open source (Kotlin + Rust + Go components), GPL-3.0; no ads, subscriptions, telemetry, or proprietary blobs
- Built on the real Steam client and Valve's Proton/FEX pipeline; not just a "Windows game launcher," it delivers most of the SteamOS experience (library, save states, store integrations)
- Rootless; officially supported on Android 8+ with Adreno 730 or newer
- Rapid development: v0.8.0085 landed four days after 0.8.0 with 105 merged PRs; recent releases add major features like save states and a 400+ recomp tab (PC classics recompiled as Android ports)
- Rich ecosystem: Discord community, device compatibility reports, release notes, and thorough licensing/attribution docs

## Cons
- Strict hardware gate: official support is limited to Adreno 730+; Adreno 6xx/Mali/Xclipse/PowerVR are experimental, and Adreno 710 is currently unsupported—effectively unusable outside flagship Snapdragons
- Setup friction: Android 14+ requires steps like disabling child-process restrictions and wireless debugging pairing; community reviews note single-screen devices find this cumbersome, and some devices need extra fixes for audio crackling
- Thermal throttling, battery drain (can drop below an hour), and storage pressure in heavy games; installing/loading from microSD is slow, and 3–4 GB save states eat extra space
- High issue volume and volatility: 688 open issues + 347 open PRs; rapid changes between releases (experimental settings like save states in 0.8.x, driver/runtime updates) carry regression risk
- Compatibility isn't guaranteed: not every game or anti-cheat works; Steam, Proton, FEX, Mesa, and Android updates can break setups; mixed GPL-3.0 and component licenses (LGPL, MIT, zlib) cannot be embedded in closed commercial products
- APK is distributed only via GitHub Releases, not the Play Store; installation and updates are on the user

## Repo health
- **Live (2026-12-21):** Stars: **25,412** · Forks: **1,303** · Open issues: **688** (plus 347 open PRs; API total 1,035) · Last commit: 2026-12-21 · Latest release: **0.8.0085** (2026-12-11)
- Created 2026-09-24, reaching 25.4K stars in ~3 months; near-daily commits in recent weeks.
- Assessment: **active** — heavy development and regular releases, though high issue/PR volume and experimental hardware support make it a fast-moving project rather than a "mature, stable tool."

## Best practices
- **Pilot setup (on a spare device):** Install the APK from Releases → disable the required restriction in Developer Options → install the Linux runtime → sign into Steam and test with one or two older/lightweight games first. Don't make your main phone the primary launcher on day one.
- **Plan storage:** Leave at least 8–10 GB free on internal storage (runtime + desktop + one game); install games to internal storage rather than microSD for load times, using microSD only for archiving.
- **Manage heat/battery:** Use an external gamepad and prefer a thermal case/actively cooled device; lower power/performance profiles in heavy games, and only enable save states during long sessions if you have space (frame rate drops while active).
- **Update discipline:** Read the release notes (`docs/releases`) before updating; hold off on automatic component/driver updates while holding active save states. If you hit an issue, share `Share logs` output in Discord `#bug-reports`.
- **Store and recomp usage:** Only link Epic/GOG/Xbox accounts you own; in the Recomp tab, only pick ports of games you own from the curated list—don't download external sources/ROMs.

## Alternatives
- **Winlator** — if you want a classic rootless Wine-based Windows-on-Android solution with broader device compatibility and don't care about the Steam UI
- **GameHub / GameNative** — if broader GPU support and lightweight, per-game launching are enough
- **Armada OS** — if you want deeper Steam integration that requires flashing a Linux-based OS onto the device (root/bootloader)
- **Moonlight / Sunshine** — if streaming from a powerful local PC works for you and you want to avoid heat/battery/storage issues altogether
- **Steam Deck / Windows handheld** — if compatibility and stability are top priorities and you can justify the hardware cost

## Verdict summary
- ✅ **Use:** If you have a Snapdragon 8 Gen 1+ (Adreno 730+) phone or handheld, want to play your Steam library offline without rooting, can tolerate setup friction and thermals, and are willing to contribute/give feedback to a fast-moving open-source project.
- ❌ **Skip:** If your device uses sub-Adreno 730, Mali/Xclipse/PowerVR, or Adreno 710; if it's your only device and would be your primary launcher where stability and low risk matter; if you won't sideload APKs outside the Play Store; or if you plan to embed it in a commercial closed-source product (GPL-3.0).
