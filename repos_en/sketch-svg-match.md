# sketch-svg-match — SVG icon search by sketch

**Repo:** https://github.com/made-in-common/sketch-svg-match · **Language:** TypeScript · **License:** MIT

## What does it do?
The engine compares a rough drawing with SVG icon contours. Its TypeScript rasterizer works on a 32×32 grid.

## Use cases
- Draw an icon whose name you forgot.
- Find lookalikes across icon packs.

## Pros
- Contours bridge filled and outlined styles.
- Runs in Web Workers and Node.js without Canvas.

## Cons
- Fine details may disappear at low resolution.
- Similar shapes can carry different meanings.

## Repo health
- **Data as of 2026-12-28:** Stars: **413** · Forks: **19** · Open issues/PRs: **1** · Last commit: [2026-12-11](https://github.com/made-in-common/sketch-svg-match/commit/3dc66666df8bae9fc1eeaf464520d6b90c31c398) · Latest release: [v0.1.1](https://github.com/made-in-common/sketch-svg-match/releases/tag/v0.1.1) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/made-in-common/sketch-svg-match)
- Assessment (2026-12-28): Early 0.1 series. Check ranking after upgrades.

## Best practices
- **Scenario:** Search → **How to use:** Check top-ten recall for five sketches.
- **Scenario:** Speed → **How to use:** Compare hybrid and dhash timings.

## Alternatives
- **Fuse.js** — name search.
- **Icônes** — ready-made icon browser.

## Verdict summary
- ✅ **Use:** You want sketch input in an icon picker.
- ❌ **Skip:** You need semantic matches.
