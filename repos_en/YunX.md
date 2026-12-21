# YunX — An open-source Android app that resolves share links from Chinese cloud drives and video platforms and downloads them in parallel

**Repo:** https://github.com/CYQawa/YunX · **Language:** Kotlin · **License:** AGPL-3.0

## What does it do?
YunX (云析) is a share-link resolver and download manager for Android. It recognizes links copied to the clipboard, opens shares from Chinese cloud drives (Quark, UC, Xunlei, Baidu, 139, 123, 115, GuangYa, Lanzou) and displays file lists when needed, and extracts video/image galleries from Douyin, Xiaohongshu, Kuaishou, Weibo, AcFun, Bilibili, and Pixiv links. Downloads use Range-segmented parallelism (up to 32 connections) with pause/resume, and images, video, and audio can be previewed in-place. Some sources require logging in with your own account (WebView cookie, password/SMS code, or JWT).

## Use cases
- Downloading shared links from drives like Quark/UC/123/Lanzou directly to your phone without saving files to your own account
- Pulling one-off files from Baidu/Xunlei/GuangYa shares and automatically cleaning up temporary transfers
- Downloading and previewing video/image galleries from platforms like Douyin, Bilibili, and Xiaohongshu in a single app
- Exporting multi-account cookies/JWTs to an AES-GCM encrypted backup file to migrate to a new device
- Archiving content within copyright/personal-use limits for an Android user reliant on Chinese services

## Pros
- Completely free and AGPL-3.0 open source; no ads or analytics SDKs, credentials stay on-device
- Broad coverage: 10 cloud drives + 7 video/gallery platforms, with automatic prefix and extraction-code detection on screen
- Solid download infrastructure: Range-segmented parallel downloads, pause/resume, auto-grouping, in-place playback, and muxing Bilibili audio/video without ffmpeg
- Fast, visible development: 223 commits, 15 releases, and 14 contributors in 4.5 months; recent weeks brought security patches for path traversal and credential masking in logs
- Single-APK install and updates: the v1.3.1 APK (~6 MB) has over 176K downloads
- A semi-official sibling project exists for desktop: tidain/YunX-Desktop (maintained on the PC side by a contributor, not the repo owner)

## Cons
- Android 7.0+ only; the PC version is not in this repo and is maintained separately without feature parity (e.g., 115 support)
- UI and README are Chinese-first; English is selectable, but documentation is predominantly Chinese
- The README explicitly warns about Baidu Netdisk usage: risk of account risk-control / temporary bans. Community comments also report "tried once and account got restricted," "403," and "crashes" — do not risk a Baidu account holding permanent archives with this tool
- Relies on unofficial platform interfaces; parsing can break when platforms change. Open issue count is high (107), with recent accumulating reports of Lanzou download errors and Baidu login drops
- Performance/hype mismatch: short-form videos circulate claims of "512 threads," while the code caps it at 32; some users report slower speeds on Quark than the official client. Speed is not guaranteed and depends on provider and quota
- Distributed only as a GitHub Releases APK (not on Play/F-Droid); fake "paid YunX" packages circulate, so downloading strictly from official Releases is mandatory
- AGPL-3.0 copyleft: embedding the code in a distributed product requires releasing source under AGPL; non-Chinese platforms (X, Instagram, etc.) are unsupported
- The project is young (created August 2026), and high star growth may be hype-driven; no API maturity or long-term maintenance guarantee

## Repo health
- Live (2026-12-21): Stars: **11,286** · Forks: **531** · Open issues: **107** · Last commit: December 15, 2026 · Latest release: **v1.3.1** (October 31, 2026)
- Status: active — created August 6, 2026; 223 commits, 15 releases, 14 contributors, 128 closed issues, and 5 open PRs. The latest commit is security-focused (December 15); development continues with a high issue load even though release cadence slowed after October.

## Best practices
- **Pilot before suspicious links:** Test downloading a small, non-critical file from Quark/UC/Lanzou to verify speed and parsing before regular use. Never test a Baidu account holding your primary archive.
- **Account isolation:** If possible, use a separate cloud drive account for resolvers like this; never log in with an account holding critical data. Follow the README's Baidu warning to the letter.
- **Backups and passwords:** Export Settings → auth backup with a strong password (AES-GCM derives the key from the password); never store backups in plaintext on the cloud, and note that backups cannot be decrypted if the password is lost.
- **APK updates:** Download only the latest release from `github.com/CYQawa/YunX/releases` and cross-check the version number in the app's "About" screen; third-party APK sites and "paid version" listings are fake.
- **Tracking breakage:** When parsing breaks on a platform, update the app first; if the issue persists, search GitHub issues for "platform + error" and follow existing reports. Building yourself requires Android Studio + JDK 17 (minSdk 24, targetSdk 34).

## Alternatives
- **yt-dlp / gallery-dl** — If you only want to fetch videos and galleries; more mature, scriptable, cross-platform, and runs on PC (including X and Instagram). Does not resolve Chinese cloud drive shares.
- **Gopeed / Motrix / Aria2** — If you already have direct download links or want a multi-connection general download manager; link resolution remains up to you.
- **1DM+ / ADM** — If multi-connection downloads and browser link-grabbing on Android suffice; no cloud drive resolution.
- **YunX-Desktop (tidain)** — If you want to download on a computer; offers a GitHub browser and higher thread limits.
- **Official cloud/video apps and subscriptions** — If account safety is paramount (especially Baidu) or you need guaranteed high speeds; no ban risk, at the cost of fees and per-platform apps.
- **Other open-source Chinese drive resolvers** — Smaller tools focused on a single drive (e.g., Quark only) may carry less maintenance overhead; differences in scope and support need testing.

## Verdict summary
- ✅ **Use:** You frequently use share links from Chinese cloud drives and video platforms on Android; you want an open-source, ad-free, free batch-download and preview workflow; and you plan to start with small, non-critical downloads using accounts other than Baidu.
- ❌ **Skip:** Your main archive is on Baidu or account security is critical; PC support is mandatory; you expect downloads from non-Chinese platforms; you want maturity signals like Play Store updates and a low issue count; or you cannot comply with AGPL-3.0's copyleft terms.
