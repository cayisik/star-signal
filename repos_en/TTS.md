# TTS — deep-learning text-to-speech toolkit with XTTS voice cloning and a large zoo of pretrained models

**Repo:** https://github.com/coqui-ai/TTS · **Language:** Python · **License:** MPL-2.0 (code; XTTS-v2 weights under CPML 1.0.0 — non-commercial use only)

## What does it do?
Coqui TTS (🐸TTS) is a Python library and training toolkit that packs deep-learning text-to-speech models into a single package. You can run pretrained models through the Python API, the command line, or the Docker server, and you can also train new models or fine-tune existing ones on your own data. With XTTS-v2 you can clone a voice from a few seconds of sample audio and make it speak other languages, and FreeVC lets you convert one voice's timbre into another.

## Use cases
- Generating WAV from text with ready single/multi-speaker models (VITS, Glow-TTS, Tacotron2); calling pretrained models in ~1100 languages via Fairseq
- Multilingual voice cloning from a 6-second sample with XTTS-v2 — putting your own (or a consented) voice into video/music projects
- Training a single-speaker model on your own speech dataset, or fine-tuning XTTS (Trainer API + ready-made recipes)
- Converting a source voice's timbre to a target voice with FreeVC voice conversion, or TTS + voice conversion combined
- Running a local TTS service via the Docker image (`ghcr.io/coqui-ai/tts-cpu`) or `server.py`; getting streamed output
- Research: comparing spectrogram models, vocoders (HiFiGAN, MelGAN, WaveGrad) and speaker encoders; cleaning recordings with the dataset analysis tools

## Pros
- Broad model zoo: Tacotron/Tacotron2, Glow-TTS, VITS, YourTTS, XTTS, Bark and Tortoise behind one API; 10+ vocoders and GE2E/angular speaker encoders included
- MPL-2.0 code license and a ready model list: pick a model with `TTS().list_models()`; the CLI (`tts --text ... --out_path ...`) and the Python API do the same job
- XTTS-v2 cloning quality: short reference audio, the same voice speaking many languages, a claimed <200 ms streaming latency; fine-tuning recipes ship in the repo
- Mature training tooling: Trainer API, TensorBoard logs, `dataset_analysis` tools, LJSpeech recipes and notebooks
- Large community and docs: 46k stars, ReadTheDocs, Discord; models download from Hugging Face / the model zoo

## Cons
- **Maintenance has effectively stopped:** Coqui the company shut down in January 2024 (issues #3488, #4438); latest release v0.22.0 (Dec 2023), last commit on the default `dev` branch 10 February 2024 — no bug fixes or security updates are coming
- **Split licensing is a trap:** the code is MPL-2.0, but the XTTS-v2 weights are under Coqui Public Model License 1.0.0 for **non-commercial** use only, outputs included; check every model's license before commercial use
- **Aged environment assumptions:** tested on Ubuntu 18.04 with Python ≥3.9 and <3.12; setup often breaks on newer Python (3.12+), current PyTorch, and macOS — the PyPI `TTS` package is also old
- **Quality varies by model and language:** the 1100-language claim rests on Fairseq pretrained models; not every model is equally mature, some are experimental, and prosody (stress/intonation) can weaken on long texts
- **Cloning risk:** voice cloning requires the recorded speaker's explicit consent; a noisy/too-short reference gives robotic or broken output. Models also download from the network on first use — unpinned, the output can silently change

## Repo health
- **Data as of 2026-12-22:** Stars: **46,354** · Forks: **6,173** · Open issues/PRs: **4** (1 issue + 3 PRs) · Last commit: **2024-02-10** · Latest release: **v0.22.0 (2023-12-12)** · Last push: 2024-08-16 · Archived: no
- Assessment (2026-12-22): **stale** — official development stopped when the company shut down; meanwhile the community fork `idiap/coqui-ai-TTS` (`coqui-tts` PyPI package, v0.29.0 · 2026-12-17) keeps the same API and models maintained.

## Best practices
- **Scenario:** A quick trial → **How to use:** In a Python 3.11 virtualenv run `pip install TTS`, then `TTS("tts_models/multilingual/multi-dataset/xtts_v2").to(device)` and `tts.tts_to_file(text="Hello world!", speaker_wav="sample.wav", language="en", file_path="output.wav")`; `speaker_wav` and `language` are mandatory for XTTS
- **Scenario:** Voice-cloning quality → **How to use:** Use a noise-free single-speaker WAV of at least 6 seconds recorded in a quiet room; split text into short sentences, match the language to the reference, and listen to a short test sentence first
- **Scenario:** Licensing before commercial use → **How to use:** XTTS-v2 output is under CPML (non-commercial); for paid work pick an MPL-2.0 code + permissively licensed weights combination (e.g. LJSpeech VITS/Glow-TTS) or a commercially licensed alternative, and record the model license in your project files
- **Scenario:** Training your own model → **How to use:** Don't start from scratch; copy the `recipes/ljspeech` recipe, audit the data with `dataset_analysis`, watch the Trainer logs (TensorBoard); invest in recording quality rather than dataset quantity
- **Scenario:** Running a local service → **How to use:** Pull the Docker image, pre-download the model and pin its version (`ghcr.io/coqui-ai/tts-cpu` + `server.py --model_name tts_models/en/vctk/vits`); in production keep the model files fixed on local disk
- **Scenario:** Staying on a maintained release → **How to use:** For new work evaluate the maintained `idiap/coqui-ai-TTS` fork (`pip install coqui-tts`) instead of the original repo; the API and model names are largely the same

## Alternatives
- **idiap/coqui-ai-TTS (`coqui-tts`)** — if you want the same API/model set on current Python and PyTorch with bug fixes; this should be your first choice for new work
- **F5-TTS** — if you want a newer, faster zero-shot (transcript-based) cloning architecture; its license is CC-BY-NC, no commercial use
- **Piper** — if fast, light, offline CPU synthesis is enough; no voice cloning, lower naturalness
- **Kokoro-82M** — if you want fast, light synthesis under Apache-2.0; no cloning
- **Fish Speech / Chatterbox** — if you want cloning with more natural expression and emotion control; read their license and hardware requirements separately
- **Cloud services like ElevenLabs** — if you want zero setup, top naturalness and support; in exchange for cost, privacy loss and no offline use

## Verdict summary
- ✅ **Use:** If you can set up a Python 3.9–3.11 environment and want to try a ready model/research right away, do personal or academic XTTS cloning, or keep an existing Coqui pipeline running exactly as is.
- ❌ **Skip:** If you plan to make it the voice engine of a new commercial product, use XTTS-v2 output in paid work, expect long-term maintenance/security updates, or want a plug-and-play install on new Python/macOS — evaluate the maintained fork and permissively licensed alternatives first.
