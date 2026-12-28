# icon-design — An agent skill for drawing SVG icons to match an existing interface

**Repo:** https://github.com/Jaksenc/icon-design · **Language:** Python · **License:** MIT

## What does it do?
It uses existing icons as references when drawing new ones in Claude Code, Codex or Cursor. It previews the result beside text on light and dark backgrounds.

## Use cases
- Recenter a toolbar arrow.
- Spot inconsistent strokes across an SVG folder.
- Design a filled icon for a new action.

## Pros
- Uses the product’s own visual conventions.
- Reveals gaps that disappear at small sizes.
- Supports project-local installation.

## Cons
- Requires an agent environment.
- Conflicting references complicate style choices.
- Previews cannot establish whether users understand the symbol.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,172** · Forks: **64** · Open issues/PRs: **3** · Last commit: [2026-12-09](https://github.com/Jaksenc/icon-design/commit/da41f91f2d72e467571eb4332a8c0d113279b795) · Latest release: [v0.2.0](https://github.com/Jaksenc/icon-design/releases/tag/v0.2.0) (2026-12-09) · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/Jaksenc/icon-design)
- Assessment (2026-12-28): At 0.2. Trial it on a small set first.

## Best practices
- **Scenario:** Style → **How to use:** Supply three neighboring icons and the target size.
- **Scenario:** Legibility → **How to use:** Compare counters at 16 and 24 pixels.
- **Scenario:** Delivery → **How to use:** Check the icon beside its actual button label.

## Alternatives
- **Lucide** — ready-made outline icons.
- **Inkscape** — manual vector editing.

## Verdict summary
- ✅ **Use:** If you are extending a custom icon family.
- ❌ **Skip:** If you just need a stock symbol.
