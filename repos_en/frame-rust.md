# frame-rust — Live wallpapers from video and Live2D models on Windows

**Repo:** https://github.com/aliumutidiz/frame-rust · **Language:** Rust · **License:** GPL-3.0

## What does it do?
frame-rust is a free app that plays videos, web pages, Live2D characters and Wallpaper Engine scenes as Windows wallpapers. If you have Wallpaper Engine subscriptions on Steam they appear in the library; otherwise you can use your own videos or free sources. It also has 119 desktop widgets such as clocks, weather and music. The Linux version is experimental.

## Use cases
- Use an existing Wallpaper Engine collection in an open-source app.
- Put a different moving wallpaper on each monitor.
- Move album art to the background while music plays.
- Add a clock, calendar and system meter to the desktop.
- Rotate the picture over time on an OLED display.

## Pros
- **Stays out of games:** it pauses for fullscreen, the lock screen and battery saver.
- **Light when idle:** less than 1 MB of active memory is reported with the interface closed.
- **A Turkish interface** is included, with no account, telemetry or fee.
- **Make your own widget:** a single JSON file adds a new one.
- **File origin can be verified:** GitHub build attestation is provided.

## Cons
- **Not every scene looks the same:** some effects, custom shaders and 3D lighting differ from Wallpaper Engine.
- **Workshop needs the original app:** scenes and stock shaders are read from a Wallpaper Engine installation.
- **3.7.0 and earlier are unsigned:** SmartScreen or antivirus may warn.
- **Linux is rough:** it is tested mostly on GNOME and has no automatic updates or widgets.
- **Memory depends on the scene:** a 55-layer example uses 134 MB and reserves 474 MB, with graphics memory on top.
- **GPL-3.0:** sharing terms apply if you embed the code in a product.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,753** · Forks: **127** · Open issues/PRs: **23** · Last commit: [2026-12-29](https://github.com/aliumutidiz/frame-rust/commit/7d3e553367226b13a62579e5f44f36e51a6937b1) · Latest release: [v3.7.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.7.0) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/aliumutidiz/frame-rust)
- Assessment (2026-12-30): **very active** — opened on December 13, 2026 and reached 3.7.0 in two weeks. Open items include music detection and translations. The documentation was reviewed; the app was not installed.

## Best practices
- **Scenario:** Switching → **How to use:** Keep Wallpaper Engine and compare three difficult scenes in both apps.
- **Scenario:** Laptop → **How to use:** Leave battery pausing on, try video at 30 FPS and watch graphics memory too.
- **Scenario:** Safe install → **How to use:** Download the official release and check its origin with `gh attestation verify`.
- **Scenario:** Streaming → **How to use:** Check the artist's permission before showing a Workshop image in a video; the app license does not cover artwork.

## Alternatives
- **Wallpaper Engine** — If you want the best compatibility with Workshop scenes.
- **Lively Wallpaper** — If you want an older open-source choice for video and web backgrounds on Windows.
- **Rainmeter** — If you only need desktop meters.

## Verdict summary
- ✅ **Use:** If you want videos, Live2D and existing scenes in one free Windows app.
- ❌ **Skip:** If every Workshop scene must match exactly or you need trouble-free Linux support.
