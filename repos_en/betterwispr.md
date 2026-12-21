# betterwispr — Free, open-source, fully local (offline) voice dictation app for macOS

**Repo:** https://github.com/opennookorg/betterwispr · **Language:** Swift · **License:** Apache-2.0

## What does it do?
BetterWispr lets you hold a shortcut in any Mac app, speak, and release to paste the transcribed text right at your cursor. Speech recognition runs entirely on-device (Whisper, NVIDIA Parakeet, or Apple's built-in speech recognition); your audio never leaves your Mac unless you explicitly add a cloud connection. It positions itself as a free, privacy-focused alternative to the paid, cloud-based Wispr Flow.

## Use cases
- Quick dictation into any app: email, Slack, notes, document writing (hold ⌥ Space, speak, release)
- Dictating prompts to AI coding agents like Claude Code, Codex, and Cursor
- Meeting notes: live transcript + summaries and action items via local model (Apple Intelligence or Ollama); speaker diarization (Speaker 1/2...) in the latest version
- Audio/file and video link transcription: drag a file or paste a link (yt-dlp) for timestamped text/Markdown output
- Custom vocabulary for jargon-heavy teams: correct names and terms once so the app learns them; voice commands like "comma", "new line", "scratch that"
- Privacy-critical workflows: legal, healthcare, defense — recordings stay on-device with no forced cloud upload

## Pros
- Completely free and Apache-2.0 open source; no account, subscription, or API key required
- Local execution: no internet required after setup, audio never leaves for the cloud (cloud connection is optional and user-selected)
- Model variety: Whisper large-v3 turbo, Parakeet v2/v3/Ultra, Apple on-device; fast switching between them
- Rich feature set: meeting notes, speaker diarization, file/link transcription, vocabulary, correction learning, per-app writing styles
- Transparent benchmarks: WER (word error rate) and accuracy tests are shared with numbers in release notes — rare honesty
- Rapid development: 245 commits, 5 releases, and 333 stars in 1 week since the initial release (October 7, 2026)

## Cons
- Very young project (~1 week old): no long-term maintenance guarantee, APIs and settings change frequently
- macOS 14+ only and practically recommends Apple Silicon; Intel builds exist but are slow, no Windows/Linux
- Fierce competition: mature alternatives exist like Handy (MIT, ~33k stars, 3 platforms), VoiceInk, OpenWhispr, and superwhisper
- Requires Accessibility permission; pasting can break after updates and require re-adding the permission
- Naming risk: the "Wispr" name could run into trademark issues (also raised on Hacker News)
- Privacy note: the settings/history file (`workspace.json`) is unencrypted; if a cloud connection is used, audio goes to that provider
- Meeting summaries require Apple Intelligence or a separate Ollama installation; model downloads are large

## Repo health
- **Live (2026-12-03):** Stars: **549** · Forks: **60** · Open issues/PRs: **25** · Last push: 2026-11-14 · Latest release: **v0.1.6** (2026-11-13)
- First release: October 7, 2026 · Last commit: October 15, 2026 · Stars: 333 · Forks: 22 · Open issues: 13 · Latest release: v0.1.5 (October 12, 2026)
- Assessment: active — extraordinarily high contribution pace for a week-old project, though it cannot yet be considered "battle-tested"

## Best practices
- **Scenario:** Dictating prompts to AI agents (Claude Code, Codex) → **How to use:** Define a separate writing mode for terminals/IDEs in settings; add technical terms and project names to the vocabulary; stay local with Parakeet Ultra instead of a cloud model.
- **Scenario:** Privacy-critical environment → **How to use:** Use only built-in local models, never add "Bring your own model" cloud connections, and disable History.
- **Scenario:** Taking meeting notes → **How to use:** Enable meeting mode and install Ollama + llama3.1:8b as the summarization model instead of Apple Intelligence; it remains both free and completely local.
- **Scenario:** Video/podcast transcription → **How to use:** Paste the link, install yt-dlp with one click inside the app, and export the output as Markdown.
- **Scenario:** Consistently misspelled names/terms → **How to use:** After the first mistake, correct the text from History or right after pasting; the app will write it correctly next time (correction learning).
- **Scenario:** Initial setup → **How to use:** Do not install via Homebrew—grab the DMG from GitHub Releases; preserve the Sparkle signature-verified update flow; grant Accessibility permission before first use.

## Alternatives
- **Handy** (MIT, ~33k stars, macOS+Windows+Linux) — if you also need Windows/Linux or want the most mature open-source dictation tool
- **VoiceInk** (GPL-3.0, macOS, source free / compiled $25) — if you want a more polished out-of-the-box app with per-app modes
- **superwhisper** ($8.49/month or $249.99 lifetime) — if you want iPhone/Windows support and a ready-made, commercially supported experience
- **Wispr Flow** (cloud, subscription) — if you need mobile + desktop on one account, MCP integration, and commercial support
- **MacWhisper** — primarily for file/media transcription and meeting archives rather than live dictation

## Verdict summary
- ✅ **Use it if:** You want free, privacy-focused dictation + meeting notes on a Mac (Apple Silicon) and don't mind following a weekly-updated project with occasional rough edges.
- ❌ **Skip it if:** You require Windows/Linux or mobile support, enterprise support/SLA, or a "set-and-forget" level of stability — in that case, look at Handy, VoiceInk, or superwhisper.
