# claude-video-vision — a perception layer that lets Claude Code watch video through ffmpeg frames and timestamped transcripts

**Repo:** https://github.com/jordanrendric/claude-video-vision · **Language:** TypeScript · **License:** MIT

## What does it do?
A Claude Code plugin and MCP server: when you run `/watch-video file.mp4 "question"` or just mention a video or YouTube URL, it extracts frames with ffmpeg and processes the audio in parallel; Claude sees the frames as images and reads the timestamped transcript, then reasons and answers itself — the plugin is a perception layer, not an interpretation layer. Audio is handled by one of three backends: the Gemini API (speech plus non-speech events), local Whisper (whisper.cpp or Python openai-whisper, models download on first use), or the OpenAI Whisper API. YouTube goes through yt-dlp, with transcript priority manual English subtitles → automatic captions → audio backend, and every result labeled with its source (`transcription_source`).

## Use cases
- Inspecting a bug-report screen recording inside Claude: narrow time windows and high resolution for "the first second" or "what text is on screen at 1:30"
- Summarizing YouTube videos and long lectures: low fps over the full video, then `video_detail` close-ups on the moments that matter
- Verifying language, environment and steps in a tutorial: "what language is this tutorial in, where does it break"
- Reading on-screen text and UI state with timestamps: PNG format keeps sharp edges lossless for screen recordings
- Processing audio offline for sensitive video: the local Whisper backend (though frames still go to the Claude model)
- Connecting the MCP server to another client: six tools (`video_watch`, `video_analyze`, `video_detail`, `video_info`, `video_configure`, `video_setup`)

## Pros
- Clean division of labor: frame extraction and transcription in the plugin, reasoning in Claude; fps, range and resolution adapt to the question ("summarize" → wide and low fps, "text at 1:30" → narrow and high resolution)
- The backend ladder leaves the cost/privacy trade-off to you: Gemini free tier (1,500 requests/day per the README, with non-speech audio events; its default model currently errors, see below), local Whisper free and offline, OpenAI paid per use; the Whisper model `auto` picks by available RAM
- YouTube built in: yt-dlp download, source metadata/captions preserved, and a transcript-source label — manual subtitles count as stronger evidence than auto-captions
- Low install friction: `/plugin marketplace add` plus install, the MCP server auto-installs via `npx` on first use (no build step); the `/setup-video-vision` wizard verifies ffmpeg, yt-dlp and backend choices
- Token/quality knobs under your control: resolution (default 512), format (jpeg/png/webp), fps and `max_frames` (default 100) in `~/.claude-video-vision/config.json`; a token-measurement script (`measure-tokens.ts`) ships in the repo
- Real usage signal: 1,724 stars, 218 forks, several external contributors; also listed in a [tool roundup](https://chatcut.io/blog/claude-video-skills-and-tools) by video editor vendor ChatCut (not an independent test)

## Cons
- The tempo has slowed: v1.4.0 shipped October 6, 2026, and as of December 30 there has been no release for ~12 weeks; 11 open PRs and 7 open issues are queued — `npx ...@latest` always fetches the newest npm version, which is still 1.4.0, so the pending fixes do not reach you
- Open bugs touch live behavior: #83 a hardcoded `thinkingBudget: 0` returns 400 errors on Gemini 3.x models, including the default audio model `gemini-3-flash-preview`, so the Gemini backend does not work without changing a setting (fix pending in PR #84). #81 Python Whisper timestamps collapse to 00:00:00 (PR #82 pending), #86 `video_analyze` silently returns an empty transcription when the backend is unconfigured (while `video_watch` falls back to local — inconsistent)
- "Watching" is sampling: the defaults are 512px and 100 frames, adjustable up to 2048px and 1,000 frames at a higher token cost; fast motion, fine detail and moments missed at low fps never reach Claude — on long videos you have to trade coverage against detail
- Many system dependencies: Node ≥24 required, ffmpeg mandatory, yt-dlp for YouTube, whisper-cpp install for local Whisper; on Windows a broken `npx` ("Unknown command") gets its own troubleshooting section in the README
- Not fully offline: even with the local backend the frames go to the Claude model; unmasked sensitive screen content still leaves the machine, and with Gemini/OpenAI backends the audio goes to the cloud too
- The primary experience is a Claude Code plugin (`/watch-video`, the video-perception skill): the MCP server can register in other clients, but the command/skill flow is written for Claude

## Repo health
- **Data as of 2026-12-30:** Stars: **1,724** · Forks: **218** · Open issues: **7** · Open PRs: **11** · Last commit: [2026-10-06](https://github.com/jordanrendric/claude-video-vision/commit/4a4f99016f249a24018cd19b66531ebbcd58024b) · Latest release: [v1.4.0](https://github.com/jordanrendric/claude-video-vision/releases/tag/v1.4.0) (2026-10-06) · Last push: 2026-10-14 · Archived: no · [GitHub](https://github.com/jordanrendric/claude-video-vision)
- Assessment (2026-12-30): **maintained but slowing** — ~12 weeks of silence after v1.4.0, CI runs Node 24/26 on Ubuntu and macOS; the tempo rests on one dominant maintainer (60 contributions) and a second contributor (29).

## Best practices
- **Scenario:** Inspecting a bug recording → **How to use:** Run `/watch-video bug.mov "the error happens around 00:12, what is on screen"` for a narrow window; switch the format to png when on-screen text matters, then zoom into that moment with `video_detail`
- **Scenario:** Summarizing a long YouTube video or lecture → **How to use:** Pass the URL with your question; a `youtube_subtitles` label means manual captions (strong evidence), otherwise it falls back to a backend — pick low fps over the full range and ask about key minutes separately
- **Scenario:** Sensitive recordings → **How to use:** Choose the local backend and install whisper-cpp (the model downloads as `auto`); still crop/mask sensitive screens first, because frames go to Claude — for full privacy do not send the video through this tool
- **Scenario:** Controlling token cost → **How to use:** Tune `frame_resolution` and `max_frames` in `config.json` to the question (low for summaries, high only in narrow windows), and measure per-frame cost with the `measure-tokens` script
- **Scenario:** Installation trouble on Windows (`npx`) → **How to use:** Update npm/Node 24+ and restart Claude Code; if that fails, use the global install plus `claude mcp add` workaround (a global install does not self-update)

- **Scenario:** Using the Gemini backend today → **How to use:** Until PR #84 ships, use `video_configure` to set `audio_model` to a pre-Gemini 3 model that accepts `thinkingBudget: 0` and test it on a short video; if errors persist, choose `local` with `whisper_engine: cpp`

## Alternatives
- **Scarlet** — if you want to cut and publish video rather than watch and analyze it
- **Gemini (native video understanding)** — if you would rather hand the whole video to a model in one call for a summary or answer instead of sampled frames; trade-off is cloud submission and length limits
- **NotebookLM** — if you want YouTube/lecture/podcast sources turned into a Q&A knowledge base; trade-off is cloud dependence instead of local files and a Claude workflow
- **Rolling your own ffmpeg + Whisper pipeline** — if you do not want a plugin: extract frames and transcripts yourself and feed them to the model; flexible, but the glue work is yours

## Verdict summary
- ✅ **Use:** If you want to show a video to Claude Code and ask questions about it — bug recordings, tutorials, YouTube summaries — and will set the cost/privacy balance yourself via backend choice; local whisper.cpp looks like the smoothest path today.
- ❌ **Skip:** If you need complete "watching" of fast motion/fine detail, real-time analysis, or full coverage of very long videos; if you expect the Gemini backend to work out of the box (#83 is open); or if it would become the backbone of a non–Claude Code workflow (the plugin/skill flow is written for Claude).
