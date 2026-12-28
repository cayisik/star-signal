# nxnative — recompilation tool (not an emulator) that runs Switch and Switch 2 games natively on Apple silicon

**Repo:** https://github.com/seedds/nxnative · **Language:** Objective-C · **License:** MIT

## What does it do?
nxnative is not an emulator: it processes Switch game files you own (`.nsp`, `.xci`, `.nsz`, `.xcz` + `prod.keys`) once on a Mac, turning the game's own ARM64 code into an app that runs on Apple silicon and translating its graphics from NVN → Metal. The output is either a `.app` for Apple silicon Macs or an unsigned IPA for iPhone/iPad (sideloaded with tools like AltStore/Sideloadly). Switch 2 games are packaged from a `.nup` file or dump folder without needing `prod.keys`; currently tested only on Mac. The repo contains no game files and is not affiliated with Nintendo or any publishers.

## Use cases
- Playing tested games from your own Switch library as native apps on iPhone 15 Pro+/iOS 26 or M1+ iPad
- Running the same game as a `.app` launched from Finder on an Apple silicon Mac via `--platform mac-app`
- Packaging Switch 2 games (Donkey Kong Bananza, Mario Kart World, Cyberpunk 2077, etc.) on Mac via `.nup`
- Doing custom builds with options like `--show-fps`, `--romfs separate`, and `--prepare-xcode` for quick testing and advanced tuning
- Using the repo's minimal macOS GUI (`gui/`, `.dmg` in Releases) or community frontends (NX2Apple, Cartouche, LumaNX, nxnative Easy) for those who don't want the terminal
- For developers: porting new games by adding game profiles (title ID) and contributing to the shader/host layer via `docs/development.md`

## Pros
- No emulator layer: because the game's code runs natively, user reports on r/NativePortsOniOS and r/macgaming show better latency and performance than emulators (e.g., Zelda BotW at 60 fps on iPad Air M3)
- Unlike emulators, no JIT is required; compilation happens ahead of time on Mac with no runtime translation on the phone
- Rapidly expanding coverage: 126+ game profiles, Switch 2 support (since October 31, 2026), and 60 fps in 18+ games within ~2 months of creation
- MIT licensed, open source; built atop mature projects such as Ryujinx shader translation, LibHac, and Atmosphère references
- Very lively development: daily commits, multiple GUI releases on the same day (latest `gui-v1.0.202612211004`)
- Established community ecosystem: over nine external frontend/launcher projects are listed in the README

## Cons
- Steep hardware/software threshold: building requires an Apple silicon Mac + macOS 26.6+ + Xcode 27.0+ (27.2 recommended), playing requires iPhone 15 Pro+ (A17 Pro) / M1+ iPad and iOS/iPadOS 26+; the app will not launch games on older devices
- Only tested games are reliable: games without a profile are compiled speculatively with a "provisional profile" and may fail to launch; profiles are tied to specific game versions and require re-adaptation after updates
- First build takes 30–60 minutes and requires ~2× the game size + 10 GB of free disk space; IPAs can be huge (BotW ~14 GB, ~3× space during installation)
- Sideload limits: LiveContainer disables Game Mode and caps memory at ~6 GB; the heaviest games require `--prepare-xcode` + Xcode with a paid Apple Developer account; files over 2 GB can stall in AltServer/IPA tools
- Known graphics gaps: no amiibo, no online play, conditional/indirect draw limitations, missing multi-viewport; Mario menu/dialog text is blank on Mac, and a corruption report with a different Metal compiler (issue #242) remains unresolved
- Legal/ToS risk and dirty-data boundary: requires your own dumped games and `prod.keys`; given Nintendo's history of shutting down emulators/tools, the project could be targeted (no DMCA records naming nxnative as of November 10, 2026)
- Repo is huge (~1.9 GB; toolchain binaries are in the repo) and despite being a new project, it has 249 open issues; rapid development may bring frequent breaking changes; no Android or Windows playback

## Repo health
- **Data as of 2026-12-22:** Stars: **17,982** · Forks: **3,317** · Open issues/PRs: **235** · Last commit: **2026-12-22** · Latest release: **gui-v1.0.202612220600** (2026-12-22) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-22, latest release 2026-12-22 (gui-v1.0.202612220600); daily commits and same-day release pace continue with 17,982 stars.

## Best practices
- **Pre-build compatibility check:** Verify the tested version of the game in `heyflorin.github.io/nx-game-list` and the `dm/games/README.md` table; the update filename in the folder must match that version (start with a tested title like BotW).
- **Pin Xcode:** Run `sudo xcode-select -s /Applications/Xcode-27.2.app`; anything below 27.0 blocks NVN shader compilation outright, and different versions trigger a known corruption report (#242).
- **Warm rebuilds:** After the first build, keep the `.idx` file next to the IPA and maintain the same folder layout; unchanged steps are skipped and subsequent builds take minutes.
- **Installing large games:** Keep the IPA small with `--romfs separate` and copy game files using the one-off command printed by the script; for heavy games, install directly via `--prepare-xcode` + Xcode instead of LiveContainer and enable the "Increased Memory Limit" entitlement.
- **Switch 2 games:** Pass the `.nup` file or a dump folder in `base/exefs|romfs` layout without `-k`; know the `--program 0` flag so you don't package the wrong program in a NUP that includes a Switch 1 Edition.

## Alternatives
- **Ryujinx / other Switch emulators (Mac, PC)** — if broad game compatibility and up-to-date release tracking are the priority; nxnative only if you want speed/latency advantages on tested games and Apple devices
- **MeloNX** — if an emulator-based solution on iPhone running with JIT and the GetMoreRam entitlement is desired (nxnative does not require JIT)
- **MacNativeGames** — if a community-released path focused on Zelda on Mac alone is sufficient
- **NX2Apple / Cartouche / nxnative Easy / NxNative Launcher** — if you don't want terminal/CLI and want a library view, guided builds, and save sync
- **nx2android / Banana Native** — if you want to run games on an Android device (nxnative does not support Android)

## Verdict summary
- ✅ **Use:** If you own an Apple silicon Mac and an iPhone 15 Pro+/M1+ iPad, dumped your games yourself, want a smoother native experience than an emulator on well-tested titles, and are open to trying Switch 2 games on Mac.
- ❌ **Skip:** If you use an older iPhone/iPad or an Intel Mac; if you expect a "just works" guarantee on unguided, untested games; if you want to install the heaviest games with a free account; if you cannot accept legal/ToS risks; or if you want to play on Windows/Android.
