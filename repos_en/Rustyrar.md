# RustyRAR — an archive manager with previews for Windows, Linux and macOS

**Repo:** https://github.com/Sujalx77/Rustyrar · **Language:** Rust · **License:** MIT

## What does it do?
RustyRAR lets you inspect archives before extracting them. The desktop app and command-line tool share a Rust engine.

The Mac build prepares separate application and Finder Sync menu icons. The Linux guide covers multiple selection and environment settings. Open an archive in the app first to distinguish shell integration from engine behavior. Relevant files — [macos/build-app.sh](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/macos/build-app.sh) and [docs/linux-context-menu.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/docs/linux-context-menu.md).

**Setup.** See [Cargo.toml](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/Cargo.toml) for the declared environment. The dependency list includes `serde`, `serde_json`, `thiserror`, `rayon` and `walkdir`.

**Repository layout.** Of 124 files in the [inspected Git tree](https://github.com/Sujalx77/Rustyrar/tree/91678751508cbd576d00f62f6569b9099608553c), 7 sit at the root. Leading directories by file count include `desktop/` (42), `crates/` (40) and `scripts/` (10). The most frequent extensions under `desktop/` account for 14 `.tsx`, 10 `.json` and 5 `.rs` files. 2 source files match test naming patterns, including [crates/rustyrar-native/tests/linux.rs](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/crates/rustyrar-native/tests/linux.rs) and [crates/rustyrar-core/tests/archive_roundtrip.rs](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/crates/rustyrar-core/tests/archive_roundtrip.rs). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/pages.yml](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/.github/workflows/pages.yml) and [.github/workflows/release.yml](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/.github/workflows/release.yml) for triggers and runner environments.

The documentation change for v0.3.19 includes Mac download links. A packaged build does not establish parity between Finder and Windows Explorer integration.

Compare desktop and CLI extraction of a filename containing spaces. Sharing an engine does not ensure both interfaces pass the same name.

## Use cases
- Extract one file from a RAR archive.
- Share a project folder as a ZIP.
- Test backup integrity.
- List archive contents in a script.

## Pros
- Previews text, images and hexadecimal data.
- You can pause and resume long operations.
- Supports AES-256 when creating ZIP and 7z files.
- A compact progress window opens from Windows Explorer.

## Cons
- Reads RAR but cannot create it.
- The Linux setup guide requires a source build.
- The built-in browser hides unrelated files.
- Contacts GitHub at startup to check for updates.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,132** · Forks: **86** · Open issues/PRs: **2** · Last commit: [2026-12-28](https://github.com/Sujalx77/Rustyrar/commit/c8a17870a63920d289c6c95149c6dcae29efd5fb) · Latest release: [v0.3.16](https://github.com/Sujalx77/Rustyrar/releases/tag/v0.3.16) (2026-12-27) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Sujalx77/Rustyrar)
- Assessment (2026-12-27): active. A release and a code change landed on the same day.

**Development history.** The [30 commits examined on the default branch](https://github.com/Sujalx77/Rustyrar/commits/91678751508cbd576d00f62f6569b9099608553c/) span 3 distinct dates from 2026-12-28 through 2026-12-30. Of these, 2 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · 9167875](https://github.com/Sujalx77/Rustyrar/commit/91678751508cbd576d00f62f6569b9099608553c) — 6 additions and 4 deletions across 3 files. The largest line changes were in `README.md` and `website/app.js`.

- [2026-12-30 · 74df28c](https://github.com/Sujalx77/Rustyrar/commit/74df28c121959e28ab88b6ac2dadc1886b775417) — 4 additions and 4 deletions across 1 file. Files touched — `.github/workflows/macos-release.yml`.

- [2026-12-30 · 182df98](https://github.com/Sujalx77/Rustyrar/commit/182df9854fcf1cb6787e52ba3f18f87f6f788b69) — 0 additions and 1 deletions across 1 file. Files touched — `website/index.html`.

## Best practices

**Checking round-trip fidelity**

Prepare a RustyRAR sample with an empty folder, a Turkish folder name and a small image. Preserve an untouched original. Edit one element in a duplicate and save under a new name. Close the preview and reopen it. Verify unchanged areas too. A second reader matching the recipient's actual software can reveal differences hidden by the originating application.

Count files and empty directories separately. A byte comparison may miss an empty folder needed by an application later. Try single-file extraction, a complete subtree and the entire archive. Check that the first two operations create no unintended files.

- **Scenario:** Package review → **How to use:** Run `rustyrar.exe list bundle.zip` before extraction.
- **Scenario:** Large archive → **How to use:** Identify the file in preview and drag it into Explorer.
- **Scenario:** Backup → **How to use:** Test integrity and restore a sample file before deleting the original.

**Worked example.** Put two identically named texts in separate folders inside an archive. Preview the second, extract only that entry into an empty destination and read it. This separates listing, selection and directory preservation. The current download table also lists a universal macOS package alongside Windows. Linux context menus and Mac packaging follow different routes, so validate each system separately.

**Scope.** We inspected [README.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CONTRIBUTING.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/CONTRIBUTING.md) and [SECURITY.md](https://github.com/Sujalx77/Rustyrar/blob/91678751508cbd576d00f62f6569b9099608553c/SECURITY.md).

## Alternatives
A required RAR deliverable narrows the choice immediately. Support teams may care more about finding a document before extraction. Compare clicks and temporary storage with 7-Zip.

- **WinRAR** — when you need to create RAR files.
- **7-Zip** — for a long-established Windows archiver.

## Verdict summary
- ✅ **Use:** If you want visual archive inspection and scripted processing.
- ❌ **Skip:** If you need RAR creation or a prebuilt Linux installer.
