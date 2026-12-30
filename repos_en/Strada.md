# Strada — a browser driving game on a 24 km mountain road

**Repo:** https://github.com/Leonxlnx/Strada · **Language:** JavaScript · **License:** MIT

## What does it do?
Strada is a browser game on a 24-kilometre mountain road. Drive freely, race your ghost or face five AI rivals. The solo version also opens offline from HTML. Keyboard, gamepad and touch are supported, with photo mode and several camera views.

## Use cases
- Play a short driving game without installation.
- Study web game controls and graphics.
- Improve times on one route.
- Take landscape photos in the game.

## Pros
- **An offline package exists;** solo driving needs no server.
- **Different controls:** phone, keyboard and gamepad settings are available.
- **Rivals use the same driving rules.**
- **Rich source:** terrain tools and Blender scenes are in the repo; the license is MIT.

## Cons
- **One main road:** there are no other tracks or a long career mode.
- **Private online driving is not open to all:** a host pass is needed and only two people join.
- **Network addresses may be visible:** the direct connection can share them with the other driver.
- **First launch and weak phones may struggle;** WebGL 2 and graphics acceleration are needed.
- **New features are in PRs:** wheel, manual gears and WebGPU work are not on main.

## Repo health
- **Data as of 2026-12-30:** Stars: **325** · Forks: **137** · Open issues/PRs: **11** · Last commit: [2026-12-15](https://github.com/Leonxlnx/Strada/commit/49c6e860c5370dbeac152e8b1a59f57cb88c219a) · Latest release: none · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/Leonxlnx/Strada)
- Assessment (2026-12-30): **quiet but playable** — opened on December 13, 2026, last changed December 15, with no release. The documentation was reviewed; game performance was not measured.

## Best practices
- **Scenario:** On a phone → **How to use:** Start at low quality and 30 FPS and try touch steering in landscape.
- **Scenario:** Offline → **How to use:** Open `play/Strada.html` without internet before a trip.
- **Scenario:** Studying code → **How to use:** Change one terrain or driving setting and compare time through the same corner.

## Alternatives
- **SuperTuxKart** — If you want many tracks and local or online races.
- **Godot** — If you will build a driving game in an editor.
- **A Three.js vehicle example** — If you only want basic web driving physics.

## Verdict summary
- ✅ **Use:** If you want calm, single-route browser driving and open game source.
- ❌ **Skip:** If you want multiplayer races, many tracks or guaranteed smoothness on weak devices.
