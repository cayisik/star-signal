# cohere-asr.c — Local speech transcription with Cohere Transcribe 2 and Nano

**Repo:** https://github.com/antirez/cohere-asr.c · **Language:** C · **License:** MIT

## What does it do?
cohere-asr.c is a C program that turns speech into text on your computer. It uses Cohere Transcribe 2 or the smaller Nano model. Separate builds target CPU, NVIDIA, AMD or Apple graphics. Python is needed only to download the model, and transcription needs no API key.

## Use cases
- Transcribe a meeting offline.
- Get word times for subtitles.
- Process many short recordings together.
- Add speech recognition to a C app.

## Pros
- **Audio stays local:** no cloud service is needed after model download.
- **Speed results are open:** the 2B model ran about 74 times faster than audio on an M5 Max.
- **Output was compared with the original:** sample text in 14 languages almost entirely matches the source model.
- **Downloads are checked:** model size and hash are verified.

## Cons
- **A long recording may fail completely:** if the model loops in one part, other text is lost too; a fix is waiting ([PR #8](https://github.com/antirez/cohere-asr.c/pull/8)).
- **Only 14 languages work:** Turkish, Russian and Hindi, for example, are not in the code's list; comparison with human text covers only five Italian clips.
- **Word times can extend into silence;** a fix is open in PR #9.
- **You must prepare WAV:** input is PCM16 WAV, so convert MP3 or video first.
- **There is no released program:** you build it, and the model needs 912 MB or 4.29 GB.

## Repo health
- **Data as of 2026-12-30:** Stars: **119** · Forks: **14** · Open issues/PRs: **4** · Last commit: [2026-12-10](https://github.com/antirez/cohere-asr.c/commit/41d2e04e75ed663a369b477e06eda7d29012f14f) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/antirez/cohere-asr.c)
- Assessment (2026-12-30): **quiet** — opened on December 9, 2026, last changed on December 10. The documentation, measurements and items were reviewed; no audio was transcribed.

## Best practices
- **Scenario:** Language choice → **How to use:** Confirm it with `--list-languages` and fix it with `--language`; use whisper.cpp for anything missing.
- **Scenario:** Long meeting → **How to use:** Split audio into 10-minute parts so one failure cannot erase the whole result.
- **Scenario:** Batch work → **How to use:** Use `--batch` to avoid loading the model again for each file.

## Alternatives
- **whisper.cpp** — If you want broad language support and common local use.
- **faster-whisper** — If you transcribe in batches with Python.
- **MacWhisper** — If you want a ready Mac interface without building.

## Verdict summary
- ✅ **Use:** If you can build it and need fast local transcription of WAV in a supported language.
- ❌ **Skip:** If your language is missing, you want a ready interface or long recordings must never fail.
