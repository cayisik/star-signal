# frame-rust — Live wallpapers from video and Live2D models on Windows

**Repo:** https://github.com/aliumutidiz/frame-rust · **Language:** Rust · **License:** GPL-3.0

## What does it do?
frame-rust is a free app that plays videos, web pages, Live2D characters and Wallpaper Engine scenes as Windows wallpapers. If you have Wallpaper Engine subscriptions on Steam they appear in the library; otherwise you can use your own videos or free sources. It also has 119 desktop widgets such as clocks, weather and music. The Linux version is experimental.

If you use Wallpaper Engine, Steam subscriptions appear directly in the library. If not, Discover searches sources such as Wallhaven, NASA, Wikimedia Commons and MotionBGs. Try a scene on your actual desktop for one minute; the old image returns if you do not keep it. In music mode, a favorite scene can sit behind album art, song details and a sound visualizer.

Keep Wallpaper Engine beside this app for a first trial instead of deleting it. frame-rust interprets that file type as open source but does not claim to run every special scene exactly.

## Use cases
- Use an existing Wallpaper Engine collection in an open-source app.
- Put a different moving wallpaper on each monitor.
- Move album art to the background while music plays.
- Add a clock, calendar and system meter to the desktop.
- Rotate the picture over time on an OLED display.
- Make a wallpaper list that changes by time of day.
- Spread one image across a multi-monitor desk.

## Pros
- **Stays out of games:** it pauses for fullscreen, the lock screen and battery saver.
- **Light when idle:** less than 1 MB of active memory is reported with the interface closed.
- **A Turkish interface** is included, with no account, telemetry or fee.
- **Make your own widget:** a single JSON file adds a new one.
- **File origin can be verified:** GitHub build attestation is provided.
- **Monitor choices are flexible:** each screen can use another scene or one scene can cover all.
- **Tool positions use a real layout:** drag clocks, calendars and meters over a picture of your desktop.
- **OLED care is included:** a list can move before one image stays on screen too long.
- **Closing clears the interface:** picture playback still reserves more memory, but closing the main window leaves a small background process.
- **Temporary trial builds confidence:** see a wallpaper on the real desktop and return to the old one after a minute unless you keep it. This shows readable text better than a preview image.

## Cons
- **Not every scene looks the same:** some effects, custom shaders and 3D lighting differ from Wallpaper Engine.
- **Workshop needs the original app:** scenes and stock shaders are read from a Wallpaper Engine installation.
- **3.7.0 and earlier are unsigned:** SmartScreen or antivirus may warn.
- **Linux is rough:** it is tested mostly on GNOME and has no automatic updates or widgets.
- **Memory depends on the scene:** a 55-layer example uses 134 MB and reserves 474 MB, with graphics memory on top.
- **GPL-3.0:** sharing terms apply if you embed the code in a product.
- **VLC detection has an open fault:** some Windows playback does not switch to music mode (#343), so test your version.
- **Clipboard convenience is missing:** making wallpaper directly from a copied picture is still an open request (#350).
- **Free content does not always mean free reuse:** an image found through Discover may have separate sharing terms.
- **119 widgets can distract:** without choosing a few, a calm desktop becomes a constantly moving screen.
- **The memory table is easy to misread:** an image using 12 MB shows 151 MB committed. Quoting only the first number would make the whole app seem smaller than it is.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,753** · Forks: **127** · Open issues/PRs: **23** · Last commit: [2026-12-29](https://github.com/aliumutidiz/frame-rust/commit/7d3e553367226b13a62579e5f44f36e51a6937b1) · Latest release: [v3.7.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.7.0) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/aliumutidiz/frame-rust)
- Assessment (2026-12-30): **very active** — opened on December 13, 2026 and reached 3.7.0 in two weeks. Open items include music detection and translations. The documentation was reviewed; the app was not installed.

## Best practices
- **Scenario:** Switching → **How to use:** Keep Wallpaper Engine and compare three difficult scenes in both apps.
- **Scenario:** Laptop → **How to use:** Leave battery pausing on, try video at 30 FPS and watch graphics memory too.
- **Scenario:** Safe install → **How to use:** Download the official release and check its origin with `gh attestation verify`.
- **Scenario:** Streaming → **How to use:** Check the artist's permission before showing a Workshop image in a video; the app license does not cover artwork.
- **Scenario:** Memory test → **How to use:** Run an image, video and Workshop scene separately for 10 minutes and note reserved memory and graphics use.
- **Scenario:** Your own widget → **How to use:** Copy one JSON sample, change color and position, and keep the old file for recovery.
- **Scenario:** Playlist → **How to use:** Choose still or dark scenes for work, enable OLED changes and stop automatic changes during a presentation.
- **Scenario:** Game test → **How to use:** Open the game you often play, confirm the wallpaper pauses and starts again afterward, and test borderless window mode separately.
- **Scenario:** Second computer → **How to use:** Check for Wallpaper Engine and image rights there before moving a Workshop library; app settings alone do not carry scene files.

## Alternatives
- **Wallpaper Engine** — If you want the best compatibility with Workshop scenes.
- **Lively Wallpaper** — If you want an older open-source choice for video and web backgrounds on Windows.
- **Rainmeter** — If you only need desktop meters.
- **ScreenPlay** — If you want another open source wallpaper app for Windows and Linux.
- **PowerToys** — If you need window layout and system tools rather than moving backgrounds.

## Verdict summary
- ✅ **Use:** If you want videos, Live2D and existing scenes in one free Windows app.
- ❌ **Skip:** If every Workshop scene must match exactly or you need trouble-free Linux support.
