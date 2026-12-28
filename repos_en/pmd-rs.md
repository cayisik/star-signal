# pmd-rs — Rust tools for compiling Markdown into PMD files with verifiable page layouts

**Repo:** https://github.com/portable-markdown/pmd-rs · **Language:** Rust · **License:** MIT

## What does it do?
pmd-rs is the reference implementation of Portable Markdown. It can store page layout in the document and check that it still matches the content before exporting PDF or SVG.

## Use cases
- Distribute release notes as PDFs.
- Personalize documents from a form template.
- Export each page as SVG for web previews.

## Pros
- The parser has no external dependencies.
- A WebAssembly module brings the same code to browsers.
- Interrupted writes preserve the previous output.

## Cons
- PMD uses stricter syntax. Source formatting can change.
- Test samples live in a separate Git submodule.
- With `--as-recorded`, an outdated layout can render unchecked.

## Repo health
- **Data as of 2026-12-28:** Stars: **508** · Forks: **22** · Open issues/PRs: **4** · Last commit: [2026-12-23](https://github.com/portable-markdown/pmd-rs/commit/19c7a36d85b435e87b32398a389c2f27dcedbf6c) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/portable-markdown/pmd-rs)
- Assessment (2026-12-28): Active. Pin a commit for repeatable builds while GitHub releases are unavailable.

## Best practices
- **Scenario:** Conversion → **How to use:** Compare footnotes after `pmd compile notes.md notes.pmd`.
- **Scenario:** Publishing → **How to use:** Run `pmd check notes.pmd` before generating the PDF.
- **Scenario:** Forms → **How to use:** Write the output of `fill` to a separate file to preserve the template.

## Alternatives
- **Pandoc** — for converting among many document formats.
- **Typst** — for custom typesetting rules.
- **WeasyPrint** — for PDF generation from HTML and CSS.

## Verdict summary
- ✅ **Use:** If you need to verify a page layout stored with its document.
- ❌ **Skip:** If you require exact Markdown source preservation.
