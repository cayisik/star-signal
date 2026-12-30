# icon-design — An agent skill for drawing SVG icons to match an existing interface

**Repo:** https://github.com/Jaksenc/icon-design · **Language:** Python · **License:** MIT

## What does it do?
icon-design is a skill that helps a coding agent draw SVG icons that suit your product. It first studies the project's icon package and neighboring icons, then prepares the new drawing with the same weight and spacing. It checks the icon at real size, beside text and on light and dark backgrounds. A small Python tool also finds problems in an existing icon folder.

Work does not begin with "draw me a nice icon". The skill first checks which icon package a project uses, the size where icons appear and the line weight of neighbors. If the package has a fitting icon, it uses that. Otherwise it prepares one that matches nearby examples and checks it beside text at its real size.

For an empty project there are starting measures: 1.25 pixels of line at 16 pixels and 1.5 at 24. The two sizes are not merely scaled copies, because a small one may need less detail.

## Use cases
- Make a custom icon missing from the Lucide set.
- Fix an icon that looks off-center in a toolbar.
- Find different stroke widths in an SVG folder.
- Prepare filled active versions of menu icons.
- Turn a rough sketch into clean SVG.
- Discuss whether a share icon in an old interface is clear.
- Turn a designer's paper sketch into SVG with neat lines and space.
- Find icons that show a white box in dark mode.

## Pros
- **It looks for what exists first:** if the library has a suitable icon, it uses that instead of drawing.
- **It considers small sizes:** there are separate stroke settings for 16 and 24 pixels.
- **Concrete checks:** it finds opaque cutouts, ID clashes and stroke differences.
- **A light tool:** the checker needs nothing beyond Python 3.10+.
- **MIT licensed** and ready for Claude Code, Codex and Cursor.
- **It makes a comparison page:** `gallery` places a candidate beside its neighbors. Switch light and dark backgrounds and blur it to see which icon looks too heavy.
- **Checking works without an agent:** a Python script scans a folder without a model, so it can find old problems even if you will not make icons.
- **Test material is visible:** the repo has tasks, scoring rules and results, so you can read how the skill is judged.
- **There are several setup paths:** add it to one project, a user account or a team plugin. Trying one project first leaves general agent settings alone.

## Cons
- **It depends on the agent's drawing ability:** the skill cannot guarantee equal quality with every model.
- **Attractive does not mean clear:** test separately that users read the icon correctly.
- **Mixed icon sets are difficult:** you need to choose which neighbors to follow.
- **Trademark risk remains:** check for drawings too close to a known logo or original icon.
- **Automatic checks are limited:** they find SVG faults, not every alignment problem in the real interface.
- **No maintenance is visible:** the code has not changed since the day it opened.
- **Poor neighbors carry their fault forward:** matching can copy a heavy or unclear line from an old set. A person should choose a good example first.
- **Tiny differences take time:** several sizes, filled states and themes for each icon can turn a simple request into many small decisions.
- **The license covers the tool only:** MIT does not give rights to an icon traced from a screenshot or brand.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,196** · Forks: **66** · Open issues/PRs: **3** · Last commit: [2026-12-09](https://github.com/Jaksenc/icon-design/commit/da41f91f2d72e467571eb4332a8c0d113279b795) · Latest release: [v0.2.0](https://github.com/Jaksenc/icon-design/releases/tag/v0.2.0) (2026-12-09) · Last push: 2026-12-09 · Archived: no · [GitHub](https://github.com/Jaksenc/icon-design)
- Assessment (2026-12-30): **quiet but usable** — opened on December 9, 2026, with the last change the same day. Its small scope may keep it useful. The documentation was reviewed; no icon was produced.

## Best practices
- **Scenario:** Custom icon → **How to use:** Give the agent three neighbors, the use size and a one-sentence meaning; ask for two different drafts.
- **Scenario:** Small size → **How to use:** Place it on screen at 16 pixels and check without zooming whether inner gaps close up.
- **Scenario:** Folder audit → **How to use:** Run only `audit` first and see which files will change before a bulk fix.
- **Scenario:** Accessibility → **How to use:** Give icon-only buttons a visible label or accessible name and ask a few users what the icon means.
- **Scenario:** New icon → **How to use:** Write its meaning in one sentence, such as "hand over the shift". Ask for three rough ideas with an arrow, clock or person, then finish one.
- **Scenario:** Centering → **How to use:** Do not only center the SVG box. Look at a play triangle inside its button from normal distance; visual weight may differ from geometry.
- **Scenario:** Team delivery → **How to use:** Write size, color variable and filled state beside the SVG, so the next person does not add fixed black color.
- **Scenario:** Folder scan → **How to use:** Check the first five reports by hand. Do not change everything if an intentional white part is treated as an error.
- **Scenario:** Meaning test → **How to use:** Show the icon without text to five people. If three name another action, make its label visible instead of adding decoration.
- **Scenario:** Filled state → **How to use:** Do not make an active icon only by adding color inside. Close tiny details, keep the outer shape and switch both states in one menu to see whether it jumps.

## Alternatives
- **Lucide** — If a ready, consistent and broad icon set is enough.
- **sketch-svg-match** — If you want to find existing icons by drawing.
- **Inkscape** — If you will edit SVG curves by hand.
- **Heroicons** — If ready icons for common actions in a Tailwind interface are enough.
- **Phosphor Icons** — If you want one icon in several line weights without drawing.

## Verdict summary
- ✅ **Use:** If you want an agent to prepare a few custom icons that fit your product's family.
- ❌ **Skip:** If a ready set does the job, you want a brand logo, or you will not check the result by eye.
