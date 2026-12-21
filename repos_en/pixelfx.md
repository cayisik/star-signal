# pixelfx — 244 ready-made pixel art game effects drawn in JavaScript with no image files, plus a Claude Code skill for creating your own

**Repo:** https://github.com/patch-gg/pixelfx · **Language:** JavaScript · **License:** MIT

## What does it do?
pixelfx delivers game effects—fire, explosions, sword slashes, ice, lightning, weather, UI, and transitions—as small JavaScript files instead of PNGs or sprite sheets: each effect draws pixels programmatically in `src/fx/<category>/<name>.js` and can be recolored by palette, mirrored, seeded, and played live. It runs directly in browser games (`createFx`/`createAct`), and exports to transparent PNG + Aseprite-compatible JSON sprite sheets via `node tools/render.mjs` for engines like Godot, Unity, and GameMaker. Out of 244 effects, 61 include character "acting" (windup, hitstop/freeze, recovery) and 12 are full motion chains; it also ships with a skill that lets Claude Code find existing effects and build new ones through a sketch-render-inspect-fix loop.

## Use cases
- Adding live, zero-dependency VFX to browser pixel art games (canvas, Phaser, PixiJS, Kaplay, three.js)
- Exporting the full library or selected effects as sprite sheet + JSON for Godot/Unity/GameMaker/Defold/LÖVE/Bevy
- Swapping a single effect's palette (e.g., blue fire, pink healing) to match your game's color palette
- Installing the `skills/pixelfx` skill in a Claude Code agent to generate/tweak game-specific effects ("this hit feels floaty, make it punchier")
- Adapting the character animation + hitstop + target reaction timing (`act` data) to your own character for better game feel
- Learning/experimental work: studying the source code to learn how to write programmatic pixel art and procedural VFX

## Pros
- Huge, well-organized scope: 244 effects across 21 categories (moves, fire, explosions, water, ice, lightning, sci-fi, melee, impacts, projectiles, arcane, holy, shadow, status, nature, weather, ui, pickups, transitions, critters, spawn & death)
- No image files, pure code: endless variations via palette/seed/flip/angle parameters with deterministic output (same seed, same frame)
- Dual engine paths: real-time `createFx` in the browser + sprite sheet export for other engines; JSON includes fps, loop, pivot, and `act` timing
- Engine-agnostic MIT license (including commercial use) and same frame format (`{w,h,ox,oy,color,light}`) as Sprite Fusion VFX—both can draw into the same buffer
- Serious production tooling: `tools/new.mjs` scaffolding, `tools/render.mjs` for contact sheets/GIF/MP4, `tools/check.mjs` for overflow/seam/randomness/slow-frame checks (244/244 passed in a community report)
- The Claude Code skill isn't just a prompt: it enforces searching the library first, drafting 3–5 sketches, actually opening and inspecting the rendered image, and iterating on fixes

## Cons
- Very young and seemingly one-off: created October 30, 2026, last commit November 12, 2026 (~6 weeks quiet as of today); 0.x API with high breaking-change risk
- Not on the npm registry; installed via `npm i github:patch-gg/pixelfx`, making version pinning/updating rough; no official tags/releases (`package.json` is 0.3.1)
- Known export bug: sprite sheets write premultiplied RGB for semi-transparent pixels, causing glows to render dark in Aseprite/Godot/Unity/Phaser (issue #4; fix in PR #17 is unmerged)
- Effects drawn over a character are authored for a fixed 24×38 puppet; using them with your own character requires regenerating
- GIF/MP4 preview requires ffmpeg; the Claude Code skill requires an Anthropic subscription/API and visually evaluating every render
- 26 open issues and cooling interest (star growth has stalled); the gallery font Patch Pixel is outside the MIT license scope
- Stock effect durations/scales may not match your game's pacing and camera; trimming is almost mandatory for fast-paced combat (independent review)

## Repo health
- **Live (2026-12-21):** Stars: **13,525** · Forks: **1,682** · Open issues/PRs: **26** · Last commit: 2026-11-12 · Last push: 2026-11-13 · Latest release: **none** (GitHub releases 404; package.json **0.3.1**) · Archived: no
- Assessment: **maintained** — a blockbuster launch gathering 13.5K stars in 7 weeks, but no new commits for the past 5–6 weeks and the PR for a known export bug remains unmerged; risky if you expect active ongoing development.

## Best practices
- **Fast VFX for a browser game:** `npm i github:patch-gg/pixelfx` → set up `createFrame`/`ImageData` → run `createFx(effect, {x, y, palette, flip})` with `fx.update(dt)` + `fx.draw(frame, "back"|"front")` + `composite(...)`; use `createAct` for character hits and apply `act.shake` to the camera.
- **Engine side (Godot/Unity):** Test a single effect first with `node tools/render.mjs ice/frost-nova --sheet` and import the PNG+JSON via an Aseprite importer; due to issue #4, compare semi-transparent glows against live `createFx` output—if they look dark, apply the straight-alpha fix from PR #17 in your own fork or verify edge colors manually.
- **Creating your own effect:** Start with `node tools/new.mjs arcane/my-spell` → inspect the contact sheet via `node tools/render.mjs arcane/my-spell --all` → fix the worst issue → check overflow/seams/randomness with `node tools/check.mjs arcane/my-spell` → inspect motion with `--mp4` (ffmpeg) or 12 fps steps via `tools/act.mjs`.
- **Claude Code integration:** `/plugin marketplace add patch-gg/pixelfx` + `/plugin install pixelfx@pixelfx`; search existing effects first with `node tools/list.mjs <keyword>`, as most requests are solved by palette/seed/scale tweaks; for new effects, have the skill generate 3–5 drafts and only bring the chosen one into your game.
- **Acting with your own character:** Read `windup`, `recovery`, `hits[].t`, and `freeze` from `meta.pixelfx.act` in the JSON; align your character animation start to these timings and freeze the game for `freeze` seconds on impact.

## Alternatives
- **Sprite Fusion Pixel Art VFX** — 25 MIT effects in the same frame format + an MCP server; if you want fewer but mature effects closer to the original source
- **Pixelbolt** — commercial/competing tool for agent-assisted effect generation; outperformed pixelfx in some benchmark blocks (vendor's own test)
- **itch.io / Kenney / Humble pixel VFX packs** — for those wanting fixed sprite sheets with no AI or code
- **Custom shaders/particle systems (Godot GPUParticles, Unity VFX Graph)** — if you need in-engine real-time effects fully under your control
- **Hand-written canvas/JS effect code** — if a 244-effect library and Node toolchain are overkill for one or two effects

## Verdict summary
- ✅ **Use if:** You want fast, varied, recolorable VFX for a pixel art browser game; you want to generate effects with Claude Code/an agent using the existing 244 effects as reference; an MIT license and engine-agnostic sprite sheet export matter to you; you're eager to read the codebase and write your own effects.
- ❌ **Skip if:** You need long-term maintenance/API stability and regular release promises; you immediately need sprite sheet export with the premultiplied alpha bug fixed (PR #17 is unmerged); an official Godot/Unity port or npm package is a must; you just want a ready-made asset pack without an AI subscription or visual iteration.
