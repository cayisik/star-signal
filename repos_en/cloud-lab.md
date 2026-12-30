# Cloud Lab — real-time volumetric clouds in WebGL 2

**Repo:** https://github.com/lovisdotio/cloud-lab · **Language:** JavaScript · **License:** MIT

## What does it do?
Cloud Lab is a small WebGL 2 engine that draws three-dimensional clouds you can fly through in a browser. It combines eight cloud types with seven lighting setups, and you can keep the same shape while changing only the light. Your app controls wind and camera movement. It can be copied into a web page without a build or npm package.

The engine does not move a photo card. For each screen point it samples cloud density, estimates light and combines the results. A few ellipsoids first form a rough shape, then noise erodes the edges. Seeing these intermediate shapes in cutaway view helps explain why some images are slow.

`cloud`, `lighting` and `seed` are separate settings, so you can keep one shape and compare night with sunset. Stop time to stop motion.

## Use cases
- Add a moving sky to a web page.
- Make a short promo scene that flies through a cloud.
- Apply sunset and moonlight to the same cloud.
- Teach volumetric rendering with cutaways.
- Supply a separate sky texture to a Three.js scene.
- Preview sky color and camera path for a film team.
- Teach how moving light changes a cloud.
- Choose a still from the scene for a static cover.

## Pros
- **Easy to move:** copy the engine folder, with no package or build step.
- **Repeatable shape:** the same seed gives the same cloud.
- **Light and form are separate:** the composition stays while the look changes.
- **Educational:** density, lighting and starting shapes can be viewed separately.
- **The license is now clear:** the old "no license" item is open, but the repo contains an MIT file.
- **Ready motions exist:** six forms include camera and wind pairs, helping you move from an example to your own scene.
- **Source ideas are traceable:** the guide says which papers inspired light formulas instead of leaving only pleasant-looking numbers.
- **Tests start without a browser:** Node checks geometry and camera, while a separate light test needs a real WebGL window.
- **Ownership is clear:** the engine controls its canvas and asks you to call `dispose()`, important for avoiding leaks in a page left open.
- **The small repo helps learning:** there are only 22 files, with form, sampling and display parts named separately, so you need not search inside a large game engine.

## Cons
- **It needs WebGL 2 and a good graphics card;** sampling continues even in empty sky.
- **Known lighting and flicker problems:** fixes are in [PR #7](https://github.com/lovisdotio/cloud-lab/pull/7), not yet merged.
- **Not a fluid simulation:** motion is a visual approximation and gives no weather forecast.
- **Files must be served together:** it fails without its shaders and noise data, and local use needs an HTTP server.
- **Tone mapping can be applied twice:** colors may break when it is used as a texture in another renderer.
- **Maintenance has slowed:** main has not changed since December 14.
- **Thin dark edges may flicker:** one good moving frame is not enough. The waiting fix targets these transitions.
- **It is not a Three.js object:** it does not directly share your lights and shadows. Match separate canvas, color and transparency by hand.
- **Memory differs by device:** a large 3D texture may work on desktop but fail or close a phone tab.
- **A wrong path can look like an empty screen:** if shaders, noise data and modules are not together, no cloud appears. Check 404s in the browser network tab before changing light.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,066** · Forks: **109** · Open issues/PRs: **6** · Last commit: [2026-12-14](https://github.com/lovisdotio/cloud-lab/commit/ca81df11147cdfc32b9a65cac83fc8c7dc6e5ba3) · Latest release: none · Last push: 2026-12-14 · Archived: no · [GitHub](https://github.com/lovisdotio/cloud-lab)
- Assessment (2026-12-30): **quiet** — opened on December 12, 2026. It is an attractive starting engine, but useful fixes wait in PRs. The documentation was reviewed; frame rate was not measured.

## Best practices
- **Scenario:** Web background → **How to use:** Start with a fixed camera and low resolution, and stop drawing when the tab is hidden.
- **Scenario:** Comparison → **How to use:** Fix the seed, time and camera and change only the lighting name.
- **Scenario:** Three.js → **How to use:** Use a separate canvas as a texture and leave tone mapping on one side only.
- **Scenario:** Release → **How to use:** Measure heat and frame rate on a mid-range phone; show a still image when reduced motion is set.
- **Scenario:** First setup → **How to use:** Open the ready `cumulus` and `gold` example. After its shape works, change only wind or camera at one time.
- **Scenario:** Motion check → **How to use:** Record ten seconds with one seed. Find a flickering frame, stop time and separate movement from light problems.
- **Scenario:** Mobile protection → **How to use:** Lower drawing size on small screens and show video in low-power mode. Narrowing a desktop window is not a phone test.
- **Scenario:** Class use → **How to use:** Show section and direct-light views together, helping students understand density and light before color.
- **Scenario:** Adding to a page → **How to use:** Stop drawing when a tab is hidden and continue afterward. A cloud running unseen reduces battery life without helping anyone.
- **Scenario:** Updating → **How to use:** Do not copy PR #7 directly into a live site. Record both versions with one camera, see brightness and flicker differences and note the patch you use.

## Alternatives
- **Three.js Sky** — If atmosphere and sun alone are enough.
- **Blender Cycles** — If you need high-quality clouds that are not real time.
- **A ready video or image** — If the user will not move the camera.
- **@takram/three-clouds** — If you want Three.js clouds in a large earth and atmosphere scene.
- **Spline** — If publishing a small 3D web scene without code is enough.

## Verdict summary
- ✅ **Use:** If you want to build an interactive cloud scene in a browser or learn volumetric rendering.
- ❌ **Skip:** If weak phones are your main target, you need weather simulation, or want assured maintenance.
