# underlay — Full-screen Linux virtual machines on Apple silicon Macs

**Repo:** https://github.com/seg6/underlay · **Language:** Swift · **License:** GPL-3.0

## What does it do?
Underlay runs Linux as a virtual machine on an Apple silicon Mac and switches between both desktops with a shortcut. You can try Arch, Fedora, Ubuntu or Debian without removing macOS or repartitioning the disk. The switch key is ⌃⌥⌘H.

Setup asks for a desktop as well as a distribution: GNOME, KDE Plasma or console, with Hyprland on Arch. Linux uses the Mac's graphics chip and may run at 120 Hz on a suitable display. This does not mean video decoding uses it; a film still loads the CPU.

Linux is not a sealed box. Copy text and images both ways, see Linux notices on the Mac and open Mac apps from Linux. With a shared project, run `underlay make` directly in Mac Terminal.

## Use cases
- Try a Linux desktop on a Mac.
- Use a Linux-only development tool.
- Test an app on two operating systems.
- See how distributions differ.
- Keep a Mac browser on one display and Linux editor on another.
- Try a Linux server at `localhost` from the Mac.
- Take a snapshot before updating and return to an older desktop.

## Pros
- **Your Mac setup stays in place:** Linux runs on a virtual disk.
- **Fast switching:** full-screen desktops change with one shortcut.
- **Four distributions are ready:** choose Arch, Fedora, Ubuntu or Debian.
- **The code is open:** GPL-3.0 lets you inspect and change it.
- **The trackpad feels real:** Linux handles several fingers, scrolling and pointer speed rather than receiving one fake mouse.
- **Disk encryption is available:** choose a passphrase, take snapshots or import an existing ARM64 disk.
- **Touch ID is included:** use it for screen unlock and administrator requests instead of typing a long Linux password.
- **Package tools stay the same:** update with `apt`, `dnf` or `pacman`, while Underlay supplies its own kernel and tools.

## Cons
- **Newer Macs only:** it needs Apple silicon and macOS 26 or later.
- **First launch may be blocked:** macOS can require manual approval in security settings.
- **Video work is weak:** Linux decodes video on the CPU.
- **USB sharing is experimental;** it does not cover audio or video devices.
- **Only one machine runs at a time;** using an existing Linux partition is still an open request ([#15](https://github.com/seg6/underlay/issues/15)).
- **A special kernel matters:** drivers or security tools needing the distribution's own modules may behave differently.
- **ARM package limits remain:** a closed program supplied only for x86-64 will not open by itself.
- **Two systems share memory:** a browser, build and full desktop may cause disk swapping on an 8 GB Mac.

## Repo health
- **Data as of 2026-12-30:** Stars: **204** · Forks: **22** · Open issues/PRs: **2** · Last commit: [2026-12-30](https://github.com/seg6/underlay/commit/e6f57decd61b89494e7c9bdcc4811356a836168f) · Latest release: [v0.5.0](https://github.com/seg6/underlay/releases/tag/v0.5.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/seg6/underlay)
- Assessment (2026-12-30): **active** — v0.5.0 is available and still early. The documentation and items were reviewed; no virtual machine was installed.

## Best practices
- **Scenario:** First setup → **How to use:** Leave space for a 1–3 GB download and the virtual disk, then start with Ubuntu or Debian.
- **Scenario:** Daily use → **How to use:** Do not keep important files only on the virtual disk; back them up to the Mac or a remote repo.
- **Scenario:** USB device → **How to use:** Test reading and writing with an empty drive before connecting real data.
- **Scenario:** Desktop choice → **How to use:** Compare GNOME and Plasma with the same empty document. Check memory returned after Linux closes.
- **Scenario:** Shortcut → **How to use:** Finish the switching practice. Choose another layout before work if an app uses ⌃⌥⌘H.
- **Scenario:** Project folder → **How to use:** Share source but compare database and `node_modules` speed. Many small files may work better on Linux's disk.
- **Scenario:** Encryption → **How to use:** Save the passphrase and read recovery steps. A snapshot will not recover a forgotten disk password.
- **Scenario:** Backup → **How to use:** Stop the machine, export its disk and open it as another library item. Copying a file alone does not prove restore works.
- **Scenario:** Finding faults → **How to use:** Show frame data with ⌃⌥⌘F. If CPU rises only during video, inspect decoding rather than graphics drivers.

After switching to Linux, test keyboard layout, window switching and the keys for leaving full screen. On Turkish keyboards, check the square brackets common in terminal commands. Put the Mac to sleep with the virtual machine running. After waking it, verify connectivity and inspect open files. Record host applications when measuring memory. Assess guest allocation separately from overall memory pressure on the Mac. Try reconnecting an external display too.

## Verdict summary
- ✅ **Use:** If you use macOS 26 on Apple silicon and want quick access to a Linux desktop.
- ❌ **Skip:** If you need an Intel Mac, hardware video decoding, full USB support or several machines at once.
