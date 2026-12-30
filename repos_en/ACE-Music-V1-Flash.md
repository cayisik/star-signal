# ACE-Music-V1-Flash — Local music generation from descriptions and lyrics

**Repo:** https://github.com/ACE-Music/ACE-Music-V1-Flash · **Language:** JavaScript · **License:** Apache-2.0 (code); model weights under a separate community license

## What does it do?
ACE Music V1 Flash is a music model that runs on your own computer and creates vocal or instrumental songs from a short description and optional lyrics. It produces 48 kHz stereo tracks up to 10 minutes long, and you can start listening while the song is still being written. It comes as a desktop app, web page, command line, HTTP API and agent skill. You can have a section rewritten, edit the melody as a score, split the audio into stems or prepare a video.

The model stands out for its "looped" design: the middle 8 layers of the 24-layer Qwen3.5 2B run twice per step. A small model thus behaves as if it were deeper without extra memory. The first run starts a background service, and the page at `http://127.0.0.1:23765` plays a song while it is still being made. The same program includes music videos, cover art and a multitrack editor.

## Use cases
- Turn a song idea into a demo with vocals.
- Draft original music for a podcast, game or video.
- Regenerate only a few seconds of a song (`acemusic replace`).
- Try the same song in another genre or tempo (`acemusic remix`).
- Separate vocals, drums and bass and edit them in your own music software.
- Let an agent or your own app generate music through the local API.
- Generate an endless playlist and change genre or mood while listening (Spin).
- Make a vertical or horizontal music video with one of 41 themes.

## Pros
- **Local and fast:** the project reports a 3 min 40 s song finishing in 55 seconds, with first audio after 4.4 seconds on an RTX 5090 and 10.7 on an M5 Max.
- **Broad hardware support:** there are Apple silicon, NVIDIA, AMD, Vulkan and CPU paths, plus a separate low-memory mode for 8 GB graphics cards.
- **An editable process:** you can replace sections and adjust melody and chords in ABC notation without starting over.
- **Multilingual:** vocals are reported in 30 languages.
- **Strong in its own tests:** at 83.28 on WildSongBench it leads the open models compared; only Mureka 9 (83.94) is higher. This is the developer's own measurement.
- **No claim on generated songs:** the license leaves the use of and responsibility for outputs to you.
- **See the plan first:** edit tempo, key, meter and length before making audio, then save them as JSON.
- **There are 200 ready examples:** use `acemusic examples` to learn prompt writing by listening.

## Cons
- **The weights are not fully free:** an organization with annual revenue above USD 500,000 needs a separate written license. Offering a service whose main purpose is music generation needs permission whatever the revenue.
- **Required link:** a product that makes the model available to others must show "ACE Music" linked to acemusic.ai on its music screen. You do not have to add it to individual audio files.
- **No training on outputs:** the license forbids using the songs to train another AI model.
- **Needs space and memory:** the model files take about 13 GB; an 8 GB card works only in staged mode, and out-of-memory reports are open.
- **Rough edges on Windows:** a warm-up failure ([#336](https://github.com/ACE-Music/ACE-Music-V1-Flash/issues/336)) and a crash in the lyric-writing model ([#350](https://github.com/ACE-Music/ACE-Music-V1-Flash/issues/350)) have been reported.
- **Results are not stable:** there are open items about buzzing in quiet parts, sections ending early and inconsistent generation.
- **No copyright guarantee:** you have to check the rights for voice imitation, covers and lyrics.
- **Mac may block first launch:** if the app cannot be verified you must allow it in security settings; download only the official release.
- **Comparisons use scores rather than listeners:** SongBench and Q3O are automatic, so listen to pronunciation in your own language.

## Repo health
- **Data as of 2026-12-30:** Stars: **8,379** · Forks: **483** · Open issues/PRs: **69** · Last commit: [2026-12-30](https://github.com/ACE-Music/ACE-Music-V1-Flash/commit/340bf2c0946e80950cea51f3fda30b63469ddf6a) · Latest release: [v0.4.3](https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/tag/v0.4.3) (2026-12-28) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/ACE-Music/ACE-Music-V1-Flash)
- Assessment (2026-12-30): **very active, early release** — opened on December 11, 2026, still 0.x, with fixes arriving quickly. The high number of open items reflects both interest and installation problems. The documentation and license were read; the model was not run, and the speed and quality figures are the project's own.

## Best practices
- **Scenario:** First try → **How to use:** Listen to the online version before installing. Locally, start with a built-in example (`acemusic run --example 009 -o duet.flac`), then move to your own description.
- **Scenario:** Weak graphics card → **How to use:** Use staged mode on an 8 GB card, generate a short chorus first and measure your own machine with `acemusic profile`.
- **Scenario:** Fixing a section → **How to use:** Do not regenerate the whole song; use `acemusic replace SONG --from 28 --to 33` to redo only the problem part.
- **Scenario:** Commercial product → **How to use:** Before launch, check the revenue threshold, service type and link requirement in the license text, and get legal advice for a company.
- **Scenario:** A song you will publish → **How to use:** Keep the description, seed and version as JSON, document the rights for lyrics and reference audio, and listen to the whole result on headphones.
- **Scenario:** Your hardware → **How to use:** Check the table before buying: speed is 8 times playback on an RTX 5090 but only 1.2 times on a 16 GB Radeon.
- **Scenario:** Vocals in your language → **How to use:** Generate the same lyrics with three seeds, listen to difficult sounds, then repair the best version by editing a section.

## Alternatives
- **music-skill** — If you do not need vocals and want instrumental music whose every note you can edit as MIDI.
- **Suno** — If you want to generate songs in the cloud without installing anything.
- **MusicGen** — If a small, well-known open model is enough for research.
- **YuE2** — If you want to compare the open model that ranks second in the same quality test.

## Verdict summary
- ✅ **Use:** If you have a suitable graphics card or an Apple silicon Mac and want to generate vocal drafts locally and fix them section by section.
- ❌ **Skip:** If you will build a music generation service, use it without a license in a company above USD 500,000 in revenue, or expect a flawless recording on the first try.
