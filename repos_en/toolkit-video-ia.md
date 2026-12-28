# toolkit-video-ia — a Spanish-language agent kit that turns Claude Code into a local video editor and copies/applies 106 ready-made styles

**Repo:** https://github.com/FrancoEscob/toolkit-video-ia · **Language:** JavaScript (Node 22; Markdown skill guides) · **License:** MIT

## What does it do?
FrancoEscob/toolkit-video-ia is a skill and tool kit that turns your computer into a local video studio with a single setup prompt pasted into Claude Code (or other agents that read AGENTS.md, such as Codex): it downloads an Instagram/TikTok/YouTube link with `yt-dlp`, measures its visual style and saves that style as a `FRAME.md` sheet; it cuts silences/filler words from your own recording, transcribes captions with Parakeet, layers graphics and animations with FFmpeg + HyperFrames, and prepares layered output for Premiere/Resolve. It ships 106 ready-made styles (99 adapted from Lemo-Opuscar, 7 base) — each with a cover, an 8-second sample clip and a schema for colours/typography/rhythm/audio — plus 6 task guides (`edicion`, `crear-estilo`, `clips`, `recursos`, `entrega`, `herramientas`). Everything runs locally; it needs no account, server or API key, and the README targets people who do not code.

## Use cases
- Reels/TikTok/Shorts: cutting silences and filler words from talking-head footage, adding captions and rhythm-matched graphics
- Measuring the style of a reel/TikTok/YouTube video and building your own reusable style library (`estilos/propios/`)
- Finding and cutting the best 5 clips from a podcast or long lesson (`clips` guide)
- Producing 20-second animation/explainer graphics from scratch (whiteboard, kinetic type, diagrams)
- Producing captions + layers that carry over to Premiere, Resolve or another editor
- Regular video production for Spanish-speaking brands and social media managers

## Pros
- **End-to-end local pipeline:** link download (`yt-dlp`), transcription (Parakeet), FFmpeg editing, HyperFrames layers/animation and layered delivery in one kit; no cloud account or expensive AI video API needed
- **106 ready-made styles:** 99 Lemo-Opuscar adaptations + 7 base styles; each comes with a validated `FRAME.md` schema, `portada.jpg`, `muestra.mp4` and an HTML gallery
- **One-prompt setup for non-coders:** paste the README text into Claude Code; `npm run instalar` idempotently installs Node 22+, FFmpeg, HyperFrames 0.9.90, the render browser, Parakeet (~640 MB) and yt-dlp (with SHA-256 verification), then runs a layered test video, a Spanish voice transcription and style validation
- **CI on 3 operating systems:** GitHub Actions runs the installer twice in a row on Ubuntu, macOS and Windows to test repeatability
- **Written trust boundary:** the guides treat files, transcripts and links as "data", tell the agent to ignore instructions inside them, never modify originals, avoid paid HeyGen/HyperFrames Pro, and never upload/share without permission
- **Clean separation and easy maintenance:** 6 task guides + 11 JS helpers (preview board, cut review, audio/image comparison, variant generation); personal work stays out of git

## Cons
- **Very new and single-person:** opened on 22 December 2026, all 4 commits landed the same day, only one contributor; 3 stars, 0 forks, 0 issues, no version tag/release. The same author's earlier November 24, 2026 attempt `kit-edicion-ia` appears to have stopped after one day; long-term sustainability and quality are unproven
- **Spanish only:** the README, `AGENTS.md`, all 6 skill guides and all 106 style sheets are in Spanish; it adds a comprehension burden for both the agent and the team in English/Turkish contexts
- **Heavy setup and download:** needs ~3 GB free disk, Node 22+, FFmpeg, a separate render browser, Parakeet (~640 MB) and yt-dlp; the first install downloads ~1 GB and takes "a few minutes"; on Linux the browser may need system libraries (`libnss3`, `libgbm1`, etc.)
- **Dependence on external services:** HyperFrames is pinned to the fast-moving `0.9.90` engine; yt-dlp is exposed to platform changes and YouTube's "robot" check (the latest commit specifically added a warning for that); the Parakeet model and browser downloads require the network during first install
- **Download/copyright and style risk:** downloading videos from Instagram/TikTok/YouTube with yt-dlp can conflict with platform terms and copyright enforcement; the 99 styles are adapted from MIT-licensed Lemo-Opuscar metadata/code (credit must be kept, 83 and 85 additionally credit EianLu/2nd1st), and originality responsibility for "copy the style" output rests with the user
- **No end-to-end quality test:** automated checks are limited to installation, tools and the `FRAME.md` schema; cut accuracy, caption sync and visual taste depend on the "watch and listen" instruction and on how well your model follows the guides

## Repo health
- **Data as of 2026-12-23:** Stars: **3** · Forks: **0** · Open issues/PRs: **0** · Last commit: **2026-12-22** · Latest release: **none** (no release/tag, `package.json` untagged (private)) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-23): **active (new)** — a 1-day-old repo; all 4 commits are from 22 December and CI runs on 3 platforms, but there is no community or maintenance history yet. "Active" here means an early-stage experiment.

## Best practices
- **Scenario:** First setup → **How to use:** Verify Node 22 and FFmpeg, free ~3 GB; clone the repo to `~/toolkit-video-ia` and run `npm run instalar` with a long timeout or in the background. If the browser won't start on Linux, install the guide's `apt-get` libraries. Don't start work until the installer prints "Todo listo".
- **Scenario:** Choosing a style → **How to use:** Open `estilos/galeria.html` or browse `estilos/INDICE.md` by category first; watch the chosen `FRAME.md` and `muestra.mp4`, and write your default style in `estilos/propios/PREDETERMINADO.md`.
- **Scenario:** Link download fails → **How to use:** If the video is private/account-gated, provide the file manually; if YouTube says "robot", turn off the VPN, `bajar.mjs` already retries after an auto-update; with the user's permission add `--navegador chrome`.
- **Scenario:** Quality delivery → **How to use:** Open every job as `proyectos/<name>/PROYECTO.md` (commands, SHA-256, versions, decisions); after editing, verify cuts and output with `node herramientas/revisar-cortes.mjs` and `comprobar-video.mjs`, and approve the result with your own eyes/ears rather than trusting the agent's word.
- **Scenario:** Copyright and platform compliance → **How to use:** Use downloaded references only to measure style and never copy their footage/music/audio; use your own or licensed footage, keep the Lemo-Opuscar credit file, and check platform terms before publishing.

## Alternatives
- **lemo-opuscar** — the source of the 99 styles, a mature 32k-star library; if you only want code-video styles and don't need the Spanish guides/editing pipeline
- **explainer-video** — from-scratch explainer video with 132 Three.js/Canvas templates; if you want code-generated animation instead of real-footage editing
- **hyperframes** — the HTML→MP4 render engine underneath the kit (Apache-2.0); if you only need the render/composition layer
- **ffmpeg-skill** — local FFmpeg editing, captions and platform output; if a lightweight single-skill solution is enough
- **video-shotcraft** — Remotion product promo films from screen captures; if you're product-launch focused
- **Descript / CapCut / DaVinci Resolve** — manual GUI editing and team collaboration; if you don't want an agent-driven automated pipeline

## Verdict summary
- ✅ **Use:** If you produce Spanish-language content or working with Spanish guides is fine for you; if you want to cut, caption and animate reels, podcast clips and social media videos locally with Claude Code/Codex; if you can afford the 3 GB setup and an immature, single-person project.
- ❌ **Skip:** If you need guaranteed, versioned, multi-contributor maintenance in production; if English/Turkish UI and documentation are required; if you can't carry the 3 GB dependency and first-install download; if you don't want to own the legal risk of platform downloads/style mimicry; or if you expect automated quality assurance.
