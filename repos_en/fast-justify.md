# fast-justify — A TypeScript library for paragraph-wide justification on the web

**Repo:** https://github.com/aidenybai/fast-justify · **Language:** TypeScript · **License:** MIT

## What does it do?
fast-justify uses the Knuth–Plass algorithm to choose line breaks across a paragraph. Your application measures words and renders lines with the returned letter and word spacing.

## Use cases
- Reduce large gaps in narrow news columns.
- Wrap text around a drop cap.
- Resize columns in an ebook reader.

## Pros
- Prepared measurements can be reused when width changes.
- Each line can have a different width.
- Optional hyphenation and optical margins are available.

## Cons
- The application supplies measurement and rendering code.
- Font changes require fresh measurements.
- Separate line blocks can complicate text selection.

## Repo health
- **Data as of 2026-12-28:** Stars: **170** · Forks: **1** · Open issues/PRs: **0** · Last commit: [2026-12-11](https://github.com/aidenybai/fast-justify/commit/ef16eda0ed3bd560efb8972b6b5d351a301267a9) · Latest release: [fast-justify@0.0.7](https://github.com/aidenybai/fast-justify/releases/tag/fast-justify%400.0.7) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/aidenybai/fast-justify)
- Assessment (2026-12-28): Active, still on early 0.0.x releases.

## Best practices
- **Scenario:** Web fonts → **How to use:** Wait for the font to load before calling `prepare`.
- **Scenario:** Resizing → **How to use:** Call `breakLines` again with the new width.
- **Scenario:** Hyphenation → **How to use:** Avoid adding a second hyphen to the output of `getLineText`.

## Alternatives
- **CSS text-align** — for simple paragraphs.
- **CSS text-wrap: balance** — for balancing short headings.
- **Typst** — for print layouts.

## Verdict summary
- ✅ **Use:** If you want to control spacing and line breaks in web publishing.
- ❌ **Skip:** If you need native browser text flow without JavaScript.
