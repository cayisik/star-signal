# caramel-2 — An offline English speech model for Apple Silicon

**Repo:** https://github.com/naklecha/caramel-2 · **Language:** Python · **License:** Apache-2.0

## What does it do?
Caramel-2 is a speech model that turns text into English that hesitates, stutters and can laugh like a person. It runs offline on Apple silicon Macs, with one female and one male voice and six tones. It works from the command line, Python or a local web page and produces 48 kHz WAV files. By default it makes four takes and keeps the cleanest.

## Use cases
- Draft English lines for a game or short film.
- Try a two-person podcast or phone call.
- Add offline English speech to an app.
- Compare the same sentence in different tones.

## Pros
- **Local and free:** after a 2.4 GB download it needs no account or internet.
- **Natural flaws can be written:** "um", repeats and short, medium or long pauses are guided by text.
- **Streaming:** the developer reports the first sound after about 0.2 seconds on an M3 Pro.
- **Commercial use is allowed:** it is Apache 2.0; if you share the model, keep LICENSE, NOTICE and credit to Cloudy.

## Cons
- **It does not speak Turkish;** there are only two English voices and no support yet for adding your own.
- **Untested off the Mac:** you may need to adapt the code for NVIDIA or Linux.
- **Errors grow with long text and digits:** the README advises short sentences and numbers in words.
- **Laughter is not guaranteed:** there is no command for it and the model decides from the line.
- **Fixes are waiting:** main has not changed since opening day; web interface and empty audio fixes are in PRs.

## Repo health
- **Data as of 2026-12-30:** Stars: **903** · Forks: **80** · Open issues/PRs: **21** · Last commit: [2026-12-16](https://github.com/naklecha/caramel-2/commit/f44268ee688ffb1d857c65905e0e35a5e5dd30f8) · Latest release: none · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/naklecha/caramel-2)
- Assessment (2026-12-30): **quiet** — released on December 16, 2026 and last changed the same day. The "state-of-the-art" claim is the team's own view. The documentation was reviewed; no audio was generated.

## Best practices
- **Scenario:** Dialogue → **How to use:** Make each line a separate file of one to three sentences, use both voices, then join them.
- **Scenario:** App → **How to use:** Load the model once with `CaramelEngine` in Python instead of restarting for every sentence.
- **Scenario:** Quality → **How to use:** Generate the same text with three `--seed` values and check numbers and names by ear.

## Alternatives
- **VoxCPM2** — If you need Turkish or multilingual speech.
- **Piper** — If light, fast speech on a weak device is enough.
- **ElevenLabs** — If you want a large voice library and cloud service.

## Verdict summary
- ✅ **Use:** If you want short, natural English dialogue on an Apple silicon Mac.
- ❌ **Skip:** If you need Turkish, long audiobooks, voice cloning or tested Windows support.
