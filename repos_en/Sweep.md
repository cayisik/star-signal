# Sweep — Mac storage monitoring with review before removal

**Repo:** https://github.com/Lunarion31/Sweep · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Sweep is a free app that finds files using disk space and helps clean them safely. It recognizes caches, old build folders, large or duplicate files and game installs. It moves choices to the Trash rather than deleting them directly. It was made first for Mac, with separate Windows and Linux versions.

Clean Up separates two kinds of files. Items that can return, such as Homebrew, npm, pip, Cargo and Xcode caches, are marked Safe and ticked. iPhone backups, Xcode archives, installers, local AI models and old projects are only listed. A folder is not removed because it is named `build`; a real project file must be beside it.

The Mac app and Windows/Linux edition are different programs. Mac has a menu bar, command line and signed update check. The other edition uses Rust and does not update itself, so download new packages by hand.

## Use cases
- Find leftover `node_modules` and build folders in old projects.
- Review large or duplicate files.
- Remove a game through its own launcher.
- Watch free space from the menu bar.
- Separate folders Unity and Unreal can create again.
- See space used by a large local model without deleting it.
- Review settings left by a removed Windows program.

## Pros
- **A way back:** restore trashed files from Recently Removed.
- **Measured selection:** only files considered safe are ticked at first; backups and local models are left to you.
- **A protection list:** exclude important folders.
- **Three systems:** Mac, Windows and Linux packages exist; the code is GPL-3.0.
- **Removal is deliberately slow:** press and hold to confirm, reducing the chance that one wrong click moves a full list to Trash.
- **Running apps are skipped:** it does not pull a browser or development tool's cache away while open.
- **It knows about twenty project types:** Node, Rust, Python, Gradle, Flutter and game engines are checked with a 30-day quiet period.
- **Updates have another check:** a new Mac version must match Sweep's release signature, and daily checks can be turned off.

## Cons
- **No Apple notarization:** a Mac warns at first launch. The Windows version is also unsigned.
- **Space is not freed until the Trash is emptied;** easy recovery ends after that.
- **Displayed savings are not exact:** APFS clones and snapshots can reduce real gains.
- **Some areas stay hidden without Full Disk Access;** remember how broad that permission is.
- **The Ask an AI feature may use an outside provider;** review content before sending file names.
- **Clearing a cache has a cost:** packages download again and an app may start slowly. Saving a few gigabytes can delay work on slow internet.
- **It cannot know what a copy means:** one equal file may be a backup and another the path a project expects. You must choose.
- **It works in the home folder only:** it will not solve space across the system or another user's files.
- **Space may appear later:** a Time Machine snapshot can keep old files after Trash is empty.

## Repo health
- **Data as of 2026-12-30:** Stars: **432** · Forks: **22** · Open issues/PRs: **6** · Last commit: [2026-12-25](https://github.com/Lunarion31/Sweep/commit/2298ad8aee76357edbcac40b00403c2e7f249962) · Latest release: [v1.3.2](https://github.com/Lunarion31/Sweep/releases/tag/v1.3.2) (2026-12-25) · Last push: 2026-12-25 · Archived: no · [GitHub](https://github.com/Lunarion31/Sweep)
- Assessment (2026-12-30): **active** — opened on December 13, 2026, with 1.3.2 released. Main last changed on December 25. The documentation was reviewed; no disk was scanned.

## Best practices
- **Scenario:** First cleanup → **How to use:** Select only "Safe" caches, work normally for a day, then empty the Trash.
- **Scenario:** Project folder → **How to use:** Before removal, check for uncommitted Git work and that the setup command runs.
- **Scenario:** Games → **How to use:** Do not delete the folder; back up saves, then uninstall through the launcher.
- **Scenario:** Measure first → **How to use:** Scan the main folder and write down its five largest items. Start with the real cause rather than hundreds of small caches.
- **Scenario:** Protection → **How to use:** Put active projects, photo libraries, virtual machines and models on Never Touch from day one, then confirm they disappear from scans.
- **Scenario:** Copies → **How to use:** Read size, date and path together. Removing the picture inside a library may leave Photos with a missing image.
- **Scenario:** Waiting → **How to use:** Open apps and projects once after choosing. Empty Trash the next day if all is well, not at the same moment.
- **Scenario:** AI question → **How to use:** Check for customer or personal names before asking a provider. Put an uncertain file on the protected list instead of sending it.
- **Scenario:** Removing a game → **How to use:** Confirm that cloud saves are current in its launcher. Screenshots, saves and mods may live elsewhere even after its folder is clean.

## Alternatives
- **DaisyDisk** — If you want a mature visual view of space on a Mac.
- **DiskShelf** — If simple disk inspection on a Mac is enough.
- **macOS Storage** — If you want basic cleanup without another app.
- **OmniDiskSweeper** — If listing large folders by size without suggestions is enough.
- **BleachBit** — If you want an established open source cleaner for Windows and Linux.

## Verdict summary
- ✅ **Use:** If you want to review development and game files one by one and clean them through the Trash.
- ❌ **Skip:** If you need a signed company tool, one pass across all users, or deletion without questions.
