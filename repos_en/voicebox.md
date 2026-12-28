# voicebox — a local AI voice studio combining voice cloning, TTS, dictation, STT and agent voice output on your own machine

**Repo:** https://github.com/jamiepine/voicebox · **Language:** Python (55%), TypeScript (36%), Rust (7%); Tauri + FastAPI + React · **License:** MIT (source code; distributed binaries GPL-3.0, some model weights differ)

## What does it do?
jamiepine/voicebox is a fully local voice I/O studio aiming to replace both ElevenLabs (speech output) and WisprFlow (dictation): it clones a voice from a few seconds of audio, generates speech in 23+ languages across 9 TTS engines (Qwen3-TTS, Qwen CustomVoice/VoiceDesign, LuxTTS, Chatterbox, Chatterbox Turbo, TADA, Kokoro, OmniVoice), dictates into any app via a global hotkey (Whisper/Parakeet STT), composes dialogue/podcasts on a multi-track "Stories" timeline and exports audiobooks (M4B/MP3). It runs on a Tauri (Rust) desktop app, a FastAPI backend, local SQLite and a local Qwen3 LLM; through its REST API, OpenAI-compatible `/v1/audio/speech` endpoint and built-in MCP server (`voicebox_speak`, `voicebox_transcribe`, `voicebox_list_captures`, `voicebox_list_profiles`) it can give agents like Claude Code or Cursor a chosen voice.

## Use cases
- ElevenLabs/WisprFlow alternative: narrating videos, reels, podcasts and ads with cloned or preset voices
- Reels/YouTube/podcast production: multi-voice episodes, "Stories" timeline, effect chains (pitch, reverb, compressor) and auto-chunking for long scripts
- Audiobook production: chaptered M4B or MP3 export
- Dictation: speaking into any text field via a global hotkey with local LLM cleanup of "um/uh" (accessibility-verified auto-paste on macOS)
- Agent voice: giving MCP-aware agents (Claude Code/Cursor/Cline) task notifications, questions or chat voice via `voicebox_speak`; binding a different voice to each agent
- App integration: pointing existing OpenAI-compatible TTS clients at the local engine by changing the base URL
- Text-to-voice design: creating a voice from a description (age, tone, accent) with Qwen VoiceDesign or OmniVoice

## Pros
- **Local and private:** models, voice profiles and captures never leave your machine; no cloud account or API key needed
- **Both halves of voice in one app:** cloning + 9 TTS engines + 50+ preset voices + 23 languages + global dictation + STT + effects + multi-track editor + audiobook export
- **Agent-friendly integration:** built-in MCP server (HTTP + stdio shim), REST API, OpenAI-compatible `/v1/audio/speech`, per-client voice binding and an always-visible on-screen "speaking" indicator
- **Modern local performance:** Tauri (Rust) instead of Electron; MLX/Metal on Apple Silicon, CUDA on NVIDIA, ROCm on AMD, in-app binary downloads on Linux/Windows; Docker and CPU support
- **Transparent licence table:** each engine's weights licence (Apache-2.0, MIT, CC-BY-NC, Llama 3.2) and commercial-use status is listed in a separate README table and shown as a badge in the UI
- **Strong community and release discipline:** 63.5k stars, 8k forks, 100+ contributors, weekly 0.7.x releases, docs site, Discord, CI for three platforms and a troubleshooting guide

## Cons
- **Huge open issue and PR load:** 529 open items (418 issues + 111 PRs). The project depends in practice on one main developer (jamiepine ~959 contributions; the next contributor 10) — response and review times stretch, and fast releases raise regression risk (4 patches from 0.7.0 to 0.7.3 in 10 days)
- **High hardware and disk demands:** downloading several TTS/STT/LLM models (Qwen 0.6B/1.7B, TADA 3B, Qwen3 4B, Whisper Large, etc.) needs gigabytes of disk and meaningful VRAM/GPU; it runs on CPU but slowly. 0.7 is the last Intel macOS release; auto-paste on Windows/Linux is still on the roadmap, and DirectML/XPU are source-only
- **Licence tangle:** though the source is MIT, the distributed desktop/server binaries bundle GPL-3.0 components (pedalboard, espeak-ng, phonemizer, pykakasi) and are therefore GPL-3.0; model weights have their own licences (OmniVoice CC-BY-NC, non-commercial; TADA Llama 3.2; Parakeet CC-BY-4.0 with attribution; some MLX conversions declare no licence). Legal review is required before embedding in a commercial product
- **Trust and maturity signals:** a DNS-rebinding / Host-header exposure was reported for the local API/MCP (#778); macOS malware warnings continue (#369); funding is via an official Solana `$VOICEBOX` token (#806, explained after community discussion) — with impersonator-token risk. Even with MIT source, first-time install needs user trust for accessibility/input monitoring and voice-clone data
- **Ethical/legal responsibility of voice cloning:** cloning a voice from a few-second sample is consent-regulated in many countries; cloning without consent or cloning public figures carries legal and platform risk, and the tool has no automatic safeguard
- **Heavy development setup:** building from source needs Bun, Rust, Python 3.12, Tauri prerequisites, Xcode on macOS and `just`; the repo is ~105 MB; parity across platforms is uneven (Intel Mac, AMD RDNA 1 falls back to CPU, Intel Arc source-only)

## Repo health
- **Data as of 2026-12-23:** Stars: **63,516** · Forks: **8,083** · Open issues/PRs: **529** (418 issues, 111 PRs) · Last commit: **2026-12-16** · Latest release: **v0.7.3** (2026-12-11) · Last push: 2026-12-16 · Archived: no
- Assessment (2026-12-23): **active** — opened on 25 January 2026; fast release cadence with 0.6.1 (27 November), 0.7.0 (1 December), 0.7.1–0.7.3 (2–11 December); last commit was 2026-12-16. Despite 63k stars, most contribution is from one developer and the open-item count is high: it is growing faster than maintenance can comfortably keep up.

## Best practices
- **Scenario:** First install → **How to use:** Install from official releases (macOS DMG, Windows MSI, Linux AppImage/deb) or `docker compose up`; grant macOS accessibility + input monitoring permissions in the first-run wizard. Download models one at a time; point `VOICEBOX_MODELS_DIR` at an external disk according to your disk/VRAM budget.
- **Scenario:** Choosing the right engine → **How to use:** Qwen3-TTS for high-quality multilingual speech; LuxTTS or Kokoro (82M) for weak GPU/CPU; Chatterbox Turbo for `[laugh]`/`[sigh]` tags; Qwen VoiceDesign for voice-from-description. In commercial work never use OmniVoice (CC-BY-NC); check the README model licence table before publishing.
- **Scenario:** Wiring an agent voice → **How to use:** Add it with `claude mcp add --transport http voicebox http://127.0.0.1:17493/mcp --header "X-Voicebox-Client-Id: claude-code"`; pick a voice profile per client in Settings → MCP and verify the connection via `last_seen_at`. For clients without MCP, use the bundled `voicebox-mcp` stdio binary.
- **Scenario:** Dictation and cleanup → **How to use:** Bind the hotkey to push-to-talk or toggle; enable LLM refinement (filler cleanup). Re-transcribe a bad transcript in the Captures tab with another Whisper size or Parakeet; export/import voice profiles for backup.
- **Scenario:** Safe and sustainable use → **How to use:** Keep the API on 127.0.0.1; if you use a reverse proxy/LAN/Docker port mapping, read the 0.7 security note. Check open issues and the changelog before upgrading, keep the previous release binary for critical work; when cloning voices, use only your own voice or voices with written consent.

## Alternatives
- **VoiceStudio (debpalash/VoiceStudio)** — the same local ElevenLabs-alternative claim; stands out with 20+ TTS/9+ ASR engines and dubbing/translation, AGPL-3.0 and Electron. If you want to try more engines or need dubbing, and GPL/AGPL is acceptable.
- **ElevenLabs** — the most polished cloud voice quality and low latency; if you don't want GPU/disk management and uploading audio to the cloud is fine.
- **WisprFlow** — dictation only; if you want mature cross-platform auto-paste and no TTS/cloning.
- **Coqui TTS / XTTS** — single-engine, library/CLI-focused voice cloning; if you don't want a desktop UI, dictation or MCP.
- **Kokoro** — a lightweight 82M fast CPU TTS; if you only need quick speech from preset voices.
- **OpenAI TTS API** — quick integration without infrastructure; if privacy and local operation aren't requirements.

## Verdict summary
- ✅ **Use:** If you want cloning, TTS, dictation, STT and audiobooks in one app without audio leaving your machine; if you have a desktop with Apple Silicon or an NVIDIA/AMD GPU; if you want to give agents like Claude Code/Cursor a voice (MCP) or run an OpenAI-compatible local TTS endpoint; if you can use a large, fast-growing but single-developer project for non-commercial work or with a reviewed licence.
- ❌ **Skip:** If you plan to embed it in proprietary software or redistribute commercially (GPL-3.0 binaries + model licences); if you expect fast generation on low-end/Intel Mac or GPU-less machines; if you require enterprise SLA, low issue load and multi-person maintenance; if you don't want the risk of cloning without consent, or can't get a crypto-token-funded project approved in a corporate environment.
