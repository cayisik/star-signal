# frame-rust — Live wallpapers from video and Live2D models on Windows

**Repo:** https://github.com/aliumutidiz/frame-rust · **Language:** Rust · **License:** GPL-3.0

## What does it do?
frame-rust plays moving content behind desktop icons. It can read Wallpaper Engine subscriptions from Steam. Local video playback works independently of Wallpaper Engine.

## Use cases
- Loop a short background video.
- Reuse an existing scene library.

## Pros
- Closing the manager unloads its interface.
- Battery saver pauses playback.

## Cons
- The Windows manager requires WebView2.
- Linux support is experimental with most testing on GNOME.

## Repo health
- Last commit: [2026-12-27](https://github.com/aliumutidiz/frame-rust/commit/f06192b2e2bab2151b9cd30eada92bef61f6a443) · Stars: **2417** · Forks: 106 · Open issues/PRs: 11 · Latest release: [v3.5.0](https://github.com/aliumutidiz/frame-rust/releases/tag/v3.5.0) (2026-12-27)
- Assessment (2026-12-28): Active. Check Ubuntu and GNOME requirements for the Linux package.

## Best practices
- **Scenario:** Battery → **How to use:** Toggle battery saver on the same clip and compare GPU usage.
- **Scenario:** Compatibility → **How to use:** Compare a particle-heavy scene with the original before migrating a library.

## Alternatives
- **Lively Wallpaper** — for web and video backgrounds.
- **Wallpaper Engine** — for native Workshop scene playback.

## Verdict summary
- ✅ **Use:** If you mix videos and Live2D assets on Windows.
- ❌ **Skip:** If you need proven support across Linux desktops.
