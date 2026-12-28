# Clan-Radar — Family location sharing through Home Assistant

**Repo:** https://github.com/hurrell87/Clan-Radar · **Language:** Python · **License:** AGPL-3.0

## What does it do?
Plots positions from phones running OwnTracks on a family map. Home Assistant manages trips and zone notifications.

## Use cases
- Get arrival alerts from a consenting family member.
- Review a shared trip route.

## Pros
- iPhone and Android users share one map.
- A sudden stop can trigger a welfare check.

## Cons
- Background restrictions can delay updates.
- A sudden stop alert cannot confirm a crash.

## Repo health
- Last commit: [2026-12-27](https://github.com/hurrell87/Clan-Radar/commit/ae96cd3be61d92d2eafcec3176b45a3c3e0ad573) · Stars: **260** · Forks: 35 · Open issues/PRs: 4 · Latest release: [v0.9.8.20](https://github.com/hurrell87/Clan-Radar/releases/tag/v0.9.8.20) (2026-12-27)
- Assessment (2026-12-28): Actively updated. Back up before upgrading from 0.9.1 or earlier.

## Best practices
- **Scenario:** Privacy → **How to use:** Agree on who may view history before enabling sharing.
- **Scenario:** Accuracy → **How to use:** Take a short walk with the screen locked and check the last report time.

## Alternatives
- **Home Assistant Companion** — basic zone automations.
- **Apple Find My** — sharing among Apple devices.

## Verdict summary
- ✅ **Use:** Your household agrees to share locations on its own Home Assistant server.
- ❌ **Skip:** You need guaranteed emergency response.
