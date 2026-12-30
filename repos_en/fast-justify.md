# fast-justify — A TypeScript library for paragraph-wide justification on the web

**Repo:** https://github.com/aidenybai/fast-justify · **Language:** TypeScript · **License:** MIT

## What does it do?
fast-justify is a TypeScript library that chooses line endings for text aligned on both sides, as in a newspaper or book. It considers the whole paragraph instead of filling each line alone. It does not draw text: you provide letter widths and it says where to break.

## Use cases
- Draw even paragraphs on Canvas.
- Build a PDF or magazine tool.
- Reduce large gaps in long text.
- Compare line breaking methods.

## Pros
- **Considers the full paragraph:** Knuth–Plass aims to spread spaces more evenly.
- **Independent of drawing tools:** use it with Canvas, SVG or another system.
- **Hyphenation can be added:** an English module is ready.
- **MIT licensed** and focused on one small job.

## Cons
- **Hyphenation is ready only for English:** other languages need your own function or lines may break poorly.
- **Measuring and drawing are your job:** it is not a one-line CSS answer.
- **Writing direction is limited:** only left-to-right text works; Arabic, Hebrew and CJK do not fit.
- **Joined letters must be off:** ligatures such as `fi` can make measurement and drawing disagree.
- **Very early release:** the interface may change at 0.0.7, and there are no updates since December 11.

## Repo health
- **Data as of 2026-12-30:** Stars: **170** · Forks: **1** · Open issues/PRs: **0** · Last commit: [2026-12-11](https://github.com/aidenybai/fast-justify/commit/ef16eda0ed3bd560efb8972b6b5d351a301267a9) · Latest release: [fast-justify@0.0.7](https://github.com/aidenybai/fast-justify/releases/tag/fast-justify%400.0.7) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/aidenybai/fast-justify)
- Assessment (2026-12-30): **quiet** — last changed on December 11, 2026. The documentation was reviewed; no paragraph or speed test was run.

## Best practices
- **Scenario:** First test → **How to use:** Compare its result with CSS `justify` at the same font and width.
- **Scenario:** Other language → **How to use:** Add your own hyphenation function and test long, compound words.
- **Scenario:** Canvas → **How to use:** Use the same font, weight and ligature setting for measuring and drawing.

## Alternatives
- **CSS `text-wrap: pretty`** — If better line endings on a normal web page are enough.
- **Pretext** — If you want a wider path for text measuring and layout.
- **Typst** — If you simply want to make a well-set PDF.

## Verdict summary
- ✅ **Use:** If you write your own text renderer and want balanced left-to-right paragraphs.
- ❌ **Skip:** If you expect a ready web style, right-to-left text or hyphenation beyond English.
