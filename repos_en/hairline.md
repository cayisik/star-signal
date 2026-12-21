# hairline — 33 pointer-reactive isometric line figures; a zero-dependency animation library for React and the DOM

**Repo:** https://github.com/lucasmarkes/hairline · **Language:** TypeScript · **License:** MIT

## What does it do?
Fine-line isometric figures designed for use as hero visuals or documentation accents. Each figure animates in response to mouse/touch movement: a card deck fans open under the pointer, an 81-column terrain rises around the cursor, and a four-layer application window unfolds. Usable as React components (`@lucasmarkes/hairline/react`) or framework-agnostic functions (`terrain(el, opts)`), with options such as `intensity`, `play`, theme tokens, and `label`. Zero dependencies, ESM, 5:4 aspect ratio; also includes a shadcn registry and a "draw your own figure" skill.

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
- **Maintenance pause:** 194 commits but **1 contributor**; last commit **October 14, 2026** (3 weeks ago), latest release v0.5.1 on the same day. 5 open PRs queued up.
- **Fixed aspect ratio and DOM dependency:** Every figure is 5:4; the functions require a DOM, so SSR outputs only an empty box (no visual).
- **Narrow catalog:** 33 figures; if you want something new, you rely on the skill or hand-drawing. Putting all figures on one page should be benchmarked for bundle/CPU impact.
- **Aesthetic preference:** The fine-line/isometric style won't suit every brand; some may find it close to an "AI-generated visual" feel.
- **Limited test/CI visibility:** The README has a CI badge, but with the release cadence stalled there is no guarantee of long-term compatibility.

## Repo health
- **Live (2026-12-03):** Stars: **4,337** · Forks: **267** · Open issues/PRs: **7** · Last push: 2026-11-13 · Latest release: **v0.5.1** (2026-10-14)
- Last commit: **October 14, 2026** · Stars: **3,416** · Forks: 218 · Open issues: **1** · Open PRs: 5 · Merged PRs: 31
- Latest release: **v0.5.1 (October 14, 2026)**, 6 total · 194 commits · 1 contributor · 0.5.1 on npm
- Assessment: **stagnant** — matured in its first two weeks, then stopped; still usable as a small, stable visual library.

## Best practices
- **Scenario:** Hero visual → **How to use:** Import a single figure (`Terrain`, `Riffle`...), place it in a 5:4 container; tune exaggeration with `intensity`; test text contrast behind the figure.
- **Scenario:** Accessibility → **How to use:** Give every figure a meaningful `label`; use an empty `label`/`aria-hidden` if decorative; check keyboard tab order on interactive figures like `Riffle`.
- **Scenario:** Motion sensitivity → **How to use:** Disable autoplay under `prefers-reduced-motion`; tie the `play` option to user interaction.
- **Scenario:** Performance → **How to use:** Avoid placing more than 2–3 figures on the same page; mount them when visible; clean up with `destroy()`; verify that only used figures remain in the bundle.
- **Scenario:** New figure → **How to use:** After `npx skills add lucasmarkes/hairline`, generate with `/hairline-create`; adapt output from an existing SVG with `hairline-adopt`; verify the result in the browser and under reduced-motion.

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
