# susuki — A Rust game engine for stacked pixel art

**Repo:** https://github.com/Baylel-Games/susuki · **Language:** Rust · **License:** MIT

## What does it do?
Susuki is a Rust game engine that shows pixel art in partial 3D through stacked layers. As the camera turns, you see other sides of an object. It runs on desktop and browsers with WebGPU. Because scenes, games and art are text or code, an agent can run a game and test it with screenshots. The project calls itself a prototype.

## Use cases
- Prepare a pixel game with a rotating camera.
- Try forest, vehicle or town scenes.
- Test win and loss screens with an agent.
- Prepare in-game cutscenes and sound.

## Pros
- **Pixels stay clean:** pictures scale by whole numbers.
- **Automated checks:** there are windowless screenshots, video and game tests.
- **Ready parts:** weather, light, collisions, sound and gamepads are supported.
- **MIT licensed,** with four starter games.

## Cons
- **No visual editor:** use code and JSON instead of drag and drop.
- **The browser demo does not open everywhere:** a report of no WebGPU adapter remains open ([#6](https://github.com/Baylel-Games/susuki/issues/6)).
- **Few devices tested:** one desktop graphics card, plus Chrome and Edge on Windows.
- **Drawing layered objects takes time;** they must look clean from four sides.
- **Interfaces and formats may change:** do not expect a settled engine.

## Repo health
- **Data as of 2026-12-30:** Stars: **336** · Forks: **30** · Open issues/PRs: **1** · Last commit: [2026-12-29](https://github.com/Baylel-Games/susuki/commit/ef47973df8b06c5e332ddf5a6586df8151fd4334) · Latest release: [v0.3.1](https://github.com/Baylel-Games/susuki/releases/tag/v0.3.1) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/Baylel-Games/susuki)
- Assessment (2026-12-30): **active prototype** — opened on December 13, 2026, with 0.3.1 released. The documentation and open item were reviewed; no game was built.

## Best practices
- **Scenario:** First game → **How to use:** Change only the time rule in Lamplighter and test winning and losing separately.
- **Scenario:** Object → **How to use:** Take screenshots of a vehicle or character from four angles and fix its silhouette.
- **Scenario:** Web → **How to use:** Try the demo on the real target phone; if it fails, choose another engine before production.

## Alternatives
- **Godot** — If you want a visual editor and broad platforms.
- **Bevy** — If you will do more general game development in Rust.
- **pixelfx** — If you only need pixel effects.

## Verdict summary
- ✅ **Use:** If a code-focused team wants an original rotating pixel world and automated game tests.
- ❌ **Skip:** If you need assured mobile support, a drag-and-drop editor or a mature production engine.
