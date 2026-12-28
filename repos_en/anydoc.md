# anydoc — Firecrawl's fast Rust library for converting office documents and PDFs into a single Markdown output

**Repo:** https://github.com/firecrawl/anydoc · **Language:** Rust · **License:** MIT

## What does it do?
Converts Word, PowerPoint, Excel (including legacy `.doc`/`.xls`/`.ppt`), OpenDocument, RTF, EPUB, CSV, and text-based PDFs locally into GitHub-Flavored Markdown through a single shared document model. The Rust core is distributed as Node.js, Python, and WebAssembly (browser) packages plus a CLI tool; it can also be installed as an Agent Skill for agents via `npx skills add firecrawl/anydoc`. It powers Firecrawl's own extraction pipeline (Parse); it does not perform OCR itself, though scanned PDFs can optionally be routed to Firecrawl Parse cloud OCR.

## Use cases
- Converting mixed office files (`docx`, `pptx`, `xlsx`, `odt`, `rtf`, `epub`, `pdf`) to Markdown with a single dependency in a RAG / LLM ingestion pipeline
- Giving coding agents (Claude Code, Codex, Cursor, OpenCode) document-reading capability via the Agent Skill or CLI (`anydoc rapor.docx -o rapor.md`)
- Converting files in a Node.js upload endpoint without blocking the event loop (libuv thread pool)
- Batch archive processing in Python: parallel conversion via a thread pool since the GIL is released
- Client-side conversion of confidential documents in the browser: with `@firecrawl/anydoc-wasm`, files never leave the machine
- Producing structured Markdown while preserving tables, footnotes, speaker notes, merged cells, and equations (LaTeX)

## Pros
- **Unified output language:** All formats flow into the same document model and a single Markdown serializer; table escaping, footnotes, and heading behavior stay consistent regardless of format
- **Broad coverage:** 14+ formats (Word, PowerPoint, Excel/OOXML, ODF, RTF, EPUB, CSV, PDF) in one box; most competitors cover half as many
- **Content-based format detection:** Inspects byte signatures rather than file extensions, so misnamed files still convert properly (only CSV requires an explicit name)
- **Speed:** Pure Rust with no ML models or external services; README reports a 4.4 ms average (vendor's own benchmark)
- **Hardening:** `ResourceLimit` bounds against zip bombs/deep nesting, fuzz targets for every format, and mutation tests
- **Clean API:** Granular error variants (`Encrypted`, `NeedsOcr`, `Unsupported`, `Malformed`, `ResourceLimit`) make "skip vs. halt" handling easy in batch jobs; MIT license
- **Browser execution:** Client-side conversion via the WASM package

## Cons
- **No OCR:** Scanned/image-based PDFs return a `NeedsOcr` error. The `--ocr hosted` option uploads the entire document to Firecrawl Parse; local OCR requires another tool
- **Spreadsheet number format loss:** A cell displaying `7.5%` is extracted as `0.075` (issue #27)—a silent accuracy risk in finance/accounting tables
- **Images as alt text only:** Embedded image content is omitted in Markdown; raw bytes stay in the document model for you to handle
- **Encrypted files:** No way to pass a password for encrypted OOXML (issue #102); the document immediately fails with `Encrypted`
- **Vendor-benchmarked:** The 100-document benchmark was run by Firecrawl and scored by an LLM (Claude Sonnet 5); the corpus isn't shared, so it can't be reproduced verbatim. It also saw little traction on Hacker News; most of the 24K stars came from X/launch buzz
- **Young and stalled:** Created in August 2026 and still at 0.2.x; zero commits in December and 93 open PRs piling up. Version pinning and regular regression testing are mandatory (e.g., Japanese era dates that worked in 0.1.9 broke in 0.2.x)
- **Limited official bindings:** Rust, Node, Python, and WASM exist; Go/Java/Ruby have no official packages and must invoke the CLI

## Repo health
- **Data as of 2026-12-22:** Stars: **24,072** · Forks: **1,584** · Open issues/PRs: **158** · Last commit: **2026-11-18** · Latest release: **v0.2.5** (2026-11-18) · Last push: 2026-11-18 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit and latest release v0.2.5 on 18 November 2026 (2026-11-18); no new commits for a month and 158 open issues/PRs accumulated.

## Best practices
- **Preparing mixed office archives for RAG:** Use the `anydoc` CLI or `anydoc.to_markdown_bytes(data)` in Python; catch errors per file, routing `Encrypted`, `NeedsOcr`, and `Unsupported` to a separate queue while logging `Malformed`/`Io` and continuing. Run conversions in a thread pool (GIL is released).
- **Letting a coding agent read documents:** Install the Agent Skill with `npx skills add firecrawl/anydoc`; the agent invokes `npx @firecrawl/anydoc <dosya>` when encountering `.docx`/`.pptx`. In air-gapped environments, install globally with `npm install -g @firecrawl/anydoc`.
- **Confidential contracts / HR docs:** Use `@firecrawl/anydoc-wasm` (`toMarkdownBytes`) in the browser instead of a Node backend so files never hit a server.
- **Scanned PDFs:** Enable `--ocr hosted` (or `{ ocr: 'hosted' }`) only for PDFs that return `NeedsOcr`; set `FIRECRAWL_API_KEY`, and remember the full document leaves your environment. Route sensitive scanned documents to a local OCR tool like Docling or Unstructured.
- **Validate Excel output:** Check financial tables against golden samples due to number-format and date regressions; pin versions in `package.json`/`Cargo.toml`/`requirements` and run tests before upgrading.

## Alternatives
- **MarkItDown (Microsoft)** — if non-office inputs like audio, images, YouTube, and HTML or the Python ecosystem are your priority
- **Docling / Unstructured** — for scanned archives, two-column papers, and forms requiring layout understanding (layout + OCR models)
- **LibreOffice (headless) / Pandoc** — if you already know the formats and slowness isn't an issue; carries heavy install dependencies
- **Mammoth** — if `.docx` → HTML/Markdown conversion is all you need
- **pdf-inspector (Firecrawl)** — if you only want page-level OCR classification metadata on PDFs (anydoc already uses it internally)
- **Firecrawl Parse (cloud)** — if you want managed conversion including OCR without running infrastructure (paid, data leaves your network)

## Verdict summary
- ✅ **Use:** You need to convert mixed office documents into fast, consistent Markdown; at least one of Rust, Node, Python, or WASM is in your stack; you want a deterministic, CPU-only solution for structured documents without OCR; or you want to give agents document-reading capabilities.
- ❌ **Skip:** Scanned/image-based PDFs or handwriting are your primary input; preserving exact number formatting in financial spreadsheets is critical; layout analysis (multi-column, forms, charts) is required; you need to open encrypted files; or as of December 2026 you don't want to bet on a stalled project expecting frequent releases and fast responses.
