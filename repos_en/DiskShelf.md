# DiskShelf — a Windows tool for comparing disk usage and organizing files

**Repo:** https://github.com/shark2385/DiskShelf · **Language:** Rust · **License:** MIT

## What does it do?
DiskShelf is a Windows app that shows folders filling a disk and organizes files with a preview. It compares two scans to find what grew. It also lists large files, duplicates and low-space warnings. Scanning does not delete files, and changes need approval.

A treemap draws folders as boxes by size. Large boxes use more space, and filters narrow by name, date, type or size. A first scan shows today. The second is more useful because comparison shows which folder grew last week.

Disk Weather sounds like a forecast but describes disk use, not possible hardware failure. Duplicate search groups files and asks which to keep. Checking each group may feel slow, but it is safer than moving the wrong version of a photo.

`Verified Copy` checks a copy on another drive but does not delete the source. You then have two files and still no free space on the first drive. Open the new copy, then deliberately remove the old one in Windows. This extra step gives time to notice a wrong destination.

## Use cases
- Find the large folder on a full disk.
- Sort Downloads with rules.
- Review verified duplicate files.
- Copy a file to another disk and check it.
- Follow weekly growth of a game or video folder.
- Rename many files by a rule after a preview.
- Send support a disk report with hidden paths.

## Pros
- **Shows changes first:** bulk moves and renames appear before they run.
- **Compares growth:** you can find what increased between two scans.
- **Keeps the source:** `Verified Copy` checks the target and leaves the old file in place.
- **Hides report details:** redaction is on by default in CSV and JSON.
- **A cancelled scan keeps the old one:** the last complete result remains after an unfinished refresh.
- **Name conflicts are not overwritten:** files may be skipped or given a number.
- **Recovery has its own screen:** eligible quarantined files return one at a time or together.
- **Share cards are simpler:** they remove drive identity, while reports hide paths by default.

## Cons
- **The installer is unsigned:** Windows may warn; compare the SHA256 hash of your download.
- **Quarantine does not free space:** files on the same disk still occupy it, and permanent deletion is absent.
- **The forecast is limited:** Disk Weather needs at least five dates and 84 hours of data; it does not predict disk failure.
- **No scanning after exit:** scheduled work stops when the app fully closes.
- **Windows 10 and large disks are uncertain:** compatibility (#8) and memory with millions of files (#7) are open questions.
- **It does not finish permanent cleanup:** moving to quarantine on one drive frees no space. Delete the final file yourself in Windows.
- **Hiding can be disabled:** a report may then reveal your user name and project folders.
- **A new project handles files widely:** keep a separate backup before bulk moves; a restore screen is not a backup.

## Repo health
- **Data as of 2026-12-30:** Stars: **113** · Forks: **9** · Open issues/PRs: **5** · Last commit: [2026-12-19](https://github.com/shark2385/DiskShelf/commit/97748ca82b7b22dbfa6dc4868ef3eba5a2121d38) · Latest release: none · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/shark2385/DiskShelf)
- Assessment (2026-12-30): **quiet** — v1.0.3 can be downloaded, last changed on December 19, 2026. The documentation and items were reviewed; the app was not installed.

## Best practices
- **Scenario:** First scan → **How to use:** Choose only Downloads with `Ctrl+O` and watch time and memory.
- **Scenario:** Free space → **How to use:** Make a verified backup rather than relying on quarantine, then delete the file yourself in Windows.
- **Scenario:** Uninstall → **How to use:** Restore needed files from quarantine before removing the app.
- **Scenario:** Download → **How to use:** Compare the installer with `SHA256SUMS.txt` from its release. Do not pass an unsigned warning if hashes differ.
- **Scenario:** Package → **How to use:** Install Setup or MSI, not both. Setup can fetch missing WebView2 and is easier for a first use.
- **Scenario:** Copies → **How to use:** Check capture details and folders for two similar photos. Do not treat the only copy in a backup as unwanted.
- **Scenario:** Rules → **How to use:** Review destination and names on ten files, then expand. Do not organize a full disk as the first job.
- **Scenario:** Trend → **How to use:** Note the day you downloaded a large game. A five-day estimate may mistake it for steady growth.
- **Scenario:** Report → **How to use:** Open the CSV before sending. Search for user names, customer folders and drive names.
- **Scenario:** Schedules → **How to use:** Choose a time when both computer and app are open. Do not expect work after a full exit; check the last scan time next day.
- **Scenario:** Large archive → **How to use:** Measure memory on a folder of 10,000 files before a full drive. Millions remain an open question, so do not stretch a small result.
- **Scenario:** Quarantine → **How to use:** Open programs that used moved files and look for missing-file messages. A file unused for a week is not always unwanted.

## Alternatives
- **WizTree** — If you want to find large files quickly on NTFS.
- **WinDirStat** — If a long-used open source disk map is enough.
- **dupeGuru** — If you only need to separate duplicate files.
- **SpaceSniffer** — If a boxed disk map and quick review on Windows are enough.
- **TreeSize Free** — If you prefer folder sizes in a familiar ordered list.

## Verdict summary
- ✅ **Use:** If you want to track disk growth on Windows and approve each move.
- ❌ **Skip:** If you need a signed installer, one-click permanent cleaning or scans after exit.
