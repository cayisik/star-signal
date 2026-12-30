# halcyon — Home Assistant themes and cards that adapt to each device

**Repo:** https://github.com/M1ck0/halcyon · **Language:** JavaScript · **License:** MIT

## What does it do?
Halcyon is a card and theme pack that brings Home Assistant screens under one design. A setup wizard builds a dashboard from devices in your home. It includes 11 themes and 30 cards. You need neither card-mod nor long YAML settings.

## Use cases
- Make a home panel for a wall tablet.
- Gather lights, heating and energy.
- Use a simple home screen on a phone.
- Move mixed cards to a shared design.

## Pros
- **Ready start:** the wizard builds a dashboard around your devices.
- **Wide choice:** 11 themes and 30 cards share one look.
- **Few dependencies:** card-mod and hand-written YAML are not required.
- **MIT licensed;** you can change and use the source.

## Cons
- **A recent version is needed:** Home Assistant 2026.6 or later is required.
- **Old tablets may struggle:** transparency and motion can slow weak devices.
- **The Night theme is dark only;** it does not switch between light and dark.
- **The demo is not a real home:** its devices are fictional, and your sensors may leave blanks.
- **Updates can affect the dashboard:** changing Home Assistant and cards on the same day makes faults harder to find.

## Repo health
- **Data as of 2026-12-30:** Stars: **185** · Forks: **10** · Open issues/PRs: **3** · Last commit: [2026-12-29](https://github.com/M1ck0/halcyon/commit/961c90edac31cedf4b092dc1ff33e53cfea7b8a5) · Latest release: [v1.15.2](https://github.com/M1ck0/halcyon/releases/tag/v1.15.2) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/M1ck0/halcyon)
- Assessment (2026-12-30): **active** — v1.15.2 is available. The documentation was reviewed; it was not installed in Home Assistant.

## Best practices
- **Scenario:** First dashboard → **How to use:** Use the wizard to make a separate one without deleting your current screen.
- **Scenario:** Wall tablet → **How to use:** Test scrolling and 24-hour use on the actual device.
- **Scenario:** Update → **How to use:** Back up, update Home Assistant first, then Halcyon if all is well.

## Alternatives
- **Mushroom** — If you want to arrange small, common and simple cards yourself.
- **Bubble Card** — If you want pop-up navigation on a phone.
- **Built-in Home Assistant cards** — If you want a lasting dashboard with few additions.

## Verdict summary
- ✅ **Use:** If Home Assistant is current and you want a unified panel without YAML.
- ❌ **Skip:** If you remain before 2026.6 or an old tablet cannot handle animations.
