# DroidPod — an app that turns a spare Android phone into a remote MCP server

**Repo:** https://github.com/HyunSeob/droidpod · **Language:** Java · **License:** MIT

## What does it do?
DroidPod turns a spare Android phone into a device an AI agent can use remotely. An MCP server runs inside the phone; the agent opens apps, reads the screen, replies to notifications and uses a browser. It needs neither root nor a computer that stays on. The connection runs through Tailscale, on a private network or a public address.

## Use cases
- Let an agent try an app flow on a real phone.
- Summarize notifications on a spare phone.
- Hand a sign-in step on a mobile site to a person.
- Get information from a service with only an Android app.
- Forward a chosen app's notifications by webhook.

## Pros
- **The phone is enough:** no USB debugging or always-on PC.
- **A private network option:** Tailnet Only does not expose the address to the internet.
- **Protected apps can be chosen,** and Pause continues after a restart.
- **Handover to a person:** you can take control for a browser sign-in.
- **MIT licensed,** with the installer on GitHub.

## Cons
- **It grants very broad power:** a paired agent can reach notifications, apps and open web sessions. The protected list starts empty.
- **Phone makers' software can break it:** some ColorOS and OxygenOS devices turn off accessibility permission ([#102](https://github.com/HyunSeob/droidpod/issues/102)).
- **Remote access can be unstable:** the public connection is reported to fail on LTE with the screen off ([#133](https://github.com/HyunSeob/droidpod/issues/133)).
- **Limited protection inside the browser:** app blocking does not separate individual sites.
- **A long setup:** Tailscale, HTTPS, notification and accessibility permissions are needed; the APK is about 200 MB.
- **Not suitable for a banking or personal phone;** a mistake can become a real message or order.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,154** · Forks: **176** · Open issues/PRs: **9** · Last commit: [2026-12-30](https://github.com/HyunSeob/droidpod/commit/70ed2aa21664174946183efd518737bc092b8949) · Latest release: [v1.3.0](https://github.com/HyunSeob/droidpod/releases/tag/v1.3.0) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/HyunSeob/droidpod)
- Assessment (2026-12-30): **very active** — opened on December 10, 2026, with 1.3.0 released. Problems specific to phone brands continue. The documentation was reviewed; it was not tried on a phone.

## Best practices
- **Scenario:** Safe start → **How to use:** Use a spare phone without personal accounts, choose Tailnet Only and fill in protected apps before pairing.
- **Scenario:** First test → **How to use:** Have it open only Calculator and compare the agent's answer with Recent activity.
- **Scenario:** Messages and shopping → **How to use:** Have the agent stop at the draft and do the final send yourself on the phone.
- **Scenario:** Long use → **How to use:** Turn off battery optimization, test for hours on mobile data with the screen off, and press Pause when finished.

## Alternatives
- **scrcpy** — If you want to control the phone yourself from a computer.
- **Appium** — If you need automated app tests with repeatable results.
- **OpenUltron** — If you want a voice assistant that lives on the phone.

## Verdict summary
- ✅ **Use:** If you have a separate Android device and want an agent to work with real mobile apps under supervision.
- ❌ **Skip:** If your only phone is personal, you need read-only access, or you are building an uninterrupted production service.
