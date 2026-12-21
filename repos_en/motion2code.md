# Motion2Code — agent skill that converts motion design videos into SVG/GSAP code with comparative verification

**Repo:** https://github.com/lovisdotio/motion2code · **Language:** HTML (repo content; helper scripts in Python) · **License:** MIT

## What does it do?
Motion2Code is a skill and toolset that teaches coding agents to rebuild short motion-design videos as editable SVG and GSAP animations. It breaks the video down into frames, scene transitions, and a color palette, then generates an animation with a single GSAP timeline and compares it frame by frame against the source. If the input is a screen recording, it also aims to turn it into a working web page with ScrollTrigger and interactions.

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
- **Live (2026-12-03):** Stars: **372** · Forks: **35** · Open issues/PRs: **2** · Last push: 2026-10-20 · Latest release: none
- Last commit: **October 20, 2026** · Stars: **281** · Open issues: **2** · Latest release: **No GitHub Release**
- Assessment: **Early stage, limited visible update cadence.** The repo was created on October 20, 2026, and the last commit was made the same day; star count alone is not an indicator of maturity.

## Best practices
- **Short motion clip:** Inspect the frames in `study_video.py` output and the source prompt (if available) first; do not guess the animation from memory.
- **Visual accuracy:** Use `frame_diff.py` to find timestamps with the largest differences; compare frame by frame across transitions and fix them.
- **Loop animation:** Check loop seam continuity, deterministic `seek` behavior, and console errors with `check_anim.py --runtime`.
- **UI recording:** Test buttons, keyboard navigation, and mobile layout on the working page; do not just mimic the video.
- **Delivery:** Present the rendered output side by side with the source; do not rely solely on "looks good to the eye" judgment.

## Alternatives
- **GreenSock GSAP Skills** — for general GSAP animation skills without reconstructing a specific video.
- **Remotion** — for programmatic video generation with React and data-driven scenes.
- **Lottie/After Effects** — for bringing designer-controlled vector animations into apps.

## Verdict summary
- ✅ **Use:** If you want to convert short, flat-shape motion design into editable web code and verify the output against source frames.
- ❌ **Skip:** If you expect photorealistic/3D clips, professional editing, or automatic pixel-perfect frame matching.
