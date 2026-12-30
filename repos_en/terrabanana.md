# terrabanana — 3D terrain from painted layouts

**Repo:** https://github.com/xikhar/terrabanana · **Language:** JavaScript · **License:** Not stated — the repo has no main license file

## What does it do?
Terrabanana is a browser app that makes a 3D terrain draft from a map painted in colors. Use white for snow, gray for rock and blue for water. fal creates satellite, depth, surface and water maps, which the browser combines with height and erosion. Four ready terrains open without an API key.

Flat colors have fixed meanings such as rock, snow, forest or water. Generate begins four remote calls. The first turns a sketch into a photo from above; others find distance, surface direction and water. Joining height, erosion and 3D view then happen in the browser.

Depth carries the large mountain while a normal map adds small relief. Water-drop erosion creates paths like river beds. The result can look natural but is not a measured real place. You decide how many meters a mountain is in a game.

## Use cases
- Prepare a game island or level idea.
- Try mountain and coast layouts.
- Move height maps to a game engine.
- See erosion in a draft.
- Turn a child's drawn island into a 3D model.
- Show a level designer rough paths, lakes and shelters.
- Teach how height and normal maps join.

## Pros
- **Start by painting:** no need to know complex terrain settings.
- **Ready examples open without a key.**
- **Useful output:** GLB, 16-bit height and material masks.
- **Projects stay in the browser;** there is no separate app server.
- **Exports are useful for production:** take 16-bit height, `.r16`, color, wear and flow masks rather than only a screenshot.
- **Heavy math is separate:** a Web Worker aims to keep the page from freezing.
- **Material rules are visible:** slope and height place six ground types, so code explains why an area becomes rock.
- **Source has clear areas:** painting, generation, math, storage and export are separate, helping someone study only erosion.

## Cons
- **No license is stated:** do not assume permission to copy source or use it commercially.
- **New terrain makes four outside calls;** it needs a fal key and payment, and sends your sketch to fal.
- **Not a real map:** heights and rivers are artificial estimates.
- **Clearing browser data may lose a project;** export regularly.
- **One-day maintenance:** unchanged since December 10 with no release.
- **A key stays in the browser:** though sent only to fal, local storage on a shared computer may expose a paid account.
- **One sketch may not repeat:** a changed image model can alter coast, color and small hills. Export a result you like at once.
- **A top view misses shapes:** caves, stone arches and overhanging cliffs cannot fit one height map.
- **Code and output rights differ:** being allowed to use fal output does not permit unlicensed app code in your product.

## Repo health
- **Data as of 2026-12-30:** Stars: **208** · Forks: **20** · Open issues/PRs: **1** · Last commit: [2026-12-10](https://github.com/xikhar/terrabanana/commit/baceade1312bd01b35d8603d64c758dc02891444) · Latest release: none · Last push: 2026-12-10 · Archived: no · [GitHub](https://github.com/xikhar/terrabanana)
- Assessment (2026-12-30): **quiet demo** — opened on December 10, 2026 and last changed the same day. The documentation was reviewed; no new terrain was made.

## Best practices
- **Scenario:** Free look → **How to use:** Open GLB and height output from the four examples in your target program first.
- **Scenario:** Your map → **How to use:** Use broad colors and settle sea and mountains before small details.
- **Scenario:** Game export → **How to use:** Set scale with a character and fix waterlines and walkable slopes in the engine.
- **Scenario:** Sketch → **How to use:** Start with sea, plain and main mountain. Draw small roads later in a game editor.
- **Scenario:** Cost → **How to use:** Add four present fal prices. Set a limit for five trials and check whether failed work is charged.
- **Scenario:** Height → **How to use:** Do not import 16-bit data as 1,000 meters blindly. Mark player height, mountain top and sea level.
- **Scenario:** Walking → **How to use:** Color slopes over thirty degrees. A beautiful steep coast may fully block a player.
- **Scenario:** Backup → **How to use:** Keep project, `.r16`, masks and model date in one ZIP. Try it on another computer before clearing browser data.
- **Scenario:** Game test → **How to use:** Import land in one color first. Add material only after physics and water work, so texture does not hide holes or a moving coast.

## Alternatives
- **Gaea** — If you will build detailed, rule-based game terrain.
- **mote** — If you will study code for a large procedural planet.
- **QGIS** — If you will use real elevation and geographic data.
- **World Machine** — If you want detailed node-based height and erosion on Windows.
- **Terrain3D** — If painting and editing land directly inside Godot is enough.

## Verdict summary
- ✅ **Use:** If you want to try a game terrain from a colored sketch and will clarify the source license.
- ❌ **Skip:** If you need real elevation, local generation, unlimited free trials or a clear commercial license.
