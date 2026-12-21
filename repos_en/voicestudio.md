# VoiceStudio — open-source ElevenLabs alternative running on your own machine: cloning, voice design, dubbing, dictation, and audiobooks

**Repo:** https://github.com/debpalash/voicestudio · **Language:** Python (Electron/TypeScript desktop UI) · **License:** AGPL-3.0

## What does it do?
A desktop application that generates speech on your own computer without sending audio to the cloud. It clones voices from a short recording (claims "3 seconds is enough"), designs voices from a text description from scratch, subtitles/translates/re-voices videos while preserving timing (dubbing), handles dictation and transcription, and turns long texts into chaptered audiobooks. Engines are pluggable: default is k2-fsa/OmniVoice, plus 20+ TTS engines such as CosyVoice 3, IndexTTS 2.5, GPT-SoVITS, VoxCPM2, MOSS-TTS, and KittenTTS; and 9+ ASR engines such as WhisperX, Faster-Whisper, Parakeet, and Moonshine.

## Use cases
- Video voiceover and dubbing in Turkish (and other languages among the claimed 646); per-speaker timing is preserved.
- Generating narration/audiobooks with your own voice or a licensed/permitted voice (chapter by chapter, queued).
- Transcription and dictation of confidential or client audio recordings without uploading to the cloud.
- On the developer side: adding a voice layer to your own app/agent via a local OpenAI-compatible API, MCP server, CLI, and watched folders.
- Rapid pre-production prototyping: testing voices via text descriptions, comparing different engines on the same script.
- Voice workstation running in an offline/air-gapped environment (Docker image, single machine).

## Pros
- **Truly local and account-free:** Cloning, dubbing, and transcription run on-machine; no account or cloud is required for the free version. This is its strongest point where data privacy matters.
- **Entire audio pipeline in one app:** Cloning + design + dubbing + dictation + transcription + audiobooks + audio separation/speaker diarization in the same UI; no need to stitch together separate toolchains.
- **Engine-agnostic:** Switch between 20+ TTS and 9+ ASR engines; if one model underperforms, you can install another and test it in the same workflow. New models (IndexTTS 2.5, MOSS-TTS v1.5, VoxCPM2) are added rapidly.
- **Broad integration surface:** Includes local API, MCP, CLI, Docker, watched folders, and an agent skill (`npx skills add debpalash/VoiceStudio`). Easy to embed into your own pipeline.
- **Extraordinarily active:** 113k stars in 7 months, 169 contributors, 100+ commits in the last week; bug reports are triaged with P0/P2 labels and closed within days. Named Trendshift's repo of the month.
- **Serious documentation:** Setup, performance, engine catalog, model license inventory, troubleshooting, and "build with an agent" guides are written separately; a Turkish README is also available.

## Cons
- **AGPL-3.0 is a major constraint for commercial embedding:** If you offer the app as a web service (exposed over a network), you must open-source your modifications under AGPL. For embedding into a closed-source product, the only option is a paid Pro/commercial license. Model weight licenses also vary per model (`docs/licensing/model-inventory.md`).
- **Very young and hype-heavy:** Opened in April 2026; how much of the 113k stars reflects real production usage versus trending momentum is unclear. Core team is 2 people; sustainability risk rests on a single person.
- **Setup/backend fragility is not yet resolved:** Open issues include P0/P2 items such as backend crashes on Windows with `spawn UNKNOWN` / `NATIVE_ACCESS_VIOLATION`, `HIPBLAS_STATUS_ALLOC_FAILED` on AMD ROCm, and VoxCPM2 installation errors. The Windows installer is unsigned (SmartScreen warning).
- **Heavy:** Desktop installers are 230–290 MB, Android APK is 137 MB; models are downloaded separately and take many GBs. Memory pressure and backend crashes are reported on 16 GB RAM when running alongside a browser.
- **Platform asymmetry:** No local engine on Intel Macs, requiring a remote backend; Android/iOS are in "preview"; on Windows, PyTorch GPU acceleration is NVIDIA/CUDA only — AMD/Intel cards fall back to CPU on PyTorch engines (except GGUF/Vulkan).
- **Open-core model:** Free edition is AGPL, Pro is closed-source and paid, Cloud is "coming soon". There is a risk that some capabilities currently free move to the paid tier later.
- **Contribution friction:** Signing a CLA is required before the first PR (pinned issue #2586); corporate contributions require legal approval.
- **"646 languages" is an engine claim:** Language count and quality vary by engine; Turkish quality depends on the engine you pick and is not uniform.

## Repo health
- **Live (2026-12-03):** Stars: **121,986** · Forks: **13,638** · Open issues/PRs: **16** · Last push: 2026-12-03 · Latest release: **v0.5.8** (2026-11-12)
- Last commit: **November 18, 2026** · Stars: **113,796** · Open issues/PRs: **49** (most real issues are bug reports from the last 4 days) · Latest release: **v0.5.8** (November 12, 2026; `v0.5.9-beta.6` on the way)
- Founded: April 9, 2026 · 12,660 forks · 169 contributors · 596k downloads and 103k Docker pulls per site · Trendshift #1 repo of the month
- Assessment: **active** — daily commits, weekly betas, fast issue triage; maturity and long-term stability are not yet proven

## Best practices
- **Scenario:** First setup on Apple Silicon Mac → **How to use:** `brew tap debpalash/tap && brew install --cask debpalash/tap/voicestudio`; after opening, verify you see `mps` and "GPU active" under Settings → Performance → Device. On first launch, download only the default OmniVoice model and add other engines as needed.
- **Scenario:** Turkish video dubbing → **How to use:** Upload the video in the Dub workspace, and after transcription + translation check each speaker's timing; if you notice speech speeding up on long sentences, shorten the text or split the sentences. Judge quality after the second generation (the first generation is slow due to model loading).
- **Scenario:** Audiobooks/long text → **How to use:** Use the Stories/queue workflow and split text into chapters; fill in the "Transcript" field in the clone profile — if left empty, Whisper transcription re-runs on every generation and slows things down (`docs/performance.md`).
- **Scenario:** Adding voice to your own app/agent → **How to use:** Use the local OpenAI-compatible API or MCP server; in Docker, set `OMNIVOICE_API_KEY` and bind the port to `127.0.0.1` (example in README). Do not expose to the public internet; do not run without an API key.
- **Scenario:** Commercial/client work → **How to use:** Make the licensing decision first: AGPL-compliant usage or a Pro/commercial license? Then verify your chosen engine's model license in `docs/licensing/model-inventory.md`; do not skip written consent and AI labeling rules when cloning.
- **Scenario:** Unstable setup/version → **How to use:** Stay on the stable release (`v0.5.8`) and test betas on a separate machine; if the backend crashes, attach the output of Settings → About → Run self-check (`/system/diagnose`) to the issue — maintainers debug from this output.

## Alternatives
- **ElevenLabs** — cloud, commercial, highest naturalness and ready-made voice library; data leaves your machine, paid subscription.
- **Coqui XTTS v2** — local, multilingual cloning, lightweight and mature; standalone TTS, no dubbing/dictation/audiobook pipeline.
- **F5-TTS / GPT-SoVITS** — open-source, strong cloning and community; manual setup, no unified UI or dubbing workflow.
- **Kokoro / Piper** — very fast and small on CPU; no true cloning, dubbing, or voice design.
- **VoxCPM2 Turkish** ([local analysis](voxcpm2-turkce-ses-tasarimi.md)) — Turkish-focused voice design on a 4 GB card; single-purpose scope, lacks VoiceStudio's multi-engine/pipeline flexibility.
- **betterwispr for dictation on macOS** ([local analysis](betterwispr.md)) — dictation only; if VoiceStudio's dictation widget suffices, a separate tool is unnecessary.

## Verdict summary
- ✅ **Use:** If audio must never leave your machine, if you want cloning + dubbing + dictation + audiobooks in a single interface, if you have an Apple Silicon or NVIDIA machine, and if you want to experiment with engines to dial in your own quality/speed balance.
- ❌ **Skip:** If you plan to embed it in a closed-source product or sell it as a network service (AGPL); if enterprise SLA and long-term maintenance guarantees are mandatory; if you expect PyTorch acceleration on Intel Mac or AMD/Intel GPUs; if you do not want to entrust a production pipeline to a 7-month-old project reliant on a single main developer.

> Review basis: GitHub API (metadata, releases, commits, issues), README/docs in the repo, and the official site. The app was not installed or run; audio quality and performance claims were not verified.
