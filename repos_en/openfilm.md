# openfilm — Open-source tool that turns a coding agent into a video agent, authoring films as HTML pages and an editable film.html

**Repo:** https://github.com/openfilm/openfilm · **Language:** JavaScript · **License:** MIT

## What does it do?
OpenFilm turns any coding agent—Claude Code, Codex, Cursor, etc.—into a video-making agent. A film is simply a folder: `film.html` arranges clips along a timeline, and each shot is a web page that renders a frame at a given moment via a single `frame(t)` function (CSS, SVG, canvas, WebGL, three.js, video). While the agent authors these files, you watch and manually tweak them in a local browser editor called Studio; manual edits are saved to each clip's `overrides` field and preserved even if the agent rewrites the page. Install: `npx skills add openfilm/openfilm` (Node 22.2+ and ffmpeg) or the macOS/Windows/Linux desktop app.

## Use cases
- Generating a 20-second product launch video, title animation, or social clip with Claude Code/Codex
- Explainer videos heavy on data visualization and motion graphics
- Lyric videos, course/screencast videos, or editing your own footage with captions, music, and B-roll
- Manually refining an agent's draft: titles, colors, fonts, timing, trimming, audio, captions, and color grading (Color editor, `.cube` LUTs)
- Exporting the output as a Final Cut Pro, Premiere Pro, DaVinci Resolve, or CapCut/剪映 timeline to finish in a pro NLE; exporting 4K MP4, GIF, subtitles, audio stems, or transparent video
- Versioning films with git: the entire project is readable text files

## Pros
- No new framework to learn: no React/JS library like Remotion/HyperFrames—the agent writes plain web pages it already knows
- Genuine hands-on editor: click and edit any on-screen element in Studio, trim/split/reorder on the timeline, adjust audio/speed/captions; human edits survive subsequent agent passes
- Determinism-focused: enforces the rule that the same `t` must always draw the same frame, and the `look`/check command renders frames twice out of order to report divergent frames, broken pages, missing fonts/audio, and overflowing text
- MIT-licensed, no account required, fully local generation/editing/rendering; rich export options (4K MP4, transparent video, GIF, subtitles, FCP/Premiere/Resolve timelines, PPTX/PDF)
- Agent-agnostic: works with Claude Code, Codex, Cursor, Copilot, OpenCode, Windsurf, etc.; the desktop app even bundles an agent and ffmpeg/browser
- Fast, transparent development: launched October 2026, 11K stars in two months, latest release in December 2026

## Cons
- Very young (launched October 2026, v0.x): formats and behavior can change; pin versions for client work
- Not a video generation model: photorealistic footage, voiceover, music, and image generation rely on API keys and extra costs from separate services like ElevenLabs/fal/OpenAI/Google; anything the browser can't draw (e.g., an external 3D simulation) must be imported as video
- High hardware/software floor: Node 22.2+, ffmpeg, ~100 MB Chromium download on first run; Studio preview is only pixel-accurate in Chromium-based browsers
- Determinism constraints: randomness or wall-clock-dependent code inside `frame(t)` causes render drift; `look` catches issues but doesn't guarantee perfection
- Known agent pitfalls: GitHub #440 reported a single film run taking 85 minutes, bloating the session with 48.6 MB of base64 images, context compaction remaining invisible to the agent, and 40 minutes with no progress signal; in #690, a Chinese user reported the agent struggled with effects/pacing/transitions and "fix this part" commands, making repeated fixes as tiring as editing in CapCut
- UI layout limits: `<section>` layers cannot overlap, HDR displays as SDR; wrong LUT input settings on log video shift colors, and background removal (cutout) is slower than real-time playback
- Limited community validation: aside from an HN post (1 point, 0 comments) and a few reviews, independent user reports are sparse; star count doesn't prove real-world reliability
- 34 open issues and high churn; pricing for the paid OpenFilm account/credit model is not publicly posted

## Repo health
- **Data as of 2026-12-22:** Stars: **11,059** · Forks: **1,146** · Open issues/PRs: **12** · Last commit: **2026-12-21** · Latest release: **v0.5.8** (2026-12-18) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-21, latest release 2026-12-18 (v0.5.8, 2026-12-18); near-daily commits and frequent release pace continue.

## Best practices
- **Scenario:** First launch video with Claude Code/Codex → **How to use:** Install `npx skills add openfilm/openfilm` first, then give a crisp brief in an empty folder like "Make a 20-second launch video for my CLI, with music". Open the output in Studio with `npx openfilm open`, verify frames with `look`/check, and start with a single 6–20 second piece.
- **Scenario:** The agent doesn't stop rendering on its own / takes too long → **How to use:** Put explicit stopping criteria in the brief ("stop once MP4 is exported, do not do extra review passes"), cap iteration counts, and break large projects into scene-by-scene chunks. Ask for progress reports and monitor costs on long runs.
- **Scenario:** Preventing manually edited titles/clips from being wiped when the agent rewrites code → **How to use:** Make edits in Studio (written to `overrides`, not raw code) and keep the project folder in git; commit before each agent pass so you can roll back.
- **Scenario:** Mixing live footage + animation → **How to use:** Place footage in `assets/`, connect a separate video generation service (fal/Google, etc.) for visuals the browser can't draw, supply a `.cube` LUT for color, and pick the right input transform for HDR/log sources.
- **Scenario:** Final polish in a pro NLE → **How to use:** Instead of rendering out directly, export the timeline as an FCP/Premiere/Resolve/CapCut project; run 4K renders on local hardware, and add generation service keys in Studio → Providers only for the ones you actually need.

## Alternatives

- **[cinecode](https://star-signal.winternai.workers.dev/en/repos/cinecode/)** — Choose this to build a film scene by scene and edit the code that draws each frame.
- **[cinetic](https://star-signal.winternai.workers.dev/en/repos/cinetic/)** — Start with a short brief and get both a film and the editable code behind it.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/en/repos/motionmaxxing/)** — Use this for layout and animation timing guidance when building motion graphics with a coding agent.
- **[hyperframes](https://star-signal.winternai.workers.dev/en/repos/hyperframes/)** — An open-source, agent-first video rendering framework that turns HTML/CSS pages into deterministic MP4 videos.
- **[video-shotcraft](https://star-signal.winternai.workers.dev/en/repos/video-shotcraft/)** — an agent skill for Claude Code and Codex that builds editable product promo videos from real screenshots using Remotion.

## Verdict summary
- ✅ **Use:** If you already use a coding agent (Claude Code, Codex, etc.) and want to produce promo videos, motion graphics, data videos, or captioned social clips while manually tweaking what the agent builds; if you value MIT licensing, local execution, and timeline export to pro editors; if you're a technical user comfortable with v0.x breakage.
- ❌ **Skip:** If you don't want to use a terminal or coding agent; if you expect photorealistic video from a single sentence; if you require a stable API/format and low maintenance risk; if you can't absorb the cost/latency of long agent loops on cheap models with limited context windows; if you lack budget and API keys for external audio/image services.
