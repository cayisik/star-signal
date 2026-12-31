# Concat — Fully local, MCP-enabled open-source CapCut alternative video editor

**Repo:** https://github.com/jub0t/Concat · **Language:** Rust · **License:** AGPL-3.0

## What does it do?
Concat is a local video editor running on macOS, Windows, Linux, and Android with no watermarks, accounts, subscriptions, or uploads. It offers auto-captions, audio separation, text-to-speech and voice cloning, background removal, keyframes, 100+ effects/transitions, and exports up to 4K; once downloaded, AI models run offline and footage never leaves your disk. An embedded MCP server (`concat --mcp`) and JSON-RPC API also let AI agents and scripts edit videos programmatically. It is still in beta (README: "it works, though it still has rough edges"). Building from source requires Rust 1.93+, FFmpeg 7+ dev libraries, cmake, and a C++ compiler.

**Repository layout.** Of 2308 files in the [inspected Git tree](https://github.com/jub0t/Concat/tree/09ec953ff2f3f3659065399c3db1dceb04acd150), 16 sit at the root. Leading directories by file count include `src/` (2061), `assets/` (71) and `android-native/` (64). The most frequent extensions under `src/` account for 588 `.rs`, 357 `.toml` and 211 `.h` files. 66 source files match test naming patterns, including [src/crates/concat-mcp/tests/e2e.rs](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/src/crates/concat-mcp/tests/e2e.rs) and [src/crates/concat-doc/tests/file.rs](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/src/crates/concat-doc/tests/file.rs). This counts files, not test cases or coverage. There are 10 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/.github/workflows/ci.yml) and [.github/workflows/nix.yml](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/.github/workflows/nix.yml) for triggers and runner environments.

## Use cases
- Cutting short vertical videos for TikTok, Reels, and Shorts without watermarks or accounts
- Editing YouTube videos, tutorials, and screen recordings on a multi-track timeline
- Applying auto-captions and voice cleanup (isolating speech from noise/music) to talking-head videos
- Clipping podcasts and adding voiceovers via text-to-speech or voice cloning
- Having AI agents (Claude, etc.) assemble video edits programmatically over MCP
- Processing privacy-sensitive recordings completely locally without cloud uploads

## Pros
- Truly local and free: no watermarks, no accounts, no subscriptions, no uploads—everything comes with the installer
- On-device CapCut-style AI tools: auto-captions, voice isolation, voice cloning, and background removal/chroma key/masks—models download once, then work offline
- Rich editing suite: multi-track and multi-timeline layout, keyframe curve editor, speed ramps, freeze/reverse, 100+ effects/transitions, and smooth 4K preview via proxies
- Hardware-accelerated exports in H.264, HEVC, and AV1, up to 4K 60fps and 10-bit color
- Automation-ready via MCP + JSON-RPC: agents and scripts can edit without opening the UI
- UI in 27 languages (including Turkish) and cross-platform compatible project files

## Cons
- Beta and fast-moving: on 0.2.x releases with a high open-issue count (406); reports of export hangs and crashes exist (such as software render device loss on older Intel HD graphics, some resolved in newer builds)
- No signed builds: you'll have to bypass Windows SmartScreen and macOS quarantine warnings (e.g., `xattr -dr com.apple.quarantine`); Windows ARM builds are paused (#326)
- Smaller effects/template library and user community compared to mature editors; professional color and grading workflows still belong in DaVinci Resolve
- Licensing nuance: AGPL-3.0-or-later copyleft; using the codebase without the name/logo under a free license is capped at $100,000 USD annual revenue, above which a paid commercial license is required
- Building from source isn't trivial: requires the Rust + FFmpeg 7+ + cmake toolchain
- Platform note: official support covers macOS/Windows/Linux/Android; some promo mentions of "iPhone" don't match the README

## Repo health
- **Data as of 2026-12-22:** Stars: **29,029** · Forks: **3,536** · Open issues/PRs: **409** · Last commit: **2026-12-18** · Latest release: **v0.2.14** (2026-12-09) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-18, last push 2026-12-21, latest release v0.2.14 (2026-12-09); 29,029 stars in 4 months.

## Best practices
- **Short-form video production:** Download auto-captions locally and calibrate once → add TTS/voice cloning → export 4K in H.264; with no watermarks or subscription gates, it fits batch production pipelines well.
- **Privacy-sensitive work:** Work offline by default; download models once via Settings and disconnect from the network—your footage stays on disk.
- **Agent-assisted editing:** Start the MCP server with `concat --mcp` to hand timeline work to an agent, or wire your own scripts to the JSON-RPC API.
- **Risk mitigation:** Run a short test export first on large projects, turn on proxies, verify you're on the latest release (v0.2.14+), and try changing the output filename if an export stalls.

**Worked example.** Trim half a second through both UI and agent in separate copies. Compare exported frame count and a distinct waveform transient.

Related source — [LICENSING.md](https://github.com/jub0t/Concat/blob/09ec953ff2f3f3659065399c3db1dceb04acd150/LICENSING.md).

## Alternatives

- **[editonny](https://star-signal.winternai.workers.dev/en/repos/editonny/)** — Local, conversation-driven video editing skill for Claude Code and Codex.
- **[scarlet](https://star-signal.winternai.workers.dev/en/repos/scarlet/)** — an open-source AI video editor that cuts by conversation and lets you review every change against the original.
- **[toolkit-video-ia](https://star-signal.winternai.workers.dev/en/repos/toolkit-video-ia/)** — a Spanish-language agent kit that turns Claude Code into a local video editor and copies/applies 106 ready-made styles.
- **[ffmpeg-skill](https://star-signal.winternai.workers.dev/en/repos/ffmpeg-skill/)** — Agent Skill giving coding agents local FFmpeg video editing, subtitles, and platform-ready exports.

## Verdict summary
- ✅ **Use:** You need a modern, completely local editor (captions, stem/voice separation, cloning) without watermarks, accounts, or subscriptions—especially for short vertical videos and MCP-driven agent automation.
- ❌ **Skip:** You can't tolerate beta risks, you require a mature and extensive template library, signed builds or Windows ARM support are mandatory, or you're moving into professional color-grading workflows.
