# susuki — A Rust game engine for stacked pixel art

**Repo:** https://github.com/Baylel-Games/susuki · **Language:** Rust · **License:** MIT

## What does it do?
Susuki is a Rust game engine that shows pixel art in partial 3D through stacked layers. As the camera turns, you see other sides of an object. It runs on desktop and browsers with WebGPU. Because scenes, games and art are text or code, an agent can run a game and test it with screenshots. The project calls itself a prototype.

A tree is not one picture but thin slices stacked from bottom to top. When the camera turns, slices turn too and look like a 3D object. Everything first enters a small pixel screen, then grows by whole numbers. Light, rain and menus therefore keep one pixel size.

Work happens mainly in the terminal. Levels are JSON, rules are Rust and art is made in code. An agent can press keys in order and confirm a win screen. Basic tests use the CPU, while screenshots need a compatible graphics card.

## Use cases
- Prepare a pixel game with a rotating camera.
- Try forest, vehicle or town scenes.
- Test win and loss screens with an agent.
- Prepare in-game cutscenes and sound.
- Try rain, wind and night light on one small map.
- Make a short story scene inside a running game.
- Check that a level can still finish after code changes.

## Pros
- **Pixels stay clean:** pictures scale by whole numbers.
- **Automated checks:** there are windowless screenshots, video and game tests.
- **Ready parts:** weather, light, collisions, sound and gamepads are supported.
- **MIT licensed,** with four starter games.
- **Many parts can draw quickly:** the developer reports 118,000 slices in 2 ms on a desktop and shared layers for repeated plants.
- **Your game has room:** replace camera, light, drawing steps and screen information instead of following one ready game.
- **Sound tools are included:** Susuki Foley mixes synthesis, WAV and optional local generated sounds.
- **People can mark objects:** a local sculpting page lets you choose an area, tell an agent what to change and pick from results.

## Cons
- **No visual editor:** use code and JSON instead of drag and drop.
- **The browser demo does not open everywhere:** a report of no WebGPU adapter remains open ([#6](https://github.com/Baylel-Games/susuki/issues/6)).
- **Few devices tested:** one desktop graphics card, plus Chrome and Edge on Windows.
- **Drawing layered objects takes time;** they must look clean from four sides.
- **Interfaces and formats may change:** do not expect a settled engine.
- **You must wait for Rust:** even small rule changes compile, which may feel slower to a designer than an editor.
- **Slices do not suit every shape:** thin ropes, open bridges and flat wings can show gaps from low views.
- **A partial copy may fail:** the full site needs rally assets, so a web build stops if folders were omitted.
- **Store release help is limited:** plan saves, updates, achievements and controller support yourself.

## Repo health
- **Data as of 2026-12-30:** Stars: **336** · Forks: **30** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/Baylel-Games/susuki/commit/ef47973df8b06c5e332ddf5a6586df8151fd4334) · Latest release: [v0.3.1](https://github.com/Baylel-Games/susuki/releases/tag/v0.3.1) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/Baylel-Games/susuki)
- Assessment (2026-12-30): **active prototype** — opened on December 13, 2026, with 0.3.1 released. The documentation and open item were reviewed; no game was built.

## Best practices
- **Scenario:** First game → **How to use:** Change only the time rule in Lamplighter and test winning and losing separately.
- **Scenario:** Object → **How to use:** Take screenshots of a vehicle or character from four angles and fix its silhouette.
- **Scenario:** Web → **How to use:** Try the demo on the real target phone; if it fails, choose another engine before production.
- **Scenario:** Scope → **How to use:** Use one area, one task and two endings in a first game. Test with three people whether turning makes them lose direction.
- **Scenario:** Repeat test → **How to use:** Write separate scripts for win, lose, pause and restart. One success screen does not prove the full game.
- **Scenario:** Art → **How to use:** Capture an object from eight sides. Compare angles where thin slices disappear with the game's camera limits.
- **Scenario:** Web test → **How to use:** Open the Chrome sample on an old target laptop. Explain missing WebGPU and offer desktop instead of a blank screen.
- **Scenario:** Speed → **How to use:** Measure an empty field, crowded forest and rain separately. Do not mistake a 2 ms drawing result for full frame time.
- **Scenario:** Agent task → **How to use:** Change one rule and take a mid-game screenshot. Compare later work with an old copy of the same JSON level.

## Alternatives
- **Godot** — If you want a visual editor and broad platforms.
- **Bevy** — If you will do more general game development in Rust.
- **pixelfx** — If you only need pixel effects.
- **LÖVE** — If you want small 2D games in Lua without learning Rust.
- **GameMaker** — If building a pixel game quickly in a visual editor matters.

## Verdict summary
- ✅ **Use:** If a code-focused team wants an original rotating pixel world and automated game tests.
- ❌ **Skip:** If you need assured mobile support, a drag-and-drop editor or a mature production engine.
