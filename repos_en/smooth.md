# smooth — Rust desktop shell for Windows 11 that folds the taskbar, Start menu and window switcher into one glass bar

**Repo:** https://github.com/fursonek/smooth · **Language:** Rust · **License:** GPL-3.0

## What does it do?
Smooth is a single native Rust program that replaces the Windows 11 taskbar, Start menu, Alt+Tab window switcher and Quick Settings. It offers a floating bar of glass islands and one central pill that grows into whatever you need: music, a running timer, the next calendar event, notifications and volume changes show on the pill, and a click turns it into the home panel. There is no browser engine, no background service and no account — it touches no system files, injects into no other program and needs no administrator rights.

## Use cases
- Taskbar replacement: draggable app and island arrangement (date and weather, memory, processor, disks, network, screen time) at the top or bottom, centered on every screen
- Start and search: the Windows key opens apps, Steam games, settings, files, sums and the web; right-click pins, runs as administrator, reveals the file or uninstalls
- Clipboard: Win+V opens texts, links, colors and actually-visible pictures; type to search and Enter pastes right where you were typing
- Screenshot pill: a captured screenshot waits on the pill to drag into a chat or folder or draw on; untouched it fades but stays in the list
- AI plan-limit rings and agent notices: one small ring per account on the bar, and the pill reports when a T3 Code agent finishes or needs permission
- Quick settings: Wi-Fi, Bluetooth, per-app volume, brightness (external monitors too), night light, color picker and pinning notification-area icons

## Pros
- Your taskbar always comes back: its state is written down before it is hidden, a tiny guard process restores it even on crash or kill and restarts Smooth; last resort is `smooth --restore`
- Light and fast: one 4.2 MB file, bar visible 120-150 ms after launch, 25 MB on one screen, 0.4-0.9% of one core at rest; the interface sleeps between events
- Private by default: no account and no telemetry; the only network call on by default (switchable) is asking GitHub a few times a day whether there is a new version — weather, calendars and AI limits talk only once you turn them on
- Thorough localization and accessibility: 16 languages including Turkish, screen-reader names and values, respect for Windows' no-animation setting, and every shortcut can be handed back to Windows
- In-app updates: the pill announces a new version, one click shows what is new and Update now returns within a second or two; if the new build will not start, the old one takes its place again
- GPL-3.0 main program, while the `motion`, `shapes` and `compose` crates are MIT or Apache-2.0 and usable in anything

## Cons
- Very young: created December 24, 2026 and already at v0.6.0 on December 27; the README's own warning is "0.6, early — expect rough edges," and 873 open issues is huge for a three-day-old repo
- Unsigned: the single `smooth.exe` triggers a Windows warning on first run, with no certificate trust
- Windows 11 x64 only, and so far run on one single build (26300): touch screens, input method editors, exclusive-full-screen games and ARM64 have not been tried at all
- Known limits: virtual desktops and Win+Tab stay with Windows; night light and casting have no public interface so their tiles open the Windows settings page; while an administrator program is in front, Win and Alt+Tab behave as usual
- Some parts were only tested with made-up data because the development machine lacks the hardware: battery, laptop brightness and joining a Wi-Fi network are unverified on real devices
- GPL-3.0 copyleft: anyone distributing a modified version must open the source, which blocks embedding it in a closed product

## Repo health
- **Data as of 2026-12-27:** Stars: **8057** · Forks: **829** · Open issues: **873** · Last commit: [2026-12-26](https://github.com/fursonek/smooth/commit/f8599a83c7216d11eca02cb884f4af203839281f) · Latest release: [v0.6.0](https://github.com/fursonek/smooth/releases/tag/v0.6.0) (2026-12-26) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/fursonek/smooth)
- Assessment (2026-12-27): **active but very young** — opened three days ago, already at v0.6.0 with 73 contributors; the pace is high but the product is still early, with 873 open issues piling up.

## Best practices
- **Scenario:** First trial without risking your taskbar → **How to use:** Run `smooth.exe --try` beside the normal taskbar first, taking no keys; only switch to the real thing if you like it, and use `--quit`/`--uninstall` to take everything back
- **Scenario:** Handing keys back to Windows → **How to use:** Every shortcut can be returned in settings; if you dislike Smooth's Win+V clipboard or Alt+Tab, give that one key back and keep the bar
- **Scenario:** Multi-monitor layout → **How to use:** Turn off *Settings → Bar → On every screen* for a bar on the main monitor alone; turn on *Floating panels* to open Start and panels above the bar without shifting its icons
- **Scenario:** Feeding AI-limit rings → **How to use:** T3 Code, Claude and Codex files are read automatically; for your own limit give *Settings → AI limits → Something else* a JSON file path or an `https://` address, re-read every few minutes
- **Scenario:** Managing updates → **How to use:** Click the pill's version notice, read what is new and choose Update now; if you want no automatic checking, turn off the switch under *Settings → About*

## Alternatives
- **Seelen UI / komorebi-style tiling managers** — if you want Windows in a tiled layout with multiple desktops; they do not offer Smooth's Start, clipboard and quick-settings whole
- **PowerToys** — if a signed, mature official toolkit is enough; it does not replace the taskbar, it only adds separate power utilities
- **Stardock Fences / ObjectDock** — if you only want desktop icon organization or a macOS-dock look; no clipboard pill or AI-limit rings
- **Windows' own taskbar** — if layout stability comes before everything; if `--try` does not convince you, getting back is as easy as `smooth --restore`

## Verdict summary
- ✅ **Use:** If on Windows 11 you want the taskbar, Start, clipboard and Quick Settings folded into one light bar — provided you start with `--try`, can hand keys back to Windows one by one, and like the AI-limit rings.
- ❌ **Skip:** If you would make v0.6.x your daily driver on a critical machine; if you need anything beyond Windows 11 x64 (ARM64, touch, exclusive-full-screen games); if you expect a signed product; or if you plan to embed GPL-3.0 code in a closed product.
