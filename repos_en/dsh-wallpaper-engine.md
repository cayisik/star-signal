# dsh-wallpaper-engine — Plugin that brings Wallpaper Engine wallpapers behind the DeepSeek Harness chat interface

**Repo:** https://github.com/elysia395/dsh-wallpaper-engine · **Language:** JavaScript · **License:** MIT

## What does it do?
Places local Wallpaper Engine wallpapers (Scene, Web, Video, Picture) behind the chat area of the DeepSeek Harness (DSH) web/desktop interface. Scene and Web wallpapers are rendered in real time with WebGL via the embedded MIT-licensed WebWallGL engine (particles, skeletons, SceneScript, audio, and mouse interaction), falling back to an embedded MP4 or static frame if rendering fails. It also bundles an iOS-style "liquid glass" UI, fonts, a mascot, appearance presets, and a library browser/downloader for Steam Creative Workshop wallpapers. It registers no agent tools and injects no prompts, claiming zero model token cost. Install: `dsh plugin --profile web add dsh-plugin-wallpaper-engine` (`desktop` on desktop); requires Node.js ≥ 22.12.0, DSH 0.1/0.2/0.3 core, and pnpm, and DSH must be completely closed before installation.

## Use cases
- Using dynamic wallpapers from your Wallpaper Engine library as the background for the DSH chat screen (single package for Windows/macOS/Linux)
- Giving the DSH UI a "liquid glass" look, custom fonts, and a mascot; exporting/importing appearance presets as JSON
- Transcoding Video wallpapers via ffmpeg into a frame-rate-capped cache to save battery and reduce heat; auto-pausing when the window is closed or unfocused
- Browsing, downloading, filtering, and auto-cycling Steam Workshop wallpapers inside DSH (via QR Steam login on first use)
- Uploading local JPG/PNG/MP4 files as wallpapers; pointing to a project folder or uploading media on macOS since there is no official Wallpaper Engine client
- Livening up the UI with the optional `dsh-pet-dshwe` desktop pet plugin and audio spectrum / Now Playing integration

## Pros
- Does not require Wallpaper Engine running in the background for Scene wallpapers; WebWallGL renders scenes directly in the browser with graceful fallbacks on error
- Adds no tools or prompts to the agent; settings are stored host-side (e.g. `~/.dsh-wallpaper-engine/config.json`) with zero token cost
- Rich feature set: filtering, hide/unhide, auto-cycling, drag/transition effects, 3D parallax, system audio spectrum, Now Playing, and optional online lyrics
- Single codebase across three platforms; distributed via npm as a multi-package set (main package plus `wallpaper-engine-glass`, `-fonts`, `-fx`, `-mascot-avatar`, `-parallax`, etc.)
- MIT-licensed code and extensive non-Turkish (Chinese/English) documentation: getting started guide, troubleshooting, architecture, and changelog
- Very active maintenance: daily/weekly Trendshift badges on the landing page, frequent releases, and fast issue responses

## Cons
- Heavy UI plugin: an independent community review (v1.3.3) measured the client bundle at ~4.5 MB (~2.5 MB gzipped); startup overhead and GPU/CPU usage are debated (#532: CPU spikes during scrolling, higher GPU load on glass panels, image memory)
- Reliability bugs: the 1.3.3 review reported the API returning `200/ok:true` when disk writes failed without showing a "failed to save" warning in the UI, and number inputs disappearing when dragging sliders; needs verification on newer releases
- Rendering compatibility is not guaranteed: Scene output may differ from official Wallpaper Engine; software rendering/4K blur (#250), thermal throttling on high-setting scenes on Apple Silicon (#517), and sandbox/WebGL limits on Web wallpapers can occur
- Application-type wallpapers are unsupported (third-party executables are not launched); macOS lacks an official WE client, so libraries cannot be scanned directly
- Installation constraints: must be installed with DSH completely closed, requires selecting the right profile (`web`/`desktop`), Node ≥ 22.12, and pnpm; ffmpeg transcoding, Steam Workshop downloads, and optional lyrics rely on external services—not fully offline
- Weak responsive design and accessibility: tabs crowd on narrow screens (≤600px) and lack keyboard tab navigation; third-party themes/wallpapers/fonts may fall outside the MIT license
- Many settings (six tabs, glass/color/font/presets) increase the learning curve and misconfiguration surface; risk of conflicts with other UI/theme plugins

## Repo health
- **Data as of 2026-12-22:** Stars: **10,430** · Forks: **149** · Open issues/PRs: **14** · Last commit: **2026-12-21** · Latest release: **v1.5.4** (2026-12-13) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-21, latest release v1.5.4 on 2026-12-13; reached ~10.4k stars in 4 months and a weekly release rhythm continues with 14 open issues.

## Best practices
- **Initial setup (clean profile):** Fully close DSH → run `dsh plugin --profile desktop add dsh-plugin-wallpaper-engine` (`web` for web) → open it and test a lightweight Video or single image under `Settings → Wallpaper Engine → Wallpaper Library` before trying Scene wallpapers. If issues occur, isolate by disabling the `wallpaper-engine-glass` sub-package.
- **Laptop/battery scenario:** Stick to the default "Background mode" instead of "Interactive mode"; lower the FPS cap (e.g., 24/30 fps), enable "pause when window is closed," and ensure ffmpeg is on your system PATH so transcoding works.
- **Library and Steam login:** Authenticate via Steam QR on your first Workshop visit; filter downloaded wallpapers, and remember that "hide" only removes items from the list rather than deleting files. Replace suspicious or aggressive Web wallpapers with Scene/Video alternatives.
- **Backup before upgrading:** Export `~/.dsh-wallpaper-engine/config.json` and appearance presets; after every major update, test that settings actually persist by changing a value and restarting DSH (due to silent-save failure risk).
- **Performance monitoring:** Watch commented community issues; on M-series Macs, switch to a static image or Video if 4K/multi-layer scenes heat up, and read the "coexistence" notes before combining with multiple theme/skin plugins.

## Alternatives
- **Native Wallpaper Engine (Windows) / Lively Wallpaper** — if you want wallpapers on the desktop without modifying the DSH UI; more mature with better rendering compatibility.
- **Built-in DSH themes / `dsh-better-sidebar` or other theme plugins** — if you only want colors, glass effects, sidebar tweaks, and fonts; lighter with a smaller maintenance surface.
- **Simple CSS/custom background (your own userscript)** — if a single static image or animation suffices and you want zero dependencies or GPU overhead.
- **OBS/video wallpaper background + transparent window** — if you want a lightweight video-focused setup, though without DSH integration or interactivity.
- **Keep Wallpaper Engine and split-screen** — if you do not run DSH full-screen and seeing the desktop behind the window is enough.
- **Fork and strip down the repo** — if you want custom behavior or to remove unwanted sub-packages (permitted under the MIT license).

## Verdict summary
- ✅ **Use:** You want to customize the DSH UI with Wallpaper Engine wallpapers and liquid glass, can install Node 22.12+/pnpm, want a single package for Mac/Windows/Linux, and are willing to monitor GUI performance—especially for Video/static image and lightweight Scene wallpapers.
- ❌ **Skip:** Minimal GPU/CPU footprint and small bundle size are critical, you only want a desktop wallpaper, you expect to run Application-type wallpapers, you want direct WE integration on macOS without library management, or you are in an enterprise environment requiring reliable silent-save and accessibility guarantees.
