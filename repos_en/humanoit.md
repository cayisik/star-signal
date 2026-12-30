# humanoit — 3D character creation, hair grooming and garment design in a browser

**Repo:** https://github.com/azakhary/humanoit · **Language:** JavaScript · **License:** MIT

## What does it do?
Humanoit is an open-source editor for shaping a 3D character's face, hair, clothing and basic animation in one browser tab. You sculpt the face with markers, comb and cut hair locks one by one, and sew garments from 2D patterns. When you change a body measurement, you see how the clothing fits again in the same project. There is an anime template alongside the realistic character. Heavy work such as cloth simulation and 3D hair generation runs through Companion, a helper app installed on your computer.

There are four main work areas: Sculpt, where markers pull the face; Groom, where you pick and tint hair strands; Pattern, where you edit clothing panels; and Measure, where you check lengths down to the fingertips. The ready character Petite opens for a first project. Pin height, change other measurements and press `F` to frame the body. An AI agent can also connect through MCP, using a one-time code from the editor.

## Use cases
- Prepare face and hair variations of one character for a game or short film.
- Try a jacket or skirt on different body measurements.
- Find early where hair intersects a collar or the face.
- Export the character as GLB for a game engine or Blender.
- Produce a character sheet with front, three-quarter, side and back views.
- Learn the ideas behind MetaHuman, Ornatrix and Marvelous Designer in one place.
- Have an agent make small edits through MCP.
- Try ready body and finger poses on a character.

## Pros
- **Three jobs in one project:** you work on body, hair and clothing without moving files around.
- **Control by measurement:** pin the height, change the other measurements, and export targets and results as CSV.
- **Rich output:** editable `.humanoit`, posed or rigged GLB, OBJ, PNG and character sheet.
- **Starts in the browser:** the local preview needs no Companion for simple face, hair and pattern edits.
- **Turkish documentation:** a Turkish version of the README is in `docs/tr.md`.
- **MIT-licensed code:** the editor and Companion code can be modified freely.
- **File locations are clear:** Companion downloads stay under `~/Humanoit`, and `HUMANOIT_HOME` changes this.
- **It can be tested without character files:** `npm run test:public` lets contributors check code without downloading licensed models.
- **You can undo motion trials:** pause an animation and keep a frame, or press Esc to return to the first pose.

## Cons
- **MIT does not cover everything:** models, data, artwork and third-party parts have separate terms. Check `LICENSES.md` before selling a character you export.
- **Setup takes two steps:** it needs Node.js 22.12+, the setup script downloads character files after you accept the publisher terms, and about 83 MB more arrives on first launch.
- **Heavy features are not in the browser:** cloth simulation and 3D hair generation need Companion and suitable hardware.
- **Browser limits:** it is built for desktop Chrome or Edge.
- **Some features depend on outside services:** providers such as Nano Banana and Tripo need keys and may charge you; disconnecting does not stop a job already submitted.
- **Setup snags continue:** open items include a failed Python download ([#207](https://github.com/azakhary/humanoit/issues/207)) and Webroot quarantining a built file ([#191](https://github.com/azakhary/humanoit/issues/191)).
- **One person's project:** Avetis Zakharyan started and maintains it; the growing PR queue may limit review speed.
- **Low-poly game use is unclear:** a question about it is open (#244); a mobile game may need separate mesh reduction.
- **VRM expressions may conflict:** a face expression item is open (#245), so test one expression before making a virtual streamer.
- **The repo is very large:** it holds over 3,000 files, and finding a part in source takes time.

## Repo health
- **Data as of 2026-12-30:** Stars: **8,950** · Forks: **1,302** · Open issues/PRs: **44** · Last commit: [2026-12-30](https://github.com/azakhary/humanoit/commit/9d20ce218584fd5d6663d3d4cdbd76bc00de18ef) · Latest release: none · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/azakhary/humanoit)
- Assessment (2026-12-30): **very active, very young** — opened on December 15, 2026 and receives several changes a day; there are no GitHub releases. Most open items are pending contributions. The documentation was reviewed; the editor was not installed and tried locally.

## Best practices
- **Scenario:** First character → **How to use:** Look at the editor on humanoit.dev first. Locally, start with Petite, pin the height and change only one measurement at a time.
- **Scenario:** Clothing check → **How to use:** Try the pattern on the narrowest and widest body and look for intersections in Wireframe view; leave simulation for last.
- **Scenario:** Export to a game engine → **How to use:** The posed model and the animation rig are separate options; for animation take the "Animation rig" GLB and test a single clip in the engine first.
- **Scenario:** File safety → **How to use:** Save the `.humanoit` project before every export. There are no releases, so also note the commit you used.
- **Scenario:** Using a paid provider → **How to use:** Set the spending limit in the provider's own dashboard and submit one small job first.
- **Scenario:** Working with an agent → **How to use:** Give the pairing code only while the editor is open, ask the agent to inspect first and save after each change.
- **Scenario:** Checking size → **How to use:** Turn on the guide in Measure, then use Wireframe to see which points it truly crosses.
- **Scenario:** Anime character → **How to use:** After opening the template, apply body and face separately, then choose the drawing set and renderer; skipping steps may leave an incomplete look.

## Alternatives
- **Blender** — If you want scenes, lighting, modeling and animation in one free tool.
- **MetaHuman Creator** — If producing photorealistic humans inside Unreal is your main job.
- **Marvelous Designer** — If you need production-quality patterns and cloth.
- **mazat** — If editing VRM characters for a game is enough.
- **VRoid Studio** — If you want an easier, more settled tool for anime-style VRM characters.

## Verdict summary
- ✅ **Use:** If you want to try a character's face, hair and clothing together and accept frequent changes in a young tool.
- ❌ **Skip:** If you need cloth simulation without installing anything, a settled production pipeline, or character files whose license is clear in one line.
