# tinycast — a local, open-source macOS application launcher written in Swift

**Repo:** https://github.com/abue-ammar/tinycast · **Language:** Swift · **License:** AGPL-3.0 (GitHub API shows NOASSERTION; the LICENSE file is AGPL-3.0, and the README states the same)

## What does it do?
Tinycast is a single-shortcut command palette for macOS: it launches apps, searches files, manages windows, and provides clipboard history, snippets, notes, quick links, and a calculator; it can also run Raycast extensions (`.rayconfig`). Written in SwiftUI + AppKit with zero dependencies, no Electron, no telemetry, and no account required, it serves as a local alternative to Raycast/Alfred. Install via `brew install --cask tinycast` (or `tinycast@beta`); macOS 26+ and Apple silicon are required, with v0.19.1 as the last supported release for Intel.

**Repository layout.** Of 1641 files in the [inspected Git tree](https://github.com/abue-ammar/tinycast/tree/13909294168d6b45c63fd1c87a3b911052e7b95b), 12 sit at the root. Leading directories by file count include `Tinycast/` (1021), `Tests/` (246) and `website/` (177). The most frequent extensions under `Tinycast/` account for 958 `.swift`, 25 `.json` and 22 `.svg` files. 253 source files match test naming patterns, including [Tests/TinycastTests/App/AppSuite.swift](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/Tests/TinycastTests/App/AppSuite.swift) and [Tests/TinycastTests/Support/Fixture.swift](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/Tests/TinycastTests/Support/Fixture.swift). This counts files, not test cases or coverage. There are 6 GitHub Actions definitions. See [.github/workflows/triage.yml](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/.github/workflows/triage.yml) and [.github/workflows/release.yml](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/.github/workflows/release.yml) for triggers and runner environments.

## Use cases
- macOS users looking for a free, open-source, completely local alternative to Raycast/Alfred
- Handling app launching + file search + calculator + window tiling from a single palette
- Consolidating clipboard history, snippets, and notes into one app
- Migrating extensions from Raycast v2 via `.rayconfig` export
- Privacy-focused setups: no telemetry, no account, data stays on the Mac
- Developers looking for a clean macOS Swift/SwiftUI codebase to study or contribute to

## Pros
- Native Swift, zero dependencies, no Electron; community measurements report under 100 MB memory usage
- No telemetry, no account, free; easy installation via Homebrew cask and notarized DMG
- Broad feature set: launcher, clipboard history, window management, snippets, notes, calculator, quick links, Raycast extensions, AI commands
- Very active development: created 2026-06-29, reached 10.6K+ stars in 6 months
- Low issue count (6 open issues) and clear product boundaries: `docs/not-planned.md` explicitly lists what it won't build and why
- AGPL-3.0: inspect the code or maintain your own fork

## Cons
- macOS 26+ required; Sonoma/Sequoia users are left out (last Sequoia build was 0.9.7), and official Intel support ended at v0.19.1
- Clipboard history is unencrypted, and items copied from menu bar helpers (e.g., the Passwords menu) aren't caught by the blocklist—be careful with sensitive data
- Raycast extension support is incomplete; no import from Alfred or older Raycast (v1) exports
- Input method (IME) bugs are officially not fixed; shortcuts may misfire on non-US QWERTY keyboard layouts (`tinycast-cn` fork is recommended for Chinese)
- Intentionally minimal: no search history, no fuzzy search in clipboard search, no full window-manager feature set, no theme editor
- AGPL-3.0 license is restrictive for commercial/proprietary derivatives; the project is young (6 months old) and changing fast

## Repo health
- **Data as of 2026-12-22:** Stars: **10,658** · Forks: **706** · Open issues/PRs: **5** · Last commit: **2026-12-21** · Latest release: **v0.22.0** (2026-12-18) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-21, latest release v0.22.0 (2026-12-18) and last push 2026-12-21 keep near-daily commits and a release-every-3-days pace going.

## Best practices
- **Testing migration from Raycast:** Install via `brew install --cask tinycast` without deleting Raycast first → import your Raycast v2 `.rayconfig` → test critical extensions one by one; keep Raycast around for a bit for any missing ones.
- **Safe clipboard history:** Add sensitive apps (password managers, banking) to the blocklist under Settings → Clipboard; keep in mind menu bar helpers can still be captured, and clear history manually after sensitive copies.
- **Managed/restricted corporate Macs:** If the in-app updater can't write to the Applications folder, install and update via Homebrew; test betas via the separate cask (`tinycast@beta`).
- **Non-US QWERTY keyboard layouts:** Test snippet, paste, and emoji shortcuts; remap custom shortcuts if issues occur, or check forks like `tinycast-cn`.
- **Contributing/development:** The codebase is SwiftUI + AppKit, Swift 6.4; read `docs/not-planned.md` and `AGENTS.md`/`CONTRIBUTING.md` before proposing changes, as out-of-scope requests are rejected.

**Worked example.** Check paths for duplicate app names. Move a copy and observe indexing latency. Confirm the shortcut still opens the intended version.

Related source — [Package.swift](https://github.com/abue-ammar/tinycast/blob/13909294168d6b45c63fd1c87a3b911052e7b95b/Package.swift).

## Alternatives
- **Raycast** — if you need a mature ecosystem, complete extension support, and team features (assuming account/telemetry and cloud dependency are acceptable)
- **Alfred** — for classic desktop power users relying on years of polish, powerful workflows, and a one-time Powerpack purchase
- **Maccy / Ice / Loop** — lightweight single-purpose tools if you only want clipboard history, menu bar management, or window management
- **tinycast-cn (fork)** — for users relying on CJK IMEs (Chinese/Japanese) or needing Chinese app-name search
- **redcast (fork)** — community fork for those who want more features beyond Tinycast's tight scope (does not track upstream)
- **Spotlight (macOS 26)** — requires no extra install if basic app/file search is enough

## Verdict summary
- ✅ **Use if:** You have a macOS 26+ Apple silicon Mac, want a free, open-source, telemetry-free local alternative to Raycast/Alfred, and want clipboard history, window management, and snippets in a single palette.
- ❌ **Skip if:** You're on pre-macOS 26 or an Intel Mac; AGPL-3.0 is unsuitable for proprietary/closed commercial derivatives; encrypted clipboard history is a requirement; you depend on Raycast's full extension ecosystem or need solid IME/non-US keyboard support.
