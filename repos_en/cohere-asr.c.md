# cohere-asr.c — Local speech transcription with Cohere Transcribe 2 and Nano

**Repo:** https://github.com/antirez/cohere-asr.c · **Language:** C · **License:** MIT

## What does it do?
The C engine reads the original BF16 model files directly. It transcribes recordings locally and optionally returns word timestamps.

## Use cases
- Process interviews offline.
- Locate word starts for subtitles.
- Collect JSON output for multiple recordings.

## Pros
- Inference requires neither Python nor an API key.
- Supports OpenBLAS, CUDA, ROCm and Metal.
- The downloader verifies model file hashes.

## Cons
- Weights occupy 912 MB for Nano and 4.29 GB for the larger model.
- Each backend requires its own build.
- File input expects PCM16 WAV. Streaming WAV must be mono at 16 kHz.
- The downloader needs Python 3 and curl. Check model licenses separately.

## Repo health
- **Data as of 2026-12-28:** Stars: **117** · Forks: **14** · Open issues/PRs: **4** · Last commit: [2026-12-10](https://github.com/antirez/cohere-asr.c/commit/41d2e04e75ed663a369b477e06eda7d29012f14f) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/antirez/cohere-asr.c)
- Assessment (2026-12-28): Recently updated. No GitHub release yet.

## Best practices
- **Scenario:** Model selection → **How to use:** Compare runtime and name errors on the same clip with Nano and 2B.
- **Scenario:** Language selection → **How to use:** Compare automatic detection with --language it on short Italian clips.
- **Scenario:** Subtitles → **How to use:** Check --timestamps against playback at both ends of the recording.

## Alternatives
- **whisper.cpp** — to run Whisper models locally.
- **faster-whisper** — for Python batch processing.

## Verdict summary
- ✅ **Use:** If you want local C inference with unconverted Cohere models.
- ❌ **Skip:** If you need direct compressed audio input or a prebuilt application.
