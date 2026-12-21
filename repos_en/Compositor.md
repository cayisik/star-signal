# Compositor — Open-source, Photoshop-style layered image editor built for Apple silicon Macs

**Repo:** https://github.com/robbietilton/Compositor · **Language:** Swift · **License:** MIT

## What does it do?
Compositor is a native photo and image compositing editor for macOS users who don't want to pay for Adobe Photoshop but can't get used to GIMP's interface. It mimics Photoshop's core workflow: layers, folders, layer masks, clipping masks, Photoshop's blend mode order, adjustment layers, GPU-rendered layer effects (stroke, drop shadow, glow), selection tools, retouching brushes, Type/Shape tools, and a Camera Raw filter. Project files (`.comp`) are actually folders of PNG layers plus a manifest, allowing MCP-enabled AI apps (ChatGPT, Claude, Claude Code) to directly add layers, paint, and export once "Allow MCP control" is enabled in Settings.

## Use cases
- Ad/UI graphics, product photos, and social media compositing on Mac (RGB, screen-focused work)
- Photo post-processing: color grading, spot healing, clone stamp, background removal, and film/vintage effects (Retro Print, halftone, grain)
- Individual designers migrating from Photoshop: keyboard shortcuts match Photoshop's layout and are remappable
- AI-agent image generation: letting Claude/ChatGPT add layers, write text, paint, and export PNG/PDF over MCP
- Open Xcode project for developers wanting to fork and add or remove features for their own workflow
- Game texture channel packing (packing RGB+A layers into PNG with Channel Pack, RGB Split → Split to Layers)

## Pros
- Free and MIT-licensed; signed, notarized downloads with auto-updates and a Homebrew cask (`brew install --cask robbietilton-compositor`)
- Close to Photoshop muscle memory: blend mode ordering, `⌘E` merge, `B`/`E` brush-eraser, scrubby number-label dragging, remappable shortcuts, and command search (`⌘F`)
- Layer effects are GPU-rendered and live-editable; adjustment/filter layers, masks, and non-destructive transforms (move/scale/rotate, though not smart objects)
- Rich format import: JPEG, PNG, HEIC, TIFF, WebP, SVG, PDF (each page as a layer), animated GIF, camera RAW, and PSD/PSB (8-bit RGB with a partial editability report)
- Out-of-the-box MCP integration: no separate server or port—`compositor-mcp` runs inside the app, and agent edits go into the regular undo history
- Very fast iteration: 19K+ stars and 1,927 forks in 3 months, reaching v2.0 between September and December with near-daily releases

## Cons
- macOS 26.0+ and Apple silicon only; no Intel Mac, Windows, or Linux support (community ports are unofficial and unsupported)
- Young project (launched September 2026) with a solo developer: high maintenance risk and high chance of file-format/`.comp` schema changes
- No CMYK, and PSD/PSB import is limited to 8-bit RGB; unusable for prepress print work, and CMYK PSDs won't open
- PSD round-tripping isn't lossless: smart objects, smart filters, vertical text, and complex vectors are rasterized, and layers in large PSDs may be clipped to the canvas
- Generative AI features (generative fill, upscale, text-to-image) are intentionally absent; the developer has shelved AI features for v2
- English only (translation PRs aren't accepted); uses a linear undo chain rather than Photoshop's History panel/snapshots (a gap noted in community reviews)
- Even if 17 open issues looks small, basic requests (perspective correction, canvas-relative rotation, etc.) can remain open at this early stage; rapid star growth doesn't equal maturity

## Repo health
- **Live (2026-12-21):** Last commit: 2026-12-19 · Stars: **19,338** · Forks: **1,927** · Open issues: **17** · Latest release: **v2.0** (2026-12-19) · Created: 2026-09-16
- Assessment: **active** — last commit and latest release within the same week, with releases shipping multiple times a week; however, it's a young, solo-developer project.
- Note: the issue count reflects GitHub's `open_issues_count` (which may include PRs). License is MIT, not archived, default branch `main`.

## Best practices
- **Pilot migration (for teams with PSD archives):** Open a copy of a representative PSD → read the conversion report → inspect masks, effects, and text → export PNG/JPEG and do a pixel comparison against the original. Always keep originals and verify before committing to `.comp`.
- **Using with an AI agent:** Enable Compositor → Settings → General → "Allow MCP control"; for Claude Code, paste the "Copy Setup" command into Terminal. Verify the active project with `list_projects`/`get_project` first, supervise with `preview` + `undo/redo`, and don't connect untrusted AI apps (the setting applies to all AI apps on your account).
- **Default choice for screen work:** Use directly for sRGB/P3 social media, UI, and product graphics; keep any print job requiring CMYK in Photoshop/Affinity from the start.
- **Homebrew install and updates:** `brew install --cask robbietilton-compositor`; let the app's signed auto-updater handle upgrades—if you build from a fork yourself, Xcode 26 is required and you'll need your own Apple Developer ID/notarization credentials in `scripts/release.sh` since they aren't in the repo.
- **Performance testing:** Benchmark memory usage on your own Mac for large-radius brushes and 350 MB+ layered PSDs (a community test reported Metal buffers jumping from 45 MB to 380 MB on a 1500px soft brush); split large jobs into layer groups for export.

## Alternatives
- **GIMP 3.x** — if cross-platform support (Windows/Linux/Intel Mac), 25+ years of maturity, and Python plugins matter (UI is further from Photoshop)
- **Krita** — cross-platform, if digital painting/illustration and a huge brush engine are your focus
- **Photopea** — if you need PSD-heavy editing in the browser without installing anything or needing macOS 26 (web-based, ad-supported, memory limits on huge files)
- **Adobe Photoshop / Affinity Photo** — if CMYK prepress, smart objects, full PSD round-tripping, and professional support are non-negotiable
- **Pixelmator Pro** — for Mac users willing to pay for guaranteed maintenance and a mature toolset
- **CompositorWindows / Composa / CompositorLX** — unofficial community ports if you want to experiment on Windows/Linux, knowing they are unsupported

## Verdict summary
- ✅ **Use:** You're on an Apple silicon Mac + macOS 26, your work is screen/RGB compositing and retouching, you're used to Photoshop shortcuts, and you want a free, open-source app with AI agent integration—and you're willing to test your PSD archive and transition gradually.
- ❌ **Skip:** CMYK prepress work, lossless round-trips of smart-object/vector PSDs, or generative AI features are mandatory; your team uses Windows, Linux, or Intel Macs; or you need long-term enterprise support and maturity (solo developer, 3-month-old project).
