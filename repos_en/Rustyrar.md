# RustyRAR — an archive manager with previews for Windows and Linux

**Repo:** https://github.com/Sujalx77/Rustyrar · **Language:** Rust · **License:** MIT

## What does it do?
RustyRAR lets you inspect archives before extracting them. The desktop app and command-line tool share a Rust engine.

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

## Best practices
- **Scenario:** Package review → **How to use:** Run `rustyrar.exe list bundle.zip` before extraction.
- **Scenario:** Large archive → **How to use:** Identify the file in preview and drag it into Explorer.
- **Scenario:** Backup → **How to use:** Test integrity and restore a sample file before deleting the original.

## Alternatives
- **WinRAR** — when you need to create RAR files.
- **7-Zip** — for a long-established Windows archiver.

## Verdict summary
- ✅ **Use:** If you want visual archive inspection and scripted processing.
- ❌ **Skip:** If you need RAR creation or a prebuilt Linux installer.
