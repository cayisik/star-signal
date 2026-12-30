# earshot — a CPU toolkit that turns a coding agent's plain-words sound request into code-rendered effects, and listens back

**Repo:** https://github.com/Leonxlnx/earshot · **Language:** Python · **License:** MIT (models: CLAP Apache-2.0, AST BSD-3-Clause)

## What does it do?
earshot makes sounds for a coding agent and listens to what it made: the agent's plain-words request ("three footsteps on gravel") is matched against a catalogue of 922 designs in 384 families (interface sounds, everyday foley, ambience beds, game sounds, chip sound, drums, film and motion effects, three short music loops) and rendered as a new take in code. When the catalogue has no such thing, `earshot build` assembles it from recorded parts as a small JSON recipe (99 recipes ship in a cookbook) and tunes it by listening with its own model. The listening extra describes any file (`describe`), measures fit to a description (`match`/`rank`), finds the best moment in a long recording (`find`), separates real recordings from code synthesis (`realness`), and produces a second-by-second film-soundtrack timeline and critique (`timeline`/`critique`). No audio file lives in the repository; every sound is code. It runs as a CLI, a Python package, a 20-tool MCP server and a Claude Code plugin, entirely on CPU.

## Use cases
- Asking for a game, app or film sound effect in words: `earshot make "three footsteps on gravel"` renders the sound in one call
- Building a sound the catalogue lacks: `earshot build` finds a recording for each named part, lays out a recipe and measures the fit
- Verifying agent-produced UI sounds: `match`/`rank` verdicts and z-scores against alternatives
- Finding a specific sound or moment in a long recording; marking a podcast or video edit
- Keeping sound effects as code in version control and rendering them deterministically instead of committing audio binaries
- License/provenance triage: separating real recordings from code synthesis (`realness`)
- Film-sound sync checks: `timeline` cut/cue matches and `critique` "FIX FIRST" items

## Pros
- Making needs no model: the base install (~350 MB: numpy, scipy, soundfile, soxr, numba) downloads nothing while making sounds; the listening extra downloads two open models (~1.1 GB download, ~2.2 GB on disk) at pinned revisions and runs fully offline with `EARSHOT_OFFLINE=1`
- The catalogue is real recordings rebuilt in code: 309 of the 922 designs are learned from 692 public-domain recordings, each file a new take rendered from them; no audio ships in the repo, all 922 sounds play in the browser on the project site, and every sound made is yours to use
- Honest validation numbers with methods: on 125 held-out real recordings a "strong" match verdict is the right kind 98% of the time and the exact variant 61%; real-vs-synthesized ROC-AUC 0.92; 93% of sound effects found in a 60-second film mix; methods in `docs/VALIDATION.md`
- The listening model is honestly bounded too: the README states its own models did not predict how a person rated made sounds, that formula-invented realistic sounds (footsteps, punches, explosions) failed while learned takes judged as good as the recordings — which is why realistic sounds are learned now
- Agent integration is mature: a 20-tool MCP server, a Claude Code plugin (two commands) and two agent skills; a missing extra stops with one sentence naming the `pip install` command, and `doctor` lists what is installed
- MIT code with attributed models (CLAP Apache-2.0, AST BSD-3-Clause); the film side ships a 252-effect code bank, kits, `forge` and `fit` in the same package

## Cons
- **Requests must be in English:** German is partly read through a word table, other languages are not. In our December 30 test, "three footsteps on gravel" gave the right footsteps, while the same request in Turkish produced an unrelated thump and a "write it in English" notice
- One dominant maintainer and a PR queue: Leonxlnx holds the overwhelming share of contributions (174; others ≤6) with 24 open PRs queued (1 open issue) — review capacity is one person; after v1.0.0 (November 20) the latest commit (December 19) is sponsorship docs, so the post-release tempo has slowed
- No tool decides sound quality: the README itself says no listening model predicted human ratings of made sounds and the sounds were judged by the maintainer on non-blind listening pages; the newest interface/film/learned/recipe/build sounds are measured but "not yet judged by anyone"
- Fixed catalogue, weak mood requests: `make` only chooses from 384 families and realistic sounds exist only for things someone recorded into the public domain; mood descriptions are understood less well than requests that name the sound. On 220 held-out requests the first pick is right 69.1% of the time and one of the top three 76.4% (first pick 91.8–96.8% on development sets); it makes no speech, singing or melodies, and instruments only as single notes and short figures
- `build` is not a path to any sound: textures of many similar events and pulsing things (a swarm, a campfire, a purr) build well, applause stays "a sketch: not clearly it yet", and rain/hail on a new surface or a vehicle built from another motor failed; fit is judged by the listening model, not a person's ear, and the second ear objects to some real recordings too
- Listening limits and cost: two models at ~1.1 GB download / ~2.2 GB disk; a 60–90-second film takes ~1.5 minutes on a laptop CPU; tags inside a busy mix, genre and mood are hints; taste, emotion, licences, speech content and anything above 14 kHz cannot be judged
- Install friction: the name `earshot` on PyPI belongs to another project, so install is `pip install "earshot @ git+https://github.com/Leonxlnx/earshot"`; on Linux the default torch index pulls a large CUDA wheel (the CPU index is smaller); no GUI — output is terminal/JSON apart from the static listening site

## Repo health
- **Data as of 2026-12-30:** Stars: **8,167** · Forks: **697** · Open issues: **1** · Open PRs: **24** · Last commit: [2026-12-19](https://github.com/Leonxlnx/earshot/commit/613c86743cc912c1dbbbf7a8c54ac472184b5b05) · Latest release: [v1.0.0](https://github.com/Leonxlnx/earshot/releases/tag/v1.0.0) (2026-11-20) · Last push: 2026-12-19 · Archived: no · [GitHub](https://github.com/Leonxlnx/earshot)
- Assessment (2026-12-30): **active but slower after the release** — v1.0.0 shipped November 20 and the last commit (December 19) is sponsorship docs; stars grew from 7,624 (December 22) to 8,167, with 24 open PRs queued on one maintainer.

## Best practices
- **Scenario:** Making a sound from words → **How to use:** With the base install, run `earshot make "three footsteps on gravel" -o step.ogg`; have the agent translate non-English ideas first; listen to the takes and check the `also:` alternatives — the first call on a fresh install compiles numba loops once, later calls start at once
- **Scenario:** Building what the catalogue lacks → **How to use:** Name the parts in English for `earshot build` (install the `listen` extra so it can measure the fit), keep the JSON recipe in your repo, and iterate on the listening model's "what is still off" report — do not settle for sketch-grade results like its applause build
- **Scenario:** Verifying an agent's sound pick → **How to use:** Run `earshot match file.ogg "deep, solid mechanical key sound" --alts "..."` and read the verdict and z; never treat "strong" alone as sufficient — compare the alternatives too
- **Scenario:** Offline/privacy → **How to use:** Pre-download models with `earshot doctor --fetch`, then run with `EARSHOT_OFFLINE=1`; if the cache corrupts the tool errors instead of silently re-downloading
- **Scenario:** Agent integration → **How to use:** Register the MCP server with `EARSHOT_THREADS=3` and raise the client timeout for the first model load; pass any LLM-critique API key via the environment, never a committed file

## Alternatives
- **music-skill** — if you want instrumental music (MIDI/stems/loops) rather than sound effects
- **Freesound plus your ears** — if you want human selection from a recorded-sound library; trade-off is no agent integration or deterministic code output
- **CLAP/AST directly** — a lower-level route; you build the measurement, verdict and catalogue layers yourself
- **iZotope RX** — if you want professional audio repair with a GUI; trade-off is price, no agent-friendliness and no code output
- **Sonic Pi / SuperCollider** — if you want code-based synthesis; trade-off is no ready catalogue, listening model or agent measurement layer

## Verdict summary
- ✅ **Use:** If an agent-driven game, app or film workflow needs interface and foley sounds from plain words, sounds the catalogue lacks built from recorded parts, CPU-only local running, and measurable sync/fit checks automated.
- ❌ **Skip:** If you expect it to work directly from non-English requests; if you expect the agent to make creative sound-design decisions (taste, brand tone, mood), need speech/singing/melodies or music composition (only three short loops), critical content above 14 kHz, or a GUI sound editor.
