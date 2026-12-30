# dsh-mermaid — plugin that renders Mermaid code blocks in DSH web chat into SVG diagrams

**Repo:** https://github.com/AKS1st/dsh-mermaid · **Language:** TypeScript · **License:** MIT

## What does it do?
Detects mermaid code fences in chat messages and converts them into SVG diagrams. Mermaid's ~700 KB bundle is not loaded until the first diagram appears; the host half serves this file from its own `node_modules` directory at `/mermaid-dist`. Diagrams are rendered sequentially as they enter the viewport, support zoom and pan in a fullscreen overlay, and follow the light/dark theme preference.

**Setup.** See [package.json](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/package.json) for the declared environment. Version constraint — `node ^22.19 || >=24`. The dependency list includes `mermaid`. Package scripts include `build`, `check` and `test`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 42 files in the [inspected Git tree](https://github.com/AKS1st/dsh-mermaid/tree/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48), 9 sit at the root. Leading directories by file count include `lib/` (16), `src/` (6) and `assets/` (4). The most frequent extensions under `lib/` account for 9 `.js`, 6 `.ts` and 1 `.map` files. 4 source files match test naming patterns, including [tests/host.spec.ts](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/tests/host.spec.ts) and [tests/bundle-e2e.spec.ts](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/tests/bundle-e2e.spec.ts). This counts files, not test cases or coverage.

## Use cases
- Viewing architecture, flow, and sequence diagrams inline in chat
- Reading Gantt, class, state, and mind-map outputs
- Zooming into long diagrams in fullscreen for inspection
- Keeping diagrams readable in dark mode

## Pros
- Client bundle is ~10 KB (~4 KB gzipped); Mermaid loads only when a mermaid fence actually appears, staying out of the startup graph.
- Solid security model: `securityLevel` is locked to `strict` with `loose` rejected; labels pass through Mermaid's DOMPurify, and `bindFunctions` is never called so click handlers are not attached.
- Host side includes path traversal protection and serves only two files (`mermaid.min.js` + `.map`), enforced via a `distRoot` boundary and an allowlist.
- Viewport-driven rendering and async queue: many diagrams won't block the main thread, and off-screen diagrams stop rendering.
- Includes four test files (DOM, host, bundle, and live server end-to-end), TypeScript, and a `tsdown` build. Preserves the source code block if rendering fails.

## Cons
- **May not work on current DSH:** open PR #3 (August 18, 2026) reports that after DSH's code-block toolbar change, mermaid fences are not detected at all—the language no longer sits in the DOM as `infostring`. The PR provides a fix, but it hasn't been merged.
- Fragile selectors: relies on the `md-code-block` class and language text; even the PR's proposed fix reads React props, meaning the plugin can silently break whenever the upstream renderer changes.
- **The "Send to AI" button** writes the value into the textarea and dispatches an `input` event and synthetic `Enter`; it submits a message on your behalf, consumes tokens, and may trigger tool calls on the model. Prone to accidental clicks.
- No releases (`0.5.0`), last commit August 17, 2026, 9 stars, 2 contributors. The bug fix came from the community, but the owner hasn't merged it.
- Because the Mermaid version comes from the profile's `node_modules`, dependency updates can silently affect the plugin.
- No in-diagram click interactivity in `strict` mode. UI supports Chinese and English only.

## Repo health
- **Data as of 2026-12-22:** Stars: **10** · Forks: **3** · Open issues/PRs: **1** · Last commit: **2026-08-17** · Latest release: **none** · Last push: 2026-08-18 · Archived: no
- Assessment (2026-12-22): **stagnant** — last commit has not moved past 17 August 2026 (2026-08-17), last push 18 August; no release and 1 open issue/PR remains.

**Development history.** The [19 commits examined on the default branch](https://github.com/AKS1st/dsh-mermaid/commits/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/) span 4 distinct dates from 2026-08-14 through 2026-08-17. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-08-17 · 2708cdf](https://github.com/AKS1st/dsh-mermaid/commit/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48) — 17 additions and 17 deletions across 9 files. The largest line changes were in `package-lock.json` and `tests/live-server-e2e.spec.ts`.

- [2026-08-16 · 8c7407b](https://github.com/AKS1st/dsh-mermaid/commit/8c7407b7a0ca36f69b19992d629f4a4eee3b5ddb) — 0 additions and 1 deletions across 1 file. Files touched — `package.json`.

## Best practices
- **Compatibility check:** Before installing, check whether your DSH version shows a toolbar on code blocks. If it does, try the PR branch: `gh pr checkout 3` → `npm ci && npm run build` → `dsh plugin --profile web add .`.
- **Installation:** `dsh plugin --profile web add github:AKS1st/dsh-mermaid`; if pnpm reports `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED`, add the package to the profile's `pnpm-workspace.yaml` → `allowBuilds` list and retry, then run `dsh web`.
- **Security:** Do not try setting `securityLevel` to `loose` in `cordis.patch.yml`; the code rejects any value other than `strict`.

**Worked example.** Try a long Turkish label in a two-node flow. Leave one edge incomplete and verify access to the source. Check arrowheads, scrolling and whether copying yields source or image.

Related source — [lib/client.js](https://github.com/AKS1st/dsh-mermaid/blob/2708cdf2e2eb1c0cd15448c3d3d680b8fba58d48/lib/client.js).

## Alternatives
- Mermaid Live Editor (mermaid.live) — render diagrams in a separate tab with zero plugin or compatibility risk.
- DSH's built-in code block and copy button — if inline diagram rendering isn't essential.
- The `candy-Tong/dsh-mermaid` fork mentioned in PR #3 — a variant that works around the same issue by inferring the language from fence text.

## Verdict summary
- ✅ **Use if:** Your DSH version predates the code-block toolbar or you are willing to apply PR #3.
- ✅ **Use if:** You frequently generate diagrams in chat and the `strict` security model suffices.
- ❌ **Skip if:** You expect it to work out of the box after installation on current DSH.
- ❌ **Skip if:** You don't want messages submitted programmatically; the "Send to AI" button does exactly that.
