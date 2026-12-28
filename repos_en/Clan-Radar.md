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
- **Data as of 2026-12-28:** Stars: **260** · Forks: **35** · Open issues/PRs: **4** · Last commit: [2026-12-28](https://github.com/hurrell87/Clan-Radar/commit/ca9d9b4bd46a0dbf435ecbc9a7531098a57821ea) · Latest release: [v0.9.8.22](https://github.com/hurrell87/Clan-Radar/releases/tag/v0.9.8.22) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/hurrell87/Clan-Radar)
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
