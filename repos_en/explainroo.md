# explainroo — Coding agent workflow for generating narrated explainer videos and product demos using local tools

**Repo:** https://github.com/vincentsch/explainroo · **Language:** JavaScript · **License:** MIT

## What does it do?
explainroo is an open-source workflow that lets Claude Code, Codex, and other coding agents produce MP4s for topic explainers or product demos. The agent defines the voiceover script in `script.md` and scenes in `scenes.js`; Kokoro generates speech locally, Whisper extracts word-level timestamps, Chrome renders frames, and ffmpeg stitches the video. The default pipeline is local; choosing optional services like ElevenLabs or OpenRouter makes those integrations non-local.

## Use cases
- Narrated explainer videos for YouTube, Shorts, TikTok, and Reels
- Product demos where SaaS UIs are redrawn from code or a live site
- Tutorial videos displaying charts, math formulas, and step-by-step code
- Producing the same content across multiple aspect ratios and eight languages
- Generating captions, GIFs, transparent MOVs, or an embeddable web player

## Pros
- Audio, timing, and rendering run locally by default; no API key required
- Provides editable scene code and multiple visual themes
- Captions, thumbnails, YouTube chapters, and multi-format exports live in a single pipeline
- Layout, pronunciation, and render checks make reviewing output easier
- README documents Linux/macOS/Windows testing and camera/label placement fixes in v0.4.1

## Cons
- Very new and solo-maintained: repo created on September 25, 2026; real-world adoption and maintenance track record are limited
- Agent-generated scripts and scenes require editorial review; automated checks won't catch every mistake
- Requires Node.js 20.11+, ffmpeg, and Chrome/Chromium; initial setup downloads ~400 MB of models
- Additional languages require extra dependencies: espeak-ng, plus Python and misaki for Japanese/Chinese
- Local generation consumes CPU and time; optional ElevenLabs/OpenRouter usage incurs separate costs
- Suited to vector-style illustration and UI demo aesthetics; not a photorealistic video generator or traditional video editor

## Repo health
- **Live (2026-12-03):** Stars: **1,569** · Forks: **168** · Open issues/PRs: **11** · Last push: 2026-11-30 · Latest release: **v0.6.2** (2026-11-21)
- Last commit: **October 20, 2026** · Stars: **661** · Open issues: **0** · Latest release: **v0.4.1 (October 20, 2026)**
- Assessment: **Active but early-stage.** Shipped rapid releases in October; last commit and release share the same date. The "updated" timestamp on GitHub's page does not necessarily reflect new code commits.

## Best practices
- **Tutorial video:** Draft a short script outline first; listen to and fix scene text and pronunciation before publishing.
- **SaaS demo:** Verify that the agent accurately reconstructed the real UI; never put real product data or personal information into demo inputs.
- **Vertical and horizontal publishing:** Render separately for each target aspect ratio; check on a small screen to verify text overflow and legibility.
- **Local privacy:** If keeping production local matters, avoid optional external services like ElevenLabs or OpenRouter.
- **Delivery:** Inspect captions and thumbnail images alongside the MP4; don't treat automated checks as a substitute for human review.

## Alternatives
- **Remotion** — for React-based programmatic video and automated render pipelines.
- **Motion Canvas** — for building and controlling animations scene by scene.
- **Manim** — for precise mathematical and algorithmic animations.
- **OBS or Screen Studio** — when recording the actual application screen is enough.

## Verdict summary
- ✅ **Use if:** You want to produce narrated, graphics-heavy explainer videos or product demos with a coding agent and try a local, reproducible pipeline.
- ❌ **Skip if:** You are looking for a mature UI-based video editor, photorealistic generation, or flawless zero-oversight automation.
