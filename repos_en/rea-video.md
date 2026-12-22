# rea-video — agent skill that analyzes a video frame by frame to reverse-engineer how each scene was made (filmed / AI / code) and how to reproduce it

**Repo:** https://github.com/JuneYaooo/rea-video · **Language:** Python · **License:** Apache-2.0

## What does it do?
`rea-video` is not a video generator—it's a "video autopsy" tool. It splits a video into scenes, answers for each scene whether it was filmed, AI-generated, 3D, code/template-driven, screen-recorded, or still-frame + pan using evidence (frame duplicates, sensor noise, embedded AIGC tags, audio BPM, subtitle/sticker positions), and builds a reproduction plan stating which scenes to shoot, generate, or code. It outputs `report.html/PDF` for humans and a layered `VIDEO.md` bundle for agents. It installs as a plugin/skill for agents like Claude Code, Codex, and Antigravity; the CLI requires Python 3.10+ and `ffmpeg`.

## Use cases
- Inspecting a competitor's ad or product video to estimate camera count, lighting setup, and how many AI generations are needed, complete with a cost estimate
- Reverse-engineering an AI-generated video or short drama scene to get prompt and model suggestions (miniMax H3 by default)
- Separating motion-graphics scenes meant to be coded in Remotion/Three.js and creating a code-rewrite plan
- Extracting subtitles, stickers, cut points, rhythm/BPM, and SFX breakdowns and exporting as SRT/ASS
- Catching the trick moment frame by frame in "magic" trick videos (slow-motion clipping and explanation)
- Handing off the `VIDEO.md` bundle to other agents/tools (e.g., `pip install videomd`, `nene-video-mcp`) in a reproduction workflow

## Pros
- Free offline mode: basic classification and planning work without a vision model or API key
- Evidence-based approach: prioritizes measurable traces (tags, frame cadence, noise) rather than just saying "looks like AI"
- Transparent limitations: the README and `eval/RESULTS.md` clearly document what gets confused on which datasets (e.g., loss of noise evidence in compressed video)
- Useful multi-format output for a single video: layered `VIDEO.md` + report + SRT/ASS + storyboard rather than plain text alone
- Very fast development: 20K stars in 7 weeks, last commit 2 days ago, quick responses and fixes on issues
- Mature agent integration: available via Codex/Claude Code marketplace, Antigravity, and `npx skills`

## Cons
- The "is it AI" judgment is not a detector output, but heuristics + agent/vision-model interpretation. Dark, static-lit talking-head frames can be misclassified as AI (issue #4); cannot be used as legal/copyright/enforcement evidence
- Accuracy drops on re-compressed videos downloaded from platforms: down to 88.6% in free mode, and as low as 15.8% on film/compilation styles; improving it requires a paid vision model like Gemini or letting the agent inspect frames
- Subtitle export is noisy: in independent testing, on-screen UI text (like "New task") can be mistaken for subtitles; cut detection can over-split or miss cuts (issues #5, #26)
- Official accuracy figures come from the author's own 31-video set; independent tests across 5 clips got 3 correct, 1 partial, 1 wrong with low confidence. Small/independent sample, not a generalization guarantee
- Low maturity: repo created 2026-10-29, single release `v0.1.0` (2026-11-11), no test suite or CI in the repo; UI, output schemas, and `videomd` rules change weekly (this broke transition IDs in issue #48)
- Setup footprint: `ffmpeg`, tens of megabytes of audio-separation/face models downloaded on first run, legacy bash incompatibilities on macOS; help text and detailed docs are mostly in Chinese
- Does not generate video by itself; reproduction requires additional tools (`capsule-cinema` / Hypit / Remotion) and their model costs

## Repo health
- **Live (2026-12-22):** Stars: **20,949** · Forks: **2,944** · Open issues/PRs: **7** · Last commit: **2026-12-22** · Latest release: **v0.1.0** (2026-11-11) · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — Last commit today (2026-12-22), latest release v0.1.0 (2026-11-11) unchanged for over a month; interest continues with 20,949 stars and 2,944 forks, but the project is still at v0.1 level.

## Best practices
- **Free pilot first:** Run `decompose` on a short (30–60s) video for which you have the original file, and inspect confidence scores in `report.html`. Consider attaching a vision model for scenes below 60%.
- **Re-compressed videos:** If results are weak on a downloaded platform clip, supply a Gemini/Doubao key via `.env` (`--vlm --env-file`) or let the agent inspect frames directly; still verify cut points and subtitles against the original.
- **Audit outputs:** Compare `video/timeline.md` and `video/packaging.md` inside `out/ref/` minute-by-minute against the source video; especially on screen-recording/scroll clips, strip false cuts and UI-text false subtitles before using SRT/ASS.
- **Reproduction chain:** If pairing the analysis with `capsule-cinema` (or Hypit), run `capsule-cinema`'s free rehearsal step first so paid model calls don't start before you approve, and source the "real footage" list yourself.
- **Security/compliance:** Frames are sent to third parties when a vision model is enabled—keep it off for sensitive screen recordings. Do not publish verbatim copies of others' videos; use the output for technical learning and remaking with assets you own.

## Alternatives
- **Hypit** — if a quick "generate one like this" result is enough and you don't care about analysis/planning (`rea-video` doesn't generate)
- **capsule-cinema** — complementary when you want to turn `rea-video`'s plan into actual video, reproducing scene by scene
- **PySceneDetect** — if you only need cut/scene boundaries; more mature, free, and tested, though it doesn't distinguish AI vs. live-action
- **video-deconstruct** — if the goal is a narrative "director-style" chapter/line/shot list rather than a production breakdown
- **Local video evaluators (e.g., Harness's `bc` skill)** — if you just want a one-off watch-and-comment pass, the agent's built-in vision may suffice
- **REA (morluto/rea)** — when you want non-video "what is this built with" extraction for software or URLs

## Verdict summary
- ✅ **Use:** You want to extract the production recipe of a reference video (camera count, which scenes are AI/code/live-action, subtitle/rhythm/audio breakdown) into a budgeted reproduction plan; you have the original video or can supply a paid vision model or let the agent inspect frames; your team runs agents like Claude Code or Codex.
- ❌ **Skip:** You need definitive legal or copyright-grade proof of "is this video AI?"; you expect a one-click tool that generates a similar video; your production pipeline requires API/schema maturity and low maintenance risk; you can't tolerate accuracy loss on re-compressed platform videos; it must run on Windows without extra setup.

## Sources
- Repo README and `eval/RESULTS.md` (live `gh api`, 2026-12-21)
- Independent reviews: gittested.com (November 28, 2026, commit `70a0d5e`), dailyrepo.dev 5-clip test (November 13, 2026), hiddenlogiclab.com static review (November 16, 2026), reviewramble.com (November 7, 2026)
- Issues #4, #5, #26, #31, #48 (`JuneYaooo/rea-video`)
