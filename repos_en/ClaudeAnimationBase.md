# ClaudeAnimationBase — Starter kit for generating hand-painted 2D cartoons with Claude

**Repo:** https://github.com/JohnHeibel/ClaudeAnimationBase · **Language:** JavaScript (p5.js + p5.brush, Node.js) · **License:** MIT

## What does it do?
Built on p5.js and p5.brush, this starter kit bundles 31 preset emotion poses for the "Clawd" character, 5 base viewing angles, animation rules, and a headless rendering pipeline in a single repo. The goal is to have a coding agent like Claude Code read `ANIMATION_GUIDE.md` and generate a 10–15 second hand-painted-style cartoon from a natural-language prompt ("have Clawd try to catch a butterfly"). The agent writes the storyboard, codes each scene, inspects its own work via contact sheets, and outputs `out/video.mp4` using Chrome + ffmpeg.

**Setup.** See [package.json](https://github.com/JohnHeibel/ClaudeAnimationBase/blob/0ac8bf2b31942376cb6b8c4074715595d512acd2/package.json) for the declared environment. The dependency list includes `p5`, `p5.brush` and `puppeteer-core`.

**Repository layout.** Of 18 files in the [inspected Git tree](https://github.com/JohnHeibel/ClaudeAnimationBase/tree/0ac8bf2b31942376cb6b8c4074715595d512acd2), 9 sit at the root. Leading directories by file count include `src/` (6) and `docs/` (3). The most frequent extensions under `src/` account for 6 `.js` files.

## Use cases
- Rapid prototyping for short animations, music videos, and social media clips
- Learning or teaching the storyboard → scene code → MP4 workflow
- Character/emotion "model sheets" and style exploration
- Experimenting with procedural, brush-textured 2D animation using p5.brush
- Quickly visualizing ad/campaign concepts with code
- Testing the limits of a coding agent in visual generation

## Pros
- End-to-end pipeline: guide + character code + renderer + sample scene all in one repo.
- `ANIMATION_GUIDE.md` (461 lines) covers not just the API, but real animation principles like timing, anticipation, squash-and-stretch, and follow-through, plus the most common mistakes models make.
- Frames are designed as pure functions of `t`, enabling parallel, out-of-order, and reproducible rendering.
- Strong inspection tools: contact sheet, frame strip, crop, camera-tracked `crop-at`, and scrubbing in `studio.html`.
- Minimal dependencies (p5, p5.brush, puppeteer-core); Node + Chrome + ffmpeg is all you need, MIT license.
- Production details like Linux headless mode, `--soft-gl`, and GPU probing are thoughtfully handled.

## Cons
- Very new (September 23, 2026) with only 15 commits; no releases/version tags, reliant on a single developer.
- On a machine without a GPU, watercolor fills take seconds per frame; longer videos can take hours.
- Narrow style: flat 2D, no text, no 3D. Dialogue, lip sync, photorealism, or complex camera moves are outside this kit's scope.
- Output depends heavily on the model: the README notes tests were run with Opus 5.5 + xhigh reasoning + Claude Code; quality drops with weaker models or settings.
- Audio handling is fragile: `--encode` not reading `PROJECT.audio` and a `-shortest` issue have been reported (PR #4).
- No tests/CI; WSL2 GPU issues on Windows remain open (PR #8). Open PRs have gone unmerged for about a month.
- "Clawd" is an Anthropic mascot; even though the code is MIT-licensed, visual/trademark usage should be verified separately for commercial work.

## Repo health
- **Data as of 2026-12-22:** Stars: **3,747** · Forks: **386** · Open issues/PRs: **8** · Last commit: **2026-09-24** · Latest release: **none** · Last push: 2026-09-24 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit 2026-09-24, no releases; code has stopped since launch, 8 open issues/PRs accumulated.

**Development history.** The [15 commits examined on the default branch](https://github.com/JohnHeibel/ClaudeAnimationBase/commits/0ac8bf2b31942376cb6b8c4074715595d512acd2/) span 2 distinct dates from 2026-09-23 through 2026-09-24. Of these, 2 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

## Best practices
- **Scenario:** 15-second single-idea clip → **How to use:** have the agent write `STORYBOARD.md` first (logline, world, motif, shot list, and "reads" for each shot); approve the storyboard before letting it write code.
- **Scenario:** Catching visual bugs early → **How to use:** run `--sheet` for each shot, `--strip` for motion/transitions, and `--crop` for faces; count how many frames each "read" gets based on 1 second = 24 frames at 24 fps.
- **Scenario:** Slow hardware → **How to use:** reduce water-based `fill` calls and replace them with `wash`; generate resumable frames with `--frames --workers=4`, then run `--encode`; on Linux, use `gpu_probe.mjs` to find the right GL flag.
- **Scenario:** Your own character → **How to use:** preserve the view/emotion contract in `src/clawd.js` and draw your new character using the same `paint()`/`inkLine()` rules; add model sheets under `docs/`.
- **Scenario:** Long or modular production → **How to use:** keep scenes in separate `src/scenes/*.js` files and manage `duration/bpm/offset` values from `src/config.js`; avoid global state, `Math.random()`, and frame-by-frame physics.

**Worked example.** Mark shoulders, eyes and feet in original front and profile views. Correct inconsistent volume in key poses before adding in-betweens. Check planted feet for sliding.

Related source — [ANIMATION_GUIDE.md](https://github.com/JohnHeibel/ClaudeAnimationBase/blob/0ac8bf2b31942376cb6b8c4074715595d512acd2/ANIMATION_GUIDE.md).

## Alternatives
- **Remotion** — data-driven, deterministic video generation with React/TypeScript; lacks the hand-painted aesthetic.
- **Manim** — mathematical/explainer animations; not suited for character acting.
- **Blender + Grease Pencil** — true 2D drawing feel and full camera control; done manually rather than generated via agent-written code.
- **p5.brush (standalone)** — just the brush library; no character, emotion, or rendering infrastructure.
- **Runway / Pika / Sora** — video diffusion; this repo is better suited when you need frame-by-frame control and a consistent character.

## Verdict summary
- ✅ **Use:** You want to prototype short, stylized, hand-painted 2D cartoons using a capable agent like Claude Code, and want a solid starting point to learn or fork the pipeline.
- ❌ **Skip:** You need production-scale, deadline-driven, audio/lip-synced, or 3D work; if you'll be rendering long videos on a machine without a GPU; or if you need a reliably maintained dependency.
