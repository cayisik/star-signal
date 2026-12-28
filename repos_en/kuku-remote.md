# KuKu Remote — remote desktop access with persistent terminal sessions

**Repo:** https://github.com/kukuvm/kuku-remote · **Language:** Rust · **License:** AGPL-3.0-only

## What does it do?
KuKu Remote connects to your computer from another device or a browser. You can work through the graphical interface or open a terminal session without setting up SSH.

## Use cases
- Share a screen during an authorized support session.
- Operate an office computer from a tablet.
- Monitor a long build in the terminal.

## Pros
- You can run your own relay.
- The Lite edition needs no WebView.
- GitHub attestations let you verify official build provenance.

## Cons
- An iPhone or iPad acting as the host only supports screen sharing.
- Lite handles graphics work on the CPU.
- Hosting a relay adds maintenance work.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,924** · Forks: **224** · Open issues/PRs: **5** · Last commit: [2026-12-28](https://github.com/kukuvm/kuku-remote/commit/dfbc05ac0b5d56b801a14a4c461fb84845a862a9) · Latest release: [v0.1.9.051](https://github.com/kukuvm/kuku-remote/releases/tag/v0.1.9.051) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/kukuvm/kuku-remote)
- Assessment (2026-12-27): active. Check device roles in the edition matrix.

## Best practices
- **Scenario:** Older computer → **How to use:** Run a short Lite session and measure CPU use.
- **Scenario:** Disconnection → **How to use:** Disconnect a test terminal and resume the same session.
- **Scenario:** Support → **How to use:** Start with screen sharing alone to inspect the issue together.

## Alternatives
- **RustDesk** — to connect to an existing RustDesk server.
- **tmux + SSH** — for persistent shell sessions alone.

## Verdict summary
- ✅ **Use:** If you need desktop and terminal access across devices.
- ❌ **Skip:** If you need to control a remote iPhone directly.
