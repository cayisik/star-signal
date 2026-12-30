# underlay — Full-screen Linux virtual machines on Apple silicon Macs

**Repo:** https://github.com/seg6/underlay · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Underlay runs Linux as a virtual machine on an Apple silicon Mac and switches between both desktops with a shortcut. You can try Arch, Fedora, Ubuntu or Debian without removing macOS or repartitioning the disk. The switch key is ⌃⌥⌘H.

## Use cases
- Try a Linux desktop on a Mac.
- Use a Linux-only development tool.
- Test an app on two operating systems.
- See how distributions differ.

## Pros
- **Your Mac setup stays in place:** Linux runs on a virtual disk.
- **Fast switching:** full-screen desktops change with one shortcut.
- **Four distributions are ready:** choose Arch, Fedora, Ubuntu or Debian.
- **The code is open:** GPL-3.0 lets you inspect and change it.

## Cons
- **Newer Macs only:** it needs Apple silicon and macOS 26 or later.
- **First launch may be blocked:** macOS can require manual approval in security settings.
- **Video work is weak:** Linux decodes video on the CPU.
- **USB sharing is experimental;** it does not cover audio or video devices.
- **Only one machine runs at a time;** using an existing Linux partition is still an open request ([#15](https://github.com/seg6/underlay/issues/15)).

## Repo health
- **Data as of 2026-12-30:** Stars: **204** · Forks: **22** · Open issues/PRs: **2** · Last commit: [2026-12-30](https://github.com/seg6/underlay/commit/e6f57decd61b89494e7c9bdcc4811356a836168f) · Latest release: [v0.5.0](https://github.com/seg6/underlay/releases/tag/v0.5.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/seg6/underlay)
- Assessment (2026-12-30): **active** — v0.5.0 is available and still early. The documentation and items were reviewed; no virtual machine was installed.

## Best practices
- **Scenario:** First setup → **How to use:** Leave space for a 1–3 GB download and the virtual disk, then start with Ubuntu or Debian.
- **Scenario:** Daily use → **How to use:** Do not keep important files only on the virtual disk; back them up to the Mac or a remote repo.
- **Scenario:** USB device → **How to use:** Test reading and writing with an empty drive before connecting real data.

## Alternatives
- **UTM** — If you want different systems and detailed virtual machine settings.
- **OrbStack** — If a Linux terminal and containers are enough.
- **Asahi Linux** — If you want Linux directly on a supported Mac.

## Verdict summary
- ✅ **Use:** If you use macOS 26 on Apple silicon and want quick access to a Linux desktop.
- ❌ **Skip:** If you need an Intel Mac, hardware video decoding, full USB support or several machines at once.
