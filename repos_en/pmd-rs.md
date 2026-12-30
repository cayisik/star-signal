# pmd-rs — Rust tools for compiling Markdown into PMD files with verifiable page layouts

**Repo:** https://github.com/portable-markdown/pmd-rs · **Language:** Rust · **License:** MIT

## What does it do?
pmd-rs is the main Rust tool for a document format called Portable Markdown (PMD). PMD can store exact page layout beside readable text. The tool converts Markdown to this format, checks that the layout still matches the text and produces PDF or SVG. It also fills form fields and refreshes table calculations.

Ordinary Markdown does not know where a page breaks; PDF looks right but is hard to edit. PMD keeps both facts in one file. You can read and change the text, while a layout section records where each line belongs. After a text change the old layout no longer fits, and the tool refuses output.

Commands do small jobs: `compile` converts Markdown, `check` verifies, `record` saves layout, and `pdf` and `svg` create pages. `fill` completes form fields and `recalc` refreshes table formulas. Each finishes a new file before replacing an old one.

## Use cases
- Turn notes or a manual into a reproducible PDF.
- Catch a document whose layout shifted after an edit.
- Fill a form template from the command line.
- Show pages as SVG in a browser.
- Show that content and page layout belong to one version before signing.
- Refresh totals in a monthly report from a command.
- Give another program document structure as JSON.

## Pros
- **It blocks mismatched layout:** if text changed but recorded pages are old, normal output is refused.
- **One source:** text and page layout can stay in the same readable file.
- **Safe writing:** the previous file remains if a job stops midway.
- **Usable in many places:** command line and WebAssembly share one core; the license is MIT.
- **Parts can be used alone:** parser, font, style, layout and web parts are separate Rust packages. A checker need not include all PDF code.
- **The parser has no outside dependencies:** `pmd-parser` is easier to review and embed.
- **Fonts travel with the file:** a small set of used letters is included, so another computer does not shift the document with a different font.
- **Conversion rules are written:** the README explains heading links, task lists, footnotes and images one by one.

## Cons
- **Stricter than Markdown:** HTML and some syntax become plain text and the source format changes.
- **Incomplete language support:** built-in fonts can refuse letters such as `œ` ([#7](https://github.com/portable-markdown/pmd-rs/issues/7)); there are no Chinese, Japanese or Korean fonts.
- **Math rendering is unfinished;** a contribution waits as a PR.
- **`--as-recorded` skips the check:** you may mistake old layout for new text.
- **A new format:** recipients may lack a PMD viewer, so share a PDF. There is no ready release.
- **Think of conversion as one-way:** special HTML in Markdown may become plain text. If you delete the original `.md`, PMD cannot restore every detail.
- **Accented heading links change:** IDs use ASCII, so letters can become hyphens as in the "Für alle" example; check old links.
- **Remote images are not embedded:** a web image remains a link. Download it first for an archive.
- **Source needs another step:** examples and specification sit in a submodule, and tests may fail after an ordinary clone.

## Repo health
- **Data as of 2026-12-30:** Stars: **512** · Forks: **23** · Open issues/PRs: **5** · Last commit: [2026-12-30](https://github.com/portable-markdown/pmd-rs/commit/049de689500be2c2b7e80f6e6b7f09ac986185f9) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/portable-markdown/pmd-rs)
- Assessment (2026-12-30): **young, moderate pace** — opened on December 11, 2026, last changed December 23. The documentation and reports were reviewed; no document was compiled.

## Best practices
- **Scenario:** Turkish document → **How to use:** Convert a short file with ğ, ı, İ, ş and tables, and check the PDF by eye.
- **Scenario:** Publishing → **How to use:** Run `pmd check` just before the PDF and do not use `--as-recorded` in automation.
- **Scenario:** Forms → **How to use:** Do not overwrite the template; write the filled copy to another file.
- **Scenario:** First document → **How to use:** Convert one page with `compile`, then open the `.pmd` in a text editor. See changes before moving to a 100-page guide.
- **Scenario:** Fit check → **How to use:** Record a layout, change one word by hand and confirm that `pdf` refuses it. Then use `record` again and create output.
- **Scenario:** Contract → **How to use:** Keep PMD, PDF and checksums together. Layout checking is not an electronic signature, so prove approval separately.
- **Scenario:** Company font → **How to use:** Supply your style as the third argument and check the font's embedding rights. Looking right on screen does not grant print permission.
- **Scenario:** Form process → **How to use:** Keep a small list of field names and try one missing. `fill` refuses to write an invalid file; confirm your script catches that error.
- **Scenario:** Fixing a version → **How to use:** With no published package, record your commit. Keep the submodule at that point too, or tool and rules may differ.

## Alternatives
- **Pandoc** — If you convert among Word, HTML and many formats.
- **Typst** — If you want strong page design and math.
- **WeasyPrint** — If the document is already HTML and CSS.
- **Quarto** — If reports with code, charts and citations need many formats.
- **Prince** — If you want commercial support for professional printing from HTML.

## Verdict summary
- ✅ **Use:** If keeping and checking text and page layout together matters to you.
- ❌ **Skip:** If you need a familiar editable format, mature math, or ready fonts for every language.
