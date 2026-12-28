# NX2Apple — Point-and-click converter that runs your own Switch game copies as native apps on Apple silicon Macs, iPhones, and iPads

**Repo:** https://github.com/LNPANDY/NX2Apple · **Language:** Swift · **License:** MIT

## What does it do?
Instead of emulating your own Switch game dumps (NSP/XCI and your own `prod.keys`), NX2Apple statically translates the game code once—converting graphics to Metal—and packages it into a native macOS app on Apple silicon or a single unified app for iPhone/iPad. According to the README, it is a community fork of **nxnative** (seedds/nxnative), which handles the core engine; this repo adds the point-and-click macOS/Windows launcher, game library, and a patching queue. 645 game profiles (51 for Switch 2) are defined; no game data, keys, or firmware are included in the repo.

## Use cases
- Launching Switch games you legally backed up from your own cartridges/digital purchases from a clickable library on Mac
- Consolidating those same games into a single sideloaded shell app on iPhone/iPad (portrait/landscape library, save sync, virtual Amiibo cards)
- Building an IPA/`DmGame.framework` for iPhone from Mac or Windows and signing it with your own team via Xcode
- Syncing game saves between Mac↔iPhone over iCloud, and importing/exporting JKSV/Checkpoint backups
- Trying Switch 2 games (`.nup` or `base/updates/dlc` folder, no `prod.keys` needed) on Mac and iPhone

## Pros
- "Not an emulator": no JIT compilation, game code runs as native ARM64; avoids the JIT restrictions that block emulators on iOS
- Zero setup hassle: the launcher bundles its own Python and tooling; no Homebrew/Python needed, and the dependencies view installs everything in one click
- Mature library features: 645 game profiles, per-game launch options, frame generation (MetalFX 30→60), LAN play, HDR screenshots, 10 UI languages
- Fast maintenance: despite being 2 months old, nearly daily commits and weekly releases; automatically syncs the core engine from upstream nxnative
- Easy updates: Refresh updates installed games in place while preserving DLC, plus zstd-compressed build seeds
- Open source (MIT) + separate x64 launcher for Windows

## Cons
- **High hardware/OS bar:** Apple silicon Mac required; NVN games need Xcode 27.2 + macOS 26.6+, and iPhone/iPad requires iOS/iPadOS 26+ on relatively new hardware (upstream cites A17 Pro / M1+). Older iPhones are unsupported
- **Profiled games only:** unlisted games require separate "bring-up" work; most profiles in the list haven't been tested on phones yet
- **Unsigned launcher and sideloading:** macOS requires right-click → Open on first launch; the iPhone app requires 7-day re-signing on a free Apple ID. Large games require the "Increased Memory Limit" entitlement (AltStore Classic/Impactor/Xcode; Sideloadly strips it)
- **Legal gray area:** requires `prod.keys` and NSP/XCI dumps; Nintendo has previously pursued legal action against emulators (yuzu/Ryujinx). As of November 2026, no DMCA notice appears against nxnative/NX2Apple, though there's no guarantee and backup laws vary by country
- **Mobile performance:** while Reddit users report "it works, great", rapid thermal throttling is reported on passively cooled phones; shader compilation stutters in initial scenes are normal
- **Disk footprint and issue load:** GBs of `romfs.img` + pipeline archive per game (e.g., ~2 GB extra); 101 open issues and heavy traffic in a 2-month-old project, with the fork dependent on upstream

## Repo health
- **Data as of 2026-12-22:** Stars: **10,761** · Forks: **1,264** · Open issues/PRs: **104** · Last commit: **2026-12-20** · Latest release: **v1.5.5** (2026-12-20) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-20, last push 2026-12-22, latest release 2026-12-20 (v1.5.5); weekly release pace continues, reaching 10,761 stars in 2 months.

## Best practices
- **Scenario:** First test, single game (e.g., Hades II or Animal Crossing) → **How to use:** Download the release, open via right-click → Open, pull the `~/NX2Apple` clone using "Download repository" during setup, install Xcode 27.2 under a separate name and select it in Settings → Tools, and build with the **This Mac** target first; once stable, build the same game targeting iPhone/iPad.
- **Scenario:** Large games on iPhone (like Tears of the Kingdom) → **How to use:** Use AltStore Classic 2.2+ / Impactor / Xcode Personal Team instead of a free Apple ID setup that drops entitlements; follow the "Increased Memory Limit" step in `ENTITLEMENTS.md`, and put `DM_FPS_TARGET=30` in `Documents/env.txt` to limit heat.
- **Scenario:** Worried about breaking updates → **How to use:** Use **Refresh** or **Batch refresh** in the library instead of rebuilding from scratch; DLC and saves are preserved. Use Rebuild when supplying a new-version NSP.
- **Scenario:** Mods or fine-tuning → **How to use:** Place mods under `Documents/games/<title ID>/mods/<name>/romfs/` (the shell configures `DM_ROMFS_OVERLAY` automatically); put per-game tweaks in `Library/Application Support/nxnative/<title ID>/env.txt`.
- **Scenario:** Reporting bugs → **How to use:** For launcher/build issues, use the repo's issue forms with "Copy diagnostics" and the Build log; for game crashes/performance, open issues upstream on **seedds/nxnative**; never attach keys or game files.

## Alternatives
- **seedds/nxnative** — not if you want to avoid building from the terminal, quite the opposite: if you prefer CLI over GUI and want newer/experimental features first
- **jhaizhou-ops/S2Arm** — if you also want Android (Beta) support, or are looking for a broader platform/device base and Apache-2.0 licensing
- **iCosiSenpai/AetherNX** — if you want to try a different Studio/Companion suite and game profile collection built on nxnative
- **kencalx/NX18** — if you want a derivative specifically targeting the newest hardware (iPhone 18/Duo, Metal 4, iPad M3+)
- **widmonstertony/nxnative** — if you want to run on devices NX2Apple doesn't support, like iOS 16.1–17 or older A10X iPads
- **Official Nintendo Switch / Nintendo Switch Online** — the only hassle-free path for portable play if you want zero legal risk and no sideloading friction

## Verdict summary
- ✅ **Use:** If you have an Apple silicon Mac and a relatively recent iPhone/iPad, already own legal dumps/keys for your games, and want to try profiled games (especially on Mac) with a point-and-click tool; if you knowingly accept the legal risk.
- ❌ **Skip:** If you use an Intel Mac or an older iPhone/iPad; if you only care about unlisted games; if you don't want 7-day re-signing with a free Apple ID; if you want zero legal risk given Nintendo's emulator lawsuits; if you're looking for a stable, low-issue, long-established tool.
