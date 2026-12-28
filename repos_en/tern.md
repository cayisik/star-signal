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
- **Data as of 2026-12-28:** Stars: **3,449** · Forks: **397** · Open issues/PRs: **749** · Last commit: [2026-12-28](https://github.com/stencil-hq/tern/commit/67f5e36973d72de5fd5e83283f3e50d53de649e0) · Latest release: [v1.0.6](https://github.com/stencil-hq/tern/releases/tag/v1.0.6) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/stencil-hq/tern)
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
