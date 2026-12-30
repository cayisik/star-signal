# GeoMeshy — building 3D game assets in code

**Repo:** https://github.com/LucasLuchetta/GeoMeshy · **Language:** Rust · **License:** MIT

## What does it do?
GeoMeshy is a Rust tool that makes 3D game models from short `.rhai` scripts. It joins named parts such as doors, bodies and wheels; the same script and seed give the same model. An agent can build and view it through MCP. Output comes as GLB, OBJ, STL and an HTML viewer that rotates in a browser. No graphics card or API key is needed.

A model is built from small shapes and smooth joins. Make the body, window and door as named parts and give the door's turning point in the script. The result is not only a picture: names remain in GLB so game code can choose and turn a door.

`build` makes a model, `photo` one image and `turntable` a short GIF. The castle scene's `beauty` command uses Chrome or Edge, so do not assume every image path works without another program.

## Use cases
- Produce roof and window variations of one building.
- Make game objects with separate moving doors or wheels.
- Review an agent's model through a code diff.
- Prepare simple character and animation drafts.
- Create related village houses from different seeds.
- Understand agent changes in code rather than comparing two GLB files.
- Get front, side and rear checks for a game model.

## Pros
- **Repeatable:** the model is text, and GLB keeps part names and pivots.
- **Visual checks:** it gives several angles, dimensions and surface reports.
- **Game output:** UVs, normal maps, skeletons and motion are supported.
- **Local and MIT licensed;** it runs on a processor.
- **Growth is visible:** the crab example goes from rough blocks to final parts, more useful to teach an agent than one finished complex script.
- **Versions can be compared:** `vary` places many settings on one sheet so you can remove copies that only change color.
- **Shadow images need no graphics card:** CPU stills may allow draft checks on an older computer.
- **Part checks remain:** topology and size reports find gaps or loose pieces even in a good picture.
- **Tools can be searched:** `geomeshy tools --query "face"` finds face commands without placing the whole guide in agent context.

## Cons
- **`--allow-build` is not a sandbox:** scripts run with your file permissions and no isolation.
- **Hard to shape by feel:** a good original character may take long in code.
- **Automatic UVs and skeletons can be wrong;** check them in the game engine.
- **A helper module may be missing from records:** a fix to save all Rhai sources for tracked builds is waiting (#51).
- **The speed comparison uses one model:** gains over Blender do not cover every scene.
- **Repeat results may depend on version:** fixed seeds do not prevent surface changes after major updates or different settings. Keep a reference GLB.
- **Fine characters need work:** automatic bone weights may bend hands and shoulders badly, and animators must be able to repair them.
- **Source rights need checking:** taking another `.rhai` script does not grant use of its reference images or concept in your game.
- **Static checking is not safety:** a small Rhai script can still write files when `--allow-build` is on.

## Repo health
- **Data as of 2026-12-30:** Stars: **358** · Forks: **39** · Open issues/PRs: **2** · Last commit: [2026-12-27](https://github.com/LucasLuchetta/GeoMeshy/commit/768e60556d993fe4c73654ce45ce9b436d0ba829) · Latest release: [v0.2.1](https://github.com/LucasLuchetta/GeoMeshy/releases/tag/v0.2.1) (2026-12-27) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/LucasLuchetta/GeoMeshy)
- Assessment (2026-12-30): **active** — opened on December 6, 2026, with 0.2.1 released and last changed December 27. The documentation was reviewed; no model was made.

## Best practices
- **Scenario:** Safe use → **How to use:** Open MCP without `--allow-build` first; when writing is needed, give only a separate project folder.
- **Scenario:** Game object → **How to use:** Rotate a door 90 degrees in the engine and check its hinge and collision.
- **Scenario:** Archive → **How to use:** Save the main `.rhai`, helper modules and version number by hand.
- **Scenario:** First folder → **How to use:** Build the sample airship unchanged and check that only `out/` changed. Give an agent writing access only in its own folder.
- **Scenario:** Making versions → **How to use:** Set three choices for door, roof and material. Fully random houses can remove a recognizable neighborhood.
- **Scenario:** Game check → **How to use:** Place 1, 50 and 500 copies with one camera. Measure draw calls and stuck doors as well as triangles.
- **Scenario:** Animation → **How to use:** Raise shoulder, bend elbow inward and turn head sideways. Do not record a walk while these poses break automatic weights.
- **Scenario:** Production version → **How to use:** Keep `.rhai`, helpers, GLB, `geomeshy` version and seeds together. Find module sources separately until PR #51 closes.
- **Scenario:** Agent review → **How to use:** Open MCP read-only and ask how it will fix a part. After giving write access, accept only changed script through `git diff`.

## Alternatives
- **bob** — If you will try broader materials, physics and CAD output.
- **Blender** — If you will shape models by hand and brush.
- **OpenSCAD** — If you will make measured mechanical parts.
- **Blockbench** — If you will make voxel and simple game characters by hand.
- **Rapier** — If you need door and box collision inside a game.

## Verdict summary
- ✅ **Use:** If you want an agent to prepare repeatable game objects whose code can be reviewed.
- ❌ **Skip:** If you will run untrusted scripts or sculpt a finished organic character by hand.
