# nightglass-afterstrike — 11 timed attack effects for Three.js

**Repo:** https://github.com/kevintngo/nightglass-afterstrike · **Language:** JavaScript · **License:** MIT

## What does it do?
Nightglass Afterstrike provides 11 game attack effects made in Three.js with source code. Sword trails, blasts and camera moves run on timelines. It is not a ready game; it is a sample pack you can study and adapt to your scene.

There are two collections. II has six attacks in one courtyard with 21 game markers; III has five scenes, 26 seconds and 69 markers. Damage timing comes from these. A bell that sends two waves before landing needs more accurate moments than one "animation ended" event.

You provide scene and camera in your game. `cast()` starts and `update()` advances an attack. A module carries shaders and sound generation, but its example is silent. Do not assume audio plays without connecting Web Audio.

Collection III contains Crownfall, Razor Noon, Slipstitch, Split Second and Afterbell. Choose by timing, not color alone: one strike may suit a quick combo while another needs a long build-up. Export contact markers as JSON to see how many hits occur and on which frame.

## Use cases
- Adapt attack effects to a browser game.
- Learn hit timing.
- Try a short action scene.
- Study Three.js light and particle code.
- Study when one strike becomes readable over 24 frames.
- Compare crystal, water and stone reactions.
- Show attack weight in a meeting without a character.

## Pros
- **Eleven examples:** compare light and heavy attacks side by side.
- **Hit moments are written down:** 90 markers help add damage and sound.
- **Offline viewer:** effects can be watched without internet.
- **MIT license:** you can change and use them in your game.
- **Frame study is included:** comma and period move at 24 fps and brackets jump between hits.
- **The place can disappear:** Isolate shows whether an effect remains clear without its attractive floor.
- **Sound can be exported:** `npm run audio` makes eleven 48 kHz stereo WAVs to mix elsewhere.
- **Tests include time:** geometry, seeking and hit moments are checked as well as opening code.

## Cons
- **It contains bright light:** fast flashes and camera motion can harm some people.
- **Coordinates are not shared:** attacks II and III use different layouts, so a direct swap may shift them.
- **It starts silent in your game:** a sound generator is inside each module, but you connect Web Audio yourself.
- **Versions matter:** examples target three 0.187.0 and Node 22.12+.
- **Maintenance is uncertain:** the whole history covers one day.
- **World size may differ:** a five-meter ring can cover the full screen beside your small character.
- **Repeated attacks may become heavy:** a one-attack demo does not measure ten players using it together.
- **Audio stays silent by default:** without the sample's Web Audio connection, the built-in sound generator reaches no player.

## Repo health
- **Data as of 2026-12-30:** Stars: **180** · Forks: **29** · Open issues/PRs: **0** · Last commit: [2026-12-17](https://github.com/kevintngo/nightglass-afterstrike/commit/f79f9874764a84ff2ccf8a0191d762327a26aa7e) · Latest release: none · Last push: 2026-12-17 · Archived: no · [GitHub](https://github.com/kevintngo/nightglass-afterstrike)
- Assessment (2026-12-30): **quiet** — opened on December 17, 2026 and last changed the same day. The documentation was reviewed; the effects were not run.

## Best practices
- **Scenario:** First adaptation → **How to use:** Put one attack in an empty scene, then attach it to a character once position and scale are right.
- **Scenario:** Damage time → **How to use:** Connect damage to the hit marker, not animation length.
- **Scenario:** Accessibility → **How to use:** Add a setting that disables flashes and screen shake.
- **Scenario:** Choosing → **How to use:** Write your weapon and damage time. Compare only two attacks with a similar feeling in an empty arena.
- **Scenario:** Coordinates → **How to use:** Test II and III separately. Put enemies north, east and on higher ground and confirm the damage ring opens there.
- **Scenario:** Audio → **How to use:** Enable it after a player's first click. Compare sound and hit markers at slow frame rates too.
- **Scenario:** Many players → **How to use:** Start one attack ten times and check memory after it ends. Remember `dispose()`.
- **Scenario:** Safe view → **How to use:** Separate brightness, shake and camera controls. Keep essential information visible rather than remove the whole effect.
- **Scenario:** Delivery → **How to use:** Record `three` version, collection and changed GLSL so an effect does not quietly change during an update.
- **Scenario:** First setup → **How to use:** Run `npm ci && npm run build` and open `dist/index.html`. See that the ready scene is smooth before moving into your game.
- **Scenario:** First use → **How to use:** If an attack pauses when it first opens, call its warm-up during loading. A smooth second attack should not hide the first pause.
- **Scenario:** Hit data → **How to use:** Connect exported markers to damage rather than typing times again. This stops effect and game rules from drifting apart.

## Alternatives
- **three.quarks** — If you want a general particle system in Three.js.
- **Unity VFX Graph** — If you use a visual editor in Unity.
- **Effekseer** — If you will move effects between game engines.
- **VFX-JS** — If you want small shader effects on web page elements rather than game attacks.
- **Babylon.js Particle Editor** — If visual particle controls in another web engine are enough.

## Verdict summary
- ✅ **Use:** If you know Three.js and want to adapt attack timing from real code.
- ❌ **Skip:** If you want a game pack with characters, levels and lasting maintenance.
