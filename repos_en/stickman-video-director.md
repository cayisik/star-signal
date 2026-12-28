# stickman-video-director — an Agent Skill that lets an AI agent produce stickman explainer videos from a single prompt

**Repo:** https://github.com/doorlessai/stickman-video-director · **Language:** Python · **License:** MIT

## What does it do?
A "skill" package installed into AI agents that can read files and run commands (like Claude Code or Codex): you provide a topic, article, link, or script, and the agent produces an end-to-end 16:9 or 9:16 stickman video complete with script, voiceover, captions, and sound effects. There are two paths: **A (Model Engine)** generates scene-by-scene prompts/clips for video generation models (Google Flow recommended); **B (Code Engine)** skips video models entirely, generates character/scene visuals, writes animation code, and renders locally via FFmpeg. It includes 20 preset styles (A1–A10, B1–B10: minimal line art, whiteboard animation, pixel art, Greek mythology, retro TV, etc.) and 890+ bundled SFX/music assets. The codebase consists of agent instructions + Python/Node scripts rather than a standalone application.

## Use cases
- Producing weekly stickman explainer videos for faceless YouTube/Shorts/TikTok channels
- Turning a blog post, news link, or rough idea into a 60-second script + storyboard
- Rendering Style B videos locally using your existing Codex/Claude Code quota without spending video-model credits
- Trying pure-code, zero-API styles like B3/B7/B9 or VideoScribe/Doodly-style whiteboard animations with B9
- Generating a Thumbnail & Publishing Kit (cover image, title, description, pinned comment) for the finished video

## Pros
- MIT license, no fees/subscriptions; Path B spends zero video-model credits—only your agent quota plus optional image/audio APIs
- 20 styles, two modes, 16:9/9:16, voiceover/captions/SFX, and an 890+ licensed audio library in one package
- "20-second narrated preview approval" gate: lets you check style and pacing and request fixes before burning a full render
- Solid engineering: 646 tests, CI, README in 10 languages, Windows/macOS/Linux notes; scored 96/100 ("works") on a clean machine in Argusic's independent test
- Active maintenance: near-daily commits and releases; fast bug closures (e.g., B4 memory leak #129 and Windows path bug #189 fixed)
- Runs locally with no telemetry; API keys are read strictly from environment variables

## Cons
- Dependent on agent capability: the README recommends Codex/Claude Code; one user reported Gemini Pro failed to generate working code for B styles (#194). Output quality drops with weaker models
- "Animation" in Mode B is mostly illustrations + micro-motion: characters animate across a few frames from a pose atlas, so don't expect fluid action (independent review)
- Broad dependency surface: Node 20+, Python (Pillow/numpy/scipy), FFmpeg, `@napi-rs/canvas`, `sharp`; version conflicts and font differences on headless servers can trigger test failures
- ~1 GB repo size (thousands of images/audio files/demo MP4s); high clone and disk overhead, and very long skill instruction files (consumes context)
- Path A burns video-model credits; a paid platform like Google Flow is recommended for quality results—"completely free" only applies to the scaffolding
- Security scanners may flag a skill packed with this many scripts/instructions (#166: Hermes community scanner blocked it with 262 findings, closed as "not planned"); don't install in corporate environments without auditing
- The README includes sponsor/partner links and a "collect stars to unlock features" roadmap, which may color community perception with commercial marketing

## Repo health
- **Data as of 2026-12-22:** Stars: **13,076** · Forks: **2,159** · Open issues/PRs: **3** · Last commit: **2026-12-21** · Latest release: **v2026.12.21** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and release 2026-12-21, only 3 open issues/PRs; reached 13,076 stars in 4.7 months since its opening on 2026-08-03.

## Best practices
- **First trial (Path B, short video):** Have your agent install it and run the `doctor`-style environment check; request a 60-second 9:16 B1 video and be sure to approve the 20s preview before starting the full render.
- **Cost control:** Pick pure-code styles like B3/B7/B9 if you want to avoid video-model credits; in Mode A, test your first video at low resolution and only spend credits after approval.
- **Memory on long videos:** Update to the latest release before rendering long Mode B4 projects (10+ min); older versions had a per-frame canvas leak that could spike to 150 GB (#129).
- **Windows users:** B8 delivery tests broke due to backslash path bugs (#189); use the latest release and report if errors persist.
- **Dependency isolation:** Set up a Python 3.11/3.12 venv + Node 20 and point to the right interpreter via env vars like `B8_PYTHON`; don't run the scripts on a corporate machine without reviewing them first.
- **Content publishing:** Supply your own script and voice; avoid uploading raw agent output as-is to stay clear of YouTube/TikTok reused-content policies and AI-content disclosure rules.

## Alternatives
- **doorlessai/explainer-video** — if you want 3D Three.js/WebGL scenes, data visualization, or repo promo videos (sister project by the same team)
- **Remotion / Manim** — if you prioritize hand-coding every frame, full control, and reproducibility
- **VideoScribe / Doodly** — if you want a GUI, no-code commercial tool strictly for whiteboard animation
- **InVideo AI / Autoshorts** — if template-driven, end-to-end SaaS UIs and subscriptions are enough
- **Google Flow / Kling directly** — if you only want Mode A videos without an agent-skill middle layer

## Verdict summary
- ✅ **Use if:** You use a strong coding agent like Codex/Claude Code, want to consistently produce stickman explainer videos for a faceless channel, and want local Style B rendering without paying video-model credits plus 20 styles to experiment with.
- ❌ **Skip if:** Your agent can't write code or you plan to use a model weak at Style B coding like Gemini; you expect fluid, cinematic character animation (Mode B doesn't deliver that); the disk/dependency footprint is too heavy; you'd be installing it in a corporate environment with security scanners without auditing it first.
