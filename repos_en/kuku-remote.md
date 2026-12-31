# KuKu Remote — remote desktop access with persistent terminal sessions

**Repo:** https://github.com/kukuvm/kuku-remote · **Language:** Rust · **License:** AGPL-3.0-only

## What does it do?
KuKu Remote connects to your computer from another device or a browser. You can work through the graphical interface or open a terminal session without setting up SSH.

The web build selects bundled plugins through readBundledPluginIds. When a desktop feature is missing in the browser, check whether both clients include its plugin. Match platform fixes in the changelog to the client version. Relevant files — [CHANGELOG.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/CHANGELOG.md) and [vite.web.config.ts](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/vite.web.config.ts).

**Setup.** See [package.json](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/package.json) for the declared environment. The dependency list includes `@fontsource-variable/inter`, `@tauri-apps/api`, `class-variance-authority`, `cn` and `jsqr`. Package scripts include `dev`, `dev:no-cloud`, `dev:web` and `build`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 821 files in the [inspected Git tree](https://github.com/kukuvm/kuku-remote/tree/203defbb76e95fcc6083f8401c2e2d0ee57e734a), 28 sit at the root. Leading directories by file count include `src/` (322), `src-tauri/` (122) and `crate/` (84). The most frequent extensions under `src/` account for 205 `.ts`, 100 `.tsx` and 12 `.json` files. 125 source files match test naming patterns, including [scripts/legacyCssCompat.test.ts](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/scripts/legacyCssCompat.test.ts) and [src/utils/appLock.test.ts](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/src/utils/appLock.test.ts). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/.github/workflows/ci.yml) and [.github/workflows/release.yml](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/.github/workflows/release.yml) for triggers and runner environments.

Recent GNOME Wayland clipboard work warrants testing text independently of file transfer. Use different words in each direction to distinguish an old clipboard value from a successful new copy.

Fitting a remote screen on a tablet differs from changing host resolution. Compare the resulting window positions after reconnecting.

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

**Development history.** The [30 commits examined on the default branch](https://github.com/kukuvm/kuku-remote/commits/203defbb76e95fcc6083f8401c2e2d0ee57e734a/) span 6 distinct dates from 2026-12-25 through 2026-12-30. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-12-30 · 203defb](https://github.com/kukuvm/kuku-remote/commit/203defbb76e95fcc6083f8401c2e2d0ee57e734a) — 3233 additions and 480 deletions across 28 files. The largest line changes were in `backend/src/desktop_host_linux.rs` and `src/utils/h264Decoder.test.ts`.

- [2026-12-30 · f4991bb](https://github.com/kukuvm/kuku-remote/commit/f4991bbd936d42cac2d138e17426f98f1f3b9c7e) — 3 additions and 3 deletions across 1 file. Files touched — `crate/tests/p2p_lan_regression_matrix.rs`.

- [2026-12-30 · 95ea5dd](https://github.com/kukuvm/kuku-remote/commit/95ea5ddbc8ff943e4c5fca80f6eee503c9ab0378) — 4806 additions and 620 deletions across 50 files. The largest line changes were in `backend/src/win_vdd.rs` and `crate/src/client.rs`.

## Best practices

**Consistency after interruptions**

For KuKu Remote, give display, clipboard and terminal their own rows under the same connection identifier. A disconnected display can disagree with persisted state. Record start time, the first acknowledgement and final confirmation. If the window closes before a reply arrives, assuming failure could duplicate the request. Read final state from an independent view first.

Compare the remote copy with the original after reconnection. Clipboard sync cannot confirm file transfer. Check the size and contents of a transfer interrupted near completion. A pre-existing file can mislead, so use different content labels to identify versions.

- **Scenario:** Older computer → **How to use:** Run a short Lite session and measure CPU use.
- **Scenario:** Disconnection → **How to use:** Disconnect a test terminal and resume the same session.
- **Scenario:** Support → **How to use:** Start with screen sharing alone to inspect the issue together.

**Worked example.** Run a harmless job printing numbered lines in the remote terminal. Disconnect the display and return to the same machine. A higher number shows that the process survived. Seeing the intervening numbers shows that scrollback survived too. These are independent properties. If the desktop returns but the job restarted, reconsider relying on it for lengthy builds.

**Scope.** We inspected [README.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [CHANGELOG.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/CONTRIBUTING.md) and [SECURITY.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/SECURITY.md).

## Alternatives

- **[Reminal](https://star-signal.winternai.workers.dev/en/repos/Reminal/)** — zero-port-forwarding remote access tool to manage any machine's terminal, windows, and desktop live from a browser.
- **[tailremote](https://star-signal.winternai.workers.dev/en/repos/tailremote/)** — a 0.5 MB native remote desktop server that opens your desktop in any browser over Tailscale or LAN.

## Verdict summary
- ✅ **Use:** If you need desktop and terminal access across devices.
- ❌ **Skip:** If you need to control a remote iPhone directly.
