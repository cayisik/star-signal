# editonny — Local, conversation-driven video editing skill for Claude Code and Codex

**Repo:** https://github.com/soumatheusgomes/editonny · **Language:** Python · **License:** MIT (first-party code; third-party media and components carry separate licenses)

## What does it do?
editonny is an open-source, locally installed skill that runs a video editing workflow via natural-language instructions to Claude Code or Codex. It supports cutting pauses and mistakes, adding captions, editing audio, reframing shots, and generating animated scenes from speech. Transcription and rendering are designed to run locally; external providers are optional and require user confirmation.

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

## Best practices
- **Scenario:** First-time setup → **How to use:** Follow the agent install prompt or terminal setup in the README; don't run on real media until `doctor` and synthetic sample checks pass.
- **Scenario:** Important or client video → **How to use:** Preserve originals, work on a copy first, review edit settings, and give explicit approval before sending any media to external services.
- **Scenario:** Caption and cut accuracy → **How to use:** Watch a short sample render; verify word accuracy, timing, and preserved meaning before exporting.
- **Scenario:** Sharing/distributing a project → **How to use:** Review licenses of third-party media, fonts, models, and libraries separately from the MIT code license.

## Alternatives
- DaVinci Resolve — when you need a professional visual interface and manual timeline control.
- Shotcut or Kdenlive — when you prefer traditional editing with open-source desktop tools.
- FFmpeg — when scriptable, repeatable transcoding or cutting is needed instead of a UI or agent.

## Verdict summary
- ✅ **Use if:** You prefer local processing, use Claude Code/Codex, and can handle setup and output verification yourself.
- ❌ **Skip if:** You need a zero-setup, mature professional editing system, dedicated timeline tools, or verified enterprise support.
- ↻ **2026-12-03 check:** No commits since October 21 (43 days), no releases; stars rose 341 → **851**. "One-off drop, stalled" fits better than "Active, early-stage". Verdict unchanged.
