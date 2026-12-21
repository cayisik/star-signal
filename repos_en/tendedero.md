# tendedero — A small, free, open-source native macOS app that hangs every screenshot on a "clothesline" at the top of your screen

**Repo:** https://github.com/alejandrobujan/tendedero · **Language:** Swift (AppKit + SwiftUI) · **License:** MIT (for code; the "Tendedero" name and icon are excluded from the license)

## What does it do?
As you take screenshots on macOS, instead of dropping onto the desktop, images line up on a hidden "line" right at the top of your screen. Moving your cursor to the menu bar slides the line down; moving away disappears it. Clicking copies, holding marks up with system Markup, and dragging sends to an app/file/box — all completely locally, with no network connection.

## Use cases
- Holding screenshots in a temporary area without cluttering the desktop (Inbox mode: disables desktop saving and floating thumbnail previews).
- UI review / bug reports: dragging consecutive screenshots straight into a chat or issue tracker.
- Tutorial videos, documentation, blog writing: capturing and editing images on the fly.
- Taking screen recordings, previewing via the play button on the line, and trimming in place.
- Catching images copied to the clipboard (from Preview or a browser) on the line (optional).
- Watching the save folder of a third-party screenshot tool and pulling images onto the line.

## Pros
- Completely free, open source (MIT), and local: no account, no network access, no analytics.
- Very lightweight: ~1.7 MB, native Swift; universal build covering Apple silicon and Intel.
- Signed with a Developer ID and notarized by Apple — no Gatekeeper issues.
- Thoughtful ergonomics: the line stays hidden right at the top edge and only drops down when needed; effectively clears the desktop.
- Well-packaged: menu bar options (size, line capacity 25/50/100, shortcut ⌃⌥T, launch at login, watched folders).
- Broad localization (~10 languages including Turkish) and fast development cadence; enriched by community PRs within days of release.

## Cons
- Very new project (first release October 7, 2026): long-term maintenance and sustainability are not yet proven.
- macOS 14 Sonoma+ only; no Windows/Linux (a community-built C#/WPF port called "Clothesline" is a separate project).
- Not a true "screenshot manager": no archiving, tagging, OCR, or editing (beyond Markup) — strictly a temporary staging area.
- Relies on system screenshot shortcuts: if you capture with tools like Xnip or Shottr, it cannot catch them directly (can be bridged via folder watching).
- License catch: the code is MIT, but the "Tendedero" name and icon are out of scope — forks must use their own branding.
- Open bug tracker: responsiveness issues like "The line always not responding" (#67) and multi-monitor behavior are still maturing; requests such as bulk delete, pinning, and hanging copied text are not yet fulfilled.

## Repo health
- **Live (2026-12-03):** Stars: **3,498** · Forks: **306** · Open issues/PRs: **53** · Last push: 2026-12-02 · Latest release: **v2.1.1** (2026-11-24)
- Last commit: Oct 14, 2026 · Stars: ~2.2k · Forks: 186 · Open issues: 13 · Open PRs: 20 · Latest release: v1.5.0 (Oct 11, 2026)
- Assessment: **very active** — 6 releases in 8 days, ~50 commits, worldwide community contributions (among the #2 Swift repos of the day on Trendshift). However, as a week-old project, it is too early to call it "stable/mature"; after the ~1M-view launch on X, star growth rate is starting to normalize.

## Best practices
- **UI review / bug report workflow** → Enable Inbox mode (disables desktop saving and thumbnail previews), set line size to "medium", and capacity to 25. Take a screenshot of the bug and drag it directly from the line into a Slack/Jira window; items on the line remain as copies, and you can clear them with the close button when done.
- **If you use Shottr/Xnip** → To work without saving files: capture in Shottr → **Esc** (copy) and enable **"Hang copied images"** from the Tendedero menu — the image hangs on the line immediately (verified in practice; only pure image copies are hung, while copies carrying files/text are intentionally skipped). If you prefer saving to a folder, alternative: pin Shottr's save folder and add it via "Also watch folders" (up to 3 folders).
- **Privacy-sensitive environments** → Keep "Hang copied images" off (content marked "private" by password managers is already skipped) and verify with Little Snitch/LuLu on initial setup that the line requests no network access; on corporate machines, test with Inbox mode off to verify it doesn't alter desktop behavior.
- **Multi-monitor** → If you want to use the line on a secondary display too, target that screen from the menu bar and set photo size to "small"; toggle the line-hiding behavior during fullscreen apps (presentations/games) from the "Bring the line down" setting as needed.
- **Contributing / translations** → Translations live in `.lproj` folders under `Sources/Tendedero/Resources`; run `swift scripts/check-strings.swift` to check for missing strings before opening a PR. Building from source: `scripts/build-app.sh` (Xcode is not required; builds with ad-hoc signing).

## Alternatives
- **macOS built-in floating thumbnail + desktop** — if you don't want to install any tool and only need quick access to the latest screenshot.
- **CleanShot X / Shottr / Xnip** — for true "management" needs like annotation, scrolling capture, OCR, and cloud sharing; alongside Tendedero rather than instead of it.
- **Yoink / Dropover** — for those who want a general "temporary shelf" for all kinds of files/content, not just images.
- **Paste / Maccy** — if the need is clipboard history rather than desktop decluttering.
- **Clothesline (C#/WPF port)** — for those who want the same "clothesline" concept on Windows.

## Verdict summary
- ✅ **Use:** You take lots of screenshots and don't want your desktop piling up; quickly dragging an image into a chat or file is part of your workflow; you want a free, local, privacy-friendly, and notarized tool.
- ❌ **Skip:** You want to tag and archive images or do advanced editing like OCR, annotation, or scrolling capture; you're on a macOS version older than 14; your enterprise environment requires mature, long-maintained software; or you plan to publish a fork without changing the branding.
