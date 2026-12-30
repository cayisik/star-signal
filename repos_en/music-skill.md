# music-skill — an agent skill that writes every note itself and performs editable instrumental music on sampled instruments and synthesizers

**Repo:** https://github.com/owoevan-dev/music-skill · **Language:** Python · **License:** MIT (three plugin hosts GPL-3.0; examples CC0)

## What does it do?
An Agent Skill (a plugin in Claude Code/Codex, `npx skills` elsewhere): you describe the music you want in plain words, the agent writes every note into a project-file score, the system checks the score against the plan and each instrument's key range, then performs, mixes and masters it on sampled instruments and synthesizers, measures each section and reports what changed between versions. No audio-generation model is involved — "don't generate it, compose it." Output is MP3/WAV/FLAC, MIDI, a stem per part and the whole project file; if you dislike a note you change it and render again (usually only that part is re-synthesized). Instrumental music only, no singing or lyrics.

## Use cases
- Game music: an RPG town theme, a looping cue for a sad scene (loop points written into WAV/Ogg in the forms Godot and RPG Maker look for), layered loops that build as play heats up
- Title-screen and video beds: a 90-second instrumental for a puzzle game, an anime-opening-style track in TV size
- Genre pieces from writing guides: piano, orchestral, rock, jazz, electronic, lo-fi, game and anime music, up to 30 minutes and 64 parts with meter and tempo changes
- Remixes and revisions: "the chorus melody in bar 33 is too busy, simplify it and render again", "what changed since the last version" — compared per file from the changed note onward
- Handoff to your own DAW: MIDI and stems for final touches, plus piano-roll video of a finished piece
- Extensions: your own VST3 synths and effects, SFZ libraries, your own recordings, or code-running plugins

## Pros
- Editability built deep: the notes live in the project file, `review` questions deviations from the plan, harsh intervals and parallel fifths/octaves, `compare` finds a one-note change in every output file and nowhere else, and the render cache avoids re-synthesizing unchanged parts
- Quality gates by rule and by measure: humanized performance (timing/loudness drift, legato leads, guitar bends, pedalled piano), mastering to a loudness target you set, and per-section loudness/spectrum/stereo analysis; the loudness meter reads −3.01 LUFS for the BS.1770 reference tone
- Cleanly licensed sound banks: the 32 banks' recordings are CC0, public domain or free for any use (VSCO 2, VCSL, Salamander, University of Iowa…), so music made with the standard setup needs no credit; the example compositions and recordings are CC0
- Privacy and integrity by design: no telemetry, account or uploads, rendering runs offline; every downloaded tool and bank is checked against a pinned hash, download hosts are locked to publisher/GitHub/PyPI origins, and redirects elsewhere are refused (a plugin's own bank fetch is the named exception)
- Provable examples: six pieces made in one run from one detailed request with several revision rounds, nobody commenting while written and nobody editing the notes (Claude Opus 5.6); a separate release holds one piece by each of six models on the same requests, so you can hear the model difference yourself
- Tests reach real renders: `selfcheck.py` runs 367 checks (282 without a renderer configuration), including that a one-note revision re-synthesizes one part and `compare` finds exactly that change; CI runs on Ubuntu, macOS and Windows

## Cons
- The agent cannot hear: the skill tells it never to claim that it listened; `review` checks the score against the plan and instruments, and measures the mix, but whether the piece sounds good is yours to judge — and model choice drives the result (the maintainer recommends Claude Opus or Sonnet, on one listener's judgment)
- Pre-1.0 and single-handed: all 67 contributions are the one maintainer's; the road to 1.0 kept lengthening as each version brought new ideas (planned after 0.6–0.8, now at 0.20 with plugins carrying new ideas separately), and the accepted PR range is narrow for now
- Heavy setup: all sound banks are ~4 GB to download and ~10 GB installed (~14 GB free with sources kept), the lite tier's lossy copies are ~1.7/1.2 GB, and the whole setup folder runs 1–15 GB; an offline or reset-between-conversations sandbox cannot keep the setup (claude.ai chat/Cowork untested)
- Time cost depends on model and rounds: "quickly" takes 5–10 minutes, the default with one or two revision rounds 10–30, and a ten-round polish took 83 minutes at max effort (the same quick request took 2.3× longer at max) — timings were measured on a busy PC
- Free-bank limits reach the music: the YR bass has one velocity layer, strings attack slowly, marimba/xylophone/piccolo are sparsely sampled, and a sampled guitar's bend repitches the whole sample; there is no steel-string acoustic guitar, choir, or East Asian instrument beyond the erhu and đàn tranh yet — such parts fall back to sparse MS Basic General MIDI sounds
- Determinism and platform rough edges: Surge XT oscillators start at a random phase, so a Surge part differs slightly each render (the cache keeps one take); VST3 is tested on Windows so far, sfizz installs from the trusted list on Windows only, and on macOS a game loop's Ogg copy needs `brew install ffmpeg-full`
- Licensing responsibility is yours: recordings, instruments or plugins you add keep their own terms (check before publishing), and copyright in agent-written music depends on your country's law (the README says so plainly); a code-running plugin, once enabled with `--code`, runs with your rights and no sandbox

## Repo health
- **Data as of 2026-12-30:** Stars: **533** · Forks: **57** · Open issues: **0** · Open PRs: **0** · Last commit: [2026-12-29](https://github.com/owoevan-dev/music-skill/commit/b124abc5f0b0f642a67b3a3ea390bb568f931c50) · Latest release: [v0.20.0](https://github.com/owoevan-dev/music-skill/releases/tag/v0.20.0) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/owoevan-dev/music-skill)
- Assessment (2026-12-30): **active** — v0.20.0 and a README update both landed on December 29; one contributor, created November 2, 2026 (~8 weeks) and still in the 0.x band.

## Best practices
- **Scenario:** Producing a game loop → **How to use:** Ask for "a one-minute looping town theme for my RPG: recorder, harp and light strings"; loop points are written into the WAV/Ogg in Godot/RPG Maker forms — on macOS make sure `ffmpeg-full` is installed for the Ogg copy
- **Scenario:** Setting speed vs. polish → **How to use:** Say "quickly, a rough version first" for a 5–10-minute unrevised draft, or name a number of rounds for serious work; set your default once ("from now on, quick unless I say otherwise") — each agent needs telling once, since the line lands in its own session file
- **Scenario:** Choosing a model → **How to use:** Start with Claude Opus or Sonnet; if a piece falls flat, rerun the same request with another model and judge by ear against the six-model pieces in the `examples-5` release — the agent cannot hear, so your ears are the last gate
- **Scenario:** Saving disk on a big setup → **How to use:** Install only the banks you need (`--only orchestra,band,vcsl,rusty`) or the lossy `--tier lite` copies, and trim Surge with `--no-surge-catalog` (fifty patches) or `--no-surge`; a missing-bank error names the exact command that adds it
- **Scenario:** Revising a piece → **How to use:** Ask in note terms ("simplify bar 33 and render again"); `compare` lists what changed and only the changed part re-synthesizes — then take the MIDI and stems into your DAW for final touches

## Alternatives
- **Suno / Udio-style audio generation models** — if you want singing, lyrics and a fast draft; trade-off is no editable MIDI/score and murkier licensing
- **sfx-skill** — the same author's sound-effects skill, if you want effects with Godot/Unity/Unreal/Roblox/web export rather than music; analyzed as a sibling project
- **piano-paraphrase** — if you want solo-piano arrangements as scores with fingering; experimental and piano-only
- **earshot** — if you want sound effects made and listened to rather than music composed; refreshed in this same round
- **Composing by hand in a DAW** — if you want full manual control and human performance; trade-off is no agent speed, every note is yours

## Verdict summary
- ✅ **Use:** If you want instrumental music for a game or video that stays editable as MIDI/stems, loops at the points your engine expects, and is made with cleanly licensed CC0 banks needing no credit — and you are ready to judge the result by ear yourself.
- ❌ **Skip:** If you expect vocals or lyrics (instrumental only), would take the agent's "I listened" at face value, have no room for a 10 GB+ setup or 10–80-minute production rounds, or need steel-string guitar, choir or East Asian instruments beyond the erhu and đàn tranh.
