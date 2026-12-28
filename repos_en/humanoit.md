# humanoit — 3D character creation, hair grooming and garment design in a browser

**Repo:** https://github.com/azakhary/humanoit · **Language:** JavaScript · **License:** MIT

## What does it do?
Humanoit lets you sculpt a face, groom hair and stitch flat patterns on one character. Change the body measurements to see how the garment fits a different build.

## Use cases
- Create facial variations for a game character.
- Spot hair clipping through a collar.
- Try a jacket on different shoulder widths.

## Pros
- Lock height while adjusting other measurements.
- Trim individual locks of hair.
- The .humanoit project retains wardrobe and character settings.

## Cons
- Local preview requires Node.js 22.12+ and desktop Chrome or Edge.
- Character assets have separate terms and the first load fetches about 83 MB.
- Cloth simulation requires Companion.

## Repo health
- Last commit: [2026-12-27](https://github.com/azakhary/humanoit/commit/b802c2a8429c640fa871c23e3491e76a5778f9f4) · Stars: **8235** · Forks: 1209 · Open issues/PRs: 26 · Latest release: No GitHub release
- Assessment (2026-12-28): Active. Changes for 1.4.0 have landed on the main branch.

## Best practices
- **Scenario:** Fit → **How to use:** Lock height on Petite and vary only shoulder width.
- **Scenario:** Handoff → **How to use:** Save an editable project and review asset terms before exporting.

## Alternatives
- **Blender** — for scene assembly and animation.
- **Marvelous Designer** — for detailed pattern work.

## Verdict summary
- ✅ **Use:** If you iterate on bodies and clothing together.
- ❌ **Skip:** If you need cloth simulation entirely in a browser.
