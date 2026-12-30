# PixelPerch — A pop-out Windows panel and optional taskbar replacement

**Repo:** https://github.com/Rover1218/PixelPerch · **Language:** Rust · **License:** MIT

## What does it do?
PixelPerch adds a small panel with the time to the top of a Windows screen. Point at it to open music, search, clipboard history, notes, calendar, a file shelf and quick settings. You can also enable a glass-look dock in place of the taskbar, plus its own Start, Search and Alt+Tab screens. These extra parts are off at first.

At first only a small capsule with a clock appears, then expands when you approach it. It hides in full-screen games and video and becomes a thin line over maximized windows. Dock, Start, Search and Alt+Tab have separate switches, so you need not change all of Windows in one day. The portable ZIP stores settings in a `data` folder beside the app.

The basic idea is not to replace all of Windows but to gather small information in one place. New Start and Search parts extend this, though a first user does not need them.

## Use cases
- Manage music, volume and brightness in one place.
- Drop a file on the panel and pick it up in another window.
- Pin frequently used text in the clipboard.
- See how long you use each app.
- Simplify the Windows interface step by step.
- Hide a bar completely on an OLED display.
- Run from a fixed folder or USB with the same settings and no installer.

## Pros
- **Small:** the file is about 3 MB, with 50-70 MB of memory reported when every part is on.
- **Reversible:** every feature has a switch, and turning it off restores Windows' own interface.
- **A Turkish interface and video guide** are available.
- **No account or tracking:** data stays in one folder on the PC.
- **A portable version** and x64 and ARM64 packages exist.
- **The security permission is explained:** the guide says what the notification certificate signs, that its private key was destroyed and what removal does.
- **Notifications are optional:** answering "No" removes only that feature while other parts continue.
- **Update paths are clear:** Store, installed and portable versions are described separately.
- **ARM computers are included:** Snapdragon has its own installer, ZIP and ARM update.
- **Optional parts make a careful start possible:** the capsule works before extras appear, so you can test a new desktop app without facing an unexpected interface.

## Cons
- **Do not use an old version:** releases before 1.4.1 had two security problems, fixed in the current one.
- **The GitHub installer is unsigned:** SmartScreen warns, and Smart App Control may block it entirely. The Store version costs $1.99.
- **Notifications need a trust permission:** an administrator approval adds a special certificate to the PC; uninstalling removes it.
- **The clipboard may hold secrets:** copied passwords and personal text can stay in history.
- **Trouble with virtual desktops:** the dock may miss a window on another desktop and open a new process ([#497](https://github.com/Rover1218/PixelPerch/issues/497)).
- **Graphics lag:** stutter is reported on systems with two graphics cards ([#506](https://github.com/Rover1218/PixelPerch/issues/506)).
- **Windows 10 looks simpler:** it cannot make the same blur behind windows, so glass becomes a transparent tint.
- **Weather search has a language fault:** Chinese city names may return nothing (#498); try an English spelling.
- **Do not combine Store and setup versions:** their settings differ and only one copy runs at a time.
- **You must follow weekly updates:** the project changes quickly. Skipping security fixes is risky, but installing every version at once may disturb a work computer.

## Repo health
- **Data as of 2026-12-30:** Stars: **3,055** · Forks: **275** · Open issues/PRs: **74** · Last commit: [2026-12-29](https://github.com/Rover1218/PixelPerch/commit/b5407edbb6a10d535ee1f5accb7b3f9725551793) · Latest release: [v1.4.2](https://github.com/Rover1218/PixelPerch/releases/tag/v1.4.2) (2026-12-28) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/Rover1218/PixelPerch)
- Assessment (2026-12-30): **very active** — opened on December 7, 2026, aiming for weekly updates. The README and open items were reviewed; it was not installed on Windows.

## Best practices
- **Scenario:** First setup → **How to use:** Use only the panel first. Enable the dock, Start and Alt+Tab a day apart so the source of any problem is clear.
- **Scenario:** Safe download → **How to use:** Take it only from GitHub or the Microsoft Store and update anything older than 1.4.1 at once.
- **Scenario:** Screen sharing → **How to use:** Clear or turn off the clipboard and notification tabs before a meeting.
- **Scenario:** Gaming PC → **How to use:** Test fullscreen and dual graphics card behavior in one game first.
- **Scenario:** Clipboard privacy → **How to use:** Pause history while using a password manager or bank app, then check stored items afterward.
- **Scenario:** Taskbar trial → **How to use:** Switch windows across two virtual desktops and displays first; if faults appear, disable the dock and keep the capsule.
- **Scenario:** Going back → **How to use:** Back up settings before a week-long trial, then disable extras and confirm that all Windows interface parts return.
- **Scenario:** Company setup → **How to use:** Show IT that a certificate goes into Trusted People. Suggest testing without notification access if that permission is unacceptable.
- **Scenario:** File shelf → **How to use:** Do not leave the only copy of an important file there. Test moving and copying with a small file, then confirm its real location.
- **Scenario:** Performance → **How to use:** With two graphics chips, connect the display to each in turn and record idle CPU and graphics use during movement.

## Alternatives
- **Flow Launcher** — If you only want to find apps and files by keyboard.
- **Rainmeter** — If you will place customizable meters on the desktop.
- **PowerToys** — If leaner tools maintained by Microsoft are enough.
- **ExplorerPatcher** — If you only want to change Windows 11 taskbar and Start behavior.
- **Seelen UI** — If you want window tiling and a broader desktop setup.

## Verdict summary
- ✅ **Use:** If you want music, clipboard, notes and quick settings together in one small panel on Windows.
- ❌ **Skip:** If you use a managed work PC, unsigned apps are forbidden, or you only need search.
