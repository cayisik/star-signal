# Motion2Code — agent skill that converts motion design videos into SVG/GSAP code with comparative verification

**Repo:** https://github.com/lovisdotio/motion2code · **Language:** HTML (repo content; helper scripts in Python) · **License:** MIT

## What does it do?
Motion2Code is a skill and toolset that teaches coding agents to rebuild short motion-design videos as editable SVG and GSAP animations. It breaks the video down into frames, scene transitions, and a color palette, then generates an animation with a single GSAP timeline and compares it frame by frame against the source. If the input is a screen recording, it also aims to turn it into a working web page with ScrollTrigger and interactions.

The conversion prompt specifies completion criteria. The eye comparison page exposes duration and frame updates. Trace each requested motion to its timing value to locate synchronization mistakes. Relevant files — [prompts/convert-video-prompt.md](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/prompts/convert-video-prompt.md) and [gallery/eye/compare.html](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/gallery/eye/compare.html).

**Repository layout.** Of 64 files in the [inspected Git tree](https://github.com/lovisdotio/motion2code/tree/0f003288997604487df04c1b7a0586900d3e36bb), 5 sit at the root. Leading directories by file count include `gallery/` (29), `skills/` (18) and `adapters/` (6). The most frequent extensions under `gallery/` account for 16 `.html`, 7 `.gif` and 6 `.mp4` files. 1 source file matches test naming patterns, including [tests/check_repo.py](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/tests/check_repo.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/checks.yml](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/.github/workflows/checks.yml) for triggers and runner environments.

## Use cases
- Rebuilding typography, icon, and flat-shape animations with SVG/GSAP
- Producing animated logos and looping web visuals
- Turning a product UI screen recording into an interactive web prototype
- Comparing the source and recreated output at specific timecodes
- Rendering clips as MP4/GIF to inspect visual differences

## Pros
- Usable with Codex, Cursor, Copilot, Gemini, and other agents alongside Claude Code
- Includes analysis and verification tools such as `study_video.py`, `frame_diff.py`, and `check_anim.py`
- Single timeline and `seek(t)` contract make reproducing any specific frame repeatable
- Six gallery examples and source videos demonstrate the workflow
- MIT-licensed; output code is editable and scalable as SVG

## Cons
- Focused on flat-shape motion design and UI recordings; not designed to faithfully reproduce photorealistic/3D visuals in code
- Results depend on the agent's visual interpretation and manual fixes; frame diff alone does not guarantee aesthetic or semantic accuracy
- Scripts using Python, ffmpeg, and a browser may require Playwright/Chromium setup
- Relies on GSAP and some external CDN resources; fully offline use may require additional configuration
- Very new repo; six demos do not constitute a long-term quality benchmark

## Repo health
- **Data as of 2026-12-22:** Stars: **384** · Forks: **35** · Open issues/PRs: **2** · Last commit: **2026-10-20** · Latest release: **none** · Last push: 2026-10-20 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and last push stuck on 2026-10-20; no update has been seen since the day the repo opened and no release ever came out.

**Development history.** The [2 commits examined on the default branch](https://github.com/lovisdotio/motion2code/commits/0f003288997604487df04c1b7a0586900d3e36bb/) fall on a single date, 2026-10-20. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-10-20 · 0f00328](https://github.com/lovisdotio/motion2code/commit/0f003288997604487df04c1b7a0586900d3e36bb) — 2 additions and 0 deletions across 1 file. Files touched — `README.md`.

## Best practices

**How to read the timeline**

Align reference playback and the GSAP timeline before comparing Motion2Code results. Consider eight seconds at 30 frames per second. That gives 240 frames. With zero-based numbering, the last frame is 239. Starting the next shot by repeating that frame can introduce a small pause. Keep timestamps alongside frame indices to expose offsets when comparing recordings with different frame rates.

Mute narration and hide commentary. Ask a viewer which element stood out, what changed and what result they saw. If they identify the motion but miss the outcome, try holding the final state longer before redesigning the transition. Watch at phone width too. A label that reads easily on desktop can wrap over two lines and pull attention away from the motion.

- **Short motion clip:** Inspect the frames in `study_video.py` output and the source prompt (if available) first; do not guess the animation from memory.
- **Visual accuracy:** Use `frame_diff.py` to find timestamps with the largest differences; compare frame by frame across transitions and fix them.
- **Loop animation:** Check loop seam continuity, deterministic `seek` behavior, and console errors with `check_anim.py --runtime`.
- **UI recording:** Test buttons, keyboard navigation, and mobile layout on the working page; do not just mimic the video.
- **Delivery:** Present the rendered output side by side with the source; do not rely solely on "looks good to the eye" judgment.

**Worked example.** Choose starting, peak-speed and resting frames in an original shape animation. If the endpoints align but the middle lags, inspect easing first. Changing geometry could spoil two correct frames. Lock canvas size and playback speed in the comparison view. Replay to verify that the initial state resets.

**Scope.** We inspected [README.md](https://github.com/lovisdotio/motion2code/blob/0f003288997604487df04c1b7a0586900d3e36bb/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
A GSAP guide can suffice for original motion. Motion2Code helps trace a frame discrepancy to an edit. Budget for transfer to Remotion if delivery uses React.

- **GreenSock GSAP Skills** — for general GSAP animation skills without reconstructing a specific video.
- **Remotion** — for programmatic video generation with React and data-driven scenes.
- **Lottie/After Effects** — for bringing designer-controlled vector animations into apps.

## Verdict summary
- ✅ **Use:** If you want to convert short, flat-shape motion design into editable web code and verify the output against source frames.
- ❌ **Skip:** If you expect photorealistic/3D clips, professional editing, or automatic pixel-perfect frame matching.
