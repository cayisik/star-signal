# mazat — a rigged VRM character editor for games

**Repo:** https://github.com/maravillalabs/mazat · **Language:** JavaScript · **License:** MIT

## What does it do?
Mazat is an editor for rigged game characters in Chibi, Anime or PS2 styles. Choose hair, face, clothes and colors in a browser and export VRM. The editable project stays in JSON. Use the desktop package offline or have an agent make variations of a saved character.

## Use cases
- Prepare variations of game NPCs.
- Compare costume colors on one character.
- Move VRM to Three.js, Unity or Godot.
- Change small clothing details with an agent.

## Pros
- **Quick start:** ready bodies, hair and clothes.
- **Edit later:** `.avatar.json` preserves layers.
- **Try a game camera:** see the model from a distance in a ready scene.
- **MIT source and commercial character use** are stated.

## Cons
- **Focused on three styles:** limited for realistic people or custom creatures.
- **Reopened VRM does not restore every layer;** keep `.avatar.json`.
- **Outside hair and clothes have separate licenses;** record sources in commercial work.
- **An engine may need VRM support:** hair and shading vary between engines.
- **The desktop package needs Python and agent tools need Node.js;** shared JSON may embed your model.

## Repo health
- **Data as of 2026-12-30:** Stars: **229** · Forks: **56** · Open issues/PRs: **0** · Last commit: [2026-12-30](https://github.com/maravillalabs/mazat/commit/9b1d42a93d1ac96f98878bb40704cdbf3b2e0862) · Latest release: [studio-9b1d42a93d1a](https://github.com/maravillalabs/mazat/releases/tag/studio-9b1d42a93d1a) (2026-12-30) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/maravillalabs/mazat)
- Assessment (2026-12-30): **active** — opened on December 17, 2026 with frequent desktop packages and no visible open items. The documentation was reviewed; no character was exported.

## Best practices
- **Scenario:** First character → **How to use:** Choose simple clothing and check hair and shoulder motion in the target engine.
- **Scenario:** Variations → **How to use:** Ask an agent to change only fabric color and keep the old project separate.
- **Scenario:** Sharing → **How to use:** Check JSON for private models or licensed textures.

## Alternatives
- **VRoid Studio** — If you will draw anime hair and faces in more detail.
- **humanoit** — If you want realistic bodies, clothing patterns and broader output.
- **Blender** — If you will build original character geometry by hand.

## Verdict summary
- ✅ **Use:** If you want a quick, editable VRM character in one of three ready game styles.
- ❌ **Skip:** If you need realistic portraits, fully original geometry or identical looks in every engine.
