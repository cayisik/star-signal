# vodka — an unofficial compatibility layer running the Xbox Series version of GTA VI on Windows PC over D3D12

**Repo:** https://github.com/skuza-oss/vodka · **Language:** HLSL (primarily Rust + TypeScript) · **License:** GPL-3.0

## What does it do?
VODKA is a standalone Windows x64 compatibility layer forked from `larp` (LarpCity): it runs a user-supplied Xbox Series copy of the game (GTA VI according to community descriptions; the README never names the game) on PC via Direct3D 12. Neither the repo nor release ZIPs include game files, SDKs, or assets; through shader translation and hand-written HLSL overrides (over 25,000 verified programs), it aims to improve frame rate, VRAM stability, and PC setup. It ships with a single-window Tauri-based launcher featuring Series S / Series X / PS5 Pro profiles, DLSS/FSR/XeSS, frame generation, HDR, ultrawide, keyboard-and-mouse support, a mods folder, DLSS 5 Neural Rendering (experimental), and an experimental Proton/Wine path for Linux.

## Use cases
- Playing the game at 1080p/1440p/4K with DLSS/FSR and frame generation for PC players who own the Xbox Series version
- Comparing Series S / Series X / PS5 Pro quality profiles and measuring FPS, frame time, and hitching with F9/F10
- Playing on ultrawide (21:9/32:9) monitors with scaled HUD, HDR calibration, and customized keyboard-mouse and controller layouts
- Shortening post-update wait times with offline shader pre-warming (`prepare-shaders`) and a persistent shader cache
- Testing community fixes via `.dll`/`.asi` mods and VISE/Luau plugins (from trusted sources only)
- Serving as an open-source reference for compatibility-layer developers on HLSL shader translation, D3D12 descriptor/VRAM management, and PSO compilation techniques

## Pros
- Very active development: 515 commits and 47 releases in 15 days; 2 days ago, v0.8.0 brought a PS5 Pro profile, RDNA 4 crash fixes, VRAM estimation, a 120 FPS cap, and 13 languages
- Feature-rich launcher: automatic runtime setup (D3D12 Agility SDK, DLSS, FSR, Streamline, SDL3), system health recommendations, version rollback, save backup/transfer, and an in-game settings menu
- Performance claims come with measurable reporting: in the developer's RTX 3070 benchmark, +19.7% in the city and -38% CPU frame prep compared to LarpCity; frame time/VRAM metrics are published transparently
- Clean GPL-3.0 licensing and upstream attribution (LarpCity, VIctory, VI-Ultrawide, MFG-Unlocker, etc.); source build and test scripts (`check.ps1`, `build-release.ps1`) are included
- SHA-256 verified downloads, a WebView2-free CLI, portable installation, and mirror support

## Cons
- The project is 15 days old and breaks fast: 47 releases in 15 days, multiple RCs within 48 hours; updates can trigger shader cache recompilation and long first-launch waits
- Legal/ToS risk: acquiring the Xbox Series copy is up to the user; running a console build on PC may conflict with licensing terms, and the repo only states it "contains no files"
- Heavy issue/PR backlog: 2,086 open issues + 1,258 open PRs; top reported problems include late texture streaming/stuttering while driving (#1896), "device removed / device hung" crashes (#715, #165, #2716), and Linux/Proton and AMD instability (#1050)
- High hardware bar: RTX or RDNA 2+ Radeon, 8 GB+ VRAM, SM 6.6 / D3D12 Tier 3 / DXR, Windows 10/11 x64 + AVX2; AMD Radeon ("experimental") and Linux still crash, with the current advice being "disable FSR and frame generation"
- Centered on a single maintainer (skuzadev) with ~12 contributors; benchmarks rely mostly on the developer's own RTX 3070 tests (30–42 FPS range at 1080p), with no independent verification—expecting "60 FPS" on lower-end hardware is misleading
- Downloads closed-source runtimes and loads `.dll` mods; mods access files and execute code, and "PC recommendations" require admin privileges and a reboot—creating a broad security surface

## Repo health
- **Live (2026-12-21):** Stars: **16,583** · Forks: **1,964** · Open issues: **2,086** (+ 1,258 open PRs) · Last commit: **2026-12-19** · Latest release: **v0.8.1** (2026-12-19; prerelease v0.9.0-rc.4 the same day) · 47 releases, 515 commits, ~12 contributors
- Assessment: **active** — launched December 6, 2026, ~16.6K stars in 15 days; nearly daily commits/releases, not archived, though issue/PR accumulation and breaking-change pace are high.

## Best practices
- **Verify first, install second:** Use only official GitHub Releases (or the `git.gtahub.st/skuza/vodka` mirror); verify the SHA-256 of `vodka-win64.zip` or `VODKA-Setup.exe` against `SHA256SUMS.txt`. Extract outside the game folder and configure settings/save/cache paths via **Settings → Launcher → Folders**.
- **Safe starting config:** On an 8 GB RTX 3070-class card, start with Series S profile + 1080p + DLSS Quality, frame generation off, and the F9/F10 overlay on; raise FG to 2x only if staying under the VRAM budget. On AMD, start with FSR and FG off and try `LARP_AMD_GLASS_PREPASS=0`.
- **Crash hunting:** For recurring "device removed/hung" crashes, enable **Settings → Advanced → GPU crash diagnostics** temporarily only, set `LARP_D3D12_DRED=hw`, search the launcher log for `host GPU failure`, `page fault at`, and `hitch: frame interval`, and apply System → Health → PC recommendations (page file, HAGS, drivers, overlays).
- **Update discipline:** Don't delete your shader cache directory; in v0.8.x, 99.25% of NVIDIA shaders can be reused. Stay on `v0.8.1` for stability and test RCs in a separate folder; if issues arise, roll back to a v0.4.15+ release via **Settings → Launcher → Version → Other versions** and back up custom configs/shaders.
- **Manage first-launch wait times:** Pre-translate shaders with `.\vodka.exe prepare-shaders 'F:\Games\Xbox Series Title' --pipelines`; for portable setups, place an empty `vodka-portable.txt` next to `vodka-launcher.exe` and confirm active `LARP_DATA_DIR`/`LARP_CACHE_DIR` paths with `vodka.exe config`.
- **Mod hygiene:** Copy `.dll`/`.asi` mods into the `mods` folder from trusted sources only, toggle them while the game is closed, and disable mods with `LARP_NO_MODS=1` while troubleshooting. Keep the experimental Linux path (Proton/umu or Wine) in a separate prefix.

## Alternatives
- **LarpCity (`larpcity/larp`)** — upstream project; if you don't need VODKA's performance/UX additions or want a more mature path on AMD
- **CNF-larp-GTA-6 (`roystonfernz21`)** — VODKA's source base; if plain console-like behavior and community fixes are enough
- **Community Enhanced larp (`gamingwithhomie/larp`)** — for users wanting screen effects, save recovery, and stability patches
- **`vodka-rdna` / `justr4mzi/vodka-amd`** — to pull forward experimental fixes on AMD Radeon cards (still experimental)
- **Darner (TrustNo1)** — the base for VODKA's keyboard-mouse/aiming and benchmarks; if input/performance focus alone is enough
- **Waiting for the official PC release** — the only real option if zero legal and stability risk is required

## Verdict summary
- ✅ **Use if:** You own an Xbox Series copy of the game, have an RTX Windows PC (ideally 3070+ / 8 GB+), and are an enthusiast familiar with D3D12/SM6.6; you want to try the latest performance, ultrawide/HDR, and turnkey launcher experience; you're willing to track issues via logs/overlay and roll back when needed.
- ❌ **Skip if:** You cannot legally supply a console copy of the game or have concerns about licensing terms; you want a stable experience on AMD Radeon or Linux (experimental); you want a long-lived/stable game setup despite a single maintainer and 2,000+ open issues; you aren't willing to deal with weekly breaking updates and shader recompilation.
