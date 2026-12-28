# tern — A persistent terminal workspace with built-in file viewers

**Repo:** https://github.com/stencil-hq/tern · **Language:** Rust · **License:** MIT

## What does it do?
Tern runs shells in a background service for each user. Reopen the window and put the source file and Markdown notes beside the build log.

## Use cases
- Monitor a long build.
- Reconnect to a remote server session.

## Pros
- The editor marks Git changes in the gutter.
- The CLI can split panes and capture output.

## Cons
- Saved scrollback may retain sensitive output.
- Restoring the screen after a reboot does not guarantee job continuity.

## Repo health
- Last commit: [2026-12-27](https://github.com/stencil-hq/tern/commit/cdbd31cad1e033cac9196fff70bcde181042297a) · Stars: **3409** · Forks: 384 · Open issues/PRs: 647 · Latest release: [v1.0.5](https://github.com/stencil-hq/tern/releases/tag/v1.0.5) (2026-12-27)
- Assessment (2026-12-28): Active. In-place service upgrades that preserve shells are documented for macOS and Linux.

## Best practices
- **Scenario:** Continuity → **How to use:** Start a counter, close the window and check that it advanced when you return.
- **Scenario:** Bug report → **How to use:** Remove private paths from tern capture output before sharing.

## Alternatives
- **tmux** — for text sessions over SSH.
- **WezTerm** — for Lua terminal configuration.

## Verdict summary
- ✅ **Use:** If you review code and logs together in persistent panes.
- ❌ **Skip:** If you only need a server-side text interface.
