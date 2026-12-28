# HGhub — Tauri-based video player that aggregates diverse sources into one player via JavaScript plugins

**Repo:** https://github.com/Minireel/HGhub · **Language:** Rust · **License:** PolyForm Noncommercial 1.0.0 (NOASSERTION on GitHub API)

## What does it do?
HGhub is a general-purpose video player that hosts no content: the app ships empty, and users import watchable sources themselves as JavaScript plugins (HPP protocol). Browsing, search, playback, favorites, watch history, and resume-from-last-position live in one UI; HLS and standard video, as well as switching streams/quality/parsers, are supported. Written in Rust + Tauri 2 + React + TypeScript with Chinese documentation. The README explicitly states that "the app contains no content sources, distributes no third-party plugins, and has no official source list."

## Use cases
- Combining your own content sources (series/movies/reels/live streams) into a single desktop + mobile player
- Writing plugins for your own sources: the HPP protocol and an "Agent plugin development guide" are documented
- Watching with a consistent UI on Windows and Android; Linux (.deb/.AppImage), macOS (.dmg), and unsigned iOS (.ipa) builds are also published
- Local library management: favorites, watch history, following/tracking (追更), and importing plugin-provided cloud lists locally
- Handing off offline/out-of-platform streams to a system player with confirmation (HTTP(S), magnet, ed2k, rtsp, rtmp)

## Pros
- Distributes no content; the plugin architecture separating code from content (QuickJS sandbox, network policy, quotas) is thoughtfully designed
- Small installer size and low resource usage compared to Electron thanks to Tauri 2; Rust core + modern React UI
- Clear, detailed support matrix (`docs/developers/status.md`): honestly documents what is tested vs. "unverified on device"
- Fast release cadence: v0.0.7 → v0.0.11 in 1.5 months (nearly a release every 2 days between December 6–11)
- README + online docs site + plugin protocol docs and active PR flow (community PRs are being merged)
- Noncommercial license, yet with a clear stance ("commercial use/monetization prohibited, no commercial licenses granted")

## Cons
- **Early stage:** releases are still v0.0.x; the HPP protocol is `1.0.0-dev` with high risk of breaking changes. The README notes "early development stage"
- **Single developer:** the README states "the project is independently maintained by one person with no commitment to response/fixes"; maintenance depends on a single point despite 15K stars
- **License restriction:** PolyForm Noncommercial 1.0.0 — cannot be used in a commercial product, ad-supported site, or paid service (GitHub displays the license tag as NOASSERTION)
- **Platform gaps:** priority is Windows + Android; macOS lacks PiP/auto-next-episode, iPad has orientation issues, and Android has plugin-folder permission issues (see #182, #179, #178); DASH/ASS subtitles are unsupported; TV/IPTV does not exist yet (#176)
- **Empty out of the box:** plays nothing on install; users must find and trust plugins themselves. Plugins run third-party, unaudited code—security responsibility falls on the user
- **Distribution/trust signals:** Chinese-only docs; unsigned iOS IPA; repo was created 2026-11-03—the community (NodeSeek) says this is a "rebirth"/rewrite of a previously deleted HGhub, with old API/decryption code removed and old accounts/history not migrated

## Repo health
- **Data as of 2026-12-22:** Stars: **15,199** · Forks: **10,011** · Open issues/PRs: **25** · Last commit: **2026-12-14** · Latest release: **v0.0.11** (2026-12-14) · Last push: 2026-12-18 · Archived: no
- Assessment (2026-12-22): **active** — last commit 14 December 2026 (2026-12-14), last push 18 December 2026; opened on 3 November 2026, the repo reached 15.2K stars and 10K forks in ~7 weeks.

## Best practices
- **Test on a non-sensitive device first:** Install the Windows 11 x64 build or Android 14 (API 35) APK; launch without plugins, import a plugin from file in the plugin center, and verify playback and history persistence. Do not treat behavior on secondary platforms (macOS/iOS/Linux) as verified.
- **Plugin security:** only install plugins whose source you know; do not add random community lists without reading the HPP protocol's network policy/quota limits (`docs/plugin-protocol/`). If a plugin requires account login, use the WebView login window and never embed passwords in the plugin file.
- **If writing your own plugin:** read `docs/developers/agent.md` and the "support status" table first; rely only on rows marked "core implemented / verified," and treat DASH/ASS as out of scope.
- **Upgrades:** during v0.0.x, read the changelog rather than relying blindly on auto-updates; keep the previous version's installer handy as a rollback plan if something breaks (plugin update failures also support falling back to the last working version).
- **Commercial/internal company use:** do not use due to the license; evaluate strictly for personal use/personal research, and separately check the terms of service of any legal content sources.

## Alternatives
- **Kodi / Jellyfin client** — if you want your own media server or an official/mature plugin ecosystem (Plex, YouTube, etc.)
- **Stremio** — similar philosophy with content addons, more mature and cross-platform; differs in licensing and distribution
- **mpv / VLC / IINA** — if a simple, stable, openly licensed player that plays URLs/files directly without plugins is enough
- **yt-dlp + mpv** — if pulling content from specific platforms suffices; no UI, but battle-tested
- **Android TV Box / IPTV players** — if TV/IPTV is the focus (TV support in HGhub is still at the feature-request stage)

## Verdict summary
- ✅ **Use:** You want to watch movies/series/live streams in a single player on Windows/Android for personal use with your own JS plugins (or trusted sources); you accept early-stage and breaking-change risks; or you aim to contribute to a Tauri/Rust + plugin architecture or write your own plugin.
- ❌ **Skip:** You plan to use it in a commercial product or revenue-generating service (prohibited by the license); stability/support guarantees, full cross-platform support (macOS/iOS/Linux), TV/IPTV, or ASS/DASH subtitles are required; you expect ready-made content out of the box; or you do not want to carry single-developer risk and the security burden of third-party plugin code.
