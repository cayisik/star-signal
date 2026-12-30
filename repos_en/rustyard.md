# Rustyard — App store for finding Rust alternatives to familiar programs

**Repo:** https://github.com/rustyardorg/rustyard · **Language:** Rust · **License:** MIT

## What does it do?
Rustyard is a free app store that finds and installs Rust alternatives to programs you use. Type "grep" or "vscode" and it shows options such as ripgrep or Zed, how closely they match and what they cannot do. It runs on Windows, macOS and Linux as a windowed app and a command line. Your agent can also query the catalog over MCP.

You do not need to know a Rust tool's name; enter the program you use today. Results fall into two groups: tools that can mostly replace a command and those that do a similar job differently. For example, ripgrep may cover a grep need, but every option is not the same. The comparison view is meant to show this before installation.

Rustyard also scans programs on your computer and suggests candidates. Its "Oxidize" section gives advice and does not replace everything without permission.

## Use cases
- Search for the Rust counterpart of a tool you know.
- Compare two apps feature by feature.
- Install into your user account without administrator rights.
- Update installed Rust apps together.
- Give an agent a software catalog and approved installation.
- Manage Rust tools on a server with the text-only edition.
- Discuss missing features in a team's old program before replacing it.
- Gather plugins and formats before replacing an old terminal.

## Pros
- **It shows what is missing:** drop-in replacements are separated from merely similar tools.
- **It verifies downloads:** the published checksum is checked and releases are test-installed on three systems.
- **Private:** no account, telemetry or background service.
- **A light interface:** it uses no Electron or browser engine.
- **A Turkish README** and the MIT license.
- **Going back is considered:** after `replace` sends `ls` to `eza`, `restore` returns the earlier behavior.
- **The catalog can work offline:** it does not need an account or constant link, so downloaded information can be checked in a closed environment.
- **There is a separate text edition:** a small Linux program without graphics libraries is prepared for containers and servers.
- **The catalog is open data:** use the same list through JSON or an API in your internal tool.
- **You choose the install path:** Homebrew, Scoop, `.deb`, `.rpm`, Nix and source are explained, helping an organization follow its approved package route.
- **It can live beside other managers:** the README does not ask you to stop using WinGet, Scoop or Homebrew. Install Rustyard only for comparison and keep updates elsewhere if preferred.

## Cons
- **Rust apps only:** it does not replace Homebrew or WinGet by itself.
- **A checksum is not trust:** it shows that the file did not change, not that the app is harmless.
- **A community registry:** an app can be added with a four-line PR, so still check the source.
- **Replacing commands can surprise you:** if `eza` takes the place of `ls`, scripts may receive different output.
- **Some channels are not ready:** WinGet and AUR packages are still waiting for acceptance, according to the README.
- **Very young:** it reached 0.57 in two weeks and is not 1.0.
- **Being written in Rust is not enough:** compare speed, care, plugins and format support. You may lose a feature that worked for years in the old tool.
- **Catalog warnings deserve review:** an open item flags one application (#838). Inspect source and latest release instead of installing because of a badge.
- **Bulk updates have broad effects:** changes to separate programs on one day can hide which package caused a fault.
- **One category may hide different needs:** "terminal" results may look alike, but you must separate remote sessions, tabs and plugins. A catalog score does not know your work.

## Repo health
- **Data as of 2026-12-30:** Stars: **2,028** · Forks: **196** · Open issues/PRs: **62** · Last commit: [2026-12-30](https://github.com/rustyardorg/rustyard/commit/2b68c1e3ce86a6f7d1e92e117e4f5c9e40ad2ac6) · Latest release: [v0.57.0](https://github.com/rustyardorg/rustyard/releases/tag/v0.57.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/rustyardorg/rustyard)
- Assessment (2026-12-30): **very active** — opened on December 14, 2026; most open PRs add apps to the catalog. The documentation was reviewed; nothing was installed.

## Best practices
- **Scenario:** Switching tools → **How to use:** Look at gaps with `rustyard compare` first and use both for two weeks before deleting the old one.
- **Scenario:** Script safety → **How to use:** Test your automation before `rustyard replace`; go back with `restore` if there is trouble.
- **Scenario:** Installing with an agent → **How to use:** Do not approve before comparing its choice with the app's GitHub page and publisher.
- **Scenario:** Teams → **How to use:** Write down app versions and try a bulk update on one computer first.
- **Scenario:** Daily terminal → **How to use:** Do not replace `ls`, `grep` and an editor together. Use one for a week and record scripts that depend on old output.
- **Scenario:** Trust check → **How to use:** See the official page, license, maintenance date and download hash. A match in Rustyard does not remove your review of its publisher.
- **Scenario:** Agent suggestion → **How to use:** Ask for "what can't it do?" as well as strengths, then compare those gaps with your present workflow.
- **Scenario:** Team move → **How to use:** Have three people do the same real task and count documentation visits in old and new tools. Do not decide by launch time alone.
- **Scenario:** Updating → **How to use:** List results before applying them, upgrade critical apps one by one and write down how to return to the prior version.

## Alternatives
- **Homebrew** — If you will also manage tools not written in Rust.
- **WinGet / Scoop** — If you want a broad, established package source on Windows.
- **Cargo** — If you will compile a Rust tool from source yourself.
- **mise** — If you want to manage certain versions per project rather than browse an app catalog.
- **Nix** — If you need all tool versions in a setup that can be rebuilt.

## Verdict summary
- ✅ **Use:** If you are looking for Rust alternatives to familiar tools and want to see their gaps before trying them.
- ❌ **Skip:** If you need one place for all system packages or a company-approved store.
