# textglide — a 31 KB, dependency-free add-on that takes over text selection in PDF.js, drawing one clean outline and copying text as paragraphs

**Repo:** https://github.com/exezbcz/textglide · **Language:** TypeScript · **License:** MIT

## What does it do?
textglide is a free, open-source add-on that takes over text selection in PDF.js (Mozilla's browser PDF renderer): working from the position of every character, it draws one clean outline around the selection and copies text as paragraphs rather than keeping the printed page's line breaks and hyphens. It fixes PDF.js selection breaking down on technical documents — equations filled with patchwork boxes, blank space stopping the drag, and browser-exported PDFs lighting up math all over the page. At 31 KB with no dependencies, everything runs in the browser; it is tested with PDF.js 6.5 in Chromium and WebKit.

## Use cases
- Clean selection in a PDF.js viewer: `attachTextglide(pdfViewer)` in one call, with zoom, page recycling, select-all and document switches handled for you
- Custom page components: `createPdfSelection` with `registerPage` per page (including layers like react-pdf), and `getSelection` returning clean text plus character ranges
- Multi-column and cross-page selection: a drag stays in its column, watermarks and margin stamps are left out, and selection continues across pages with smooth autoscroll
- Math-heavy documents: fractions, matrices, roots and large brackets covered by one shape; formulas copy as characters, not LaTeX
- Keyboard and touch: double-click a word, triple-click a line, four clicks for a paragraph; Shift+click, Shift+arrows and Cmd/Ctrl+A; long-press selection with system handles on touch
- Saved highlights: render the same shape with `renderHighlightSvg` / `buildHighlightSilhouette` in your own renderer, themed via CSS variables

## Pros
- One shape, no overlapping boxes: all boxes merge into a single outline so nothing overlaps or darkens, and blank space never breaks the drag — the pointer matches a line first, then a letter in it
- Clean copy: rejoins hyphenated words and wrapped lines and repairs ligatures and split accents; it answers copy events itself while it has a selection, with a documented capture-listener path to change what is copied
- Light and fast: adds 31 KB (minified and gzipped) to PDF.js's ~570 KB; on a 3,000-word page a drag takes 67% less main-thread work, and about the same on short pages
- Two API paths: one-line `attachTextglide` for the stock `PDFViewer`, a full `createPdfSelection` controller for custom viewers; permission-restricted documents (`enablePermissions`) keep PDF.js's own behavior
- Everything in the browser: the file never leaves your machine, the side-by-side demo runs your own PDF locally, and the reading step is documented with reproducible benchmarks (`bench/`)
- MIT license, a single dependency-free package, unit plus Chromium/WebKit e2e tests, and honestly listed known gaps

## Cons
- Very new and single-contributor: created 22 December 2026, v0.1.1 on 23 December; 1 contributor, 177 stars, 7 forks — maintenance rests on one person and 0.1.x maturity is thin
- Coverage limits: Firefox is not covered yet; touch handles have not been tested on physical iOS or Android devices; scanned PDFs still need a text layer (OCR) first, as in PDF.js
- Known gaps: fraction parts can come out in the wrong order, a real end-of-line hyphen is lost when rejoining ("full-width" can paste as "fullwidth"), landscape two-column pages are sometimes read straight across, and 90°-rotated text can read lines in the wrong order
- PDF.js version matters: versions 5.6.83 to 6.2.107 carry a serious security hole (GHSA-hq66-cqwq-w95j) — use 6.2.108 or newer, above all where people open their own files; tested with 6.5 and 5.7
- Reading cost: each page is read once after PDF.js draws it (5-7 ms on ordinary pages, about 35 ms at 3,000 words); multi-hundred-page documents feel it on first load
- Formulas are not LaTeX: the copy is character-by-character, dragging across a fraction can briefly step back a few characters, and paragraph breaks are inferred from spacing, so one can go missing in math-heavy PDFs

## Repo health
- **Data as of 2026-12-27:** Stars: **177** · Forks: **7** · Open issues: **4** · Last commit: [2026-12-23](https://github.com/exezbcz/textglide/commit/ed2d954e94006eaddadad94aa367e785382a24b8) · Latest release: [v0.1.1](https://github.com/exezbcz/textglide/releases/tag/v0.1.1) (2026-12-23) · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/exezbcz/textglide)
- Assessment (2026-12-27): **active** — created 22 December with v0.1.1 on 23 December; one contributor and no commit for four days leaves maturity unproven.

## Best practices
- **Scenario:** Adding it to a PDF.js viewer → **How to use:** `import { attachTextglide }` and `import "textglide/styles.css"`, then call `attachTextglide(pdfViewer)`; pass `enablePermissions` through if you built the viewer with it
- **Scenario:** Custom components (react-pdf and similar) → **How to use:** Call `registerPage` after the page canvas and text layer finish rendering, re-register after zoom, `unregister()` on unmount, and `selection.reset()` before showing another document
- **Scenario:** Customizing the copy → **How to use:** Add a capture listener for `copy` on `window` and call `preventDefault()` if you need different copied text; textglide answers Cmd/Ctrl+C itself while a selection exists
- **Scenario:** Staying secure → **How to use:** Use PDF.js 6.2.108 or newer (5.6.83-6.2.107 has GHSA-hq66-cqwq-w95j); the tests ran on 6.5 and, for older installs, 5.7
- **Scenario:** Highlights and theming → **How to use:** Use `renderHighlightSvg` for saved highlights in the same shape, set colors through `--textglide-color`/`--textglide-opacity`, and enable `marginMarkers: true` for a thin margin bar

## Alternatives
- **PDF.js's built-in text layer** — if you want no extra dependency; you accept patchwork boxes on equations, drags that stop at blank space, and messy copy
- **react-pdf** — if you want PDF viewing as React components; text selection still rides on the PDF.js layer, and textglide can sit on top via overlayHost
- **PDFium-based viewers** — if you need out-of-browser or server-side PDF processing; textglide is browser-only and PDF.js-specific
- **Your own selection logic** — if simple single-column, equation-free documents are all you render; you build column handling, blank-space-proof drags and clean-copy rules yourself

## Verdict summary
- ✅ **Use:** If text selection in your PDF.js viewer breaks on equations, columns or blank space and you want clean paragraph copy from a 31 KB dependency-free add-on — on PDF.js 6.2.108+.
- ❌ **Skip:** If you require Firefox or real-device touch handles in production; expect selection in scanned (non-OCR) PDFs; or would leave a single-contributor 0.1.x package alone in a critical product.
