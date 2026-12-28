# DroidPod — an app that turns a spare Android phone into a remote MCP server

**Repo:** https://github.com/HyunSeob/droidpod · **Language:** Java · **License:** MIT

## What does it do?
DroidPod lets a compatible agent open apps and read the phone screen. Paired clients can also reply to notifications.

## Use cases
- Inspect app screens on a test device.
- Monitor alerts on a test account.
- Hand a mobile browser session back to its owner.

## Pros
- No root access or tethered PC required.
- Tailnet Only keeps access on the private network.
- Pause survives a restart.

## Cons
- Requires Android 9 or later and a Tailscale account.
- The managed browser requires Android 10 or later.
- Paired clients get broad access including signed-in websites.
- The app guard cannot distinguish sites inside a browser.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,086** · Forks: **162** · Open issues/PRs: **12** · Last commit: [2026-12-28](https://github.com/HyunSeob/droidpod/commit/d4113bc6443f7b68408a6ba77d387060a8c2a4f7) · Latest release: [v1.2.0](https://github.com/HyunSeob/droidpod/releases/tag/v1.2.0) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/HyunSeob/droidpod)
- Assessment (2026-12-28): active. Review previously read-only clients before upgrading.

## Best practices
- **Scenario:** Trial → **How to use:** Reserve a spare phone without personal accounts.
- **Scenario:** Audit → **How to use:** Compare Recent activity with expected test actions.
- **Scenario:** Teardown → **How to use:** Pause access and revoke unused clients.

## Alternatives
- **scrcpy** — for manual control from a computer.
- **Appium** — for repeatable mobile UI tests.

## Verdict summary
- ✅ **Use:** If you have a dedicated Android device for MCP experiments.
- ❌ **Skip:** If you require read-only access or only have a personal phone.
