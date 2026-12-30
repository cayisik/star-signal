# terrabanana — 3D terrain from painted layouts

**Repo:** https://github.com/xikhar/terrabanana · **Language:** JavaScript · **License:** Not stated — the repo has no main license file

## What does it do?
Terrabanana is a browser app that makes a 3D terrain draft from a map painted in colors. Use white for snow, gray for rock and blue for water. fal creates satellite, depth, surface and water maps, which the browser combines with height and erosion. Four ready terrains open without an API key.

## Use cases
- Prepare a game island or level idea.
- Try mountain and coast layouts.
- Move height maps to a game engine.
- See erosion in a draft.

## Pros
- **Start by painting:** no need to know complex terrain settings.
- **Ready examples open without a key.**
- **Useful output:** GLB, 16-bit height and material masks.
- **Projects stay in the browser;** there is no separate app server.

## Cons
- **No license is stated:** do not assume permission to copy source or use it commercially.
- **New terrain makes four outside calls;** it needs a fal key and payment, and sends your sketch to fal.
- **Not a real map:** heights and rivers are artificial estimates.
- **Clearing browser data may lose a project;** export regularly.
- **One-day maintenance:** unchanged since December 10 with no release.

## Repo health
- **Data as of 2026-12-30:** Stars: **208** · Forks: **20** · Open issues/PRs: **1** · Last commit: [2026-12-10](https://github.com/xikhar/terrabanana/commit/baceade1312bd01b35d8603d64c758dc02891444) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/xikhar/terrabanana)
- Assessment (2026-12-30): **quiet demo** — opened on December 10, 2026 and last changed the same day. The documentation was reviewed; no new terrain was made.

## Best practices
- **Scenario:** Free look → **How to use:** Open GLB and height output from the four examples in your target program first.
- **Scenario:** Your map → **How to use:** Use broad colors and settle sea and mountains before small details.
- **Scenario:** Game export → **How to use:** Set scale with a character and fix waterlines and walkable slopes in the engine.

## Alternatives
- **Gaea** — If you will build detailed, rule-based game terrain.
- **mote** — If you will study code for a large procedural planet.
- **QGIS** — If you will use real elevation and geographic data.

## Verdict summary
- ✅ **Use:** If you want to try a game terrain from a colored sketch and will clarify the source license.
- ❌ **Skip:** If you need real elevation, local generation, unlimited free trials or a clear commercial license.
