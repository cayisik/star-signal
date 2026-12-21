# Pele — Zero-dependency TypeScript library that converts Mermaid diagrams into fast, themeable SVG

**Repo:** https://github.com/obsidianmd/pele · **Language:** TypeScript · **License:** MIT

## What does it do?
Converts Mermaid text into SVG without using Mermaid.js itself: it has its own parser, layout engine, and visual style. Small, synchronous, zero runtime dependencies; colors and fonts are set via CSS variables (`--pele-*`), so theme changes don't require re-rendering. Targets all built-in diagram types of Mermaid 12.1.0 (flowchart, sequence, class, state, ER, Gantt, git, mindmap, kanban, timeline, sankey, architecture, C4, block, radar, treemap, wardley, etc.; some in beta). A project by kepano of the Obsidian team; MIT.

## Use cases
- Generating lightweight SVGs from Mermaid text in web apps or documentation sites.
- Rendering diagrams in Obsidian/Markdown-style content and adapting seamlessly to dark/light themes.
- Safely rendering user-supplied diagrams (escaping + link/style filtering + size limits).
- Pre-rendering SVGs on the server (Node/SSR) with synchronous `render()`.
- Replacing Mermaid.js in bundle-size-critical mobile/edge apps.
- Shrinking bundle size by registering only the diagram types you need (`pele/core` + `pele/diagrams/...`).

## Pros
- **Significant size/speed difference:** according to benchmarks on the project's site, 230 kB gzip (Mermaid.js 1.6 MB), render 0.05–0.3 ms (Mermaid 6–82 ms), 0 dependencies (Mermaid 23). The "6× smaller, up to 500× faster" claim is based on this measurement.
- **Wide diagram coverage:** 30+ diagram modules; all built-in Mermaid 12.1.0 types plus several beta types (agentflow, railroad, wardley, cynefin, ishikawa, swimlane…).
- **Theme-friendly:** colors/fonts/radii via CSS variables; theme switching requires no re-render; `mount()` adapts layout to container width.
- **Well-packaged:** ESM, TypeScript types, CDN global build, tree-shaking via `pele/core`, lazy loading via `renderAsync`; 2.4 MB unpacked, zero runtime dependencies.
- **Security-focused:** diagram text is escaped; no scripts/event handlers/HTML labels are generated; link schemes (http/https/mailto/tel) and images (http/https) are filtered by default, other schemes blocked; size limits enforced.
- **Solid test suite:** 175 test files; Mermaid parser specs, differential fuzzing, corpus, stress/zoom/mount tests, CI; `bench:mermaid` measures against Mermaid.js on identical diagrams.
- **MIT and actively maintained:** 22 releases, 424 commits, 13 contributors; close to the Obsidian ecosystem.

## Cons
- **Not a 1:1 drop-in replacement for Mermaid:** has its own layout engine and visual style; existing diagrams will look different. The site's "differences from Mermaid" section lists differences in layout, sizing, labels, interactions, icons, and math — visual regression testing is essential when migrating.
- **Version coupling:** targets Mermaid **12.1.0**; as Mermaid evolves, syntax/feature gaps may widen. Pele's own 1.x releases are also moving fast (22 releases in 25 days), with low API/output stability guarantees.
- **Near single-maintainer bus factor:** 384 of 424 commits are by kepano; 13 contributors. No guarantees for long-term maintenance or enterprise support.
- **Edge cases:** emoji widths are mismeasured in non-canvas environments (#124); `<s>/<del>/<strike>` tags are unsupported in labels (#123); Gantt width regression (#121); spacing issue on single-sided self-loop labels (#119).
- **Benchmarks are self-hosted:** "500×" is a micro-render measurement; real pages add font loading, layout, and interaction costs. Don't decide without running `npm run bench`/`bench:mermaid` on your own diagrams.
- **SSR/font measurement:** in the browser, `mount()` reads CSS fonts; in Node/SSR without canvas, text/emoji measurement can drift — compare server output against browser rendering.
- **Ecosystem gaps:** Mermaid plugins, directives, and theme variables don't map 1:1; some advanced interactions (click callbacks) are ignored for security.
- **230 kB gzip is still non-trivial:** all types are in the main entry point; if you don't register only needed modules, you'll feel it in mobile budgets.

## Repo health
- **Live (2026-12-03):** Stars: **4,965** · Forks: **158** · Open issues/PRs: **60** · Last push: 2026-10-31 · Latest release: **1.13.0** (2026-10-31)
- Last commit: **October 31, 2026** · Stars: **4,280** · Forks: 127 · Open issues: **11** (19 including PRs) · Open PRs: 8 · Merged PRs: 20
- Latest release: **v1.13.0 (October 31, 2026)**, 22 total · 424 commits · 13 contributors · ~2.9 MB repo · 175 test files · ~53k lines of TypeScript
- First commit: October 5, 2026 · Assessment: **active, rapid releases** — API is still 1.x and depends on a single primary developer; pin versions in production.

## Best practices
- **Scenario:** Migrating from Mermaid → **How to use:** Render your own diagram set (your 10–20 most complex examples) with Pele and take screenshot diffs; don't switch code before verifying layout differences are acceptable.
- **Scenario:** Bundle size → **How to use:** Register only `pele/core` + the `pele/diagrams/*` modules you use via `register()`; load rare types lazily with `pele/lazy` via `renderAsync`; measure your bundle.
- **Scenario:** Theming → **How to use:** Bind `--pele-bg/fg/muted/surface/border/accent/font/radius` variables to your app's design tokens; check both dark/light themes and chart series (`--pele-series-1..8`).
- **Scenario:** User input → **How to use:** Limit input size, narrow `linkSchemes`, pass icon/math markup through your own sanitizer; handle error display in your app (Pele returns an error object so the page doesn't break).
- **Scenario:** SSR → **How to use:** Generate SVG on the server with `render()` and compare hydration with `mount()` in the browser; test text measurement on labels with emojis/CJK (#124).
- **Scenario:** Version management → **How to use:** Pin Pele to an exact version, run `npm test` + visual regression on updates; note the target Mermaid syntax version (12.1.0).

## Alternatives
- **Mermaid.js** — full ecosystem, plugins, and 1:1 Mermaid output; larger and slower.
- **D2** — different diagram language, Go-based compiler; different layout and theming model.
- **Graphviz** — powerful automatic layout; DOT language, not browser-friendly.
- **PlantUML** — UML-focused, Java server; common in enterprise documentation.
- **Kroki** — multi-diagram service (Mermaid, Graphviz, PlantUML…); self-hostable, extra service.
- **draw.io / Excalidraw** — manual drawing and editing; not automatic rendering.
- **Cytoscape.js / vis-network** — interactive network graphs; not static diagrams.

## Verdict summary
- ✅ **Use:** If you want to keep Mermaid syntax while getting smaller/faster SVGs and CSS theming, care about security and size limits for user-supplied diagrams, can test visual differences against your own diagram set, and accept pinning versions on a fast-moving 1.x project.
- ❌ **Skip:** If you require pixel-identical output to Mermaid.js, depend on Mermaid plugins/directives, want long-term API guarantees and multiple maintainers, cannot set up visual regression testing, or require identical accessibility/interaction behavior to Mermaid.
