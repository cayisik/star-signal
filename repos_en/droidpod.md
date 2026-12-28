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
- Last commit: [2026-12-27](https://github.com/HyunSeob/droidpod/commit/89dba21c0fc1b7db34366b5bb73c1d00f611a24f) · Stars: **1061** · Forks: 161 · Open issues/PRs: 17 · Latest release: [v1.1.0](https://github.com/HyunSeob/droidpod/releases/tag/v1.1.0) (2026-12-27)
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
