# OpenPiano — Browser player that performs MIDI files on a 3D piano

**Repo:** https://github.com/qiao/openpiano · **Language:** TypeScript · **License:** MIT

## What does it do?
OpenPiano shows hands playing notes from a MIDI file on a 3D piano. It runs in the browser and includes 332 works. You can load your own MIDI file and export the result as 4K video on your computer.

## Use cases
- Follow the order of keys in a piece.
- Make piano videos for a music channel.
- Present your own composition visually.
- Study MIDI and 3D hand motion.

## Pros
- **Ready library:** 332 works let you start without finding files.
- **Video stays local:** 4K export runs in the browser through WebCodecs.
- **Agent connection:** eight MCP tools can manage pieces and scenes.
- **Open code:** the MIT license lets you change it.

## Cons
- **Fingering is not teacher advice:** movement is computed and may choose wrong or uncomfortable fingers (#7).
- **Some hand poses may look wrong:** a fix for fingertips moving backward has not been merged ([PR #9](https://github.com/qiao/openpiano/pull/9)).
- **Live piano support is incomplete:** showing keys as played is pending (PR #2), and there is no MIDI output (#6).
- **A recent browser and graphics card are needed;** WebGL 2 and 4K recording strain old computers.
- **There is no release:** development needs Node 22.12+ and pnpm 10.

## Repo health
- **Data as of 2026-12-30:** Stars: **184** · Forks: **28** · Open issues/PRs: **5** · Last commit: [2026-12-18](https://github.com/qiao/openpiano/commit/e868211014a4e4963b6491fc2f164488f46d2d39) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/qiao/openpiano)
- Assessment (2026-12-30): **active** — last changed on December 18, 2026, with no formal release. The documentation and items were reviewed; no video was exported.

## Best practices
- **Scenario:** Learning → **How to use:** Watch slowly and confirm fingering with sheet music or a teacher.
- **Scenario:** Video → **How to use:** Check sound and image in a 10-second 1080p sample before long 4K export.
- **Scenario:** Publishing → **How to use:** Research rights to the composition and MIDI arrangement separately.

## Alternatives
- **Synthesia** — If you want interactive lessons with a connected piano.
- **MuseScore** — If you mainly write and edit sheet music.
- **MIDIVisualizer** — If quick falling-note video is enough without hands.

## Verdict summary
- ✅ **Use:** If you want to watch a MIDI piece with near-real hands or turn it into video.
- ❌ **Skip:** If correct fingering lessons, a live piano or MIDI output are essential.
