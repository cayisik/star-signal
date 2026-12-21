# cinetic — give your coding agent a brief, get back a film + editable code

**Repo:** https://github.com/Leonxlnx/cinetic · **Language:** TypeScript + JavaScript + Python · **License:** MIT (code; audio tracks under their respective terms)

## What does it do?
A motion design skill installed inside your coding agent (Claude Code, Codex). You write a short brief—product launch, feature demo, product update, or explainer film. Cinetic Studio handles scripting, timed choreography, animation, music editing, and export checks; at the end, you get both the rendered film and the editable code that produced it. v3 (December 16, 2026) dropped the Remotion dependency to become a portable single-folder skill; the older Remotion kit (v2) remains in the repo separately.

## Use cases
- 20–60 second product launch and feature films (default 1920×1080, 60 fps).
- Product update announcements, teasers, and logo stings.
- Explainers that work without sound (e.g., the "why the Moon's shadow doesn't cause an eclipse every month…" demo).
- Looping social media clips and vertical cuts.
- Measuring the rhythm/motion of a reference clip to produce original, editable work inspired by it.
- Maintaining the v2 kit (`cinetic`) in existing React/Remotion projects.

## Pros
- **Direction first, effects second:** launch direction + timed script choreography, 8 compositing effects, measured typography tools, and tempo/pace inspection; the agent decides "what moves first" by measurement.
- **Audio taken seriously:** ships with a catalog of 70 music tracks + 57 SFX sources (offline suggestions), a local listening room comparing two tracks at matched loudness, a beat grid, and attribution logging.
- **Editable deliverable:** film + source code; when a word, price, or color changes, you edit code and re-render instead of regenerating from scratch (the `"ink = Coral"` example).
- **Honest evaluation:** the repo publishes its own losses in `docs/evaluation.md`: 96% vs. 73% on checklists and undefeated with the in-house style judge, but won only 7 of 23 matchups under an impartial blind judge while using ~3x more time/tokens. Most tools hide this.
- **Portable installation:** `npx skills add Leonxlnx/cinetic --skill cinetic-studio`, Codex/Claude Code plugins, or ZIP/`.skill` package; local rendering, no telemetry.
- **Fast adoption and release discipline:** 5+ releases from v1.1→v3.0 in 3 months, CI testing both Studio and the Remotion kit, and `.skill` packages + SHA-256 on every release.

## Cons
- **Single-maintainer risk:** Leonxlnx owns 1,205 commits; the other two contributors total 4 commits. The 5,687-star project rests on a single maintainer.
- **Cost and the "polish" trap:** in independent tests, a 15-second film took ~18 minutes and $3.60–$6.26; the repo's own evaluation reports ~3x tokens. In an independent test of v3 across five models, only two finished autonomously while the rest hit spending caps.
- **Blind-test caveat:** the candid benchmark above relies on pre-v3 builds and AI judges; v3 has not yet undergone an impartial blind test. It is also unclear how much human direction went into the launch film.
- **Non-trivial dependencies:** Studio requires Python 3.10+ and FFmpeg (libx264/ffprobe), plus `numpy scipy skia-python uharfbuzz opencv-python-headless` for the full suite. The v2 kit requires Node 22+ and downloads ~300 MB of headless Chromium on first render.
- **Layered licensing:** code is MIT, but the audio catalog carries each recording's own terms (checking credits/terms is on you); the v2 Remotion engine is free only for individuals and companies up to 3 people, requiring a paid company license beyond that.
- **Rough edges:** recent open issues include word-grouping in spaceless scripts (Chinese/Japanese/Thai), `review.py` overwriting input files, and Skia alignment issues on macOS; all filed in December—fixes move fast, though the queue is fresh.
- **Visual ceiling:** since everything is drawn in code, there are no photorealistic humans/faces or photographic imagery; without brand/reference assets, output stays stylized.

## Repo health
- Last commit: December 19, 2026 · Stars: **5,687** · Open issues: **17** · Latest release: **v3.0.0 (December 16, 2026)**
- Launched September 28, 2026; 5,687 stars and 369 forks in ~3 months. Last content commit was December 16 ("Codex plugin + 60-second cut"); December 19 was sponsor docs only.
- Contributions: Leonxlnx 1,205 commits; ThomasKirst 3, mogheess 1 — effectively solo.
- Release line: v1.1.0 (Oct 18) → v1.5.1 (Nov 4) → v2.0.0 (Nov 29) → v3.0.0 (Dec 16). 498 files; topics: agent-skills, claude-code, launch-video, motion-design, remotion.
- **Assessment: active and fast-moving, but one-person.** Viral momentum during launch week; weigh the solo maintainer and fresh bug queue before committing to a production dependency.

## Best practices
- **Scenario:** 20-second feature film (translator example) → **How to use:** state the exact change clearly in the brief ("friendly tone instead of formal German"), specify dimensions and duration, and ask for the editable source and credits file alongside the video.
- **Scenario:** First trial and learning → **How to use:** start with `examples/jump`; change `ink = "Cobalt"` to `"Coral"` and render a single frame to check the palette. That shows the edit → render loop in one minute.
- **Scenario:** Reference-driven work → **How to use:** say "inspect this moment" and point to a local clip; the agent measures timing/motion and generates original artwork. Specify sound-on vs. silent variants in the brief (as in the sound-free eclipse explainer).
- **Scenario:** Music selection → **How to use:** audition at least two different catalog tracks on the same scene at matched loudness; snap cuts to bars using `sound.py suggest` and the `rhythm.py` grid, and keep licenses/credits in the project folder.
- **Scenario:** Pre-delivery check → **How to use:** on the rough cut, find dead/static seconds with `tempo.py`; run side-by-side playback and the `review.py` export check. Set a spend cap: polishing loops burn tokens.
- **Scenario:** Existing Remotion project → **How to use:** v3 Studio works with any renderer, but don't break legacy projects; keep the v2 kit (`cinetic` skill) for existing setups and use Studio for new films.

## Alternatives
- **Remotion (direct)** — if you have a React team and want to embed video into product code; lacks agent direction and built-in approval/tempo checks.
- **HyperFrames** — if you generate video from pages/HTML; turns an HTML scene into video rather than directing from a brief.
- **cinecode** — if you want a fast single-`film.html` pipeline with approval gates and Turkish as a first-class citizen; better suited to ongoing series production (long jobs with `STATE.md`).
- **Manim / Motion Canvas** — programmatic precision for math/technical animation; you assemble story, audio, and attribution workflows yourself.
- **After Effects + templates** — still the safest pipeline when deadlines and predictable quality are non-negotiable.
- **Runway / Kling / Sora** — when photorealistic people and imagery are required; Cinetic deliberately avoids this.

## Verdict summary
- ✅ **Use if:** Claude Code/Codex is your daily driver; you make code-generated, editable launch/explainer films; you want pacing, audio, and attribution discipline out of the box; you prefer editing code over regenerating the whole film when a word or palette changes.
- ❌ **Skip if:** You plan to use the v2 Remotion kit unlicensed in a 4+ person company; photorealistic faces/imagery are required; your token budget is tight (~3x cost in blind tests); you cannot accept single-maintainer risk for a production dependency; you don't have time to review attribution for every audio asset.
