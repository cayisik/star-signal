# GeoMeshy — building 3D game assets in code

**Repo:** https://github.com/LucasLuchetta/GeoMeshy · **Language:** Rust · **License:** MIT

## What does it do?
GeoMeshy is a Rust tool that makes 3D game models from short `.rhai` scripts. It joins named parts such as doors, bodies and wheels; the same script and seed give the same model. An agent can build and view it through MCP. Output comes as GLB, OBJ, STL and an HTML viewer that rotates in a browser. No graphics card or API key is needed.

## Use cases
- Produce roof and window variations of one building.
- Make game objects with separate moving doors or wheels.
- Review an agent's model through a code diff.
- Prepare simple character and animation drafts.

## Pros
- **Repeatable:** the model is text, and GLB keeps part names and pivots.
- **Visual checks:** it gives several angles, dimensions and surface reports.
- **Game output:** UVs, normal maps, skeletons and motion are supported.
- **Local and MIT licensed;** it runs on a processor.

## Cons
- **`--allow-build` is not a sandbox:** scripts run with your file permissions and no isolation.
- **Hard to shape by feel:** a good original character may take long in code.
- **Automatic UVs and skeletons can be wrong;** check them in the game engine.
- **A helper module may be missing from records:** a fix to save all Rhai sources for tracked builds is waiting (#51).
- **The speed comparison uses one model:** gains over Blender do not cover every scene.

## Repo health
- **Data as of 2026-12-30:** Stars: **358** · Forks: **39** · Open issues/PRs: **2** · Last commit: [2026-12-27](https://github.com/LucasLuchetta/GeoMeshy/commit/768e60556d993fe4c73654ce45ce9b436d0ba829) · Latest release: [v0.2.1](https://github.com/LucasLuchetta/GeoMeshy/releases/tag/v0.2.1) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/LucasLuchetta/GeoMeshy)
- Assessment (2026-12-30): **active** — opened on December 6, 2026, with 0.2.1 released and last changed December 27. The documentation was reviewed; no model was made.

## Best practices
- **Scenario:** Safe use → **How to use:** Open MCP without `--allow-build` first; when writing is needed, give only a separate project folder.
- **Scenario:** Game object → **How to use:** Rotate a door 90 degrees in the engine and check its hinge and collision.
- **Scenario:** Archive → **How to use:** Save the main `.rhai`, helper modules and version number by hand.

## Alternatives
- **bob** — If you will try broader materials, physics and CAD output.
- **Blender** — If you will shape models by hand and brush.
- **OpenSCAD** — If you will make measured mechanical parts.

## Verdict summary
- ✅ **Use:** If you want an agent to prepare repeatable game objects whose code can be reviewed.
- ❌ **Skip:** If you will run untrusted scripts or sculpt a finished organic character by hand.
