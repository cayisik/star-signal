# explainroo — Coding agent workflow for generating narrated explainer videos and product demos using local tools

**Repo:** https://github.com/vincentsch/explainroo · **Language:** JavaScript · **License:** MIT

## What does it do?
explainroo is an open-source workflow that lets Claude Code, Codex, and other coding agents produce MP4s for topic explainers or product demos. The agent defines the voiceover script in `script.md` and scenes in `scenes.js`; Kokoro generates speech locally, Whisper extracts word-level timestamps, Chrome renders frames, and ffmpeg stitches the video. The default pipeline is local; choosing optional services like ElevenLabs or OpenRouter makes those integrations non-local.

**Setup.** See [package.json](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/package.json) for the declared environment. Version constraint — `node >=20.11`. The dependency list includes `harfbuzzjs`, `mathjax`, `opencc-js`, `phonemizer` and `pinyin-pro`. Package scripts include `test`, `test:pack`, `build:icons` and `build:fonts`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 440 files in the [inspected Git tree](https://github.com/vincentsch/explainroo/tree/5dbd3af80c278d3646afd0da0a4e524032cf52d8), 8 sit at the root. Leading directories by file count include `test/` (154), `src/` (68) and `examples/` (63). The most frequent extensions under `test/` account for 143 `.js`, 6 `.json` and 2 `.html` files. 141 source files match test naming patterns, including [test/cjk.test.js](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/test/cjk.test.js) and [test/cli.test.js](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/test/cli.test.js). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/test.yml](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/.github/workflows/test.yml) for triggers and runner environments.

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
- **Data as of 2026-12-22:** Stars: **1,714** · Forks: **195** · Open issues/PRs: **12** · Last commit: **2026-11-26** · Latest release: **v0.6.2** (2026-11-21) · Last push: 2026-11-30 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-11-26, last push 2026-11-30 and latest release v0.6.2 (2026-11-21); approaching the 30-day threshold but still active.

**Development history.** The [30 commits examined on the default branch](https://github.com/vincentsch/explainroo/commits/5dbd3af80c278d3646afd0da0a4e524032cf52d8/) span 6 distinct dates from 2026-11-10 through 2026-11-26. Of these, 3 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-11-26 · 5dbd3af](https://github.com/vincentsch/explainroo/commit/5dbd3af80c278d3646afd0da0a4e524032cf52d8) — 2 additions and 1 deletions across 1 file. Files touched — `README.md`.

- [2026-11-23 · 195f918](https://github.com/vincentsch/explainroo/commit/195f918a2dbecdda83e4f0741229a63fe2ab45e0) — 2 additions and 1 deletions across 1 file. Files touched — `README.md`.

- [2026-11-21 · 6b618b5](https://github.com/vincentsch/explainroo/commit/6b618b5117dd4a2c7df13900907da2726bec4c1b) — 6 additions and 5 deletions across 5 files. The largest line changes were in `package-lock.json` and `package.json`.

## Best practices
- **Tutorial video:** Draft a short script outline first; listen to and fix scene text and pronunciation before publishing.
- **SaaS demo:** Verify that the agent accurately reconstructed the real UI; never put real product data or personal information into demo inputs.
- **Vertical and horizontal publishing:** Render separately for each target aspect ratio; check on a small screen to verify text overflow and legibility.
- **Local privacy:** If keeping production local matters, avoid optional external services like ElevenLabs or OpenRouter.
- **Delivery:** Inspect captions and thumbnail images alongside the MP4; don't treat automated checks as a substitute for human review.

**Worked example.** Mark a button click and the point where the narrator names it. After trimming two seconds, cursor, subtitles and speech should shift together. Watch the first action after the cut because endpoint checks can miss drift.

Related source — [docs/clips.md](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/docs/clips.md).

**Scope.** We inspected [README.md](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [docs/contributing.md](https://github.com/vincentsch/explainroo/blob/5dbd3af80c278d3646afd0da0a4e524032cf52d8/docs/contributing.md).

## Alternatives

- **[cinecode](https://star-signal.winternai.workers.dev/en/repos/cinecode/)** — Choose this to build a film scene by scene and edit the code that draws each frame.
- **[explainer-video](https://star-signal.winternai.workers.dev/en/repos/explainer-video/)** — A coding agent skill for narrated explainer videos.
- **[stickman-video-director](https://star-signal.winternai.workers.dev/en/repos/stickman-video-director/)** — an Agent Skill that lets an AI agent produce stickman explainer videos from a single prompt.
- **[video-shotcraft](https://star-signal.winternai.workers.dev/en/repos/video-shotcraft/)** — an agent skill for Claude Code and Codex that builds editable product promo videos from real screenshots using Remotion.

## Verdict summary
- ✅ **Use if:** You want to produce narrated, graphics-heavy explainer videos or product demos with a coding agent and try a local, reproducible pipeline.
- ❌ **Skip if:** You are looking for a mature UI-based video editor, photorealistic generation, or flawless zero-oversight automation.
