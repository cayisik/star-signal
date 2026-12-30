# Filee — Free, offline drag-and-drop file converter

**Repo:** https://github.com/KnifeLemon/Filee · **Language:** C# · **License:** MIT

## What does it do?
Filee is an open-source (C#/.NET + Avalonia) desktop utility that converts files locally on your machine without uploading them. Hold a key and drag a file, and a "donut" (radial) menu pops up right beside your cursor; drop the file onto the target format and the conversion finishes. It claims to convert hundreds of formats—including images, PDFs, Word/Excel/PowerPoint, Korean HWP/HWPX documents, video, audio, e-books, archives, fonts, and CAD/3D—without installing Microsoft Office, Hancom Office, or LibreOffice. Stable on Windows and Linux, and in preview on macOS.

**Repository layout.** Of 2085 files in the [inspected Git tree](https://github.com/KnifeLemon/Filee/tree/671d5198494758aca3a8f6aef5afd86541afb247), 15 sit at the root. Leading directories by file count include `src/` (1124), `tests/` (808) and `docs/` (54). The most frequent extensions under `src/` account for 995 `.cs`, 72 `.axaml` and 29 `.json` files. 777 source files match test naming patterns, including [tests/gnome/session-smoke.py](https://github.com/KnifeLemon/Filee/blob/671d5198494758aca3a8f6aef5afd86541afb247/tests/gnome/session-smoke.py) and [tests/gnome/extension-smoke.js](https://github.com/KnifeLemon/Filee/blob/671d5198494758aca3a8f6aef5afd86541afb247/tests/gnome/extension-smoke.js). This counts files, not test cases or coverage. There are 9 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/KnifeLemon/Filee/blob/671d5198494758aca3a8f6aef5afd86541afb247/.github/workflows/ci.yml) and [.github/workflows/build.yml](https://github.com/KnifeLemon/Filee/blob/671d5198494758aca3a8f6aef5afd86541afb247/.github/workflows/build.yml) for triggers and runner environments.

## Use cases
- Converting privacy-sensitive files without uploading to cloud converters (client PDFs, photos, documents); outputs are saved next to the original, 100% offline
- Dragging from the browser: drop an image, file link, or downloaded file from Chrome/Edge/Firefox/Safari onto the donut for instant conversion
- Office document conversion: DOCX↔PDF, XLSX, PPTX, and Office-free HWP/HWPX workflows (multi-step conversion paths are resolved automatically)
- Batch and parallel conversion; automatically converting any file dropped into a watched folder
- Image tasks: opening and enhancing HEIC/RAW, cropping, redacting PII (email/phone/card numbers), and stripping metadata
- Adding handwritten/photo signatures to PDFs (visual signatures, not certificate-based digital signatures) and scripted conversions via the `filee` CLI

## Pros
- Zero window friction: no app to open—only formats compatible with the dragged file appear right at your cursor
- Offline and free (MIT): no uploads, no accounts, no Office license required
- Per-format toolbars and presets: quality, dimensions, DPI, PDF page/compression, video/audio options, plus a shared preset gallery
- Drag directly from browsers/links—no need to download first and hunt through folders
- Multilingual (20+ languages including Turkish), light/dark themes, self-updating, Windows/Linux/macOS support
- Rapid adoption: despite launching in September 2026, it hit 38K stars in ~3 months (README displays Trendshift #1 C# repo of the day/week badges)

## Cons
- Very young project: launched September 29, 2026; high star count does not equal maturity, and the codebase and UI carry fast-change risk
- macOS support is marked "preview" and builds are not notarized (Apple-signed): first launch requires approving "Open Anyway" in System Settings
- Linux drag gesture requires X11; Wayland falls back to a drop zone or right-click menu—the experience differs from Windows
- Issue on older Windows 10 systems: Hardware-enforced Stack Protection (CET) can block .NET on unpatched Windows; the README suggests a protection exclusion as a workaround
- 160 open issues: low relative to star count, but format/feature bugs need watching in a young project, and output quality can vary on exotic formats
- Donut gesture takes getting used to: Ctrl/Option-hold dragging may clash with shortcuts in some apps or trigger accidentally

## Repo health
- **Data as of 2026-12-22:** Stars: **38,329** · Forks: **2,169** · Open issues/PRs: **146** · Last commit: **2026-12-22** · Latest release: **v2.7.0** (2026-12-17) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-22, latest release v2.7.0 on 2026-12-17; weekly releases and daily commits continue.

## Best practices
- **Scenario:** Converting corporate/confidential documents to PDF → **How to use:** Drag the file and pick PDF on the donut; local conversion keeps sensitive data off cloud services. In enterprise environments, follow the Group Policy steps in the README's IT admin section to disable AI features and install engines offline.
- **Scenario:** Recurring image/format jobs (e.g., weekly HEIC→PNG) → **How to use:** Save per-format presets (quality/size/output folder), use a watch folder, or script it via the `filee` CLI; drag multiple files in parallel.
- **Scenario:** First setup on macOS → **How to use:** Run `install.sh` from the `osx-arm64`/`osx-x64` package; since the build isn't notarized, grant "Open Anyway" on first launch, after which the `filee` command is ready.
- **Scenario:** Using on Linux (Wayland) → **How to use:** Use the drop zone or file-manager right-click menu instead of the drag gesture; the full donut experience works in an X11 session.
- **Scenario:** Scrubbing personal data from a photo before sharing → **How to use:** Use the "Clean" tool to redact email/phone/card details and strip metadata; OCR runs on-device.

**Worked example.** Inspect converted transparency on light and dark backgrounds. Preserve originals and compare color profile, orientation and edges.

Related source — [Directory.Build.props](https://github.com/KnifeLemon/Filee/blob/671d5198494758aca3a8f6aef5afd86541afb247/Directory.Build.props).

## Alternatives
- **HandBrake** — if video quality/compression optimization alone is the priority (narrower, mature)
- **calibre** — if e-book conversion and library management are needed
- **LibreOffice / Pandoc / FFmpeg** — established, scriptable tools for individual formats; if you want pandoc/CLI flexibility for documents
- **XnConvert** — if batch image conversion alone is enough
- **Cloud converters (CloudConvert, etc.)** — for one-off jobs on mobile/restricted devices; choose Filee when privacy is critical

## Verdict summary
- ✅ **Use:** If you convert files frequently and want privacy without opening heavy apps; if you need to convert office formats like DOCX/PDF/HWP without installing Office; and if you're on Windows or Linux.
- ❌ **Skip:** If you require a stable, notarized macOS build (currently in preview); if you expect a full drag-gesture experience on Linux Wayland; if you don't want to rely on a brand-new, fast-changing project for critical workflows; or if a mature, single-purpose tool for one format is enough.
