# Papero Engine — a TypeScript library for restoring scanned pages in the browser

**Repo:** https://github.com/joshpuckett/papero-engine · **Language:** TypeScript · **License:** MIT

## What does it do?
Papero Engine reads a page photo or scan and corrects skew, margins and shadows. It draws the result on a new canvas and preserves the original.

## Use cases
- Straighten tilted book scans.
- Match margins across a chapter.
- Reduce yellowing on older pages.
- Offer a before-and-after view in a browser.

## Pros
- Processing runs without network calls.
- No runtime dependencies or model downloads are required.
- Defaults preserve the paper color.
- You can override angle and horizontal position.

## Cons
- Input must be a readable, opaque 2D canvas.
- PDF pages must first be rendered as images.
- PDF export and worker scheduling are outside the library.
- Bundled examples show saved results when the demo opens from disk.

## Repo health
- **Data as of 2026-12-28:** Stars: **162** · Forks: **13** · Open issues/PRs: **2** · Last commit: [2026-12-21](https://github.com/joshpuckett/papero-engine/commit/1092297f351e31c83bda948208a4d1546ea53ea7) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/joshpuckett/papero-engine)
- Assessment (2026-12-27): active. Source and a browser script are available without a tagged release.

## Best practices
- **Scenario:** Local test → **How to use:** Open `index.html` and select your scan with Open image.
- **Scenario:** Books → **How to use:** Measure pages with `analyzePage` and group similar layouts with `register`.
- **Scenario:** Color → **How to use:** Inspect the default `restorePage` output and gradually increase `deyellow` for yellowed pages.

## Alternatives
- **ScanTailor Advanced** — for interactive batch editing on desktop.
- **OCRmyPDF** — to produce PDFs with a searchable text layer.

## Verdict summary
- ✅ **Use:** If you want local page restoration in a web app.
- ❌ **Skip:** If you need a complete tool for PDF input, text recognition and PDF export.
