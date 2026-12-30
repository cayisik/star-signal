# Rustyard — App store for finding Rust alternatives to familiar programs

**Repo:** https://github.com/rustyardorg/rustyard · **Language:** Rust · **License:** MIT

## What does it do?
Rustyard is a free app store that finds and installs Rust alternatives to programs you use. Type "grep" or "vscode" and it shows options such as ripgrep or Zed, how closely they match and what they cannot do. It runs on Windows, macOS and Linux as a windowed app and a command line. Your agent can also query the catalog over MCP.

## Use cases
- Search for the Rust counterpart of a tool you know.
- Compare two apps feature by feature.
- Install into your user account without administrator rights.
- Update installed Rust apps together.
- Give an agent a software catalog and approved installation.

## Pros
- **It shows what is missing:** drop-in replacements are separated from merely similar tools.
- **It verifies downloads:** the published checksum is checked and releases are test-installed on three systems.
- **Private:** no account, telemetry or background service.
- **A light interface:** it uses no Electron or browser engine.
- **A Turkish README** and the MIT license.

## Cons
- **Rust apps only:** it does not replace Homebrew or WinGet by itself.
- **A checksum is not trust:** it shows that the file did not change, not that the app is harmless.
- **A community registry:** an app can be added with a four-line PR, so still check the source.
- **Replacing commands can surprise you:** if `eza` takes the place of `ls`, scripts may receive different output.
- **Some channels are not ready:** WinGet and AUR packages are still waiting for acceptance, according to the README.
- **Very young:** it reached 0.57 in two weeks and is not 1.0.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,028** · Forks: **196** · Open issues/PRs: **62** · Last commit: [2026-12-30](https://github.com/rustyardorg/rustyard/commit/2b68c1e3ce86a6f7d1e92e117e4f5c9e40ad2ac6) · Latest release: [v0.57.0](https://github.com/rustyardorg/rustyard/releases/tag/v0.57.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/rustyardorg/rustyard)
- Assessment (2026-12-30): **very active** — opened on December 14, 2026; most open PRs add apps to the catalog. The documentation was reviewed; nothing was installed.

## Best practices
- **Scenario:** Switching tools → **How to use:** Look at gaps with `rustyard compare` first and use both for two weeks before deleting the old one.
- **Scenario:** Script safety → **How to use:** Test your automation before `rustyard replace`; go back with `restore` if there is trouble.
- **Scenario:** Installing with an agent → **How to use:** Do not approve before comparing its choice with the app's GitHub page and publisher.
- **Scenario:** Teams → **How to use:** Write down app versions and try a bulk update on one computer first.

## Alternatives
- **Homebrew** — If you will also manage tools not written in Rust.
- **WinGet / Scoop** — If you want a broad, established package source on Windows.
- **Cargo** — If you will compile a Rust tool from source yourself.

## Verdict summary
- ✅ **Use:** If you are looking for Rust alternatives to familiar tools and want to see their gaps before trying them.
- ❌ **Skip:** If you need one place for all system packages or a company-approved store.
