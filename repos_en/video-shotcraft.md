# video-shotcraft — an agent skill for Claude Code and Codex that builds editable product promo videos from real screenshots using Remotion

**Repo:** https://github.com/Vincentwei1021/video-shotcraft · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
Just tell Claude Code or Codex "make a promo video for my product": the skill captures your real pages, selects matching motion recipes from 124 ready-made shot cards (150 shots total), builds the storyboard, codes every frame in Remotion, cuts to the beat and adds sound design, performs frame-by-frame QA, and delivers the finished MP4. It does not use AI video generation; because every frame is rendered from your actual screenshots and copy, text stays sharp, brand colors remain intact, and the video stays editable in code afterward. Install via `npx skills add Vincentwei1021/video-shotcraft` or by symlinking the repo under `~/.claude/skills/` / `~/.codex/skills/`.

## Use cases
- 1920×1080, 30 fps product launch promo video with music and sound effects (single MP4 + full Remotion source)
- Fast production by dropping your own screenshots, copy, and logo into the ready-made "Ink Press" template
- Picking shots by name from the gallery (`vincentwei1021.github.io/video-shotcraft`) to adapt a specific motion to your product
- Post-delivery editing of shots, text, subtitles, and audio tracks in Motion Workbench and re-exporting
- Optional: editable draft export for JianYing (Chinese version of CapCut) or social publishing via Upload-Post

## Pros
- Code-rendered frames come from real screenshots, so UI copy and pricing never warp; avoids the blurry or hallucinated text of AI video generators
- Recipe library of 124 cards / 150 shots selectable by name, with a live preview gallery (10 categories: opening, camera, transition, typography, UI entrance, interaction, data, lighting, rhythm, closing)
- Shortest path via the verified Ink Press template; the skill also runs frame QA using a separate "reviewer" agent distinct from the builder agent
- More than a flat MP4: ships with an editable Remotion React project + a browser-based CapCut-style Motion Workbench editor
- Apache-2.0 license keeps the skill and demo code open for commercial use; very low open issue count (8) despite 28K stars

## Cons
- Underlying Remotion has its own license: for-profit companies with more than 3 people must pay for a company license; even though the skill is free, total cost isn't zero
- Official support is horizontal 1920×1080 output only — vertical Reels/TikTok format is undocumented; anyone wanting vertical must have the agent rewrite every shot one by one (possible in an independent blog test, but slow and burns extra quota)
- Slow and resource-heavy: in that same blog test, one video took 20–27 minutes and downloaded ~500 MB of packages per project; a card-comparison check measured installation at 51 MB / 660 files
- Audio gaps: includes 5 built-in BGM tracks but no voiceover (narration) — for narrated videos you need the sibling repo `video-talkcraft`; SFX are downloaded track by track from Freesound with per-file licenses (CC BY requires attribution)
- `SKILL.md` and internal production docs are heavily Chinese, and the Workbench guide is Chinese-only; verified on macOS, headless Linux needs extra flags (like `--concurrency=1`), and Windows is undocumented
- Watch the version numbers: no tagged semver releases; the latest release tag is `showcase-media` for visuals, so reliable usage may require pinning a commit

## Repo health
- **Data as of 2026-12-22:** Stars: **28,314** · Forks: **2,568** · Open issues/PRs: **8** · Last commit: **2026-12-21** · Latest release: **showcase-media** (2026-09-01) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-21; the latest GitHub release is not a version tag but the showcase-media media tag dated 2026-09-01; stars 28,180 → 28,314.

## Best practices
- **Fast first video (template path):** Say "make a launch video with the Ink Press template" → screenshots, copy, and logo slot into a verified template, much faster than building a storyboard from scratch.
- **Request shots by name:** Pick a card name you like from the gallery (e.g., `spotlight-hero-card`, `card-stack`) and name it explicitly → the agent reads that recipe's demo code and adapts it to your product, yielding more predictable results than invented motion.
- **If you don't want it asking questions:** Specify "autonomous free creation" mode upfront in a single prompt → skips the skill's three production-mode questions.
- **Don't disable frame QA:** Explicitly instruct the prompt not to skip the reviewer agent's final pass → even in an independent blog test, defects like illegible small text and clipped SFX were caught during this pass.
- **Vertical format:** If you want 9:16, state it clearly in your first message and ask the agent to log its modifications → since the official path is horizontal, every shot gets adapted; budget disk space and render time ahead of time.

## Alternatives
- **remotion-dev/skills** — Remotion's official skill set: lighter and rule-driven, if you'd rather direct the video yourself than use pre-built shot recipes
- **video-talkcraft** — the narrated sibling in the same family: if you want to feed in a script + voiceover and lock every motion beat to speech
- **OpenMontage** — general Remotion-based video production framework: broader video workflows instead of product promos (similar headless render gotchas)
- **HyperFrames / direct manual Remotion** — if you don't want an agent skill and prefer assembling frames yourself

## Verdict summary
- ✅ **Use if:** You use Claude Code/Codex and want a crisp, on-brand launch/promo video from real product pages; having editable source code alongside the video and picking shots by name is valuable to you.
- ❌ **Skip if:** Your company has more than 3 people and you don't want to pay for a Remotion license; you need fast, one-click, zero-hassle vertical Reels/TikTok videos; you expect voiceover narration or painless Windows setup.
