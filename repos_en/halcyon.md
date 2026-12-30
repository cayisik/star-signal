# halcyon — Home Assistant themes and cards that adapt to each device

**Repo:** https://github.com/M1ck0/halcyon · **Language:** JavaScript · **License:** MIT

## What does it do?
Halcyon is a card and theme pack that brings Home Assistant screens under one design. A setup wizard builds a dashboard from devices in your home. It includes 11 themes and 30 cards. You need neither card-mod nor long YAML settings.

Halcyon setup appears in the left menu after installation. It finds devices, previews five layouts and eleven themes with them, then prepares buttons such as Movie or Good night. Try a button for ten seconds and undo it, avoiding a first-day mistake that turns off the full home.

An Adaptive card recognizes lights, thermostats and sensors and chooses controls. Canvas starts blank, letting you drag names, buttons, graphs and sliders. You need not restyle every Home Assistant page. Choosing another theme restores the system while Halcyon cards keep working.

## Use cases
- Make a home panel for a wall tablet.
- Gather lights, heating and energy.
- Use a simple home screen on a phone.
- Move mixed cards to a shared design.
- Let each family member choose a theme for one dashboard.
- Show room temperatures on a simple home map.
- See open windows and lights together before travel.

## Pros
- **Ready start:** the wizard builds a dashboard around your devices.
- **Wide choice:** 11 themes and 30 cards share one look.
- **Few dependencies:** card-mod and hand-written YAML are not required.
- **MIT licensed;** you can change and use the source.
- **Details change without code:** visual editing covers color, spacing and order without YAML.
- **Phones have another layout:** place one card differently on tablet and small screen.
- **New devices are noticed:** the wizard may ask which room owns a device added later.
- **Themes can travel:** preview colors and export a file without forking the package.

## Cons
- **A recent version is needed:** Home Assistant 2026.6 or later is required.
- **Old tablets may struggle:** transparency and motion can slow weak devices.
- **The Night theme is dark only;** it does not switch between light and dark.
- **The demo is not a real home:** its devices are fictional, and your sensors may leave blanks.
- **Updates can affect the dashboard:** changing Home Assistant and cards on the same day makes faults harder to find.
- **Restyling pages may have effects:** Home Assistant changes can break menus or settings visually.
- **The dashboard may depend on one package:** removing it after using every card means rebuilding much of the layout.
- **A nice button does not add security:** direct locks and alarms may be wrong on a wall tablet everyone sees.

## Repo health
- **Data as of 2026-12-30:** Stars: **185** · Forks: **10** · Open issues/PRs: **3** · Last commit: [2026-12-29](https://github.com/M1ck0/halcyon/commit/961c90edac31cedf4b092dc1ff33e53cfea7b8a5) · Latest release: [v1.15.2](https://github.com/M1ck0/halcyon/releases/tag/v1.15.2) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/M1ck0/halcyon)
- Assessment (2026-12-30): **active** — v1.15.2 is available. The documentation was reviewed; it was not installed in Home Assistant.

## Best practices
- **Scenario:** First dashboard → **How to use:** Use the wizard to make a separate one without deleting your current screen.
- **Scenario:** Wall tablet → **How to use:** Test scrolling and 24-hour use on the actual device.
- **Scenario:** Update → **How to use:** Back up, update Home Assistant first, then Halcyon if all is well.
- **Scenario:** Setup → **How to use:** Back up Home Assistant and make a trial dashboard. Refresh the page before installing again if cards do not appear.
- **Scenario:** Room layout → **How to use:** Choose three common jobs. Put open windows and useful alerts first instead of eleven meters.
- **Scenario:** Tablet account → **How to use:** Use a non-administrator for the wall. Show locks, garage and cameras only where needed.
- **Scenario:** Slow device → **How to use:** Turn off transparency, cameras and graphs one by one. Test memory and scrolling for an hour with twenty devices.
- **Scenario:** Sharing a theme → **How to use:** Load it in another profile and check contrast in light and dark. Do not put a personal camera picture inside.
- **Scenario:** Going back → **How to use:** Keep the old dashboard for a month. Record a version and picture before updating a problem card.

## Alternatives
- **Mushroom** — If you want to arrange small, common and simple cards yourself.
- **Bubble Card** — If you want pop-up navigation on a phone.
- **Built-in Home Assistant cards** — If you want a lasting dashboard with few additions.
- **Dwains Dashboard** — If you want to compare another dashboard made from areas and devices.
- **Minimalist** — If an established simple design with YAML is enough.

## Verdict summary
- ✅ **Use:** If Home Assistant is current and you want a unified panel without YAML.
- ❌ **Skip:** If you remain before 2026.6 or an old tablet cannot handle animations.
