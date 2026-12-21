# cinecode — skill kit that lets a coding agent "shoot a film," generating every frame in code

**Repo:** https://github.com/sarpstar/cinecode · **Language:** Python (82%) + HTML/JavaScript · **License:** MIT

## What does it do?
A skill kit installed into a coding agent such as Claude Code, Cursor, or Codex. When you say "make a short film," the agent discusses the plan, look, and audio with you, builds the scenes in code (Canvas 2D, WebGL/three.js), captures frames in headless Chrome, and outputs an MP4. There is no image-generation model involved: the only costs are agent tokens and your machine's GPU. Born in Turkish, the project earned over 3,000 stars in 25 days.

## Use cases
- 15–60 second vertical explainers and social media clips (Quick mode, single `film.html`).
- Launches and ads: brand colors/fonts, lower thirds, three aspect ratios (9:16, 1:1, 16:9), and an end card.
- Music videos: measures the song's bar/beat grid and lands cuts on the beat.
- YouTube/documentary pieces over 5 minutes: archival imagery, self-drawing maps, voiceover, layered audio.
- "Like this, but different": measures a reference video's form (cut rhythm, palette, BPM) and rebuilds a new film from it.
- Editing your own footage (word-timed transcript via Whisper) and batch production from a saved format.

## Pros
- **End-to-end pipeline that actually works:** 39 scripts (~13.6k lines), Python standard library only + Node 22 + ffmpeg. No `pip install`—just copy and run.
- **Measures instead of saying "looks good":** `qc.py` checks motion in the first 2 seconds, per-scene loudness, contrast, and repetition; `make.py` masters the film to −14 LUFS.
- **Mandatory approval gates:** plan → two scene frames → draft → up to 2 revisions → final. Claude Code hooks (`guard.py`) mechanically enforce the "never ask without showing" rule.
- **Serious license hygiene:** every external asset is logged in `LICENSES.csv`, and a ready-to-paste `<film>-credits.txt` is generated alongside the video; copyrighted references are used strictly for inspiration and never enter a frame.
- **Substantial knowledge base:** 23 reference docs (camera glossary, typography, audio, editing), 58 style recipes, 8 three.js looks, and READMEs in four languages (Turkish default).
- **Turkish as a first-class citizen:** Turkish TTS options (EMA Lightning, VoxCPM2, Ahenk), verified Turkish-supporting fonts, and text helpers that leave headroom for accented characters.
- **Transparent:** no telemetry; API keys live in `~/.cinecode/keys.env` only for optional voiceovers.

## Cons
- **Solo maintainer with a growing backlog:** 13 open PRs in 25 days, **zero** merged PRs; 2 PRs closed without comment. Last commit was November 12, while external PRs span November 13–28. There is no track record yet on how quickly bugs get fixed.
- **Known open bugs:** `master_audio.py` hangs indefinitely on ffmpeg 7.x due to `apad` (#12, three PRs waiting); `capture.mjs --video` fails to exit after "done" (#20, four PRs); `sounds.py` Kenney download is broken (#6).
- **Not tested end-to-end on Windows:** CI runs on Windows + Ubuntu, but the README explicitly notes the gap; two open issues are direct Windows errors (`EBUSY`, `PermissionError`).
- **Hooks depend on your agent:** safety hooks only work in Claude Code (2.1.295+). In Cursor/Codex/Antigravity the kit's tools work, but the guardrails are disabled—the README simply notes "Claude Code recommended."
- **Token and session cost:** a 30–60 second film takes 100–250 agent steps; each step re-reads the entire conversation, so steps get pricier as the thread grows and the agent recommends splitting sessions.
- **Visual ceiling:** because everything is code-generated, close-up faces are stylized or silhouettes at best, and 3D scenes can look vector-like or toy-like. Hardware matters too: rendering without a GPU falls back to CPU, and Film mode requires several GB of disk space per film.
- **No release management:** no releases or tags; installation always pulls from the tip of `main`, so there is no guarantee what "update cinecode" gives you.

## Repo health
- **Live (2026-12-03):** Stars: **3,338** · Forks: **549** · Open issues/PRs: **30** · Last push: 2026-11-12 · Latest release: none
- Last commit: **November 12, 2026** (16 days quiet) · Stars: **3,158** · Forks: 522 · Open items: **8 issues + 13 PRs** · Latest release: **none**
- Launched November 3, 2026 → ~1,600 stars in the first 6 days, ~3,150 in the next 3 weeks. 168 files, ~13.6 MB (11 MB is the promo GIF), 0 release tags, 9 commits.
- Contributions: all 9 commits are by sarpstar + claude + cursoragent. The community only submits PRs; no merge activity.
- Tests: 3 test files running on Windows + Ubuntu on every push; macOS tests run manually before changes.
- **Assessment: active launch, fragile maintenance.** Code is mature and docs are outstanding, but a solo maintainer plus a growing PR queue is the primary risk to weigh before taking on a production dependency.

## Best practices
- **First run:** in an empty folder, ask for Quick mode + 30s + 9:16. Approve early at the "two scenes" gate—most steps are burned on revisions, so concise notes in round one yield the biggest savings.
- **Bug trap (current main):** if ffmpeg 7.x is installed, `master_audio.py` may hang; manually apply the `apad` cap (`-t <duration>` / `atrim`) from open PRs #17/#18/#13 or use ffmpeg 6. If `capture.mjs --video` won't exit, grab the `process.exit` patch from PR #22.
- **Client/ad work:** skip Film mode and pick Quick mode + "ad & product"; supply brand colors and fonts in your first message and request all three aspect ratios together. The specificity check keeps the film from fitting any other brand.
- **Projects over 5 minutes:** don't cram into a single chat; progress section by section using `STATE.md` and finish each section in a fresh chat ("continue from STATE.md"). Track token breakdown with `tools/usage.py`.
- **Working with references:** put video links in `refs/links.txt` as "film name + timestamp," and drop your own images into `refs/`. Copyrighted material is only read for mood/tone—don't expect a 1:1 copy.
- **Install hygiene:** install in a single location (`~/.claude/skills/cinecode` for Claude Code) so the agent doesn't see two copies. Never commit `keys.env`; inspect `scripts/hook.cjs` and `scripts/guard.py` before accepting hooks.

## Alternatives
- **Remotion** — if your team knows React and wants to embed video generation into your own codebase; no agent orchestration or built-in approval flow.
- **HyperFrames** — a tool already installed on this machine that turns HTML scenes into video; lighter for single-step renders, though you build multi-step film workflows yourself.
- **Manim / Motion Canvas** — sharper programmatic control for math and technical animations; you handle narrative, audio, and checkpoints yourself.
- **Runway / Kling / Sora** — when photorealistic people, faces, and imagery are required; cinecode intentionally avoids doing this in code.
- **Blender (Python API)** — most flexible path for true 3D, lighting, and shadows, with a much steeper learning curve and heavier render times.
- **After Effects + templates** — still the safest pipeline when predictable output and day-certain delivery commitments are required.

## Verdict summary
- ✅ **Use if:** Claude Code is your daily driver; you create code-generated graphics/animation-heavy content (explainers, ads, music videos, title sequences); you want approval gates and measurable quality checks in the workflow; Turkish content and Turkish voiceover matter.
- ❌ **Skip if:** Photorealistic faces and imagery are required; you need a pipeline that works out of the box on Windows; you cannot take on a production dependency without maintenance guarantees (merged PRs, release tags, bug triage); you plan to render long films on a machine without a GPU; your agent token budget is tight.
