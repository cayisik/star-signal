# betterwispr — Local dictation and meeting notes for macOS, paid since 0.2

**Repo:** https://github.com/opennookorg/betterwispr · **Language:** Markdown (current repository) · **License:** Commercial since 0.2, source unavailable

## What does it do?
Hold ⌥ Space on a Mac, speak and release to paste at the cursor. Recognition runs on the device by default. Selecting a cloud provider sends audio to that provider. Version 0.2 costs a one-time $9 per Mac plus applicable tax. A license key is required at first launch.

## Use cases
- Quick dictation into any app: email, Slack, notes, document writing (hold ⌥ Space, speak, release)
- Dictating prompts to AI coding agents like Claude Code, Codex, and Cursor
- Meeting notes: live transcript + summaries and action items via local model (Apple Intelligence or Ollama); speaker diarization (Speaker 1/2...) in the earlier version
- Audio/file and video link transcription: drag a file or paste a link (yt-dlp) for timestamped text/Markdown output
- Custom vocabulary for jargon-heavy teams: correct names and terms once so the app learns them; voice commands like "comma", "new line", "scratch that"
- Local dictation trials — review retention settings and organizational policy with sample data.

## Pros
- No subscription. The 0.2 license is perpetual and reuses existing settings, history and model folders.
- Local execution: no internet required after setup, audio never leaves for the cloud (cloud connection is optional and user-selected)
- Model variety: Whisper large-v3 turbo, Parakeet v2/v3/Ultra, Apple on-device; fast switching between them
- Rich feature set: meeting notes, speaker diarization, file/link transcription, vocabulary, correction learning, per-app writing styles
- Transparent benchmarks: WER (word error rate) and accuracy tests are shared with numbers in release notes — rare honesty
- Double-tap fn for hands-free dictation in 0.2 and define custom voice shortcuts.

## Cons
- No 0.2 trial. Free versions through 0.1.6 continue to work without updates or support.
- macOS 14+ only and practically recommends Apple Silicon; Intel builds exist but are slow, no Windows/Linux
- Fierce competition: mature alternatives exist like Handy (MIT, ~33k stars, 3 platforms), VoiceInk, OpenWhispr, and superwhisper
- Requires Accessibility permission; pasting can break after updates and require re-adding the permission
- Naming risk: the "Wispr" name could run into trademark issues (also raised on Hacker News)
- Privacy note: the settings/history file (`workspace.json`) is unencrypted; if a cloud connection is used, audio goes to that provider
- Meeting summaries require Apple Intelligence or a separate Ollama installation; model downloads are large

## Repo health
- **Data as of 2026-12-22:** Stars: **574** · Forks: **70** · Open issues/PRs: **23** · Last commit: **2026-12-21** · Latest release: **v0.1.6** (2026-11-13) · Last push: 2026-12-21 · Archived: no
- **December 30, 2026 update.** The figures above describe the old repository. The [current README](https://github.com/opennookorg/betterwispr#readme) no longer distributes application source. The following 0.1 workflow notes concern existing installations. Check which options carry over before purchasing.

## Best practices
- **Scenario:** Dictating prompts to AI agents (Claude Code, Codex) → **How to use:** Define a separate writing mode for terminals/IDEs in settings; add technical terms and project names to the vocabulary; stay local with Parakeet Ultra instead of a cloud model.
- **Scenario:** Privacy-critical environment → **How to use:** Use only built-in local models, never add "Bring your own model" cloud connections, and disable History.
- **Scenario:** Taking meeting notes → **How to use:** Enable meeting mode and install Ollama + llama3.1:8b as the summarization model instead of Apple Intelligence; this avoids a separate cloud subscription for summaries.
- **Scenario:** Video/podcast transcription → **How to use:** Paste the link, install yt-dlp with one click inside the app, and export the output as Markdown.
- **Scenario:** Consistently misspelled names/terms → **How to use:** After the first mistake, correct the text from History or right after pasting; the app will write it correctly next time (correction learning).
- **Scenario:** Moving to 0.2 → **How to use:** The old updater does not offer 0.2. Back up settings and history. After obtaining a license, choose the correct Intel or Apple Silicon DMG, quit the app and replace it in Applications. Try a blank document first. The “send it” voice command can also press Return after pasting, which may submit a chat message.

**Worked example.** Check your installed version. Keeping the old free build and moving to 0.2 are separate decisions. Only a README remains in the current tree, so it cannot support a source audit of the new application.

## Alternatives
- **Handy** (MIT, ~33k stars, macOS+Windows+Linux) — if you also need Windows/Linux or want the most mature open-source dictation tool
- **VoiceInk** (GPL-3.0, macOS, source free / compiled $25) — if you want a more polished out-of-the-box app with per-app modes
- **superwhisper** ($8.49/month or $249.99 lifetime) — if you want iPhone/Windows support and a ready-made, commercially supported experience
- **Wispr Flow** (cloud, subscription) — if you need mobile + desktop on one account, MCP integration, and commercial support
- **MacWhisper** — primarily for file/media transcription and meeting archives rather than live dictation

## Verdict summary
- ✅ **Use it if:** You want local dictation and meeting notes on a Mac and accept a one-time fee per device.
- ❌ **Skip it if:** You need current source code, a supported free version, or Windows or Linux support.
