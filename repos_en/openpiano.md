# OpenPiano — Browser player that performs MIDI files on a 3D piano

**Repo:** https://github.com/qiao/openpiano · **Language:** TypeScript · **License:** MIT

## What does it do?
OpenPiano shows hands playing notes from a MIDI file on a 3D piano. It runs in the browser and includes 332 works. You can load your own MIDI file and export the result as 4K video on your computer.

A note does more than color a key. Its wooden part rises, a felt hammer moves toward a string and a hand prepares for the next chord. Sound uses recorded piano samples at 48 kHz and picture follows that audio clock, aiming to stay together even when a computer renders slowly.

Fingers are planned separately. The program studies the full piece and seeks a path with less movement; it does not read finger numbers from a score. A simple piece may look natural while a large chord uses a choice no pianist would make.

Drop a `.mid`, `.midi` or `.kar` file into the window, or begin with pieces from 25 composers. Video can be MP4 or WebM from 720p to 4K at 24, 30 or 60 fps. Motion blur keeps fast hand moves from looking like separate frozen pictures.

## Use cases
- Follow the order of keys in a piece.
- Make piano videos for a music channel.
- Present your own composition visually.
- Study MIDI and 3D hand motion.
- Show how keys and hammers move in a music lesson.
- Watch an agent play a short chord progression.
- Record one piece from several cameras.

## Pros
- **Ready library:** 332 works let you start without finding files.
- **Video stays local:** 4K export runs in the browser through WebCodecs.
- **Agent connection:** eight MCP tools can manage pieces and scenes.
- **Open code:** the MIT license lets you change it.
- **Sound has detail:** 550 lossless piano recordings and 16 strength layers separate a soft touch from volume alone.
- **Views help study:** see the full keyboard, player's eye and hammers, or hide the hands.
- **Files stay local:** MIDI, sound and video are processed in the browser, useful for an unpublished composition.
- **Shortcuts are ready:** space, arrows and `C` stop, move and change camera without a long menu.

## Cons
- **Fingering is not teacher advice:** movement is computed and may choose wrong or uncomfortable fingers (#7).
- **Some hand poses may look wrong:** a fix for fingertips moving backward has not been merged ([PR #9](https://github.com/qiao/openpiano/pull/9)).
- **Live piano support is incomplete:** showing keys as played is pending (PR #2), and there is no MIDI output (#6).
- **A recent browser and graphics card are needed;** WebGL 2 and 4K recording strain old computers.
- **There is no release:** development needs Node 22.12+ and pnpm 10.
- **MIDI does not include every expression:** a file made only from notes may lack pedal and living tempo. Good samples cannot save a poor performance.
- **The first load may be large:** high-quality sounds and a 3D scene can take time on a phone connection.
- **Long 4K export depends on a tab:** closing it or letting the computer sleep may stop an hour of work.
- **Browsers may differ:** documents name Chrome as tested. Check sound, recording and speed yourself in Safari or Firefox.

## Repo health
- **Data as of 2026-12-30:** Stars: **184** · Forks: **28** · Open issues/PRs: **5** · Last commit: [2026-12-18](https://github.com/qiao/openpiano/commit/e868211014a4e4963b6491fc2f164488f46d2d39) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/qiao/openpiano)
- Assessment (2026-12-30): **active** — last changed on December 18, 2026, with no formal release. The documentation and items were reviewed; no video was exported.

## Best practices
- **Scenario:** Learning → **How to use:** Watch slowly and confirm fingering with sheet music or a teacher.
- **Scenario:** Video → **How to use:** Check sound and image in a 10-second 1080p sample before long 4K export.
- **Scenario:** Publishing → **How to use:** Research rights to the composition and MIDI arrangement separately.
- **Scenario:** Choosing a piece → **How to use:** Test sound and image with the ready Für Elise. Your own missing pedal or wrong channel is then easier to notice.
- **Scenario:** Practice → **How to use:** Hide hands from above, then show them again. Study notes first and computed fingers second.
- **Scenario:** Video → **How to use:** Start with 1080p at 30 fps instead of 4K at 60. Avoid extra size if phones show no difference.
- **Scenario:** Agent → **How to use:** Ask MCP for one chord, listen and stop the session. Check a long ABC score in short sections.
- **Scenario:** Rights → **How to use:** An old composition may be free while a downloaded MIDI arrangement is not. Name its source with the video.
- **Scenario:** Agent connection → **How to use:** MCP gives eight tools. Try status and a short note first, then cameras and export. Keep the browser tab open to hear what the agent plays.
- **Scenario:** Comparing files → **How to use:** Hear the same piece from a real performance and from notation software. Touch differences quickly show MIDI quality even with the same sound.

## Alternatives
- **Synthesia** — If you want interactive lessons with a connected piano.
- **MuseScore** — If you mainly write and edit sheet music.
- **MIDIVisualizer** — If quick falling-note video is enough without hands.
- **Piano From Above** — If real-time falling notes on a computer are enough.
- **Pianoteq** — If you need high-quality sound from your MIDI keyboard rather than pictures.

## Verdict summary
- ✅ **Use:** If you want to watch a MIDI piece with near-real hands or turn it into video.
- ❌ **Skip:** If correct fingering lessons, a live piano or MIDI output are essential.
