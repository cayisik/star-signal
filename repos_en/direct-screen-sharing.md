# direct-screen-sharing — Screen sharing between two Macs over Thunderbolt

**Repo:** https://github.com/jaytel0/direct-screen-sharing · **Language:** Swift · **License:** MIT

## What does it do?
The secondary Mac appears as a 5K desktop in Mission Control on the main Mac. Swipe between computers using one keyboard and mouse.

## Use cases
- Control a Mac mini from a laptop.
- Compare an interface across two test machines.

## Pros
- Dock icons offer another way to switch.
- The Macs reconnect at login.

## Cons
- Requires Apple silicon and macOS 14 or later.
- The cable must connect both Macs directly. Routing through a display or hub is unsupported.

## Repo health
- Last commit: [2026-12-14](https://github.com/jaytel0/direct-screen-sharing/commit/c389a715ee5080c5fea7f0ef6640400330823426) · Stars: **140** · Forks: 6 · Open issues/PRs: 6 · Latest release: [v0.7.0](https://github.com/jaytel0/direct-screen-sharing/releases/tag/v0.7.0) (2026-12-14)
- Assessment (2026-12-28): Recent 0.7 release. An open report concerns clipboard behavior.

## Best practices
- **Scenario:** Pairing → **How to use:** Choose Main Mac on the computer driving the display and confirm Pair & Allow on the other.
- **Scenario:** Acceptance test → **How to use:** Log back in and check reconnection and text copying in both directions.

## Alternatives
- **macOS Screen Sharing** — network access.
- **Universal Control** — shared input across separate displays.

## Verdict summary
- ✅ **Use:** If you operate two adjacent compatible Macs from one display.
- ❌ **Skip:** If you need internet access to a remote desktop or Intel Mac support.
