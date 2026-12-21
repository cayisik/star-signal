# finder-menu — Swift extension that adds missing actions like "New File, Open Terminal Here" to the macOS Finder context menu

**Repo:** https://github.com/nikgrbn/finder-menu · **Language:** Swift · **License:** MIT

## What does it do?
A Finder Sync extension + small helper app installed into macOS Finder. When you right-click empty space in a folder, it adds the following actions to Finder's native context menu: **New File…** (can be saved as a template), **Open Terminal Here** (iTerm2/Ghostty/Warp/WezTerm/kitty/Alacritty/Terminal), **Open Folder With ▸** (VS Code, Cursor, Zed, JetBrains, Xcode…), **Copy Path**, **Copy Name**, and **Go to Parent Folder**. Compiled locally on the user's own Mac, with no networking code or telemetry.

## Use cases
- Developer daily workflow: opening a terminal or editor in a folder — no more navigating the Services submenu
- Quick file creation: saving commonly used filenames like `notes.md`, `main.py`, `.env` as templates
- Path copying: pasting into terminal/chat via Copy Path / Copy Name
- Navigating up a level: going to the parent folder even when the Back button is grayed out in windows opened with `open .`
- Working on external drives / network shares (SMB): the menu appears on those volumes as well
- Multilingual teams: 11-language support (community translations)

## Pros
- Hits the exact need: the long-requested "New File + Terminal Here" duo on macOS, integrated natively into Finder's own menu
- Solid security design: no networking code, no telemetry; ~900 lines of Swift + 185 lines of shell — readable size; sandboxed extension; verifies `findermenu://` links via code signature and ignores foreign-origin calls
- Minimal permissions: only Finder automation control for Go to Parent Folder; does not ask for Full Disk Access/Accessibility
- Easy installation: `brew install nikgrbn/tap/finder-menu && finder-menu enable`; no standalone app — Finder loads the extension directly
- Configurable: choose which menu items appear, terminal selection (`finder-menu terminal Ghostty`), icons, external drives
- Active development + community contributions: 9 translations in the first week, PRs like VSCodium support; includes tests + CI

## Cons
- Very young: released Oct 9, 2026 (≈6 days old), single developer; v1.x but no track record of maturity yet
- Does not work in cloud folders: macOS does not display extension menus in iCloud Drive, Dropbox, OneDrive, or Google Drive (File Provider) folders — platform limitation, issue #29 open
- Not notarized: requires local compilation + local signing on each install (Xcode/build tools); permissions are re-prompted upon reinstall
- Fixed action set: cannot add your own shell scripts/AppleScripts (tools like Service Station do that)
- Requires macOS 13+; Go to Parent Folder prompts for Finder control permission on first use
- No auto-updates (intentional: no networking code) — `brew update && brew upgrade` + `finder-menu enable` must be run manually
- Minor side effect: drives where the extension runs get a Finder Menu icon in the Finder sidebar (issue #14; can be disabled in settings)

## Repo health
- **Live (2026-12-03):** Stars: **583** · Forks: **42** · Open issues/PRs: **13** · Last push: 2026-10-16 · Latest release: **v1.5.6** (2026-10-16)
- Last commit: Oct 14, 2026 (yesterday) · Stars: ~434 · Forks: ~27 · Open issues: 2 · Open PRs: 4
- Latest release: v1.5.5 (Oct 14, 2026) · 71 commits · Created Oct 9, 2026 (≈6 days old)
- Assessment: **very active but very young** (reached 1.5.x in the first week, translation PRs flowing in; single-developer risk)

## Best practices
- **Scenario:** Developer setup → **How to use:** `brew install nikgrbn/tap/finder-menu && finder-menu enable`; set your preferred terminal (`finder-menu terminal Ghostty`); save frequently used file types via "Save as template" in the New File dialog (`.env`, `notes.md`)
- **Scenario:** Security awareness → **How to use:** Read `install.sh` and the ~185 lines of shell under `scripts/` before installing (the README recommends this); verify for yourself that there is no networking code; expect permission re-prompts on reinstall due to local signing
- **Scenario:** Update management → **How to use:** Make `brew update && brew upgrade finder-menu && finder-menu enable` a habit (skipping brew update can delay new releases by a day); if installed from source, run `git pull && ./install.sh`
- **Scenario:** Troubleshooting → **How to use:** If the menu doesn't appear, hold ⌥ and right-click Finder in the Dock → Relaunch; verify it is enabled under System Settings → Login Items & Extensions → Finder extensions
- **Scenario:** Need in cloud folders → **How to use:** Accept upfront that the menu won't appear in iCloud/Dropbox/OneDrive folders (issue #29); use an Automator Service or an alternative app for those folders

## Alternatives
- **New File Menu (App Store, free)** — notarized, App Store trust; focused only on new files, and forums report it "stops working after a while"
- **rightNova** — 16 file types + starter contents (HTML5 boilerplate, Python `__main__`, etc.); lives in the menu bar, sandboxed
- **Automator Services (native)** — for those who don't want third-party apps; free, but buried under the Services submenu
- **Service Station** — for power users who want to add their own scripts/AppleScripts to the context menu
- **Keyboard Maestro / Raycast** — if you want a broader automation platform instead of a single-purpose tool (Raycast has the Easy New File extension)

## Verdict summary
- ✅ **Use:** You have a daily developer workflow on Mac and frequently open terminals/editors or create files in Finder; you prefer a readable, network-free, small tool; you use Homebrew
- ❌ **Skip:** Cloud folders like iCloud/Dropbox are your primary workspace (doesn't work); a notarized App Store app is required; you want to add your own custom scripts to the menu; you can't accept the single-developer/6-day-old project risk
