# NectarLink — Local-first bridge uniting Android phones with Windows, Linux, and macOS PCs in a single app

**Repo:** https://github.com/thtbee/nectarlink · **Language:** Rust · **License:** GPL-3.0-or-later + MPL-2.0 (mixed)

## What does it do?
NectarLink brings your Android phone's notifications, messages, calls, clipboard, files, and screen to your PC—and lets you control your PC from your phone. Devices communicate directly over LAN, USB, or Tailscale using encrypted QUIC (TLS 1.3) with no account required; pairing works via QR code, 6-digit code, or USB. The core is written in Rust, the desktop UI in Qt Quick + Rust, and Android in Kotlin + Jetpack Compose.

## Use cases
- Consolidating notifications, SMS/calls, clipboard, files, and screen mirroring between an Android phone and a Windows/Linux PC in one app (replacing Phone Link + KDE Connect + LocalSend)
- Opening phone apps in separate windows on PC, typing on the phone with a PC keyboard, and controlling the PC screen from the phone
- Using the phone as a webcam, microphone, speaker, or document scanner (Continuity Camera)
- Controlling a PC from a phone as a touchpad, air mouse, media remote, Stream Deck-style "Deck", or lock/sleep trigger
- Folder syncing, photo backup (year/month folders), and file sharing compatible with LocalSend devices
- For developers: Rust core, `nectarlink` CLI, MCP server for agents (`nectarlink-agent`), and Nix flake builds/automation

## Pros
- Broad scope in a single app: notifications, messages, calls, files, clipboard, screen mirroring, camera/mic, and remote control
- Local-first and account-free: no cloud server, end-to-end encrypted between devices; feature permissions are managed per device with separate keys
- Concrete privacy defaults: sensitive features default to off, and password manager clipboards and one-time codes are excluded from history
- Mature engineering signals: versioned protocol docs, ADRs, CI, multiple package formats (.exe, .dmg, .deb, .rpm, AppImage, APK), Nix binaries, and a signed update pipeline
- High community interest: 10,464 stars and 822 forks in 2.5 months; a How-To Geek review found pairing and the UI "surprisingly fluid"

## Cons
- Very young project: v0.1.7 with 118 open issues/PRs; rapid churn and high risk of platform-specific bugs (e.g., routers blocking direct connections #1418, screen mirroring freezing on ColorOS/Android 16 #1314)
- Installation friction: Windows installer is unsigned (SmartScreen warning), macOS build is not Apple-signed (preview), Android APK is outside the Play Store; Play Protect blocks it in some countries, which led the reviewer to decline keeping it installed permanently
- Broad permission surface: app windows, real touch injection, and background clipboard sync require USB/Wireless debugging; Linux webcam support may require `v4l2loopback`
- Default daily telemetry: PC and GitHub builds ship with a "daily count" ping enabled using a random 128-bit ID; can be disabled in settings
- Licensing complexity: apps/CLI are GPL-3.0-or-later while the core is MPL-2.0; GitHub's API reports `NOASSERTION` for the license, requiring legal review for enterprise use
- Single developer (`thtbee`) with rapid issue accumulation; macOS support is preview-only with limited features, and there is no iPhone support

## Repo health
- **Data as of 2026-12-22:** Stars: **10,529** · Forks: **826** · Open issues/PRs: **137** · Last commit: **2026-12-22** · Latest release: **v0.1.7** (2026-12-14) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-22, latest release 2026-12-14 (v0.1.7); intensive development continues with 10,529 stars and 137 open issues/PRs.

## Best practices
- **Initial setup:** Download from official GitHub Releases and verify the SHA-256 checksum; bypass SmartScreen on Windows via "More info → Run anyway" and acknowledge the unsigned-build warning on macOS consciously. Prefer the Microsoft Store build where available.
- **Hardened setup:** Keep features like "Sync copied passwords", Elevated access, remote commands, and phone storage off unless needed; on Linux, use full-disk encryption since keys are only protected by file permissions.
- **Privacy preference:** If you don't want daily telemetry, turn off "Send a daily count" under Settings > Storage and privacy; set `NECTARLINK_NO_DAILY_COUNT=1` for enterprise deployments.
- **Connection issues:** Run Connection Doctor first; verify same Wi-Fi/Tailscale/USB and local firewall rules. Switch to USB or Tailscale if your router blocks direct peer-to-peer connections.
- **Nix users:** Pin the release tag with `nix run github:thtbee/nectarlink/v0.1.7` and accept the flake config for Cachix binaries; when building from source on Linux, install FFmpeg dev libraries for screen encoding and `v4l2loopback` for webcam support.

## Alternatives
- **Microsoft Phone Link** — if Windows + Android alone is enough and you want official store-signed distribution; narrower feature set.
- **KDE Connect** — if notifications, clipboard, files, and media control are enough; more mature and lightweight, though it lacks app windows/screen mirroring.
- **LocalSend** — if you only want reliable file/text sharing; no accounts or pairing required, and works across all platforms including iOS.
- **scrcpy** — if your priority is strictly screen mirroring and ADB phone control; doesn't offer notification/file/clipboard integration.
- **iPhone users** — since NectarLink only supports Android, look to Phone Link (iOS) or LocalSend instead.

## Verdict summary
- ✅ **Use:** If you want comprehensive, local, account-free integration between Android and Windows/Linux (macOS preview); if you accept unsigned installer/sideloaded APK warnings and early-project risk; if you're ready to try a fast-moving open-source tool.
- ❌ **Skip:** If you're required to use only signed/store-approved apps; if you need a stable API and clear licensing in an enterprise environment; if you use an iPhone; if file transfer alone is enough (LocalSend is simpler); if default telemetry or macOS preview limitations are dealbreakers for you.
