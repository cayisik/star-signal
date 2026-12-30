# sketch-svg-match — SVG icon search by sketch

**Repo:** https://github.com/made-in-common/sketch-svg-match · **Language:** TypeScript · **License:** MIT

## What does it do?
sketch-svg-match is a small TypeScript library that compares a rough hand drawing with SVG icons. Draw a house to find house icons, or list icons similar to an existing one. It uses no AI service; it reduces drawings and icons to 32 × 32 pixels and compares outlines. It runs in browsers, Web Workers and Node.js.

The library does not read drawing order or an icon's name. It centers strokes, makes a small black-and-white picture and summarizes edge directions. Every icon in a pack gets the same treatment beforehand. Search scores how alike the two summaries are.

There is no need to rebuild an index on each page. Process a pack during the build and store a small `SKM1` binary. A user's drawing is then calculated once and compared with ready results.

## Use cases
- Add search by drawing to an icon picker.
- Find an icon whose name you do not know.
- Look for similar icons across packs.
- Catch a rotated version of an icon.
- Show visually similar icons after someone selects one.
- Find near-duplicate icons in a design system and remove one.
- Let children choose symbols without writing.

## Pros
- **Local and independent:** no outside service, canvas or extra package.
- **Fast search:** the project reports searching over 16,000 icons in about 2 ms.
- **A prepared index:** process icons in advance and store a small file.
- **Outline and filled styles can be compared;** the license is MIT.
- **There are four comparison methods:** edge direction, distance, a mix of both and a tiny hash. Test memory against accuracy on your pack.
- **Iconify data works directly:** add sets such as Lucide without a conversion script.
- **Results can arrive in steps:** calculate a drawing once while several packs load, then join their best lists.
- **It came from a real product:** the code was taken from Icônes search rather than starting only as a concept.

## Cons
- **It does not know meaning:** it may confuse "settings" with another similar shape.
- **Fine detail disappears:** reducing to 32 pixels removes small marks.
- **Speed is not accuracy:** success within the first ten is not clear in the main README.
- **Rotation and mirroring may add wrong results;** turn them off if unnecessary.
- **It only matches:** you must check the icon pack's license.
- **A score is not percent accuracy:** 0.96 does not mean a result has a 96% chance of being right. Do not show it as confidence.
- **Complex SVG may differ:** a logo with text, filters, images or custom CSS may not read like simple icon paths.
- **Near copies can fill the list:** ten versions of a house may hide other ideas on the first page.
- **People may start badly:** two tiny marks in a corner give random results, so decide when a search should begin.

## Repo health
- **Data as of 2026-12-30:** Stars: **415** · Forks: **19** · Open issues/PRs: **1** · Last commit: [2026-12-11](https://github.com/made-in-common/sketch-svg-match/commit/3dc66666df8bae9fc1eeaf464520d6b90c31c398) · Latest release: [v0.1.1](https://github.com/made-in-common/sketch-svg-match/releases/tag/v0.1.1) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/made-in-common/sketch-svg-match)
- Assessment (2026-12-30): **quiet, small scope** — opened on December 9, 2026, released 0.1.1 and last changed December 11. The documentation was reviewed; accuracy was not measured.

## Best practices
- **Scenario:** Icon picker → **How to use:** Show drawing results together with search by name.
- **Scenario:** Quality → **How to use:** Collect 30 user drawings and measure how often the correct icon is in the top ten.
- **Scenario:** Large pack → **How to use:** Create the `SKM1` index at build time and search in a Web Worker.
- **Scenario:** Drawing area → **How to use:** Search about 200 milliseconds after the pen lifts. Sorting at every point makes results move under the user's hand.
- **Scenario:** Showing results → **How to use:** Group icons with one base name, then open other packs. Put the chosen icon's name and license beside it.
- **Scenario:** Rotation → **How to use:** Turn it off for arrows because left and right differ. Enable it for decoration and tell the user.
- **Scenario:** Index version → **How to use:** Put icon set, library and method versions in the filename. Updating icons while keeping an old binary may return missing IDs.
- **Scenario:** Mobile test → **How to use:** Draw 20 icons with finger and pen. Count top-ten success apart from mouse results because finger lines are thicker and shake.
- **Scenario:** Empty state → **How to use:** Do not search one dot or a tiny line. Ask for more drawing and always keep name search by keyboard.

## Alternatives
- **Icônes** — If searching icons on a ready site is enough.
- **Fuse.js** — If you will find icons by name and tag.
- **CLIP-based search** — If meaning matters more than shape.
- **@xenova/transformers** — If you will combine meaning and image search with a browser model.
- **Iconify** — If access to broad icon collections in one format is enough without drawing.

## Verdict summary
- ✅ **Use:** If you want to add a fast, private "draw to find an icon" feature in a browser.
- ❌ **Skip:** If you will search complex drawings, photos or meanings.
