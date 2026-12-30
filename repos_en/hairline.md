# hairline — 33 pointer-reactive isometric line figures; a zero-dependency animation library for React and the DOM

**Repo:** https://github.com/lucasmarkes/hairline · **Language:** TypeScript · **License:** MIT

## What does it do?
Fine-line isometric figures designed for use as hero visuals or documentation accents. Each figure animates in response to mouse/touch movement: a card deck fans open under the pointer, an 81-column terrain rises around the cursor, and a four-layer application window unfolds. Usable as React components (`@lucasmarkes/hairline/react`) or framework-agnostic functions (`terrain(el, opts)`), with options such as `intensity`, `play`, theme tokens, and `label`. Zero dependencies, ESM, 5:4 aspect ratio; also includes a shadcn registry and a "draw your own figure" skill.

**Setup.** See [package.json](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/package.json) for the declared environment. Version constraint — `node >=22`. Package scripts include `build`, `dev`, `typecheck` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 218 files in the [inspected Git tree](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094), 11 sit at the root. Leading directories by file count include `packages/` (93), `apps/` (73) and `skills/` (14). The most frequent extensions under `packages/` account for 65 `.ts`, 9 `.svg` and 8 `.json` files. 34 source files match test naming patterns, including [apps/site/test/docs.test.ts](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/apps/site/test/docs.test.ts) and [apps/site/test/site.spec.ts](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/apps/site/test/site.spec.ts). This counts files, not test cases or coverage. There are 3 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/.github/workflows/ci.yml) and [.github/workflows/publish.yml](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/.github/workflows/publish.yml) for triggers and runner environments.

## Use cases
- Lightweight animated visuals for landing pages/heroes, product launches, and portfolios.
- Header visuals in documentation and blog posts.
- React/Next.js components inside a design system showcase.
- Svelte/vanilla DOM projects via an action-like API.
- Cohesive visual language wired to a shadcn theme via tokens.
- Generating new figures with an agent (`/hairline-create`) or converting an existing SVG into a figure (`/hairline-adopt`).

## Pros
- **Accessibility taken seriously:** Figures are described via `label`; `Riffle` is a focusable group navigated with arrow keys, and a live region announces the card.
- **Reduced motion:** Under `prefers-reduced-motion`, auto-playing figures stop while pointer interaction is preserved.
- **Performance:** All figures share a single `requestAnimationFrame` loop; off-screen or idle figures do no work and the loop pauses.
- **SSR-friendly:** Renders an empty 5:4 box on the server so layout doesn't shift when the client draws. Also injects its styles cleanly inside Shadow DOM.
- **Zero dependencies, ESM, optional React 18 peer:** 844 KB unpacked via `npm i`; one-command shadcn registry install.
- **Creative tooling:** `hairline-create` and `hairline-adopt` skills let you generate your own figures or adapt existing SVGs.
- **MIT-licensed with a consistent, single-author aesthetic.**

## Cons
- **Purely decorative:** Not data visualization, charts, tables, or functional diagrams; conveys no information.
- **Maintenance pause:** 194 commits but **1 contributor**; last commit **October 14, 2026**, latest release v0.5.1 on the same day. 5 open PRs queued up.
- **Fixed aspect ratio and DOM dependency:** Every figure is 5:4; the functions require a DOM, so SSR outputs only an empty box (no visual).
- **Narrow catalog:** 33 figures; if you want something new, you rely on the skill or hand-drawing. Putting all figures on one page should be benchmarked for bundle/CPU impact.
- **Aesthetic preference:** The fine-line/isometric style won't suit every brand; some may find it close to an "AI-generated visual" feel.
- **Limited test/CI visibility:** The README has a CI badge, but with the release cadence stalled there is no guarantee of long-term compatibility.

## Repo health
- **Data as of 2026-12-22:** Stars: **5,227** · Forks: **347** · Open issues/PRs: **8** · Last commit: **2026-11-13** · Latest release: **v0.5.1** (2026-10-14) · Last push: 2026-11-13 · Archived: no
- Assessment (2026-12-22): **maintained** — Last commit and last push 2026-11-13, latest release 2026-10-14 (v0.5.1, 2026-10-14); looks like light maintenance at irregular intervals.

## Best practices
- **Scenario:** Hero visual → **How to use:** Import a single figure (`Terrain`, `Riffle`...), place it in a 5:4 container; tune exaggeration with `intensity`; test text contrast behind the figure.
- **Scenario:** Accessibility → **How to use:** Give every figure a meaningful `label`; use an empty `label`/`aria-hidden` if decorative; check keyboard tab order on interactive figures like `Riffle`.
- **Scenario:** Motion sensitivity → **How to use:** Disable autoplay under `prefers-reduced-motion`; tie the `play` option to user interaction.
- **Scenario:** Performance → **How to use:** Avoid placing more than 2–3 figures on the same page; mount them when visible; clean up with `destroy()`; verify that only used figures remain in the bundle.
- **Scenario:** New figure → **How to use:** After `npx skills add lucasmarkes/hairline`, generate with `/hairline-create`; adapt output from an existing SVG with `hairline-adopt`; verify the result in the browser and under reduced-motion.

**Worked example.** Test touch and mouse input. Choose a meaningful static pose when no pointer moves. Measure animation overhead with multiple instances and a background tab.

Related source — [registry/build.mjs](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/registry/build.mjs).

## Alternatives
- **Rive** — interactive vector animation; designer-friendly, requires a runtime dependency.
- **Lottie** — plays After Effects animations; file size and licensing considerations.
- **Spline** — 3D scenes; heavier, WebGL-based.
- **Aceternity/Magic UI** — prebuilt React animation components; generally flashier.
- **Hand-coded CSS/SVG** — full control; time-consuming.
- **Three.js** — true 3D; if you need more than this library's isometric illusion.

## Verdict summary
- ✅ **Use it:** If you're looking for a lightweight, accessible, animated visual for landing pages/docs; using React/Next or vanilla DOM; the fine-line isometric aesthetic fits your brand; and zero dependencies matter.
- ❌ **Skip it:** If you expect data/diagram storytelling; require long-term active maintenance (no commits in 3 weeks, single contributor); need the visual to render on SSR's first paint; or need non-5:4 aspect ratios or completely custom illustrations.
