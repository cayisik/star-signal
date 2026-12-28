# Rustyard — App store for finding Rust alternatives to familiar programs

**Repo:** https://github.com/rustyardorg/rustyard · **Language:** Rust · **License:** MIT

## What does it do?
Searching for grep surfaces tools like ripgrep and highlights features you might lose when switching. The store also installs and updates applications.

## Use cases
- Comparing editors
- Discovering CLI tools
- Per-user installs
- Catalog queries through MCP

## Pros
- Search by a familiar program name.
- Downloads undergo checksum verification.
- Windows, macOS and Linux are supported.
- A REST API enables inventory integrations.

## Cons
- Only Rust applications are listed.
- Platform availability varies by app.
- Checksums say little about code quality.
- Similar commands may accept different flags.

## Repo health
- Last commit: [2026-12-27](https://github.com/rustyardorg/rustyard/commit/3f2eca6f79129900938d984d2e8f92a486fadb5f) · Stars: **1829** · Forks: 174 · Open issues/PRs: 43 · Latest release: [v0.55.0](https://github.com/rustyardorg/rustyard/releases/tag/v0.55.0) (2026-12-27)
- Assessment (2026-12-28): Active with frequent releases.

## Best practices
- **Scenario:** Search → **How to use:** Compare grep and ripgrep on a directory containing hidden files.
- **Scenario:** Editor → **How to use:** Inventory essential extensions before switching to Zed.
- **Scenario:** Rollout → **How to use:** Test an update on one account first.

## Alternatives
- **Homebrew** — for a wider range of packages.
- **Cargo** — for building Rust tools from source.

## Verdict summary
- ✅ **Use:** When evaluating Rust replacements for familiar tools.
- ❌ **Skip:** If you need to manage all system packages in one place.
