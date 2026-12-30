# fast-justify — A TypeScript library for paragraph-wide justification on the web

**Repo:** https://github.com/aidenybai/fast-justify · **Language:** TypeScript · **License:** MIT

## What does it do?
fast-justify is a TypeScript library that chooses line endings for text aligned on both sides, as in a newspaper or book. It considers the whole paragraph instead of filling each line alone. It does not draw text: you provide letter widths and it says where to break.

When a browser fills lines one by one, the first may be tight and the second wide. This library weighs every break together. It measures words with your function, then returns lines and spacing for a paragraph width. The same prepared text can be calculated for another box.

You draw the result in HTML or Canvas. The sample makes one `span` per line and adds CSS space. Copying, selecting and screen readers depend on that structure, so check them as well as appearance.

The last line deliberately stays natural. Stretching one or two words across a full line damages the look readers know from books. English hyphenation is a separate module; you must provide points for another language. An option also moves opening quotes slightly outside, helping the edge look straight.

## Use cases
- Draw even paragraphs on Canvas.
- Build a PDF or magazine tool.
- Reduce large gaps in long text.
- Compare line breaking methods.
- Arrange shorter lines beside a large first letter.
- Compare poor hyphens on phone and desktop widths.
- Study spacing across an ebook paragraph.

## Pros
- **Considers the full paragraph:** Knuth–Plass aims to spread spaces more evenly.
- **Independent of drawing tools:** use it with Canvas, SVG or another system.
- **Hyphenation can be added:** an English module is ready.
- **MIT licensed** and focused on one small job.
- **Preparation can return:** measure words once and calculate several widths instead of measuring all text after every resize.
- **Spacing can tighten too:** long lines may use small negative word and letter space, not only wide gaps.
- **Drop caps are explained:** separate widths let text flow beside a large initial.
- **The job is small:** drawing, page layout and PDF stay outside, making it easier to place in your editor.

## Cons
- **Hyphenation is ready only for English:** other languages need your own function or lines may break poorly.
- **Measuring and drawing are your job:** it is not a one-line CSS answer.
- **Writing direction is limited:** only left-to-right text works; Arabic, Hebrew and CJK do not fit.
- **Joined letters must be off:** ligatures such as `fi` can make measurement and drawing disagree.
- **Very early release:** the interface may change at 0.0.7, and there are no updates since December 11.
- **Other languages need care:** the library does not know every long suffix, apostrophe or special letter where a word may break.
- **A font change makes measures old:** recalculate when a web font arrives or words may overflow.
- **Line spacing may affect copying:** test for extra breaks or missing characters when users paste text.

## Repo health
- **Data as of 2026-12-30:** Stars: **170** · Forks: **1** · Open issues/PRs: **0** · Last commit: [2026-12-11](https://github.com/aidenybai/fast-justify/commit/ef16eda0ed3bd560efb8972b6b5d351a301267a9) · Latest release: [fast-justify@0.0.7](https://github.com/aidenybai/fast-justify/releases/tag/fast-justify%400.0.7) (2026-12-11) · Last push: 2026-12-11 · Archived: no · [GitHub](https://github.com/aidenybai/fast-justify)
- Assessment (2026-12-30): **quiet** — last changed on December 11, 2026. The documentation was reviewed; no paragraph or speed test was run.

## Best practices
- **Scenario:** First test → **How to use:** Compare its result with CSS `justify` at the same font and width.
- **Scenario:** Other language → **How to use:** Add your own hyphenation function and test long, compound words.
- **Scenario:** Canvas → **How to use:** Use the same font, weight and ligature setting for measuring and drawing.
- **Scenario:** Preparing fonts → **How to use:** Measure after `document.fonts.ready`. Prepare again with a fallback font instead of forcing old widths.
- **Scenario:** Hyphen list → **How to use:** Choose 50 long legal, science and personal words. Check that no hyphen begins a line or leaves one letter alone.
- **Scenario:** Accessible text → **How to use:** Keep the original paragraph for a screen reader. Confirm line spans do not sound like separate buttons or sentences.
- **Scenario:** Responsive page → **How to use:** Compare 320, 480 and 768 pixels. Left alignment may read better in a very narrow column.
- **Scenario:** Speed → **How to use:** Prepare twenty paragraphs once and change width one hundred times. Do not call the first demo speed long-article performance.
- **Scenario:** Fallback → **How to use:** Leave normal CSS text if JavaScript fails. A less perfect paragraph is better than an empty page.
- **Scenario:** Joined letters → **How to use:** Keep the sample's `font-variant-ligatures: none` in both measuring and drawing. If "fi" is separate in one and joined in the other, width may differ.
- **Scenario:** First comparison → **How to use:** Put normal `text-align: justify` beside the result. Measure widest word gaps and number of hyphens instead of only saying it looks better.
- **Scenario:** Editable text → **How to use:** Do not calculate a full page on every key. Refresh the changed paragraph after a short pause.

## Alternatives
- **CSS `text-wrap: pretty`** — If better line endings on a normal web page are enough.
- **Pretext** — If you want a wider path for text measuring and layout.
- **Typst** — If you simply want to make a well-set PDF.
- **tex-linebreak** — If you want to test another JavaScript version of the same line idea.
- **Hyphenopoly** — If you mainly need hyphenation in many languages.

## Verdict summary
- ✅ **Use:** If you write your own text renderer and want balanced left-to-right paragraphs.
- ❌ **Skip:** If you expect a ready web style, right-to-left text or hyphenation beyond English.
