# underlay — Full-screen Linux virtual machines on Apple silicon Macs

**Repo:** https://github.com/seg6/underlay · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Run Arch, Fedora, Ubuntu or Debian in a VM. A shortcut switches desktops while macOS keeps running.

## Use cases
- Test a high-resolution Wayland desktop.
- Keep Linux development separate from the Mac environment.

## Pros
- A live Linux console shows installation progress.
- Camera sharing is opt-in per machine.

## Cons
- Requires Apple silicon and macOS 26 or newer.
- Initial downloads range from 1 to 3 GB depending on desktop.

## Repo health
- **Data as of 2026-12-28:** Stars: **201** · Forks: **21** · Open issues/PRs: **2** · Last commit: [2026-12-27](https://github.com/seg6/underlay/commit/90ab706a1745c965b14ae6d34f76484a02ab0418) · Latest release: [v0.4.3](https://github.com/seg6/underlay/releases/tag/v0.4.3) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/seg6/underlay)
- Assessment (2026-12-28): The 0.4 series is active. Test peripheral support on your hardware.

## Best practices
- **Scenario:** Switching → **How to use:** Practice Control–Option–Command–H before full-screen work.
- **Scenario:** Permissions → **How to use:** Create the VM first and share only required devices.

## Alternatives
- **UTM** — emulating other CPU architectures.
- **Asahi Linux** — native Linux on compatible Macs.

## Verdict summary
- ✅ **Use:** You want a Linux desktop with quick access to Mac apps.
- ❌ **Skip:** Linux must boot directly on the hardware.
