# dsh-mermaid — plugin that renders Mermaid code blocks in DSH web chat into SVG diagrams

**Repo:** https://github.com/AKS1st/dsh-mermaid · **Language:** TypeScript · **License:** MIT

## What does it do?
Detects mermaid code fences in chat messages and converts them into SVG diagrams. Mermaid's ~700 KB bundle is not loaded until the first diagram appears; the host half serves this file from its own `node_modules` directory at `/mermaid-dist`. Diagrams are rendered sequentially as they enter the viewport, support zoom and pan in a fullscreen overlay, and follow the light/dark theme preference.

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
- **Live (2026-12-03):** Stars: **10** · Forks: **3** · Open issues/PRs: **1** · Last push: 2026-08-18 · Latest release: none
- Last commit: **August 17, 2026** · Stars: **9** · Open issues: **1** (+1 open PR) · Latest release: **none** (no release published; `package.json` 0.5.0)
- Assessment: **stagnant** — no commits since August, and the open PR fixes an incompatibility with DSH's new code-block UI; until merged, the plugin may remain non-functional on current DSH.

## Best practices
- **Compatibility check:** Before installing, check whether your DSH version shows a toolbar on code blocks. If it does, try the PR branch: `gh pr checkout 3` → `npm ci && npm run build` → `dsh plugin --profile web add .`.
- **Installation:** `dsh plugin --profile web add github:AKS1st/dsh-mermaid`; if pnpm reports `ERR_PNPM_GIT_DEP_PREPARE_NOT_ALLOWED`, add the package to the profile's `pnpm-workspace.yaml` → `allowBuilds` list and retry, then run `dsh web`.
- **Security:** Do not try setting `securityLevel` to `loose` in `cordis.patch.yml`; the code rejects any value other than `strict`.

## Alternatives
- Mermaid Live Editor (mermaid.live) — render diagrams in a separate tab with zero plugin or compatibility risk.
- DSH's built-in code block and copy button — if inline diagram rendering isn't essential.
- The `candy-Tong/dsh-mermaid` fork mentioned in PR #3 — a variant that works around the same issue by inferring the language from fence text.

## Verdict summary
- ✅ **Use if:** Your DSH version predates the code-block toolbar or you are willing to apply PR #3.
- ✅ **Use if:** You frequently generate diagrams in chat and the `strict` security model suffices.
- ❌ **Skip if:** You expect it to work out of the box after installation on current DSH.
- ❌ **Skip if:** You don't want messages submitted programmatically; the "Send to AI" button does exactly that.
