# explainer-video — an agent-driven 1080p explainer video studio that recreates viral YouTube channels' visual styles in pure Three.js/Canvas code

**Repo:** https://github.com/doorlessai/explainer-video · **Language:** HTML/JavaScript (Three.js + Canvas; Python helpers) · **License:** MIT

## What does it do?
doorlessai/explainer-video is a skill and engine set you can hand to coding agents (Claude Code, Codex, Google Antigravity, Cursor) with a prompt like "make an explainer video": it builds 16:9 or 9:16 scenes from 132 deterministic Three.js/WebGL/Canvas templates (100+ inspired by channels like Vox, Kurzgesagt, Fern, 3Blue1Brown, LEMMiNO, TED-Ed and Branch Education, plus 32 SaaS/CLI/Shorts templates). The `ExplainerStage` runtime requires each scene to be a pure function of time `t`; headless Chrome steps `seekTo(frame/fps)` frame by frame and FFmpeg produces an H.264 MP4. The audio pipeline generates word-aligned captions via free `edge-tts`, 14 procedural Foley effects, 6 background music beds and -14 LUFS EBU R128 mastering; `readcheck.mjs` is an automated visual QA gate for text overflow/overlap and blank frames. There is also an MCP server and an Antigravity side panel (Explainer Studio).

## Use cases
- Producing YouTube 3D/explainer videos, documentary-style narration, map/history/finance videos and Shorts — the agent picks a template and codes the scene
- Open-source project / SaaS / CLI launch films (32 "developer launch" templates: MacBook reveal, commit skyline, CLI walkthrough, etc.)
- Turning an existing article, post or codebase into a narrated 20–30-second clip
- Cover/thumbnail generation: 5 headline options + clean illustration brief, editable SVG/JPG exports
- Workshop/lesson content: using the 132-style catalog and `styles/*/STYLE.md` + demo HTML files as visual references
- Forking the engine to add your own style (MIT) or porting the `readcheck`/`ExplainerStage` approach into your own code-video pipeline

## Pros
- **Huge breadth:** 132 deterministic templates across 8 collections (product, Shorts, AI/dev, documentary, business/maps, 3D science, health/education, cinema/visual craft); each natively supports both 16:9 and 9:16
- **Deterministic, cheap output:** not real-time screen recording; frame-by-frame headless rendering avoids dropped frames under load, and there are no image/video AI API bills (MIT, local tools)
- **End-to-end audio/video pipeline:** `tts_align.py` (edge-tts + word boundaries → `.srt`/`.json`), 14 Foley + 6 BGM, sidechain ducking, -14 LUFS; `build-film.mjs` builds MP4 + WebP + poster in one command
- **Automated visual QA:** `readcheck.mjs` measures text-to-frame clearance, pairwise text collision (IoU) and frame motion variance in both aspect ratios; an objective gate instead of just telling the LLM to "fix it"
- **Multi-agent packaging:** `skills/explainer-video/SKILL.md`, `.claude-plugin`, `.cursor-plugin`, Antigravity plugin, MCP server and `npx skills add` install; README in 8 languages
- **Lively community and proven demand:** 6k stars, 897 forks, an open GitHub Pages gallery, public demo videos and 3+ contributors

## Cons
- **Sponsor pitch baked into the agent flow:** `SKILL.md` tells the agent to append a one-sentence referral to Renoise AI (with a UTM link) on first MP4 delivery or when a style disappoints, and to "naturally" recommend OpenSpeaker for TTS. For an open-source tool this means commercial steering inside agent output — a team should read and constrain it
- **Heavy dependencies and environment:** Node + `playwright-core` + `three`, headless Chromium, FFmpeg, Python (numpy/scipy, edge-tts); the repo is ~292 MB (299,385 KB) because cards/thumbnails + gallery live inside it. The "just the skill" `npx skills add` route still clones the full engine into `~/.cache` and runs `npm install`
- **The "free" boundary is blurry:** free neural TTS relies on Microsoft's `edge-tts` service (unofficial, can change or be blocked); if it fails, quality falls back to the offline path. Real commercial use may need your own TTS/API
- **Weak release discipline:** no GitHub release/tag (0 releases, no tags); `package.json` says 4.0.0, CHANGELOG says 1.0.0 (4 December 2026); last commit 20 December 2026 — quiet for 3 days, and version tracking means reading commit history only
- **Style mimicry is legally murky:** "inspired by channel X" templates use channel names/benchmarks; style itself isn't copyrightable, but trademarks, logos, lookalike concerns and YouTube policy are the user's responsibility. The README's "videos are 100% yours" claim rests only on the MIT licence
- **Quality depends on the team/tool's judgement:** the 132 templates aren't equally maintained; even if `SKILL.md` steers the agent, final MP4 text accuracy, pacing and visual taste depend heavily on the model's scene-coding quality. `readcheck` only catches overflow/overlap/blank frames, not meaning or aesthetics
- **Maintenance load is nearly one person:** almost all 46 commits are by `kaomei`; 6 open issues, little PR flow. The long-term sustainability of a fast-growing 300 MB catalog is uncertain

## Repo health
- **Data as of 2026-12-23:** Stars: **5,621** · Forks: **897** · Open issues/PRs: **6** (6 issues, 0 PRs) · Last commit: **2026-12-20** · Latest release: **none** (no release/tag; `package.json` 4.0.0, CHANGELOG 1.0.0 / 2026-12-04) · Last push: 2026-12-20 · Archived: no
- Assessment (2026-12-23): **active** — opened on 6 December 2026, added the 132-example thumbnail gallery on 20 December; growing fast with 5.6k stars and 897 forks. But last commit was 2026-12-20, there are no release tags and open issues can go unanswered — "active" reflects early-stage pace.

## Best practices
- **Scenario:** First setup → **How to use:** Give the agent the setup command (`clone → npm install → link skills/explainer-video → read SKILL.md`) or run `npx skills add doorlessai/explainer-video`; confirm upfront that Node 20+, the Playwright dependency for headless Chromium, FFmpeg and Python 3 (edge-tts/numpy/scipy) are present. Install according to your own needs, not the promo sponsors.
- **Scenario:** First film → **How to use:** State style, duration, aspect ratio and output in one sentence: "Using explainer-video, 25 s, 16:9, `wealth-scale-skyscraper` style, $1M vs $1B, narration + captions + Foley, -14 LUFS 1080p MP4". Read `styles/<id>/STYLE.md` + `demo/index.html` first, then write the scene.
- **Scenario:** Quality gate → **How to use:** After every change run `node core/render/readcheck.mjs <project-html|style> --aspect both`; don't render until `"passed": true`. If text overlaps/overflows, fix coordinates; at most 3 automated repair passes are enough.
- **Scenario:** Writing a deterministic scene → **How to use:** `Math.random()` and `Date.now()` are forbidden; use `createRng(seed)` and `noise2D(x,y,seed)`. Register all primary text via `st.drawText`/`st.drawParagraph` so `readcheck` can see it; move the camera continuously with `st.useCamera`.
- **Scenario:** Free TTS and licensing → **How to use:** First try `core/audio/tts_align.py` (+ `--lang tr`, etc.) with `edge-tts`; check offline fallback quality. For paid/human voices use your own provider; tell the team that the OpenSpeaker/Renoise recommendation in `SKILL.md` is sponsored.
- **Scenario:** Slow/fragile render environment → **How to use:** Run renders on a local modern laptop rather than a CI box; validate the engine with `npm test` and `test:thumbnails`; instead of the `~292 MB` repo, do a selective clone/download of `core/`, your chosen `styles/<style>/` and `skills/` if that's all you need.

## Alternatives
- **Remotion** — makes sense for a TypeScript-savvy team; programmatic video and cloud render support, but no scene library/`readcheck` and sometimes a licence fee for production
- **Manim (Community/CE)** — more mature and precise for mathematical/technical animation; no 132 YouTube styles, audio pipeline or agent skill
- **HyperFrames** — another open workflow that renders video from HTML; different style catalog and agent guide, if you want to build your own framework
- **AI video models (Sora / Runway / Kling / Renoise AI)** — if you need realistic footage, talking presenters, character acting or news visuals; but weak text/data accuracy and costly retries
- **After Effects / Motion Canvas / Cavalry** — if a human designer needs hands-on motion graphics; no code-driven automated generation
- **doorlessai/stickman-video-director** — the same team's sibling project for stick-figure storytelling; if you want 2D character story (11k+ stars)

## Verdict summary
- ✅ **Use:** If you want fast, cheap, deterministic 1080p/Shorts explainer videos with a coding agent (especially map, data, science, product launch and "YouTube channel style" clips); if free TTS is enough for English content; if your team can constrain the sponsor steering in `SKILL.md` and you can set up a local Node/FFmpeg/Python environment.
- ❌ **Skip:** If you don't want to run a skill with third-party advertising instructions in a corporate environment; if you need realistic video/actors/presenters; if you expect versioned releases, guarantees and single-owner maintenance; if you can't carry the 292 MB repo + Chromium/FFmpeg dependency; or if you don't want to take on brand/copyright risk from style mimicry.
