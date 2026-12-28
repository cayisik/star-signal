# cli-kit — a Python/Node/Rust/shell visual kit for terminal agent states, progress bars and playful loaders (spinner — the small spinning loading indicator)

**Repo:** https://github.com/benjilx/cli-kit · **Language:** Python · **License:** MIT

## What does it do?
cli-kit offers ready-made visual pieces for your terminal UI: 44 loading states, 12 tqdm bars (the Python progress-bar library), 34 agent spinners (states such as thinking, calling tools and asking permission), text effects, charts and small toys. The same bars work in Python, Node, Rust and shell (command-line) scripts; animation frames are also portable to other languages through `spinners.json`. The point is not another statusline, but that a long-running command no longer looks like a blank wait.

## Use cases
- Agent CLIs (command-line interfaces): ready spinner sets for thinking, searching, calling tools, asking permission and finishing states
- Download/copy scripts: wrap a loop with `track(items, 'hearts')`, or print only the text your own code draws with `bar()`
- Shell scripts: run a command inside a spinner with `cli-kit run installing -- brew install ffmpeg`, keeping its output and exit status
- Plop and installer flows: a loader on slow generator steps, automatically off in CI (continuous integration)
- Play and experiments: `cli-kit cat`, `monitor` (ping drawn as a heart monitor), `push` (git push as a rocket launch), `charts`, `border` (progress around the window edge)
- Porting to another language: every spinner's frames and millisecond timings live in `spinners.json`

## Pros
- Same characters in three languages: Python (with or without tqdm via `track`), Node and Rust draw identical bars; the Rust version has no dependencies, and tqdm styles can also be taken as plain strings
- Broad ready library: 44 bars, 34 agent spinners, 12 print effects, 6 charts, permission/question cards, a usage meter, subagent tree and receipt — agent-focused pieces in one place
- Log/CI friendly: animation turns off in log files and CI runs so logs stay clean; `cli-kit run` passes the exit code through unchanged and shows output at the end
- Flexible use: both ready loop wrappers (`track`, `spin`) and text-only producers (`bar`, `effect`) exist; indicatif (the Rust progress library) users can borrow the frames directly
- Light install: copying the Python file is enough; pip/npm installs come from the repo URL (see Cons)
- MIT license, 0 open issues, dense commit tempo on the latest day

## Cons
- Very new and single-handed: created December 22, 2026, with 1 contributor and 204 stars as of December 27; no release exists, and the tempo rests entirely on one person
- Not a registered package: no PyPI/npm listing; installation is from the repo address (`pip install git+https://github.com/benjilx/cli-kit` or `npm install benjilx/cli-kit`), so version pinning is manual
- Language parity is incomplete: many pieces (border, cat, monitor, push, reveal) are not in the Rust version; the README says so piece by piece — the three languages are not identical
- Environment limits: Python 3.8+ and Rust 1.70+ are required; two-colour/braille drawings look different in some terminals, and `border` mode takes the whole window and hides the command log
- Maturity risk for a new visual library: a wide surface (hundreds of single-file JS pieces) exists, but there is no long-term track record, compatibility testing or independent usage yet
- Toy pieces can make noise in a production CLI: the cat, Christmas tree and similar toys are not defaults, but including them by accident hurts a professional look

## Repo health
- **Data as of 2026-12-27:** Stars: **204** · Forks: **9** · Open issues: **0** · Last commit: [2026-12-27](https://github.com/benjilx/cli-kit/commit/4ff880639487ce61b8faf4e4def8e99a65bdea6e) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/benjilx/cli-kit)
- Assessment (2026-12-27): **active** — created December 22 with pushes and commits on December 27 itself; but with 1 contributor and no release, the tempo rests on a single person and maturity is unproven.

## Best practices
- **Scenario:** Adding a status indicator to an agent CLI → **How to use:** Pick a ready spinner by state (`spin('searching', ...)`); finish with a clear `stop('Found it')` message and `fail()` on error
- **Scenario:** Progress for a long loop → **How to use:** With tqdm, `from cli_kit import tqdm` plus `style='hearts'`; without it, `track(items, 'popcorn')` — keep the width at least 20, defaults to 26 characters
- **Scenario:** Running a command in a shell script → **How to use:** Use the `cli-kit run installing -- <command>` pattern; expect output at the end and the exit code preserved, and animation off in CI is normal
- **Scenario:** Using it without forcing your own terminal font → **How to use:** When you only need text, print `bar(style, ratio)` yourself (same line with `\r`); take the frames from `spinners.json` to reproduce the look in another language
- **Scenario:** First try → **How to use:** Clone the repo and watch everything with `python3 cli_kit.py` (or `node bars.js`); carry the style you like into your project as a single copied file, adding toys later if at all

## Alternatives
- **tqdm** — if the standard, mature progress bar installed everywhere is enough in Python; agent spinners, cards and Node/Rust parity are in cli-kit
- **indicatif / spinoff (Rust), ora (Node)** — if you want a mature spinner library deepened in a single language; identical frames across three languages and agent state sets are in cli-kit
- **Rich (Python)** — if you want the whole terminal surface: tables, panels and rich formatting; cli-kit is lighter as a single-purpose visual collection
- **halo / cli-spinners (Node ecosystem)** — if you only need a list of spinner frames; progress bars, charts and agent cards are in cli-kit

## Verdict summary
- ✅ **Use:** If you want to add ready, three-language-consistent spinners and bars showing thinking/permission/finish states to an agent CLI or your scripts, and animation switching itself off in logs and CI is enough for you.
- ❌ **Skip:** If you must pin installs to a versioned package registered on PyPI/npm; if you would make this single-maintainer, five-day-old repo the only visual layer of a critical production CLI; or if Rust parity is a must (many pieces are missing there).
