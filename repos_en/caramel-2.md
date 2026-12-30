# caramel-2 — An offline English speech model for Apple Silicon

**Repo:** https://github.com/naklecha/caramel-2 · **Language:** Python · **License:** Apache-2.0

## What does it do?
Caramel-2 is a speech model that turns text into English that hesitates, stutters and can laugh like a person. It runs offline on Apple silicon Macs, with one female and one male voice and six tones. It works from the command line, Python or a local web page and produces 48 kHz WAV files. By default it makes four takes and keeps the cleanest.

A sentence is not the whole job; writing strongly changes results. "Um", pauses and unfinished thoughts affect rhythm. Laughter is not a button but may appear when the line suggests it, so listen several times for serious work.

Four takes are made by default and the cleanest is chosen. This aims for quality but takes longer than one. `--best-of 1` is quicker, while `--seed` helps recreate a sound. Two English voices do not mean another language will be read correctly.

## Use cases
- Draft English lines for a game or short film.
- Try a two-person podcast or phone call.
- Add offline English speech to an app.
- Compare the same sentence in different tones.
- Compare calm and tense versions of a game line.
- Check dialogue length and pace before recording people.
- Open a local page for a small team listening session.

## Pros
- **Local and free:** after a 2.4 GB download it needs no account or internet.
- **Natural flaws can be written:** "um", repeats and short, medium or long pauses are guided by text.
- **Streaming:** the developer reports the first sound after about 0.2 seconds on an M3 Pro.
- **Commercial use is allowed:** it is Apache 2.0; if you share the model, keep LICENSE, NOTICE and credit to Cloudy.
- **Listen while sound arrives:** Python streaming can begin before the full file, helping catch early interruptions in a long line.
- **Try six tones:** normal, thinking, happy, excited, serious and shout can use one text.
- **Setup follows a sequence:** an agent checks the computer, asks for a topic, prepares short parts and joins them later.
- **The license fits products:** you may use it commercially while keeping notices when sharing the model.
- **The model file can be inspected:** the flow is not hidden in a large app. `caramel.py` gives a Python developer a direct start for reading model and sound steps.

## Cons
- **It does not speak Turkish;** there are only two English voices and no support yet for adding your own.
- **Untested off the Mac:** you may need to adapt the code for NVIDIA or Linux.
- **Errors grow with long text and digits:** the README advises short sentences and numbers in words.
- **Laughter is not guaranteed:** there is no command for it and the model decides from the line.
- **Fixes are waiting:** main has not changed since opening day; web interface and empty audio fixes are in PRs.
- **A voice may not stay one person:** seeds, tones and sentence length may change character. Save voice notes for a long story.
- **The web page is not a public service:** a simple local page should not go online without identity and file security.
- **English quality is not proof for other languages:** its spelling and stress are not stated as support for Turkish or other speech.

## Repo health
- **Data as of 2026-12-30:** Stars: **903** · Forks: **80** · Open issues/PRs: **21** · Last commit: [2026-12-16](https://github.com/naklecha/caramel-2/commit/f44268ee688ffb1d857c65905e0e35a5e5dd30f8) · Latest release: none · Last push: 2026-12-16 · Archived: no · [GitHub](https://github.com/naklecha/caramel-2)
- Assessment (2026-12-30): **quiet** — released on December 16, 2026 and last changed the same day. The "state-of-the-art" claim is the team's own view. The documentation was reviewed; no audio was generated.

## Best practices
- **Scenario:** Dialogue → **How to use:** Make each line a separate file of one to three sentences, use both voices, then join them.
- **Scenario:** App → **How to use:** Load the model once with `CaramelEngine` in Python instead of restarting for every sentence.
- **Scenario:** Quality → **How to use:** Generate the same text with three `--seed` values and check numbers and names by ear.
- **Scenario:** Preparing text → **How to use:** Write long numbers and abbreviations as words. Keep one feeling per sentence and change only a pause while using one seed.
- **Scenario:** Character voice → **How to use:** Record voice choice, tone and sample sentence for each character, then use the same notes in new scenes.
- **Scenario:** Cleaning audio → **How to use:** Listen to 48 kHz WAV on headphones before cutting. Mark breath, broken words and missing final syllables rather than trusting only a wave picture.
- **Scenario:** Joining dialogue → **How to use:** Do not add equal silence everywhere. Leave a short gap after a question and a longer one before a thoughtful answer.
- **Scenario:** Publishing → **How to use:** Do not call it an artist recording. State clearly that a synthetic voice is used, especially with real people or news.
- **Scenario:** Silence → **How to use:** Do not add pause marks randomly after sentences. Read aloud yourself, mark where you breathe and compare that timing with generated sound.
- **Scenario:** Audio archive → **How to use:** Keep text, voice, tone, seed and model version beside each WAV. Recreating a character is then easier than from its filename.

## Alternatives
- **VoxCPM2** — If you need Turkish or multilingual speech.
- **Piper** — If light, fast speech on a weak device is enough.
- **ElevenLabs** — If you want a large voice library and cloud service.
- **Kokoro** — If you want to try faster speech with a smaller open English model.
- **OpenVoice** — If you will research other languages and voice copying after checking its license.

## Verdict summary
- ✅ **Use:** If you want short, natural English dialogue on an Apple silicon Mac.
- ❌ **Skip:** If you need Turkish, long audiobooks, voice cloning or tested Windows support.
