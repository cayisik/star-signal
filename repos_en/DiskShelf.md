# DiskShelf — a Windows tool for comparing disk usage and organizing files

**Repo:** https://github.com/shark2385/DiskShelf · **Language:** Rust · **License:** MIT

## What does it do?
DiskShelf is a Windows app that shows folders filling a disk and organizes files with a preview. It compares two scans to find what grew. It also lists large files, duplicates and low-space warnings. Scanning does not delete files, and changes need approval.

## Use cases
- Find the large folder on a full disk.
- Sort Downloads with rules.
- Review verified duplicate files.
- Copy a file to another disk and check it.

## Pros
- **Shows changes first:** bulk moves and renames appear before they run.
- **Compares growth:** you can find what increased between two scans.
- **Keeps the source:** `Verified Copy` checks the target and leaves the old file in place.
- **Hides report details:** redaction is on by default in CSV and JSON.

## Cons
- **The installer is unsigned:** Windows may warn; compare the SHA256 hash of your download.
- **Quarantine does not free space:** files on the same disk still occupy it, and permanent deletion is absent.
- **The forecast is limited:** Disk Weather needs at least five dates and 84 hours of data; it does not predict disk failure.
- **No scanning after exit:** scheduled work stops when the app fully closes.
- **Windows 10 and large disks are uncertain:** compatibility (#8) and memory with millions of files (#7) are open questions.

## Repo health
- **Data as of 2026-12-30:** Stars: **113** · Forks: **9** · Open issues/PRs: **5** · Last commit: [2026-12-19](https://github.com/shark2385/DiskShelf/commit/97748ca82b7b22dbfa6dc4868ef3eba5a2121d38) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/shark2385/DiskShelf)
- Assessment (2026-12-30): **quiet** — v1.0.3 can be downloaded, last changed on December 19, 2026. The documentation and items were reviewed; the app was not installed.

## Best practices
- **Scenario:** First scan → **How to use:** Choose only Downloads with `Ctrl+O` and watch time and memory.
- **Scenario:** Free space → **How to use:** Make a verified backup rather than relying on quarantine, then delete the file yourself in Windows.
- **Scenario:** Uninstall → **How to use:** Restore needed files from quarantine before removing the app.

## Alternatives
- **WizTree** — If you want to find large files quickly on NTFS.
- **WinDirStat** — If a long-used open source disk map is enough.
- **dupeGuru** — If you only need to separate duplicate files.

## Verdict summary
- ✅ **Use:** If you want to track disk growth on Windows and approve each move.
- ❌ **Skip:** If you need a signed installer, one-click permanent cleaning or scans after exit.
