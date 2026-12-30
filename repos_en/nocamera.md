# nocamera — A MacBook light sensor tool that estimates object colors

**Repo:** https://github.com/os6/nocamera · **Language:** Swift · **License:** MIT

## What does it do?
nocamera is a small experiment that tries to measure the color of an object held to a MacBook screen without opening the camera. The screen lights the object in white and the True Tone sensor reads the reflection. A brief black interval measures room light and subtracts it. The color is copied to the clipboard. The idea is creative, but many MacBooks are reported to give no result at all.

The idea turns the screen into a lamp. White light hits an object and an ambient sensor beside the camera measures what returns. A short dark interval reads room light separately, then three measurements become hex color. No camera helps privacy but does not prevent empty results from low light or an unsupported sensor.

The most common report says measuring succeeds only on the maker's computer. PR #10 aims to support other Macs but is not in main. Do not treat one working video as proof for every MacBook.

## Use cases
- Take an approximate color from fabric, paper or a leaf.
- Show how a light sensor works.
- Teach why color calibration is needed.
- Adapt sensor settings to your own MacBook model.
- Show how white paper reads on different Mac screens.
- Find the sensor channel on your own computer with developer tools.
- Explain limits of color measurement without a camera.

## Pros
- **The camera stays off;** the light sensor does the measurement.
- **It leaves no installation:** the run script uses a temporary folder.
- **A signed release:** the ready program is notarized by Apple.
- **Short, MIT-licensed source;** a good example for sensor experiments.
- **Setup can teach you:** read the script before deciding to run it, and it aims not to leave an installed app folder.
- **Bad measurement has a reason:** if two white readings differ too much, it asks you to hold still rather than inventing color.
- **Several results remain in terminal:** when you close it, you can see measurements together instead of only the last clipboard value.
- **Source is easy to change:** sensor indexes and timing sit in short Swift code, allowing careful work on an unsupported Mac.

## Cons
- **It fails on many Macs:** "Nothing came back" is reported on models including M1, M2 Pro and M4 Pro ([#3](https://github.com/os6/nocamera/issues/3), [#9](https://github.com/os6/nocamera/issues/9)).
- **Calibrated on one model:** the developer tested only an M5 Max MacBook Pro.
- **A fix is waiting:** PR #10 aims to support most Macs but is not merged.
- **Not a precise measurement:** shiny, transparent or black objects can mislead it, and it does not suit print approval.
- **It uses an undocumented Apple interface;** a macOS update could break it.
- **A Mac family name is not enough:** display brightness, True Tone and sensor order can differ even with one chip name.
- **Moving objects fail:** cloth or a bent leaf may move between white readings, making the result invalid.
- **Screen flashes can be tiring:** make short measurements instead of leaving it close to eyes in a dark room.
- **The clipboard may lose private text:** automatic color copying can replace a password or note already there.

## Repo health
- **Data as of 2026-12-30:** Stars: **617** · Forks: **35** · Open issues/PRs: **16** · Last commit: [2026-12-15](https://github.com/os6/nocamera/commit/8ba735699183468fe8ce8e969a29dd7aa392cb52) · Latest release: [v1.0](https://github.com/os6/nocamera/releases/tag/v1.0) (2026-12-15) · Last push: 2026-12-15 · Archived: no · [GitHub](https://github.com/os6/nocamera)
- Assessment (2026-12-30): **quiet** — opened on December 15, 2026 and last changed the same day. Most open bugs concern basic measurement not working. The code notes and items were reviewed; no color was measured.

## Best practices
- **Scenario:** Before trying → **How to use:** Look for your Mac model in open items; if you see "Nothing came back", do not assume it is your mistake.
- **Scenario:** A compatible device → **How to use:** Set brightness to at least half, use `w` with plain white paper and press a matte object to the glass.
- **Scenario:** Checking → **How to use:** Measure the same object three times and compare with a known color card.
- **Scenario:** Compatibility → **How to use:** Record model number and macOS version in Terminal. Find the same hardware in open items before blaming a "Nothing came back" result on yourself.
- **Scenario:** White setting → **How to use:** Measure flat paper with `w`, then use normal measurement on the same paper. Do not trust another color if white still looks yellow.
- **Scenario:** Compare → **How to use:** Measure four matte cards three times in one light. Show the largest difference, not only an average.
- **Scenario:** Small item → **How to use:** Choose a flat surface rather than a button or jewelry. Light at an edge mixes room color into measurement.
- **Scenario:** Changing code → **How to use:** Do not copy a sensor index to another model blindly. Print all three channels for dark and white screens and see that they really move.
- **Scenario:** Product decision → **How to use:** Measure fabric in daylight and with a calibrated device too. For ordering paint, treat nocamera only as a rough start.

## Alternatives
- **A phone camera and color card** — If a more common route to an approximate color is enough.
- **Digital Color Meter** — If you want the color of a pixel on screen.
- **A spectrophotometer** — If paint or print needs reliable measurement.
- **ColorMeter Color Picker** — If a rough color from a phone camera is enough.
- **Datacolor** — If paint or print needs a certain measuring device and record.

## Verdict summary
- ✅ **Use:** If the sensor idea interests you and you are ready to adapt the code to your MacBook.
- ❌ **Skip:** If you expect reliable results on first run or will use them for design, paint or print decisions.
