# mazat — a rigged VRM character editor for games

**Repo:** https://github.com/maravillalabs/mazat · **Language:** JavaScript · **License:** MIT

## What does it do?
Mazat is an editor for rigged game characters in Chibi, Anime or PS2 styles. Choose hair, face, clothes and colors in a browser and export VRM. The editable project stays in JSON. Use the desktop package offline or have an agent make variations of a saved character.

Style comes before face or hair. Chibi gives a large head and small body, Anime has more detailed face and hair, and PS2 keeps a simple old-game look. Then add body, clothes and accessories. Anime can put another item on each wrist.

Two files matter. `.avatar.json` is the editable project, while `.vrm` enters a game. If you keep only VRM, clothing layers and dye are harder to change. The project may contain a private model, so it is not always a harmless settings file.

## Use cases
- Prepare variations of game NPCs.
- Compare costume colors on one character.
- Move VRM to Three.js, Unity or Godot.
- Change small clothing details with an agent.
- Make a prototype village using the same rig.
- Show costume colors beside one another for a team.
- Test whether a character is clear on a small phone.

## Pros
- **Quick start:** ready bodies, hair and clothes.
- **Edit later:** `.avatar.json` preserves layers.
- **Try a game camera:** see the model from a distance in a ready scene.
- **MIT source and commercial character use** are stated.
- **The library is broad:** version 1.4 has 60 restyled hairstyles, 12 eyewear pieces and 36 accessories, not only color changes.
- **Small edits can stay small:** ask an agent to change only hoodie fabric while keeping trim and shoes.
- **A game preview exists:** place an exported character in Canopy Walk and watch it from a distance.
- **Fixes are recorded:** 1.4.1 repairs skirt bunching and clearly asks you to export old projects again.

## Cons
- **Focused on three styles:** limited for realistic people or custom creatures.
- **Reopened VRM does not restore every layer;** keep `.avatar.json`.
- **Outside hair and clothes have separate licenses;** record sources in commercial work.
- **An engine may need VRM support:** hair and shading vary between engines.
- **The desktop package needs Python and agent tools need Node.js;** shared JSON may embed your model.
- **The repo is large:** about 13,800 files are heavy for someone needing a few parts; a desktop package may fit better.
- **Pull requests are closed:** people may fork, but cannot send repairs directly to main, leaving care to a small team.
- **A shared library brings similar characters:** the same face may appear in another game. Main characters need separate form and texture work.
- **Game speed is not automatic:** detailed hair, clear glasses and shadows may become heavy with many characters.

## Repo health
- **Data as of 2026-12-30:** Stars: **229** · Forks: **56** · Open issues/PRs: **0** · Last commit: [2026-12-30](https://github.com/maravillalabs/mazat/commit/9b1d42a93d1ac96f98878bb40704cdbf3b2e0862) · Latest release: [studio-9b1d42a93d1a](https://github.com/maravillalabs/mazat/releases/tag/studio-9b1d42a93d1a) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/maravillalabs/mazat)
- Assessment (2026-12-30): **active** — opened on December 17, 2026 with frequent desktop packages and no visible open items. The documentation was reviewed; no character was exported.

## Best practices
- **Scenario:** First character → **How to use:** Choose simple clothing and check hair and shoulder motion in the target engine.
- **Scenario:** Variations → **How to use:** Ask an agent to change only fabric color and keep the old project separate.
- **Scenario:** Sharing → **How to use:** Check JSON for private models or licensed textures.
- **Scenario:** Choosing style → **How to use:** View all three from the game camera. Hair beautiful in a portrait may become a blur at twenty meters.
- **Scenario:** Engine test → **How to use:** Run, sit and turn the head in Unity or Godot. Record when skirt, shoulder and hair enter the body.
- **Scenario:** File order → **How to use:** Save JSON and VRM with one name and version. Find a game file's project before editing it.
- **Scenario:** Many versions → **How to use:** Choose five clothes, three palettes and two hairstyles. Do not ship random pairs that intersect badly.
- **Scenario:** Agent limit → **How to use:** Give one change and a new filename. Compare untouched color and part count with the first project.
- **Scenario:** License list → **How to use:** Record source and permission for outside hair, logo and texture. Using Mazat does not turn them into MIT files.

## Alternatives
- **VRoid Studio** — If you will draw anime hair and faces in more detail.
- **humanoit** — If you want realistic bodies, clothing patterns and broader output.
- **Blender** — If you will build original character geometry by hand.
- **CharMorph** — If you want open source human shapes and editing inside Blender.
- **MakeHuman** — If a more realistic base body in a free tool matters.

## Verdict summary
- ✅ **Use:** If you want a quick, editable VRM character in one of three ready game styles.
- ❌ **Skip:** If you need realistic portraits, fully original geometry or identical looks in every engine.
