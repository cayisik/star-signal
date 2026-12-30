# HatchZip — archive extractor that reuses the disk space occupied by the archive while unpacking

**Repo:** https://github.com/xevrion/hatchzip · **Language:** Rust · **License:** MIT or Apache-2.0 (UnRAR component has a separate license)

## What does it do?
HatchZip is a desktop app and CLI for extracting ZIP, 7z, RAR, tar, and split archives on Windows, macOS, and Linux. As it extracts files, it deletes the consumed portions of the archive, avoiding the need to hold both the archive and all extracted outputs simultaneously on the same disk. This saves space, though backups and safety checks are critical because the archive is progressively destroyed.

**Setup.** See [Cargo.toml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/Cargo.toml) for the declared environment. Version constraint — `Rust 1.95`. The dependency list includes `hatchzip-core`, `anyhow`, `serde`, `serde_json` and `sevenz-rust2`.

**Repository layout.** Of 1560 files in the [inspected Git tree](https://github.com/xevrion/hatchzip/tree/27536235376a2b27e1c39be5b1e1d3b1bf36024d), 29 sit at the root. Leading directories by file count include `crates/` (413), `vendor/` (350) and `fuzz/` (245). The most frequent extensions under `crates/` account for 229 `.rs`, 46 `.rar` and 32 `.7z` files. 119 source files match test naming patterns, including [updater/tests/proxy.rs](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/updater/tests/proxy.rs) and [updater/tests/updates.rs](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/updater/tests/updates.rs). This counts files, not test cases or coverage. There are 15 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/.github/workflows/ci.yml) and [.github/workflows/fuzz.yml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/.github/workflows/fuzz.yml) for triggers and runner environments.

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
- **Data as of 2026-12-22:** Stars: **3,939** · Forks: **152** · Open issues/PRs: **20** · Last commit: **2026-12-22** · Latest release: **v0.2.0** (2026-12-15) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — there is a fresh commit and push 2026-12-22, latest release v0.2.0 came out on 15 December 2026; weekly release pace continues.

**Development history.** The [30 commits examined on the default branch](https://github.com/xevrion/hatchzip/commits/27536235376a2b27e1c39be5b1e1d3b1bf36024d/) span 2 distinct dates from 2026-12-29 through 2026-12-30. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · 2753623](https://github.com/xevrion/hatchzip/commit/27536235376a2b27e1c39be5b1e1d3b1bf36024d) — 267 additions and 19 deletions across 10 files. The largest line changes were in `crates/shell/src/platform/linux.rs` and `packaging/linux/check-installed.sh`.

- [2026-12-30 · 8230983](https://github.com/xevrion/hatchzip/commit/8230983f5ddeac94ebb7f03673c18700265d3a5a) — 540 additions and 311 deletions across 95 files. The largest line changes were in `assets/icon/hatchzip.svg` and `packaging/linux/icons/hicolor/scalable/apps/io.github.xevrion.hatchzip.svg`.

- [2026-12-30 · 2896024](https://github.com/xevrion/hatchzip/commit/2896024ce9b04338f0116c420c9a7f4d4c8d9458) — 1449 additions and 37 deletions across 31 files. The largest line changes were in `crates/gui/src/recovery.rs` and `crates/gui/tests/ui.rs`.

## Best practices

**Checking round-trip fidelity**

For HatchZip, measure archive size and available destination space on the same disk. Preserve an untouched original. Edit one element in a duplicate and save under a new name. Close the preview and reopen it. Verify unchanged areas too. A second reader matching the recipient's actual software can reveal differences hidden by the originating application.

Check naming collisions using Turkish characters, dates and a long folder path. Keep an input-to-output map for batches. Equal size cannot prove identical content. Rewritten metadata can also change size without a visible difference. Identify the property to preserve and verify that property directly.

- **Important/single-copy archive:** Back it up to another disk first; use `--verify-first` or extract normally with `--keep-archive`.
- **Checking disk space:** Run `hatchzip check <archive>` to inspect the plan without modifying files.
- **Archive from an untrusted source:** Use an up-to-date release; especially avoid older versions due to state files bundled alongside archives.
- **Installation:** Download only from GitHub Releases or the project's official website; verify checksums and build provenance.
- **RAR or commercial distribution:** Review UnRAR's separate license terms beforehand.

**Worked example.** Use a disposable archive copy. Record compressed size, unpacked total and minimum free space throughout extraction. Compare peak space needs with a conventional extractor. Check recovery after interruption before entrusting the only backup to this workflow.

Related source — [Cargo.toml](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/Cargo.toml).

**Scope.** We inspected [README.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/CONTRIBUTING.md) and [ROADMAP.md](https://github.com/xevrion/hatchzip/blob/27536235376a2b27e1c39be5b1e1d3b1bf36024d/ROADMAP.md).

## Alternatives
- **7-Zip** — ubiquitous, mature extractor when you want to keep a copy of the archive.
- **PeaZip** — for multi-format, cross-platform GUI and traditional extraction workflows.
- **unzip / tar** — for simple ZIP/tar tasks on Unix when you have sufficient disk space.

## Verdict summary
- ✅ **Use:** If you don't have enough free space to match the archive size and accept the archive being consumed during extraction to save space; use an up-to-date release and keep a backup.
- ❌ **Skip:** If the archive is your only copy, data loss is unacceptable, or code-signed installers are required; make a copy first or choose a traditional extractor.
