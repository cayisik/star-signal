# cohere-asr.c — Local speech transcription with Cohere Transcribe 2 and Nano

**Repo:** https://github.com/antirez/cohere-asr.c · **Language:** C · **License:** MIT

## What does it do?
cohere-asr.c is a C program that turns speech into text on your computer. It uses Cohere Transcribe 2 or the smaller Nano model. Separate builds target CPU, NVIDIA, AMD or Apple graphics. Python is needed only to download the model, and transcription needs no API key.

The program reads the original model directly, without conversion or a running Python environment. Each build uses one path: `make blas` for processor, `make cuda` for NVIDIA, `make rocm` for AMD and `make metal` for Apple. The wrong target may run without using your suitable graphics card.

Choose two text styles. `verbatim` tries to write everything heard, while `clean` removes hesitations. Use the first for an exact interview record and the second for readable notes. Do not quote cleaned text as a person's exact words.

The author, antirez, also created Redis, but a known name does not mean this new project was tested on every recording. Much comparison uses the original model's output. That shows whether the C version matches it, yet both can repeat the same wrong word. Real accuracy needs human-written text.

## Use cases
- Transcribe a meeting offline.
- Get word times for subtitles.
- Process many short recordings together.
- Add speech recognition to a C app.
- Turn a live microphone into text in short pieces.
- Compare exact and cleaned text from one recording.
- Send a voice message through FFmpeg.

## Pros
- **Audio stays local:** no cloud service is needed after model download.
- **Speed results are open:** the 2B model ran about 74 times faster than audio on an M5 Max.
- **Output was compared with the original:** sample text in 14 languages almost entirely matches the source model.
- **Downloads are checked:** model size and hash are verified.
- **Several files share one load:** repeated `-i` options keep the model open instead of restarting for every short clip.
- **Programs can read results:** `--json` and word times help move text into subtitles or search.
- **Files are not overwritten:** the downloader stops when it finds a different model file rather than replacing it silently.
- **Streams are accepted:** FFmpeg can send raw 16 kHz mono sound to `--stdin`, so a temporary WAV is not always needed.

## Cons
- **A long recording may fail completely:** if the model loops in one part, other text is lost too; a fix is waiting ([PR #8](https://github.com/antirez/cohere-asr.c/pull/8)).
- **Only 14 languages work:** Turkish, Russian and Hindi, for example, are not in the code's list; comparison with human text covers only five Italian clips.
- **Word times can extend into silence;** a fix is open in PR #9.
- **You must prepare WAV:** input is PCM16 WAV, so convert MP3 or video first.
- **There is no released program:** you build it, and the model needs 912 MB or 4.29 GB.
- **There is no ready Windows path:** builds target 64-bit Linux and macOS. Confirm WSL and graphics support yourself.
- **Speaker separation is not documented:** mark who said each sentence in a two-person interview separately.
- **Special names are not in main yet:** an option that favors product and personal names waits in PR #6.

## Repo health
- **Data as of 2026-12-30:** Stars: **119** · Forks: **14** · Open issues/PRs: **4** · Last commit: [2026-12-10](https://github.com/antirez/cohere-asr.c/commit/41d2e04e75ed663a369b477e06eda7d29012f14f) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/antirez/cohere-asr.c)
- Assessment (2026-12-30): **quiet** — opened on December 9, 2026, last changed on December 10. The documentation, measurements and items were reviewed; no audio was transcribed.

## Best practices
- **Scenario:** Language choice → **How to use:** Confirm it with `--list-languages` and fix it with `--language`; use whisper.cpp for anything missing.
- **Scenario:** Long meeting → **How to use:** Split audio into 10-minute parts so one failure cannot erase the whole result.
- **Scenario:** Batch work → **How to use:** Use `--batch` to avoid loading the model again for each file.
- **Scenario:** First run → **How to use:** Download Nano with test sounds and try the Italian sample. A correct result helps separate faults in your own file.
- **Scenario:** Changing builds → **How to use:** Run `make clean` before moving from processor to Metal. Do not mix old build parts with a new target.
- **Scenario:** Model choice → **How to use:** Compare Nano and 2B on the same five minutes. Record time, memory and wrong names together.
- **Scenario:** Subtitles → **How to use:** Listen after long silences before publishing. An open fault can spread a word across silent time.
- **Scenario:** Preparing audio → **How to use:** Convert with `ffmpeg -i recording.mp3 -ar 16000 -ac 1 recording.wav` and keep the source.
- **Scenario:** Private recording → **How to use:** Put text and JSON in a limited folder even though the model is local. A backup tool may upload them.
- **Scenario:** Live use → **How to use:** Compare short-piece `--stream` output with the full file. Do not treat an early word on screen as final text.
- **Scenario:** Adding to software → **How to use:** Begin with a separate command and read JSON. Your main app can stay open if it crashes; consider linking C code later.

## Alternatives
- **whisper.cpp** — If you want broad language support and common local use.
- **faster-whisper** — If you transcribe in batches with Python.
- **MacWhisper** — If you want a ready Mac interface without building.
- **NVIDIA NeMo** — If you want to train or adapt speech models on an NVIDIA card.
- **Vosk** — If simple offline recognition on a small device is enough.

## Verdict summary
- ✅ **Use:** If you can build it and need fast local transcription of WAV in a supported language.
- ❌ **Skip:** If your language is missing, you want a ready interface or long recordings must never fail.
