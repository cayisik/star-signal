# claude-drawing-skill — Claude Code skill where Claude writes numpy + Pillow code to generate illustrations in 83 styles without an image-generation model

**Repo:** https://github.com/cloveric/claude-drawing-skill · **Language:** Python · **License:** MIT

## What does it do?
A skill and ready-made painting library that makes Claude Code "draw" scenes in Python code without touching image-generation models like Midjourney or DALL·E. It covers 83 styles: ink wash (水墨), watercolor, oil painting, ukiyo-e woodblock print, stained glass, Roman mosaic, Art Deco, shadow puppetry, pixel art, children's book illustration, and more. Each style has its own module under `lib/`, a runnable example under `examples/`, and a `--stages` flag that saves step-by-step drawing frames (which can be turned into animated GIFs). Claude first plans the composition, writes the scene script, then inspects the rendered output and refines it over 2–4 passes against a style-specific failure-mode checklist.

## Use cases
- Generating spot illustrations for blog posts, book/Reels covers, and slide decks (ready-to-run example scripts exist for every style).
- Creating draw-on GIFs that show an illustration coming together step by step (`--stages` saves frame-by-frame output; the repo includes 91 example GIFs).
- Producing consistent variants of the same scene by varying the seed: same seed = identical image, ideal for brand/character consistency.
- Generating visuals locally offline on CPU with no GPU, API keys, or quotas (just numpy + Pillow).
- Adding your own style: each style follows a `lib/<style>.py` module + example script layout, with shared utilities in `core.py` and `inkpaint.py`.
- Posters, editorial illustrations, and children's book pages that must be reproducibly rendered in a consistent style.

## Pros
- Deterministic and steerable: composition, spacing, and accent colors are pinned in code rather than left to model luck; the same seed yields identical output.
- Zero cost and infrastructure: no dependencies beyond numpy + Pillow, no GPU/API keys/quotas, and everything runs offline.
- Working example for every style, fast rendering: most examples render in ~0.3–10 seconds (some staged recordings take ~35 seconds).
- Transparent workflow: `--stages` saves every stage as a PNG for both debugging and animation; `SKILL.md` and `docs/PRINCIPLES.md` lay out the refinement checklists clearly.
- Rapidly adopted under the MIT license with 613 stars and 73 forks despite launching in September 2026; bilingual docs (STYLES/USAGE/GALLERY/GIFS) with full-size sample images.

## Cons
- Creativity is bounded by the 83 coded styles: it cannot replace image-generation models for photorealistic scenes or complex realistic human faces; a new style means writing a new module.
- Single-person maintenance risk: all 45 commits are by one developer (co-authored in commits with Claude Opus 5.5), with no tests, no CI, and zero releases; last commit was 2026-11-08.
- `requirements.txt` pins Pillow at `>=10.0`; open issue #3 flags 86 security advisories in 10.0.0 and recommends `>=13.0.0` (fresh installs pull the latest release since there is no upper bound, but the file still permits the older version).
- Heavy repository: ~170 MB (mostly JPG samples and ~104 MB of GIFs); use a shallow clone instead of a full clone.
- Fonts are not bundled: system CJK fonts are auto-detected for titled pieces, but Turkish titles require manually pointing `INKPAINT_FONT` to a suitable font; Latin script/handwriting fonts are also searched on the system.
- Tailored for Claude Code (`~/.claude/skills/` installation path and trigger phrases); install paths and triggers must be adapted for other agent harnesses.

## Repo health
- **Data as of 2026-12-22:** Stars: **723** · Forks: **90** · Open issues/PRs: **3** · Last commit: **2026-11-08** · Latest release: **none** · Last push: 2026-11-08 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit 2026-11-08, no release; quiet for ~1.5 months after rapid growth between September and November.

## Best practices
- **Scenario:** Step-by-step draw-on illustration for Reels/video → **How to use:** run `python3 examples/moon_river.py out.png --stages stages/` to capture every stage frame and convert them to a GIF (see `docs/GIFS.md`).
- **Scenario:** Consistent variants of the same character/scene → **How to use:** fix the seed in your scene script and only vary color/composition parameters; the same seed yields the same image so variants stay cohesive.
- **Scenario:** Cover image with a Turkish title → **How to use:** explicitly pass a system font via `INKPAINT_FONT=/path/to/font.ttf`; even though CJK fonts are auto-detected, pick a font with Turkish character support yourself.
- **Scenario:** Installing into Claude Code → **How to use:** clone the repo to `~/.claude/skills/claude-drawing` and run `pip install -r requirements.txt`; since the repo is large, `git clone --depth 1` is enough.
- **Scenario:** Adapting a style to a new scene → **How to use:** follow the `SKILL.md` loop: plan the composition, write the script, render, inspect the image, and run 2–4 passes against that style's failure-mode checklist.

## Alternatives
- **Image-generation models (Midjourney, DALL·E, FLUX, etc.)** — choose these for photorealism or freeform imagery not encoded in scripts; the trade-off is GPU/API cost and non-deterministic outputs.
- **p5.js / Processing** — if you want vector output and full interactive code control; there is no built-in 83-style library, so you code everything from scratch.
- **ai-iso-skill / anatomy (in this archive)** — if you only need one kind of drawing (isometric figures or mechanical diagrams), narrower skills carry less overhead; use this repo for a broad illustration suite.
- **Your own Pillow scripts** — if a single simple shape/graphic is enough, an 83-module library is overkill; if you want style variety and stage recording, this repo gives you a ready-made system.

## Verdict summary
- ✅ **Use if:** You want code-generated, style-locked, reproducible illustrations (covers, spot art, draw-on GIFs), want to run offline on CPU, and want the same seed to produce the exact same image.
- ❌ **Skip if:** You need photorealistic or fully freeform compositions; you don't want to tie a production pipeline to a solo-developer repo with no tests or releases (upgrade the Pillow floor first).
