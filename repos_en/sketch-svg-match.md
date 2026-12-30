# sketch-svg-match — SVG icon search by sketch

**Repo:** https://github.com/made-in-common/sketch-svg-match · **Language:** TypeScript · **License:** MIT

## What does it do?
sketch-svg-match is a small TypeScript library that compares a rough hand drawing with SVG icons. Draw a house to find house icons, or list icons similar to an existing one. It uses no AI service; it reduces drawings and icons to 32 × 32 pixels and compares outlines. It runs in browsers, Web Workers and Node.js.

## Use cases
- Add search by drawing to an icon picker.
- Find an icon whose name you do not know.
- Look for similar icons across packs.
- Catch a rotated version of an icon.

## Pros
- **Local and independent:** no outside service, canvas or extra package.
- **Fast search:** the project reports searching over 16,000 icons in about 2 ms.
- **A prepared index:** process icons in advance and store a small file.
- **Outline and filled styles can be compared;** the license is MIT.

## Cons
- **It does not know meaning:** it may confuse "settings" with another similar shape.
- **Fine detail disappears:** reducing to 32 pixels removes small marks.
- **Speed is not accuracy:** success within the first ten is not clear in the main README.
- **Rotation and mirroring may add wrong results;** turn them off if unnecessary.
- **It only matches:** you must check the icon pack's license.

## Repo health
- **Data as of 2026-12-30:** Stars: **415** · Forks: **19** · Open issues/PRs: **1** · Last commit: [2026-12-11](https://github.com/made-in-common/sketch-svg-match/commit/3dc66666df8bae9fc1eeaf464520d6b90c31c398) · Latest release: [v0.1.1](https://github.com/made-in-common/sketch-svg-match/releases/tag/v0.1.1) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/made-in-common/sketch-svg-match)
- Assessment (2026-12-30): **quiet, small scope** — opened on December 9, 2026, released 0.1.1 and last changed December 11. The documentation was reviewed; accuracy was not measured.

## Best practices
- **Scenario:** Icon picker → **How to use:** Show drawing results together with search by name.
- **Scenario:** Quality → **How to use:** Collect 30 user drawings and measure how often the correct icon is in the top ten.
- **Scenario:** Large pack → **How to use:** Create the `SKM1` index at build time and search in a Web Worker.

## Alternatives
- **Icônes** — If searching icons on a ready site is enough.
- **Fuse.js** — If you will find icons by name and tag.
- **CLIP-based search** — If meaning matters more than shape.

## Verdict summary
- ✅ **Use:** If you want to add a fast, private "draw to find an icon" feature in a browser.
- ❌ **Skip:** If you will search complex drawings, photos or meanings.
