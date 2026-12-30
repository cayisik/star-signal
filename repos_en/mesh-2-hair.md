# mesh-2-hair — Editable hair and beard strands from single-mesh GLB portraits

**Repo:** https://github.com/vibegameengine/mesh-2-hair · **Language:** TypeScript · **License:** MIT (main code); 3D editor submodule GPL-3.0-only

## What does it do?
mesh-2-hair creates editable hair and beard strands from a one-piece 3D portrait whose hair is fused to the surface. You first separate skin and clothing with a green mask; the tool completes the head beneath and makes curves for hair, eyebrows, mustache and beard. You can comb, cut and test movement in the browser, then export Alembic for Unreal or Blender.

The input model has hair, head and shoulders as one shell. Skin and clothes become green so the tool can tell where hair begins, while hair keeps its color. Green leaking near roots can leave false color. This preparation is the hidden but most important half.

Later steps treat large locks and facial hair differently. Brushes comb, cut and grow the result. Test movement in the browser before exporting Alembic curves, OBJ lines or GLB mesh. These are different outputs, so know which your game accepts first.

## Use cases
- Separate hair from a bust made with Tripo or Meshy.
- Prepare original hair for a MetaHuman character.
- Correct beard and eyebrow direction by hand.
- Preview game hair physics in a browser.
- Try short and long hair from one model.
- Check that a mustache does not grow through the upper lip.
- Turn a Tripo hair shell into a separate working file.

## Pros
- **Five separate zones:** head, eyebrows, mustache, beard and stubble are handled differently.
- **Manual correction:** seven brushes include combing, cutting, growing and smoothing.
- **Direct output:** it writes Alembic, OBJ, JSON and GLB.
- **It completes the missing head,** aiming to leave no open hole when hair is removed.
- **You can guide roots:** flow marks change which way hair starts without generating everything again.
- **Brush work is familiar:** combing, growing, gathering and lifting resemble hair steps in Blender.
- **Mouth space is considered:** facial hair placement has a limit that avoids roots inside the mouth.
- **Movement is tested early:** wind, pull and head motion reveal where strands go before a large export.
- **It works outside its page:** a command path leaves room for repeated work without the visual app.

## Cons
- **Not fully automatic:** do not expect reliable results without preparing a green skin mask.
- **The interface can freeze:** about 30 seconds per regeneration is reported ([#4](https://github.com/vibegameengine/mesh-2-hair/issues/4)).
- **Strands can be wrong:** hooks at roots, hair over an ear and a messy parting are open items.
- **Unreal 5.8 needs another plugin:** Alembic Groom Importer must be installed (#6).
- **There is more than one license:** the visual editor submodule is GPL, so review it before distribution.
- **The green edge sets quality:** masks may fail when hair and skin colors are close. A tiny fault grows across hundreds of strands.
- **Long hair may pass through shoulders:** draping hair onto a body remains an open request (#13). A good front view can fail from the side.
- **A still image does not prove movement:** hair that looks right in a portrait may enter a face when a head turns.
- **Games may not afford so many strands:** high density can look good but run slower than hair cards; reduce it for the target device.

## Repo health
- **Data as of 2026-12-30:** Stars: **655** · Forks: **87** · Open issues/PRs: **11** · Last commit: [2026-12-23](https://github.com/vibegameengine/mesh-2-hair/commit/7024f0399b3382e0c490a2a0fcf12e113f9886e9) · Latest release: none · Last push: 2026-12-23 · Archived: no · [GitHub](https://github.com/vibegameengine/mesh-2-hair)
- Assessment (2026-12-30): **active, early stage** — opened on December 14, 2026 with no release; last changed December 23. The documentation and reports were reviewed; no hair was produced.

## Best practices
- **Scenario:** Preparation → **How to use:** Clean green at the hair edge up close and try short, simple hair first.
- **Scenario:** Export → **How to use:** Verify scale, roots and group names in the target engine with a small Alembic file.
- **Scenario:** Game → **How to use:** Compare frame time for real strands and hair cards from the same camera.
- **Scenario:** Mask check → **How to use:** Zoom around roots from front, side and rear. Repair remaining green near ears and neck, not only the middle of hair.
- **Scenario:** Root check → **How to use:** Hide hair and see whether the head is closed. Look separately for beard roots inside the mouth.
- **Scenario:** Export test → **How to use:** Send 50 strands to the target engine first. Continue with all hair only if group names, scale and root direction are right.
- **Scenario:** Movement test → **How to use:** Record turning right, down and quickly. Mark hair entering ears or shoulders even when a still image looks neat.
- **Scenario:** Speed → **How to use:** Compare real strands, fewer strands and cards with one camera. Use the lighter choice when viewers cannot see a difference.
- **Scenario:** License split → **How to use:** Do not check only the MIT main code. Read GPL terms for the visual editor submodule before preparing a product.

## Alternatives
- **humanoit** — If you will design hair together with a character's face and clothing.
- **Blender Hair Curves** — If you will make hair from scratch by hand.
- **Maya XGen** — If your production is based on Maya.
- **Unreal MetaHuman Creator** — If you want to begin with tested realistic hair from a library.
- **Groom for Maya** — If your team already makes film hair in Maya.

## Verdict summary
- ✅ **Use:** If you want to separate hair from a generated bust and can spend time correcting it.
- ❌ **Skip:** If you need one-click conversion without a mask, flawless production output or low-end hardware support.
