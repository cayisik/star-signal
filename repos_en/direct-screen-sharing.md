# direct-screen-sharing — Screen sharing between two Macs over Thunderbolt

**Repo:** https://github.com/jaytel0/direct-screen-sharing · **Language:** Swift · **License:** MIT

## What does it do?
Direct Screen Sharing connects two Macs with a Thunderbolt cable and opens the second desktop as a 5K space on the first. The display, keyboard and mouse stay connected only to the main Mac. Swipe in Mission Control or click a Dock icon to move between computers.

## Use cases
- Use a Mac mini from a MacBook screen.
- Run long builds on a second Mac.
- Test an app on two Macs.
- Control two Macs with one keyboard and display.

## Pros
- **Does not depend on a network:** the picture travels directly over the cable.
- **Fits into macOS:** the second desktop stays in Mission Control.
- **Reconnects:** pairing is meant to resume when both Macs log in.
- **Short setup:** choose main and second Mac, then approve once.

## Cons
- **A copy and paste bug is open:** apps on the second Mac may paste the main Mac's clipboard ([#6](https://github.com/jaytel0/direct-screen-sharing/issues/6)).
- **Private clipboard data may get mixed up:** check content before pasting on the second Mac.
- **The cable must connect directly:** a display, hub or dock in between is not advised.
- **Apple silicon only:** Intel Macs and systems before macOS 14 are excluded.
- **It needs broad permission:** an app allowed to record the screen and control input can see sensitive content.

## Repo health
- **Data as of 2026-12-30:** Stars: **143** · Forks: **8** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/jaytel0/direct-screen-sharing/commit/2944722baf8a5d168a7445d7630ffa150cb4a223) · Latest release: [v0.7.0](https://github.com/jaytel0/direct-screen-sharing/releases/tag/v0.7.0) (2026-12-14) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/jaytel0/direct-screen-sharing)
- Assessment (2026-12-30): **active** — v0.7.0 is available, last changed on December 29, 2026. The documentation and item were reviewed; it was not set up between two Macs.

## Best practices
- **Scenario:** Connection → **How to use:** Plug Thunderbolt directly into both Macs, then choose the main one.
- **Scenario:** Clipboard test → **How to use:** Copy a different word on each Mac and try pasting both ways.
- **Scenario:** Daily use → **How to use:** Keep macOS Screen Sharing available as a backup path.

## Alternatives
- **macOS Screen Sharing** — If you connect on one network without another app.
- **Universal Control** — If both Macs have displays and sharing a keyboard is enough.
- **Jump Desktop** — If you connect over the internet or from different systems.

## Verdict summary
- ✅ **Use:** If two Apple silicon Macs sit together and you want one display and a direct cable.
- ❌ **Skip:** If remote access, Intel support or a trouble-free clipboard is essential.
