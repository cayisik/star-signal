# mutracer — WebGPU-based physically based (realistic light simulation) path tracing engine in the browser

**Repo:** https://github.com/pissang/mutracer · **Language:** TypeScript · **License:** MIT

## What does it do?
MuTracer is an open-source engine that takes a Three.js scene and renders it in the browser using path tracing via WebGPU (with a WebGL 2 fallback when unavailable). It traces light unidirectionally, samples lights with next-event estimation and MIS, and supports OpenPBR 1.1 materials, MaterialX node graphs, and Intel OIDN denoising. Installed with `npm install @meimu/mutracer three`; `THREESync` translates the scene once and incrementally tracks transform, material, and light changes on every frame.

**Setup.** See [package.json](https://github.com/pissang/mutracer/blob/5c8b44ca349bd5b2978eef6d99696a3056f935b3/package.json) for the declared environment. The dependency list includes `@webgpu/types` and `oidn-webgpu`. Package scripts include `dev`, `build`, `typecheck` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 1750 files in the [inspected Git tree](https://github.com/pissang/mutracer/tree/5c8b44ca349bd5b2978eef6d99696a3056f935b3), 18 sit at the root. Leading directories by file count include `native/` (487), `tests/` (375) and `src/` (362). The most frequent extensions under `native/` account for 160 `.rs`, 71 `.mjs` and 56 `.ts` files. 441 source files match test naming patterns, including [tests/denoiserTypes.ts](https://github.com/pissang/mutracer/blob/5c8b44ca349bd5b2978eef6d99696a3056f935b3/tests/denoiserTypes.ts) and [scripts/test-parity.mjs](https://github.com/pissang/mutracer/blob/5c8b44ca349bd5b2978eef6d99696a3056f935b3/scripts/test-parity.mjs). This counts files, not test cases or coverage. There are 2 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/pissang/mutracer/blob/5c8b44ca349bd5b2978eef6d99696a3056f935b3/.github/workflows/ci.yml) and [.github/workflows/cli-image.yml](https://github.com/pissang/mutracer/blob/5c8b44ca349bd5b2978eef6d99696a3056f935b3/.github/workflows/cli-image.yml) for triggers and runner environments.

## Use cases
- Rendering a Three.js/glTF scene as a photorealistic preview and product viewer in the browser
- Progressive (gradually refining) path tracing preview in interactive editors
- Deterministic, fixed-sample-count offline-quality frame generation with `converge()`, plus PNG/HDR/AOV output
- Defining materials with OpenPBR 1.1 or MaterialX node graphs (v0.4: MaterialX import, 55 procedural examples)
- Interactively navigating large scenes with millions of triangles by building BVHs in parallel Workers
- Effects such as caustics (light tracing + photon mapping on WebGPU), depth of field, bloom, and shadow catcher

## Pros
- WebGPU-first, yet the same code falls back to WebGL 2 (excluding WebGPU features like OIDN, caustics, and HDR)
- Two-level BVH (TinyBVH WebAssembly or built-in JS) built in parallel Workers; the 4.6M-triangle Bugatti scene in the README takes 0.5s BVH build on an M4 Max + ~12s at 64 spp in 1080p
- OpenPBR 1.1 surface: metals, anisotropic specular/coat, fuzz, thin film, volumetric transmission, subsurface scattering, displacement, and UDIM textures
- `THREESync` incrementally syncs Three.js changes every frame; no need to re-translate the scene
- Denoising with OIDN (WebGPU) and JNLM (both backends), adaptive sampling, Sobol/blue-noise sequences; AgX/ACES tone mapping
- MIT license, npm package (`@meimu/mutracer`), comprehensive docs/, examples, live viewer, and `llms.txt` for agents

## Cons
- At 0.x and single-developer: all 1,359 commits belong to pissang; `CONTRIBUTING.md` states it is currently not accepting PRs and asks to open issues instead
- v0.4 includes breaking changes (e.g., the Three.js adapter is now imported from `@meimu/mutracer/three`); APIs may change frequently in 0.x
- Best results depend on WebGPU: OIDN, caustics, HDR output, and certain options are WebGPU-only; the WebGL 2 fallback also requires `EXT_color_buffer_float`
- Compiling large shaders on the first frame can take several seconds; hosting OIDN weights is left to the user
- Independent tests reported WebGL-side issues: context loss/blank frames on SwiftShader and viewer crashes on Samsung Galaxy S20 FE (open issue #12)
- Megakernel (all bounces in a single pass) architecture can create ray divergence on the GPU; no temporal reuse across frames

## Repo health
- **Data as of 2026-12-22:** Stars: **275** · Forks: **36** · Open issues/PRs: **4** · Last commit: **2026-12-15** · Latest release: **v0.4.0** (2026-11-18) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-15, last push 2026-12-22 and latest release 2026-11-18 (v0.4.0); despite a single developer, a regular monthly pace continues.

## Best practices
- **Scenario:** glTF product viewer → **How to use:** Connect the scene with `THREESync`, start `RenderLoop`, and if needed clean up the converged frame with `loop.final.setDenoiser({ type: 'oidn' })`.
- **Scenario:** Interactive editor preview → **How to use:** Use progressive `RenderLoop`; do not assume incremental sync is sufficient when editing cameras/materials, and check update costs per section in docs/updates.md.
- **Scenario:** Offline-quality single frame → **How to use:** Use `converge()` with a fixed sample budget, enable adaptive sampling and OIDN only on WebGPU, and get HDR/AOV output via `readPixels`.
- **Scenario:** MaterialX pipeline → **How to use:** Use `parseMaterialX` from `@meimu/mutracer/materialx`; account for the fact that procedural graphs compile only on WebGPU while image graphs run on both backends.
- **Scenario:** Large scene → **How to use:** Leave BVH construction to Workers (4 workers by default), benchmark the TinyBVH WASM option, and expect TLAS-only refits for moving instances.

**Worked example.** Change roughness under a fixed camera. Check whether accumulation resets. Time first image separately from acceptable noise convergence.

Related source — [docs/bvh.md](https://github.com/pissang/mutracer/blob/5c8b44ca349bd5b2978eef6d99696a3056f935b3/docs/bvh.md).

## Alternatives
- three-gpu-pathtracer — if you want a wavefront (default) or megakernel WebGPU tracer in the three.js/TSL ecosystem; its API is also unstable and pinning three-mesh-bvh is recommended.
- Rayzee — if you want a near-real-time WebGPU tracer with OIDN + NRD, temporal history, and more mature regression testing; it is also single-developer.
- ThreeRT — if you want 60 fps real-time path tracing with hardware ray tracing (games/editors); prioritizes fluidity over static frame quality.
- Blender Cycles / pbrt — offline, production-grade rendering when browser interactivity is not needed.

## Verdict summary
- ✅ **Use:** If you want interactive or converged OpenPBR/MaterialX-quality path tracing from a Three.js scene in the browser, and you accept WebGPU as the baseline.
- ❌ **Skip:** If you require a long-term stable API, multi-developer support, an open project accepting PRs, trouble-free WebGL execution, or real-time 60 fps.
