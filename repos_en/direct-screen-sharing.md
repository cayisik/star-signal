# direct-screen-sharing — Screen sharing between two Macs over Thunderbolt

**Repo:** https://github.com/jaytel0/direct-screen-sharing · **Language:** Swift · **License:** MIT

## What does it do?
Direct Screen Sharing connects two Macs with a Thunderbolt cable and opens the second desktop as a 5K space on the first. The display, keyboard and mouse stay connected only to the main Mac. Swipe in Mission Control or click a Dock icon to move between computers.

The two Macs have different jobs. The Main Mac holds your display, keyboard and mouse, while the Secondary sends its desktop. Choosing the wrong role makes control confusing even if they connect. The Thunderbolt cable goes directly between them; a monitor's charging or USB port is not enough.

Clipboards intentionally stay separate. With focus on Secondary, Command-C should copy there and not replace Main's text. An open report says this can fail. Test with short text and watch which screen has focus before copying anything important.

View only lets you watch the second desktop and reduces wrong clicks during long work. Pause stops sharing for a while; Forget Mac ends pairing. They are different: one makes tomorrow easier, the other needs setup again. Remove pairing when a Mac is finished with or will go to another person.

## Use cases
- Use a Mac mini from a MacBook screen.
- Run long builds on a second Mac.
- Test an app on two Macs.
- Control two Macs with one keyboard and display.
- Keep a noisy build Mac in a cabinet and use it from your desk.
- Design on one Mac while watching long video work on another.
- Open a displayless Mac from Dock after its first setup.

## Pros
- **Does not depend on a network:** the picture travels directly over the cable.
- **Fits into macOS:** the second desktop stays in Mission Control.
- **Reconnects:** pairing is meant to resume when both Macs log in.
- **Short setup:** choose main and second Mac, then approve once.
- **A short disconnect keeps its place:** the remote desktop's space may remain for two minutes instead of losing your layout at once.
- **There are ways to pause:** hiding the window, pausing sharing and quitting are different, so you can stop viewing without stopping remote work.
- **Dock switching is clear:** click the other Mac's icon and return to its last app, without learning only Mission Control.
- **Release checks have separate files:** the repo includes signing and update verification rather than only a zipped app.

## Cons
- **A copy and paste bug is open:** apps on the second Mac may paste the main Mac's clipboard ([#6](https://github.com/jaytel0/direct-screen-sharing/issues/6)).
- **Private clipboard data may get mixed up:** check content before pasting on the second Mac.
- **The cable must connect directly:** a display, hub or dock in between is not advised.
- **Apple silicon only:** Intel Macs and systems before macOS 14 are excluded.
- **It needs broad permission:** an app allowed to record the screen and control input can see sensitive content.
- **Both Macs need the new behavior:** returning through a shared Dock expects 0.7.0 or later on each side.
- **One cable is one point of failure:** the second Mac may keep working while its display disappears if a plug loosens.
- **Permissions matter:** an app with recording and accessibility may see passwords and conversations on the other desktop.

## Repo health
- **Data as of 2026-12-30:** Stars: **143** · Forks: **8** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/jaytel0/direct-screen-sharing/commit/2944722baf8a5d168a7445d7630ffa150cb4a223) · Latest release: [v0.7.0](https://github.com/jaytel0/direct-screen-sharing/releases/tag/v0.7.0) (2026-12-14) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/jaytel0/direct-screen-sharing)
- Assessment (2026-12-30): **active** — v0.7.0 is available, last changed on December 29, 2026. The documentation and item were reviewed; it was not set up between two Macs.

## Best practices
- **Scenario:** Connection → **How to use:** Plug Thunderbolt directly into both Macs, then choose the main one.
- **Scenario:** Clipboard test → **How to use:** Copy a different word on each Mac and try pasting both ways.
- **Scenario:** Daily use → **How to use:** Keep macOS Screen Sharing available as a backup path.
- **Scenario:** First setup → **How to use:** Install the same package on both and plug the cable directly between them. Do not grant many permissions before choosing Main and Secondary correctly.
- **Scenario:** Mac without display → **How to use:** Use a temporary monitor or Apple Screen Sharing for pairing. Remove it only after both approvals work.
- **Scenario:** Clipboard check → **How to use:** Copy "one" on Main and "two" on Secondary. Drag text or use another path if paste inside one Mac fails.
- **Scenario:** Cable test → **How to use:** Do not unplug during a transfer. Try an empty desktop first, reconnect within two minutes and see whether its place returns.
- **Scenario:** Sleep → **How to use:** Keep Secondary awake during work. Check that its former app is open and screen data is live after returning.
- **Scenario:** Privacy → **How to use:** Trust everyone at both Macs. Pause sharing afterward and remove pairing and permission if you no longer use it.
- **Scenario:** Choosing a cable → **How to use:** Do not assume a supplied USB-C charging cable is enough. Check its Thunderbolt mark and seller details.
- **Scenario:** Presentation → **How to use:** Use View only, silence notifications and remove personal files from the second desktop before showing a customer.

## Alternatives
- **macOS Screen Sharing** — If you connect on one network without another app.
- **Universal Control** — If both Macs have displays and sharing a keyboard is enough.
- **Jump Desktop** — If you connect over the internet or from different systems.
- **BetterDisplay** — If you want monitor size and arrangement rather than another Mac.
- **Parsec** — If you need remote games or computer access over a network.

## Verdict summary
- ✅ **Use:** If two Apple silicon Macs sit together and you want one display and a direct cable.
- ❌ **Skip:** If remote access, Intel support or a trouble-free clipboard is essential.
