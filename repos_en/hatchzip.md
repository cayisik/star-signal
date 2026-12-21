# HatchZip — archive extractor that reuses the disk space occupied by the archive while unpacking

**Repo:** https://github.com/xevrion/hatchzip · **Language:** Rust · **License:** MIT or Apache-2.0 (UnRAR component has a separate license)

## What does it do?
HatchZip is a desktop app and CLI for extracting ZIP, 7z, RAR, tar, and split archives on Windows, macOS, and Linux. As it extracts files, it deletes the consumed portions of the archive, avoiding the need to hold both the archive and all extracted outputs simultaneously on the same disk. This saves space, though backups and safety checks are critical because the archive is progressively destroyed.

## Use cases
- Extracting large archives on disks with limited free space
- Handling ZIP/7z/tar and multi-part archives via GUI or CLI
- Checking required space before extraction with `hatchzip check`
- Resuming interrupted or crashed extractions from where they left off
- Using normal extraction mode when the archive must be preserved

## Pros
- Can eliminate the need for both the archive and full extracted output to coexist on disk
- Includes pre-extraction space planning, free-space buffering, and per-file CRC verification
- According to the project, each archive segment is deleted only after the extracted file is safely written to disk; supports resuming after interruption
- Provides GUI/CLI builds and multiple package formats for Windows, macOS, and Linux
- Releases include SHA-256 checksums and instructions for verifying signed build provenance

## Cons
- In default mode the archive is progressively deleted; a wrong target or failure can cause hard-to-recover data loss. Prefer `--verify-first` or `--keep-archive` for important archives
- Very new project: repo created October 21, 2026, with limited real-world track record
- Windows and macOS distributions are not yet code-signed; OS security warnings may appear
- RAR support relies on UnRAR under separate license terms; review this license before commercial or redistribution use
- Speed and disk-savings benchmarks are based on the developer's tests on specific hardware and archives; identical results are not guaranteed on every system
- v0.1.5 introduces security fixes; earlier versions had reported risks of file deletion/modification and external symlink creation via crafted state files alongside archives

## Repo health
- **Live (2026-12-03):** Stars: **3,333** · Forks: **118** · Open issues/PRs: **13** · Last push: 2026-12-03 · Latest release: **v0.1.12** (2026-11-29)
- Last commit: **October 25, 2026** · Stars: **2,071** · Open issues: **3** · Latest release: **v0.1.5 (October 25, 2026)**
- Assessment: **Active, early stage.** Updating rapidly; the latest release addresses high-severity security advisories. Use only v0.1.5 or newer.

## Best practices
- **Important/single-copy archive:** Back it up to another disk first; use `--verify-first` or extract normally with `--keep-archive`.
- **Checking disk space:** Run `hatchzip check <archive>` to inspect the plan without modifying files.
- **Archive from an untrusted source:** Use an up-to-date release; especially avoid older versions due to state files bundled alongside archives.
- **Installation:** Download only from GitHub Releases or the project's official website; verify checksums and build provenance.
- **RAR or commercial distribution:** Review UnRAR's separate license terms beforehand.

## Alternatives
- **7-Zip** — ubiquitous, mature extractor when you want to keep a copy of the archive.
- **PeaZip** — for multi-format, cross-platform GUI and traditional extraction workflows.
- **unzip / tar** — for simple ZIP/tar tasks on Unix when you have sufficient disk space.

## Verdict summary
- ✅ **Use:** If you don't have enough free space to match the archive size and accept the archive being consumed during extraction to save space; use an up-to-date release and keep a backup.
- ❌ **Skip:** If the archive is your only copy, data loss is unacceptable, or code-signed installers are required; make a copy first or choose a traditional extractor.
