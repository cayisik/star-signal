# ffmpeg-skill — Agent Skill giving coding agents local FFmpeg video editing, subtitles, and platform-ready exports

**Repo:** https://github.com/kajisho5/ffmpeg-skill · **Language:** Python · **License:** MIT

## What does it do?
Turns Claude Code, Cursor, Codex, or any MCP client into a "video editor": runs 41 typed Python tools (cutting, joining, silence removal, 9:16 cropping, burned-in subtitles, loudness normalization, HDR→SDR, platform presets, project rendering, batch jobs) using your machine's local `ffmpeg`/`ffprobe`. Instead of crafting raw FFmpeg commands, the agent follows a `probe → edit (lossless when possible) → measure → verify` loop; each tool's flags are derived from argparse into a machine-readable contract (`contract --json`) and MCP `inputSchema`. No cloud, no API keys; install with `npx ffmpeg-skill setup`, verify with `npx ffmpeg-skill doctor`.

## Use cases
- Removing silences and filler words (`--filler`, requiring a transcript) from long talking-head/podcast recordings into jump-cuts
- Cropping 16:9 talking-head video to 9:16 Reels/TikTok/Shorts and burning subtitles into the platform safe zone (`render.py --template tiktok --cues cues.txt`)
- Syncing multi-camera recordings via audio correlation (`sync.py`, `multicam.py`) and assembling them from a cut list
- Generating a delivery package for someone who does not know FFmpeg: checking duration, loudness, true peak, and format with `check.py --platform youtube|reels|tiktok|podcast`
- Focused MCP setup for mobile/mentor camera workflows: adding video editing to an agent's toolset (`mcp/server.py`)
- Batch folder processing: applying the same recipe across dozens of clips (`batch.py --jobs N --watch`)

## Pros
- 100% local and free: FFmpeg + Python 3.10+ stdlib; no network requests, no API keys, frames/media never leave for the cloud
- Verification-by-measurement culture: written files are re-probed to measure loudness/true peak/duration/channel count; anything unmeasurable is explicitly listed as `unverified`
- Safe defaults: inputs are never overwritten, existing outputs are rejected without `--overwrite`, `--dry-run` and `--plan` preview commands first, and `FFMPEG_SKILL_ROOTS` restricts MCP directories
- Machine-readable contract + MCP: schemas for all 41 tools are derived from argparse with tests; solid foundation against version drift in agent integrations
- Mature CI evidence: tested across FFmpeg 6.1–9 on Linux/macOS/Windows; OpenSSF Scorecard, Trendshift "repository of the day," and a Zenodo-DOI design paper
- Real-world scenarios: demo gallery and `docs/use-cases/` (vertical short, audiogram, dual-cam talk, phone clip) documented with reproducible commands

## Cons
- **Very fast release pace:** 356 GitHub releases in 3.5 months (v0.10 → v4.40.43); only 12 of the 41 tools are `stable`, while 29 are `beta` and arguments/output keys can change in minor releases—pinning versions (`npx ffmpeg-skill@4.40.43`) is essential
- **Does not promise visual intelligence:** no face/subject tracking, auto-reframing, speaker recognition, or "best clip" selection; default crop is centered. It generates contact sheets, but judging "does it look good/right" stays with the agent/user; verification covers only measurable properties
- **Environment dependencies:** FFmpeg ≥ 6.1 (on macOS, plain `brew ffmpeg` may lack filters like `subtitles`/`drawtext`/`zscale`, requiring `ffmpeg-full`); Python 3.10+ (3.10 deprecated since 4.38, 3.11+ for 5.0) and Node 16+ for setup
- **Context/learning overhead:** 41 tools and very long docs; MCP uses ~20k tokens with the default 12 tools and ~50k with all 41; tool selection can overwhelm new users, and optional transcription requires a separate audio engine and model download
- **Timeouts on long jobs:** default 1800 s per ffmpeg call; an hour-long 1080p full re-encode can exceed this on 4 cores (requires `--timeout 0` or `--fast`). `join.py` re-encodes by default
- **Single-author ecosystem risk:** the repo and ~10+ sibling "skills" (remotion-ffmpeg, subtitle, thumbnail, qc…) belong to one developer (kajisho5); real-device Windows corpus is not fully verified (issue #143). No independent/critical community reviews found; existing write-ups are promos and blog reviews

## Repo health
- **Data as of 2026-12-22:** Stars: **18,439** · Forks: **1,387** · Open issues/PRs: **24** · Last commit: **2026-12-19** · Latest release: **v4.40.43** (2026-12-19) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit and latest release v4.40.43 on 2026-12-19, last push 2026-12-22; near-daily development continues.

## Best practices
- **Verify installation:** `npx ffmpeg-skill setup` → `npx ffmpeg-skill doctor --json`. `ok: false` can be misleading due to a single missing filter; check each tool's `usable` value under `tools` (e.g., if `caption` is "no" on macOS, run `brew install ffmpeg-full`).
- **Narrow MCP surface:** Set `FFMPEG_SKILL_ROOTS=/Users/you/Videos` in config (writes outside are rejected) and whitelist only needed tools: `FFMPEG_SKILL_MCP_TOOLS=probe,cut,fit,export,check` (~6.8k tokens) or `render,probe,look,check` (~4.4k). Set `FFMPEG_SKILL_MCP_FULL=1` for all 41 tools.
- **One-command social export:** `python3 $S/render.py talk.mp4 --template tiktok --cues cues.txt` crops to 9:16, burns subtitles in the safe zone, applies −14 LUFS, and runs `check.py --platform tiktok` in a single encode. Inspect `look.py` output before 9:16 cropping and pass `--crop-x/--crop-y` for focus.
- **Plan expensive renders first:** Use `--dry-run` to inspect commands, `--plan FILE` + `render.py FILE` for fingerprinted reproducibility, `render.py --cache DIR` for repeated inputs, `batch.py --jobs N` for batches, and increase `--timeout` for long masters.
- **Turkish subtitles/filler words:** Install `pip install faster-whisper` for local transcription; `caption.py --transcribe` and `silence.py --filler` support a Turkish filler-word list. Pin the version (`npx ffmpeg-skill@4.40.43`); the 12 core tools' interfaces stay stable until 5.0.

## Alternatives
- **Raw FFmpeg CLI** — if a one-off, fixed, short command is enough and an agent/schema/verification layer is unnecessary
- **Remotion / HyperFrames** — if you want to generate new visuals, React/HTML motion graphics, or code-driven video (ffmpeg-skill only edits existing footage; the same author's `remotion-ffmpeg-skill` bridges the two)
- **AutoClip** — if you want highlight/interesting-clip selection from podcasts/gaming streams; ffmpeg-skill "does not decide what to cut"
- **Descript / CapCut / DaVinci Resolve** — if a GUI, transcript-based human editor, or color/finishing craft is the priority
- **video-editing-skill / audio-production-skill** (same author) — if you want a workspace-scale typed editing graph

## Verdict summary
- ✅ **Use:** You want to turn local video editing (trimming, silence removal, vertical cropping, burned-in subtitles, loudness, platform checks) with Claude Code/Cursor/Codex into a repeatable workflow; you want the agent to measure its own output without media leaving for the cloud; and you are willing to pin versions and narrow the MCP surface.
- ❌ **Skip:** You expect the tool to make visual/creative decisions like face/subject tracking, auto-reframe, speaker recognition, or "best moment" selection; you do not want to maintain FFmpeg; you need a mature, multi-maintainer project whose API stays frozen for years; or a human GUI editor suffices.
