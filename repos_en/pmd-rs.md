# pmd-rs — Rust tools for compiling Markdown into PMD files with verifiable page layouts

**Repo:** https://github.com/portable-markdown/pmd-rs · **Language:** Rust · **License:** MIT

## What does it do?
pmd-rs is the main Rust tool for a document format called Portable Markdown (PMD). PMD can store exact page layout beside readable text. The tool converts Markdown to this format, checks that the layout still matches the text and produces PDF or SVG. It also fills form fields and refreshes table calculations.

## Use cases
- Turn notes or a manual into a reproducible PDF.
- Catch a document whose layout shifted after an edit.
- Fill a form template from the command line.
- Show pages as SVG in a browser.

## Pros
- **It blocks mismatched layout:** if text changed but recorded pages are old, normal output is refused.
- **One source:** text and page layout can stay in the same readable file.
- **Safe writing:** the previous file remains if a job stops midway.
- **Usable in many places:** command line and WebAssembly share one core; the license is MIT.

## Cons
- **Stricter than Markdown:** HTML and some syntax become plain text and the source format changes.
- **Incomplete language support:** built-in fonts can refuse letters such as `œ` ([#7](https://github.com/portable-markdown/pmd-rs/issues/7)); there are no Chinese, Japanese or Korean fonts.
- **Math rendering is unfinished;** a contribution waits as a PR.
- **`--as-recorded` skips the check:** you may mistake old layout for new text.
- **A new format:** recipients may lack a PMD viewer, so share a PDF. There is no ready release.

## Repo health
- **Data as of 2026-12-30:** Stars: **512** · Forks: **23** · Open issues/PRs: **5** · Last commit: [2026-12-30](https://github.com/portable-markdown/pmd-rs/commit/049de689500be2c2b7e80f6e6b7f09ac986185f9) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/portable-markdown/pmd-rs)
- Assessment (2026-12-30): **young, moderate pace** — opened on December 11, 2026, last changed December 23. The documentation and reports were reviewed; no document was compiled.

## Best practices
- **Scenario:** Turkish document → **How to use:** Convert a short file with ğ, ı, İ, ş and tables, and check the PDF by eye.
- **Scenario:** Publishing → **How to use:** Run `pmd check` just before the PDF and do not use `--as-recorded` in automation.
- **Scenario:** Forms → **How to use:** Do not overwrite the template; write the filled copy to another file.

## Alternatives
- **Pandoc** — If you convert among Word, HTML and many formats.
- **Typst** — If you want strong page design and math.
- **WeasyPrint** — If the document is already HTML and CSS.

## Verdict summary
- ✅ **Use:** If keeping and checking text and page layout together matters to you.
- ❌ **Skip:** If you need a familiar editable format, mature math, or ready fonts for every language.
