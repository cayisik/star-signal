# terrabanana — 3D terrain from painted layouts

**Repo:** https://github.com/xikhar/terrabanana · **Language:** JavaScript · **License:** Unspecified

## What does it do?
Paint snow, rock and water using a fixed palette. The browser combines broad elevations from a generated depth map with fine relief from surface normals supplied through fal.

## Use cases
- Block out a game island.
- Inspect how erosion reshapes slopes.

## Pros
- Four samples open without a key.
- Export a GLB model and separate PNG maps.

## Cons
- Each new terrain makes four fal calls and sends the sketch off device.
- No license is specified. Elevations are estimates.

## Repo health
- **Data as of 2026-12-28:** Stars: **208** · Forks: **20** · Open issues/PRs: **1** · Last commit: [2026-12-10](https://github.com/xikhar/terrabanana/commit/baceade1312bd01b35d8603d64c758dc02891444) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/xikhar/terrabanana)
- Assessment (2026-12-28): Updated in December with no packaged release. Record the working commit.

## Best practices
- **Scenario:** Coastline → **How to use:** Compare the water mask against the shore in a sample.
- **Scenario:** Transfer → **How to use:** Open the GLB in Blender and check scale against a character.

## Alternatives
- **Gaea** — for procedural terrain.
- **QGIS** — for surveyed elevation data.

## Verdict summary
- ✅ **Use:** If you want a rough game environment from a color sketch.
- ❌ **Skip:** If you need real elevations or fully local generation.
