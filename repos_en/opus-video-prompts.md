# opus-video-prompts — copy-paste prompt and case archive for generating videos with code using Claude Opus 5.5

**Repo:** https://github.com/joeseesun/opus-video-prompts · **Language:** None (Markdown + JSON only) · **License:** Unspecified

## What does it do?
Explains that Opus 5.5 does not generate video files directly, and instead codes every frame using tools like HTML Canvas, p5.js, Three.js, Remotion, and Manim. The repo gathers 54 real cases made with this approach and 18 copyable prompts on a single page. The goal is to start from a prompt known to work instead of experimenting from scratch.

## Use cases
- Product promo / launch videos (30s HTML or Remotion scenes)
- Educational and science explainers (Manim, cartoons, TTS voiceover + subtitles)
- Music videos and lyric videos (p5.js + p5.brush brush effects)
- Vertical short-form videos for social media and UI/motion graphics loops
- Rapidly prototyping ad concepts (idea validation, storyboarding)
- Learning the prompt-writing logic behind code-generated video

## Pros
- Prompts aren't fabricated; each is provided with the author's original shared text and source link.
- Doesn't force a single tool: compares 9 different technical paths (Canvas, p5.js, Remotion, HyperFrames, Manim, Three.js, Blender, AE, editing existing video).
- Honest "Problems and cost" section: clearly notes it cannot produce realistic live-action footage and documents costs ranging from $2 to $200.
- Includes practical prompting lessons alongside the prompts: storyboard first, make frames deterministic with `seek(t)`, and provide a banned-effects list.
- Requires no setup; you can open it in a browser and start by copying a prompt. Also usable as data via `cases.json`.

## Cons
- **No license.** The README states copyright of the prompts and videos belongs to their original authors; it grants no clear permission for commercial reuse.
- Content is primarily in Chinese; English speakers will need translation. Some prompts are in English, but the explanations are not.
- Only 18 of the 54 cases include full prompts; some are truncated (example 14 cuts off halfway) and others are just summaries.
- Videos are not hosted in the repo; it relies on links to X, Bilibili, and YouMind, which may break over time or require login.
- Single-commit repo maintained by one person; the claim of "continuously updated" is not yet proven.
- Cost/time numbers are anecdotal: self-reported by authors rather than independently benchmarked. Most "one-shot" claims actually took 2+ rounds.
- Not suitable for no-code users: requires installing Claude Code, Node.js, Chrome, and FFmpeg.

## Repo health
- **Data as of 2026-12-22:** Stars: **1,459** · Forks: **151** · Open issues/PRs: **0** · Last commit: **2026-09-27** · Latest release: **none** · Last push: 2026-09-27 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and last push on 2026-09-27 (a single commit), no published release; content does not change and it will move to the stagnant class when the 90-day threshold fills on 2026-12-26.

## Best practices
- **Scenario:** 30-second business promo → **How to use:** Take template #07, fill in the bracketed business/color fields, play it as a single HTML page, and screen-record it; ask for revisions one by one ("slow it down a bit", "add a pricing scene").
- **Scenario:** Educational/technical explainer → **How to use:** Use the pattern in #09: put TTS docs in `TTS.md` and your API key in `.env`; add `"deny": ["Read(./.env)"]` to `.claude/settings.json`; swap the topic and re-run the same prompt.
- **Scenario:** App promo for a React team → **How to use:** With the Remotion prompts in #12/#13, ask for a storyboard first and generate code only after approving it; work at half resolution with motion blur off for drafts, then do a full render.
- **Scenario:** Avoiding template-looking output → **How to use:** Add a ban list to the prompt (particle bursts, RGB split, neon glow, bouncy easing) and require every frame to be computed purely as a function of time (`seek(t)`); inspect screenshots of key frames before rendering.
- **Scenario:** Realistic footage is required → **How to use:** Use this repo for text overlays/graphics layers rather than as the main engine; generate primary shots with video models like Seedance, Runway, or Higgsfield, then composite with FFmpeg.

## Alternatives
- **opusvideo/awesome-claude-video** — if you want 475 prompts and a playable video gallery; broader than this repo, though messier.
- **YouMind prompt library** — if you want a visual gallery and saving features in a web UI.
- **Remotion docs and agent skills** — if you're building a maintainable, reproducible video pipeline rather than just collecting prompts.
- **HyperFrames** — if you want the agent to write HTML directly and use it free as a team under the Apache 2.0 license.
- **Runway / Seedance / Veo / Sora** — if you need people, products, and cinematic footage; code-based generation cannot do this.
- **Manim** — if you're only doing math/physics animations, a ready-made and more mature framework.

## Verdict summary
- ✅ **Use it if:** You have Claude Code + Opus 5.5, make code-generatable work such as motion graphics / explainers / lyric videos, and want a ready-made starter prompt along with a technical roadmap.
- ❌ **Skip it if:** You need realistic live-action footage, can't set up a coding environment, need a clear license for commercial use, or expect a regularly updated library hosting the videos directly.
- ↻ **2026-12-03 check:** No updates since September 27 (67 days), no releases; stars 610 → **1,320**. The "frozen snapshot" assessment still holds.
