# editonny — Local, conversation-driven video editing skill for Claude Code and Codex

**Repo:** https://github.com/soumatheusgomes/editonny · **Language:** Python · **License:** MIT (first-party code; third-party media and components carry separate licenses)

## What does it do?
editonny is an open-source, locally installed skill that runs a video editing workflow via natural-language instructions to Claude Code or Codex. It supports cutting pauses and mistakes, adding captions, editing audio, reframing shots, and generating animated scenes from speech. Transcription and rendering are designed to run locally; external providers are optional and require user confirmation.

**Setup.** See [package.json](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/package.json) for the declared environment. Version constraint — `node ^22.13.0 || >=24.0.0`. Package scripts include `dev`, `build`, `check:icons` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 2561 files in the [inspected Git tree](https://github.com/soumatheusgomes/editonny/tree/49714f2fba6eafb76b903376e1fe9f50b685506a), 17 sit at the root. Leading directories by file count include `skills/` (2107), `design-system/` (182) and `web/` (144). The most frequent extensions under `skills/` account for 1391 `.png`, 171 `.wav` and 160 `.html` files. 80 source files match test naming patterns, including [tests/test_cli.py](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/tests/test_cli.py) and [tests/test_voice.py](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/tests/test_voice.py). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/verify.yml](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/.github/workflows/verify.yml) for triggers and runner environments.

## Use cases
- Removing silences and botched takes from talking-head videos
- Adding and reviewing captions via local transcription
- Reframing footage for vertical or horizontal aspect ratios
- Making audio adjustments
- Turning speech segments into animated scenes from the built-in catalog
- Requesting edits in natural language from Claude Code or Codex

## Pros
- Aims to drive the editing workflow through conversation with an agent, presenting settings for approval before the first edit
- According to the README, transcription and rendering run locally; external services are optional and require explicit approval
- Includes instructions for synthetic checks on a sample video, diagnostics, and output verification
- Recommends keeping project, caption, motion, and media assets in a dedicated working directory
- MIT-licensed first-party code with guides available in multiple languages

## Cons
- Early-stage, large, multi-component tool; setup requires Python, uv, FFmpeg/ffprobe, Node.js, and additional tools like OCR
- Some features depend on platform or local tooling; OCR requires macOS Vision or Tesseract
- Claude Code/Codex integration depends on the agent's capabilities and local runtime environment; consistent results are not guaranteed across systems
- Large repository containing bundled media and renderer assets, adding storage, download, and maintenance overhead
- Third-party models, fonts, and media are not automatically covered by the first-party MIT license; check separate licenses before redistribution

## Repo health
- **Data as of 2026-12-22:** Stars: **868** · Forks: **109** · Open issues/PRs: **14** · Last commit: **2026-10-21** · Latest release: **none** · Last push: 2026-10-21 · Archived: no
- Assessment (2026-12-22): **maintained** — last commit 2026-10-21, last push the same day; silence approaching the 90-day stagnation limit and no GitHub Release.

**Development history.** The [27 commits examined on the default branch](https://github.com/soumatheusgomes/editonny/commits/49714f2fba6eafb76b903376e1fe9f50b685506a/) span 3 distinct dates from 2026-10-19 through 2026-10-21. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-10-21 · 49714f2](https://github.com/soumatheusgomes/editonny/commit/49714f2fba6eafb76b903376e1fe9f50b685506a) — 145 additions and 24 deletions across 17 files. The largest line changes were in `tests/test_engine.py` and `web/src/features/request/prompt.test.ts`.

- [2026-10-20 · f7719de](https://github.com/soumatheusgomes/editonny/commit/f7719deae2efc1df77f3a5ef2de90616d564bafb) — 1238 additions and 384 deletions across 58 files. The largest line changes were in `skills/editonny/engine/uv.lock` and `tests/integration/test_ai_in_cut.py`.

## Best practices
- **Scenario:** First-time setup → **How to use:** Follow the agent install prompt or terminal setup in the README; don't run on real media until `doctor` and synthetic sample checks pass.
- **Scenario:** Important or client video → **How to use:** Preserve originals, work on a copy first, review edit settings, and give explicit approval before sending any media to external services.
- **Scenario:** Caption and cut accuracy → **How to use:** Watch a short sample render; verify word accuracy, timing, and preserved meaning before exporting.
- **Scenario:** Sharing/distributing a project → **How to use:** Review licenses of third-party media, fonts, models, and libraries separately from the MIT code license.

**Worked example.** Undo the middle request after two cuts and a caption. Check whether the caption still matches its line. Removing a layer need not repair downstream timing decisions. Play several seconds around the cut with sound before export.

Related source — [PRODUCT.md](https://github.com/soumatheusgomes/editonny/blob/49714f2fba6eafb76b903376e1fe9f50b685506a/PRODUCT.md).

## Alternatives

- **[Concat](https://star-signal.winternai.workers.dev/en/repos/Concat/)** — Edit on a local timeline and delegate selected operations to an agent via MCP.
- **[scarlet](https://star-signal.winternai.workers.dev/en/repos/scarlet/)** — an open-source AI video editor that cuts by conversation and lets you review every change against the original.
- **[toolkit-video-ia](https://star-signal.winternai.workers.dev/en/repos/toolkit-video-ia/)** — a Spanish-language agent kit that turns Claude Code into a local video editor and copies/applies 106 ready-made styles.
- **[ffmpeg-skill](https://star-signal.winternai.workers.dev/en/repos/ffmpeg-skill/)** — Agent Skill giving coding agents local FFmpeg video editing, subtitles, and platform-ready exports.

## Verdict summary
- ✅ **Use if:** You prefer local processing, use Claude Code/Codex, and can handle setup and output verification yourself.
- ❌ **Skip if:** You need a zero-setup, mature professional editing system, dedicated timeline tools, or verified enterprise support.
- ↻ **2026-12-03 check:** No commits since October 21 (43 days), no releases; stars rose 341 → **851**. "One-off drop, stalled" fits better than "Active, early-stage". Verdict unchanged.
