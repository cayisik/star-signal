# youtube-dl-gui (Open Video Downloader) — Cross-platform Rust/Tauri desktop GUI for yt-dlp

**Repo:** https://github.com/jely2002/youtube-dl-gui · **Language:** Rust (+ TypeScript/Vue) · **License:** AGPL-3.0

## What does it do?
A desktop app that lets you use yt-dlp's command-line power without touching the command line. Prebuilt installers are available for Windows, macOS (Intel and Apple Silicon), and Linux. It offers video or audio-only downloads, subtitle and metadata saving, resolution/frame rate/format selection, playlist downloading, filename templates, smart queue management, and cookie-based authentication. Both the app and yt-dlp auto-update. v3 migrated from Electron to a Rust + Tauri + Vue 3 architecture.

## Use cases
- Downloading video/audio for your own archive (courses, conference talks, authorized content).
- Archiving playlists or channels.
- Downloading along with subtitles + metadata (for transcript workflows).
- Downloading content from your own accounts that requires browser cookies for access.
- Giving download capabilities to team members who don't use the command line.
- Managing bulk download queues (balancing bandwidth/CPU).

## Pros
- **A genuine GUI:** Lets you harness yt-dlp without typing `--format` and `-f`; very low barrier to entry for beginners.
- **Cross-platform and native packages:** `.exe`, `.dmg` (x64 + aarch64), AppImage, `.deb`, `.rpm`; plus Homebrew cask and WinGet.
- **yt-dlp auto-update:** Crucial since platforms change frequently; the app updates both itself and its downloader.
- **Lightweight architecture:** Rust + Tauri gives noticeably lower memory usage and smaller bundle size compared to Electron.
- **Functional depth:** Playlists, subtitles, metadata, cookie/basic auth/video passwords, output templates, notifications, and shortcuts.
- **Long track record:** Around since 2020, 38 releases; open source under AGPL-3.0.

## Cons
- **Maintenance has slowed down:** Last commit on `main` was **August 1, 2026**, latest release is **app-v3.2.1 (July 5, 2026)**. Dependabot PRs have piled up unmerged — 3 months without real development traffic.
- **96 open issues and recent breakages:** User issues like "app outdated", "invalid cookie file entry", "HTTP 403", "ffmpeg very slow", and audio track language selection are awaiting replies. In the yt-dlp ecosystem, delayed maintenance directly translates to "no longer works."
- **AGPL-3.0:** Strong copyleft; derivative products served over a network trigger source-disclosure obligations. Practically impossible to embed in a commercial/closed-source product.
- **Legal risk is on the user:** Downloading copyrighted content, violating platform terms of service, and facing legal penalties in certain jurisdictions are the user's responsibility. The README also disclaims liability.
- **UI doesn't cover the full CLI:** Some format selection, filtering, and site-specific flags are only available in the yt-dlp CLI.
- **External ffmpeg dependency:** Required for muxing/converting; some of the slowness complaints stem from this.
- **Heavy build toolchain:** Rust + Node + Tauri; ~240 MB and 419 files for anyone building from source.
- **Few maintainers:** 20 contributors, though recent commits are mostly automated dependency updates.

## Repo health
- **Live (2026-12-03):** Stars: **9,808** · Forks: **702** · Open issues/PRs: **103** · Last push: 2026-10-31 · Latest release: **app-v3.2.1** (2026-07-05)
- Last commit (`main`): **August 1, 2026** (`c402ee3`) · Stars: **9,623** · Forks: 684 · Open issues: **96** · Latest release: **app-v3.2.1 (July 5, 2026)**, 38 total
- Created: April 2, 2020 · 419 files · ~240 MB · 20 contributors · Rust + TypeScript + Vue 3 + Tauri
- Assessment: **maintained/stagnant** — a working release exists, but there has been no real development for 3 months and user issues are piling up

## Best practices
- **Scenario:** A site stops downloading → **How to use:** First update yt-dlp inside the app; if that fails, manually update yt-dlp via CLI (it uses the same binary); if the error persists, check the relevant issue.
- **Scenario:** Cookie error ("invalid cookie file entry") → **How to use:** Export cookies in Netscape format (via browser extension) and verify the file header starts with `# Netscape HTTP Cookie File`; JSON cookie files do not work.
- **Scenario:** HTTP 403 → **How to use:** Add browser cookies, check VPN/proxy status, and lower the queue concurrency setting to avoid excessive requests.
- **Scenario:** Slow muxing → **How to use:** Update your system ffmpeg, use hardware-accelerated encoders if needed, and limit concurrent downloads.
- **Scenario:** Legal safety → **How to use:** Only download your own content, public/permitted material, or content licensed by your organization; put your archival policy in writing.

## Alternatives
- **yt-dlp (CLI)** — the official, most up-to-date tool; maintenance speed outpaces GUIs. It is the engine behind this GUI anyway.
- **Stacher** — another actively developed yt-dlp GUI with a similar goal.
- **Parabolic** — a modern, active GNOME/GTK-based interface.
- **JDownloader 2** — multi-source download manager; Java-based, broader scope.
- **4K Video Downloader / Downie (macOS)** — commercial, supported, and up to date; paid.
- **cobalt.tools** — browser-based open-source download service; zero setup, self-hostable.

## Verdict summary
- ✅ **Use:** If you want the power of yt-dlp without touching the command line and the current release works on the sites you need; if AGPL-3.0 is not an issue for you.
- ❌ **Skip:** If it's a critical workflow that must stay continuously up to date (no development for 3 months); if you plan to embed it in a commercial closed-source product (AGPL); if you need support for the latest sites only (use the yt-dlp CLI directly).
