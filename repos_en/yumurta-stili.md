# yumurta-stili — Code-generated vertical Shorts in a measured style featuring 2D egg-headed characters in a 3D world

**Repo:** https://github.com/kodlaciz/yumurta-stili · **Language:** JavaScript · **License:** MIT

## What does it do?
An agent skill and rendering engine built to reproduce—by **measuring**—the style of animated "egg-head" story Shorts that get 10–35 million views on social media. The world is rendered with three.js and characters are drawn as Canvas 2D cards; frames are captured one by one via Puppeteer and stitched together with ffmpeg. No Remotion, React, or Blender: just two npm packages, ~2,600 lines of code, and an extensive rules/style document. The repo is not a finished product; it is a recipe that lets a coding agent like Claude Code/Codex build a "30–65 s vertical story in this style."

## Use cases
- Producing 9:16 vertical, 30–65 s story/Shorts videos (Turkish and English script templates included)
- Short videos explaining a historical, scientific, or social "mechanism" through an everyday analogy
- Building a custom set/character and establishing a repeatable, measured visual language
- Experimenting with end-to-end video generation using a coding agent (Claude Code, Codex, Antigravity)
- Technical teams that want to avoid paying for Remotion/After Effects licenses or video SaaS tools
- Porting the style-measurement workflow (frame-by-frame measurement → target range → rules) to other projects

## Pros
- **Style is genuinely measured:** 10 reference Shorts (9.8–35M views, 593 s, 17,734 frames) were measured frame by frame and translated into target ranges; raw numbers live as JSON under `analiz/veri/`. A level of discipline rare in most "style" repos.
- **Minimal dependencies:** only `three` (0.170, pinned) and `puppeteer-core`; setup is `npm install` + ffmpeg + Chrome. The engine is ~1,900 lines and readable.
- **Deterministic, frame-by-frame rendering:** no real-time clock; `window.render(t)` produces each frame on demand, and PNGs pipe straight into ffmpeg. Partial renders via `--from/--to` and half-resolution drafts via `--scale=0.5` are supported.
- **Speech-locked timeline:** every visual event is bound to a word via `W('kelime', n)`; when audio changes, `kelime_saat.py` re-runs and scenes plus subtitles realign automatically. No manual second timestamps.
- **End-to-end pipeline:** Whisper word timestamps → silence trimming/pacing → lip envelope → render → synthesized music and SFX mix → mp4. Includes a working sample inside the repo (İs Odası, 38.8 s, 1080×1920, 30 fps, 1,165 frames, ~2.5 min render).
- **Exceptional documentation:** `SKILL.md` + `STIL_KITABI.md` + 7 measurement reports + annotated reference frames; even includes an "unmeasured flaws" section honestly listing its own shortcomings.

## Cons
- **Very new and single-author:** created on November 21, 2026, single commit, single contributor, 0 issues, no releases/tags (`0.1.0`, private package). No tests, CI, or linting; not "production-proven."
- **A skill, not a product:** reuse means manually editing `stories/<ad>/story.js` (653 lines). It has its own DSL; no scene editor, GUI, or ready-made asset library.
- **Output depends on the agent:** the engine only supplies the building blocks; avoiding a "cheap" look depends on following over 100 rules. A weaker model produces flat lighting, missing shadows, and blank walls.
- **Unconventional three.js settings:** sRGB encoding disabled, 0.6–0.9 radians for lit surfaces, values above white for bloom, custom ink/lens/blur passes. Counterintuitive even for three.js veterans; the learning curve comes bundled with the docs.
- **Everything is code:** characters are drawn on Canvas in `toon.js` (450 lines) and textures in `paint.js` (316 lines); adding new characters or sets is real coding work, not visual tooling.
- **Single machine, single process, fixed format:** requires Chrome + GPU, renders in a single process; locked to 1080×1920/30 fps, no 60 fps or 4K. Font/AA/GPU differences across machines may shift the image; measured numbers might not match identically on another machine.
- **Measurement tools not in the repo:** `analiz/veri/` only holds the output JSONs; there is no script to re-measure your own video the same way, so comparison must be done manually or with external tools.
- **Legal and size notes:** frames in `referans/` are third-party works (acknowledged in README, outside MIT scope)—a gray area for enterprise/commercial use. Nearly all of the 12 MB repo size is media (9.4 MB mp4 + 1.8 MB wav + 1.5 MB jpg), with no Git LFS. Word timestamps require installing torch/transformers (~GB).

## Repo health
- **Live (2026-12-03):** Stars: **87** · Forks: **28** · Open issues/PRs: **1** · Last push: 2026-11-21 · Latest release: none
- Last commit: **November 21, 2026** · Stars: **15** · Open issues: **0** · Latest release: **none** (no tags, `engine/package.json` 0.1.0)
- Assessment: **very new / experimental** — not an actively developed product, but a single-author reference implementation. Has 2 forks, but community feedback, issues, and discussions have not yet formed; no third-party reviews found.

## Best practices
- **Verify the sample on your own machine first:** `cd engine && npm install`; then inspect the character/expression sheet with `node faces.mjs is-odasi --zoom`, followed by the 6-frame verification collage via `node render.mjs is-odasi --stills=0.5,6,12,20,30,38 --scale=0.5`. Pass both checks before running a full render.
- **Lock down audio first for your own story:** copy `stories/<ad>/`, place `voice.wav` + `script.txt`, and run `kelime_saat.py` and `zarf.py`. If speech pacing falls outside 2.4–2.9 words/s, fix it first with `bosluk_kes.py ... 1.3`, then re-extract word timestamps. Do not hardcode seconds in `story.js`; use `W('kelime', n)` so everything shifts automatically if the audio changes.
- **Iterate scene by scene at half resolution:** test lighting/camera tweaks with `node render.mjs <ad> --from=10 --to=20 --scale=0.5`; render at full resolution only for approved segments. On a 39 s video, this cuts iteration cost to ~100 s.
- **Use the reports as acceptance criteria:** before setting up lighting read `analiz/isik.md`, and before adding characters read `analiz/karakter.md` target ranges (contrast 0.57–0.81, ratio of frames with a visible light source 32–88%, 50/50 warm/cool split). Check your output against the same metrics (via ffmpeg/OpenCV); "looks flat to the eye" alone isn't enough—measure, then watch.
- **For enterprise/commercial use:** strip the `referans/` directory and sample `voice.wav` from distribution and use your own voiceover/story; fork the repo and pin to a specific version, as it has a single author and APIs may change.

## Alternatives
- **Remotion** — if you want a React-based timeline, browser preview, a mature npm ecosystem, and 60 fps; you still have to build this style's 3D scene and lighting/shadow setup yourself.
- **HyperFrames** — a pipeline that turns HTML/CSS scenes into video; faster for typography/2D motion-heavy work, though egg-head 3D lighting, halos, and real shadows require manual effort.
- **Motion Canvas** — for those wanting TypeScript + a scene graph + a live preview GUI; lacks a character/asset library and a ready-made style guide.
- **Blender (EEVEE/Freestyle) + ffmpeg** — if you need true 3D characters, rigging, physics, and better lighting; heavier and a DCC workflow rather than code.
- **CapCut / After Effects templates** — if you want no-code speed on a one-off video; lacks reproducibility and word-locked sync.

## Verdict summary
- ✅ **Use:** You want to generate vertical story Shorts end-to-end from code on a single machine with no service fees; you will work with an agent like Claude/Codex; you want a measured visual language and a speech-locked timeline. Render the sample video first to verify render time and visual output on your machine.
- ❌ **Skip:** You need a production-ready library/SaaS or a multi-contributor tool with test/CI guarantees; you require 60 fps, 4K, or true 3D animation (rigging, physics); or for non-technical users expected to produce videos without editing code.
