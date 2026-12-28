# halcyon — Home Assistant themes and cards that adapt to each device

**Repo:** https://github.com/M1ck0/halcyon · **Language:** JavaScript · **License:** MIT

## What does it do?
Halcyon groups controls and sensor readings for a selected device in one panel. Its themes, cards and pop-up work independently.

## Use cases
- Wall tablet heating controls
- Open door alerts on a phone dashboard
- Room lighting controls
- EV charging status

## Pros
- Adaptive puts the main control first.
- Right now filters devices that need attention.
- Sample phone and tablet layouts are available.
- No card-mod or YAML edits required.

## Cons
- Requires Home Assistant 2026.6 or newer.
- Older tablet browsers may struggle.
- Night has no light mode.
- Demo dashboards use fictional devices that you must replace.

## Repo health
- **Data as of 2026-12-28:** Stars: **184** · Forks: **10** · Open issues/PRs: **1** · Last commit: [2026-12-24](https://github.com/M1ck0/halcyon/commit/5a72ed47ab34933ad5c39c7223283b11765c8829) · Latest release: [v1.15.0](https://github.com/M1ck0/halcyon/releases/tag/v1.15.0) (2026-12-24) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/M1ck0/halcyon)
- Assessment (2026-12-28): Active. Beta builds have followed the stable release.

## Best practices
- **Scenario:** Hallway → **How to use:** Open and close a door to verify its Right now alert clears.
- **Scenario:** Thermostat → **How to use:** Compare target and measured temperatures on Adaptive.
- **Scenario:** Rollout → **How to use:** Try one browser first and keep the old dashboard.

## Alternatives
- **Mushroom** — for picking individual cards.
- **Home Assistant Sections** — for layout changes alone.

## Verdict summary
- ✅ **Use:** If you want consistent device panels on phones and tablets.
- ❌ **Skip:** If you must stay on an older Home Assistant version.
