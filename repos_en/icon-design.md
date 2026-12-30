# icon-design — An agent skill for drawing SVG icons to match an existing interface

**Repo:** https://github.com/Jaksenc/icon-design · **Language:** Python · **License:** MIT

## What does it do?
icon-design is a skill that helps a coding agent draw SVG icons that suit your product. It first studies the project's icon package and neighboring icons, then prepares the new drawing with the same weight and spacing. It checks the icon at real size, beside text and on light and dark backgrounds. A small Python tool also finds problems in an existing icon folder.

## Use cases
- Make a custom icon missing from the Lucide set.
- Fix an icon that looks off-center in a toolbar.
- Find different stroke widths in an SVG folder.
- Prepare filled active versions of menu icons.
- Turn a rough sketch into clean SVG.

## Pros
- **It looks for what exists first:** if the library has a suitable icon, it uses that instead of drawing.
- **It considers small sizes:** there are separate stroke settings for 16 and 24 pixels.
- **Concrete checks:** it finds opaque cutouts, ID clashes and stroke differences.
- **A light tool:** the checker needs nothing beyond Python 3.10+.
- **MIT licensed** and ready for Claude Code, Codex and Cursor.

## Cons
- **It depends on the agent's drawing ability:** the skill cannot guarantee equal quality with every model.
- **Attractive does not mean clear:** test separately that users read the icon correctly.
- **Mixed icon sets are difficult:** you need to choose which neighbors to follow.
- **Trademark risk remains:** check for drawings too close to a known logo or original icon.
- **Automatic checks are limited:** they find SVG faults, not every alignment problem in the real interface.
- **No maintenance is visible:** the code has not changed since the day it opened.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,196** · Forks: **66** · Open issues/PRs: **3** · Last commit: [2026-12-09](https://github.com/Jaksenc/icon-design/commit/da41f91f2d72e467571eb4332a8c0d113279b795) · Latest release: [v0.2.0](https://github.com/Jaksenc/icon-design/releases/tag/v0.2.0) (2026-12-09) · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/Jaksenc/icon-design)
- Assessment (2026-12-30): **quiet but usable** — opened on December 9, 2026, with the last change the same day. Its small scope may keep it useful. The documentation was reviewed; no icon was produced.

## Best practices
- **Scenario:** Custom icon → **How to use:** Give the agent three neighbors, the use size and a one-sentence meaning; ask for two different drafts.
- **Scenario:** Small size → **How to use:** Place it on screen at 16 pixels and check without zooming whether inner gaps close up.
- **Scenario:** Folder audit → **How to use:** Run only `audit` first and see which files will change before a bulk fix.
- **Scenario:** Accessibility → **How to use:** Give icon-only buttons a visible label or accessible name and ask a few users what the icon means.

## Alternatives
- **Lucide** — If a ready, consistent and broad icon set is enough.
- **sketch-svg-match** — If you want to find existing icons by drawing.
- **Inkscape** — If you will edit SVG curves by hand.

## Verdict summary
- ✅ **Use:** If you want an agent to prepare a few custom icons that fit your product's family.
- ❌ **Skip:** If a ready set does the job, you want a brand logo, or you will not check the result by eye.
