# darkline — free, local-first PDF reader and editor in Rust with permanent redaction, PAdES signing and a CLI/MCP automation surface

**Repo:** https://github.com/anomalyco/darkline · **Language:** Rust · **License:** Apache-2.0 or MIT

## What does it do?
Darkline is a free, open-source, local-first PDF reader and editor written in Rust on the Rune framework, shipping both a CLI and an MCP server. There is no account, no subscription, no uploads and no built-in AI; your files stay on your device, and even the zero-install browser app runs locally in WebAssembly. Fast native rendering with GPU and CPU tiles, real in-place text editing inside content streams, permanent redaction, offline OCR and structured export are the core promises.

## Use cases
- Fast daily reading: horizontal or vertical tabs with groups, Split View, Read Mode, Dark Pages, bookmarks, PDF layers (OCG) and SyncTeX forward/inverse search
- Real in-place editing: fix the original text directly in the content stream, move/replace/copy images, auto-fit text boxes, and draw lines, shapes and freehand markup
- Permanent redaction: removes the underlying text, vector paths and raster pixels instead of drawing an opaque rectangle on top
- Scans to text: offline OCR for scanned pages, with Markdown, plain text, Word (.docx), Excel (.xlsx) and JSON (`reader.flow/1`) export
- Forms and signatures: fill, author and flatten AcroForms; sign and verify PAdES B-B/B-T/B-LT/B-LTA with PKCS#12, PEM, OS key stores or PKCS#11 smart cards and hardware tokens
- Automation and agents: everything the app does is a `darkline` CLI command with versioned JSON schemas (`--json`) and an opt-in local MCP server (`darkline mcp`), plus isolated zero-network local plugins (`plugin.toml`)

## Pros
- Privacy by default: no account, no subscription, no uploads, no built-in AI; even the browser app processes files in local WebAssembly, so documents never leave the device
- Real editing depth: it edits the original text in the content stream rather than pasting text over it, and page merge/split/reorder/rotate/crop, Bates numbering, compression, repair and AES-256 encryption live in one app
- Permanent-redaction safety: it deletes the underlying text/vector/pixels rather than covering them, structurally closing the classic "redacted text comes back" failure
- Serious signing: certificate signatures up to PAdES B-LTA with PKCS#11 hardware tokens, and `sign`/`verify` commands that check trust against local system roots
- Automation surface: every desktop action exists in the CLI with versioned JSON schemas and an opt-in MCP server, so coding agents can script document work
- Dual license (Apache-2.0 or MIT, your choice), all three desktop OSes plus Homebrew and checksum-verified install scripts

## Cons
- Very young: created December 2, 2026 and already at v1.7.5 (December 27); with 14 contributors and 49 open issues the maturity curve has not flattened yet, and breaking-change risk remains
- Young-framework dependency: the UI is built on Rune, so Rune's own maturity and API churn hit Darkline directly — portability is tied to a single framework
- Signing-chain complexity: PAdES verification depends on local system roots and PKCS#11/PKCS#12 certificate and password handling; a wrong cert or password flow easily turns into signature errors
- OCR and editing limits: offline OCR quality cannot match cloud services, and in-place text editing inside complex content streams is not documented to always come out clean
- Download signing unclear: the README foregrounds checksum-verified install scripts but does not state the desktop signing/notarization status plainly, so first launch may hit an OS warning
- Optional GPU path: `READER_GPU=0` falls back to CPU tiles as an escape hatch; on some hardware GPU rendering quirks are worked around this way, so the raw speed claim depends on the machine

## Repo health
- **Data as of 2026-12-27:** Stars: **1937** · Forks: **96** · Open issues: **49** · Last commit: [2026-12-27](https://github.com/anomalyco/darkline/commit/956b737d710060c175cdf0ebf1b30fcc45481f11) · Latest release: [v1.7.5](https://github.com/anomalyco/darkline/releases/tag/v1.7.5) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/anomalyco/darkline)
- Assessment (2026-12-27): **active** — reached v1.7.5 with 14 contributors in 25 days, and both commit and release are fresh on December 27; but age and open-issue count are still early-period signs.

## Best practices
- **Scenario:** Permanent redaction of a sensitive document → **How to use:** Do not settle for tools that draw a box over text; use Darkline's permanent redaction, verify the underlying text/vector/pixels are really gone, then share the PDF
- **Scenario:** Scan-to-text pipeline → **How to use:** Run offline OCR on the scanned file and export to Markdown or plain text; choose `.xlsx` for table-heavy pages and `.docx` when a Word flow is required
- **Scenario:** Signed delivery → **How to use:** Sign with `darkline sign file.pdf --cert signer.p12 --password-stdin -o signed.pdf` (never type the password on the command line), then verify on the receiving side with `darkline verify signed.pdf --json` against local roots
- **Scenario:** Batch work by script or coding agent → **How to use:** Call every operation as `darkline <command> --json` under the versioned schema; open `darkline mcp` only when an agent actually needs it (off by default, opt-in)
- **Scenario:** Safe install → **How to use:** Use the Homebrew cask (`brew install --cask darkline`) or the checksum-verified script (`curl -fsSL https://anoma.ly/release/darkline/cli/stable/install-sh | sh`); if GPU rendering looks wrong, drop to CPU tiles with `READER_GPU=0`

## Alternatives
- **SumatraPDF / Evince / Okular** — if a lightweight reader is enough; in-place editing, permanent redaction and PAdES signing are not as deep as Darkline's
- **Adobe Acrobat** — if the full subscription professional PDF chain (form design, centralized signing) is mandatory; it breaks Darkline's no-account, no-upload principle and costs money
- **Stirling-PDF** — if server-side batch PDF tools (merge, compress) suffice; no desktop editing or CLI/MCP surface, and documents go to the server
- **Page tools like PDF Arranger / Sejda** — if you only need page editing and reordering; text editing, OCR and signing stay shallow next to Darkline

## Verdict summary
- ✅ **Use:** If you want account-less, upload-less, AI-less PDF work that keeps documents on your device — with real in-place editing, permanent redaction, PAdES signing and CLI/MCP automation, especially for sensitive documents or agent-assisted document work.
- ❌ **Skip:** If a mature, years-tested PDF chain is mandatory; if you rely on cloud-OCR quality; or if you would wire a critical document flow to a 25-day-old project before the Rune framework itself matures.
