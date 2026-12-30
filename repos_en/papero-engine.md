# Papero Engine — a TypeScript library for restoring scanned pages in the browser

**Repo:** https://github.com/joshpuckett/papero-engine · **Language:** TypeScript · **License:** MIT

## What does it do?
Papero Engine reads a page photo or scan and corrects skew, margins and shadows. It draws the result on a new canvas and preserves the original.

Tone code handles ink profile and finishing. Cleanup separates photos and scans. Label phone photos and flatbed scans independently because their artifacts can differ. Relevant files — [src/tone.ts](https://github.com/joshpuckett/papero-engine/blob/1092297f351e31c83bda948208a4d1546ea53ea7/src/tone.ts) and [src/clean.ts](https://github.com/joshpuckett/papero-engine/blob/1092297f351e31c83bda948208a4d1546ea53ea7/src/clean.ts).

**Repository layout.** Of 23 files in the [inspected Git tree](https://github.com/joshpuckett/papero-engine/tree/1092297f351e31c83bda948208a4d1546ea53ea7), 5 sit at the root. Leading directories by file count include `src/` (14) and `examples/` (4). The most frequent extensions under `src/` account for 14 `.ts` files.

Opening index.html directly from disk can show previously saved results for the two bundled examples. Browsers restrict access to adjacent files. To time the engine on your own computer, choose your own test scan through Open image. Try this offline too. When integrating the engine, pass a readable opaque two-dimensional canvas to restorePage. It returns a new canvas, leaving the input available for comparison. Contrast and yellowing controls can be adjusted independently. Manual rotation uses degrees and horizontal shifts use a percentage of page width. A positive angle turns clockwise and a positive shift moves the print to the right. For a book, collect measurements with analyzePage before calling register to group similar layouts. Pass each resulting layout to the final restoration stage. This avoids forcing a title page and a dense page of running text into an identical margin scheme. Keep the page order stable when associating the measurements with the source canvases.

Reset manual corrections before processing the opposite page. A rotation suitable for one side can worsen skew on the other.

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

**Development history.** The [inspected branch](https://github.com/joshpuckett/papero-engine/commit/1092297f351e31c83bda948208a4d1546ea53ea7) contains only the initial publication dated 2026-12-21. The source is available but there is no second revision to compare. Identify who can maintain any fixes you depend on.

## Best practices

**Checking round-trip fidelity**

For Papero, choose a slightly shaded book scan containing a printed page number and fine footnotes. Preserve an untouched original. Edit one element in a duplicate and save under a new name. Close the preview and reopen it. Verify unchanged areas too. A second reader matching the recipient's actual software can reveal differences hidden by the originating application.

Review odd and even pages separately because the binding switches sides. Cropping can erase page numbers or marginal notes. Select narrow and wide text blocks from each group. Inspect thumbnails of the remaining pages only after checking both extremes.

- **Scenario:** Local test → **How to use:** Open `index.html` and select your scan with Open image.
- **Scenario:** Books → **How to use:** Measure pages with `analyzePage` and group similar layouts with `register`.
- **Scenario:** Color → **How to use:** Inspect the default `restorePage` output and gradually increase `deyellow` for yellowed pages.

**Worked example.** Pick a page with a faint pencil note, thin table line and dark binding shadow. A whiter page may have lost the note. Save crops of all three regions and apply the same setting to a second page with bleed-through. If a threshold removes noise on one and letters on the other, avoid processing the whole book in one pass.

**Scope.** We inspected [README.md](https://github.com/joshpuckett/papero-engine/blob/1092297f351e31c83bda948208a4d1546ea53ea7/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
OCRmyPDF can add a text layer after cleanup. ScanTailor Advanced suits interactive cropping. Papero fits browser integration. Benchmark representative scans before using customer files.

- **ScanTailor Advanced** — for interactive batch editing on desktop.
- **OCRmyPDF** — to produce PDFs with a searchable text layer.

## Verdict summary
- ✅ **Use:** If you want local page restoration in a web app.
- ❌ **Skip:** If you need a complete tool for PDF input, text recognition and PDF export.
