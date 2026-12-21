# anatomy — An agent skill that draws an idea as a "working machine" (isometric, interactive, print-ready)

**Repo:** https://github.com/wheresryan22/anatomy · **Language:** JavaScript (+ TypeScript, CSS) · **License:** MIT

## What does it do?
An agent skill (Claude Code, Antigravity, OpenCode, Codex, MiniMax Code): you give it a one-line idea, the agent invents a physical machine representing how that idea works, and draws it as an interactive isometric SVG — a "desktop device" whose parts you can drag and press, with a live readout screen. Example: "How does an LRU cache evict?" → a lock; "How does a token bucket work?" → a valved tank. Includes WebGL shaders (fire, water, light), beta 3D rotation, and now A4/Letter PDF export. Output is generated locally with zero npm dependencies.

## Use cases
- Explanatory figures for docs/blogs/landing pages (where Mermaid falls flat).
- Training/presentation materials; new: A4/Letter PDF as poster, technical drawing, and two-page explainer.
- Explaining technical concepts through physical metaphors (DNS, mutex, connection pool, TCP handshake...).
- Interactive explainer components for React/Next.js sites.
- WebGL/shader visualizations (fire, smoke, water, caustics, lamp light).
- "How the product works" marketing visuals and publishing figures to the community gallery.

## Pros
- **Distinctive, consistent output:** recognizable machines rather than boxes+arrows; the style relies on the skill's craft rules, not the model.
- **Solid engineering:** zero npm dependencies (Node built-ins only); geometry audit (`--audit` — no pipe clips through anything, every end seats into a socket), screenshot/line-endpoint checks, 3D orbit audit; CI included.
- **Multiple outputs:** standalone HTML, single `.svg`, React/Next component; light/dark mode; 5 themes + color overrides via tokens.
- **New print pipeline:** vector PDFs via `scripts/print.mjs` in poster / technical drawing / detailed explainer formats, complete with the figure's parts list and counts.
- **Broad example library:** 9 figures under `examples/` (dial-indicator ~300 lines, arcade-cabinet ~240 solids, raptor-engine 11 assemblies); community gallery (`anatomy-community`, 90 stars) and PR submission via `publish.mjs`.
- **Agent coverage:** Claude Code, Antigravity, OpenCode, Codex, MiniMax Code; `npx skills add` or git clone; MIT.

## Cons
- **Maintenance has stalled (main risk):** last commit **Oct 18, 2026**; no code in 18 days. 56 open PRs (oldest Oct 13), 15 open issues, no releases since v1.1.0 (Oct 12); changes are piling up under "Unreleased" in CHANGELOG.
- **Slow and token-expensive:** the skill is intentionally slow; building Raptor takes minutes, a 30-part 3D orbit audit takes 15–20 min, and a full figure takes a long session. The 30–90 min time estimate was removed from the README because it wasn't accurate (#41).
- **3D is beta:** the 380-part stress test runs at ~20 fps at 1440px, and 13–15 fps on constrained mobile profiles; not yet proven in a production figure.
- **Not a charting library:** no axes, series, or data plots; doesn't draw people, faces, or maps. Abstract ideas without a mechanism come out weak.
- **Setup friction:** the skill requires Node 20.10+, `npx skills` CLI 22.20+, headless Chrome, and (for React output) React 18+; if the Codex sandbox blocks Chrome, verification checks fail.
- **Requires a strong model:** in community trials, weak/local models failed to produce real figures; the skill won't rescue a weak model.
- **Numbers need verification:** the figure's readout display relies on a small model written by the main model; verify before putting it in front of customers.
- **Install size:** ~10 MB including examples; there is also quality noise in the issue tracker (like #141 "AI business value report" titles).

## Repo health
- **Live (2026-12-03):** Stars: **30,259** · Forks: **2,581** · Open issues/PRs: **72** · Last push: 2026-10-18 · Latest release: **v1.1.0** (2026-10-12)
- Last commit: **Oct 18, 2026** · Stars: **24,998** · Forks: 2,081 · Open issues: **15** (71 includes PRs) · Open PRs: **56**
- Latest release: **v1.1.0 (Oct 12, 2026)**, 2 total · 153 commits · 13 contributors · Created Oct 8, 2026 · ~12.8 MB
- Assessment: **stalled post-launch** — 153 commits and 25k stars in the first 10 days, zero commits in the last 18 days; PRs/issues are piling up and no new releases are shipping. New features (print, Antigravity/MiniMax) live only on main, untagged.

## Best practices
- **Scenario:** Figure for blog/docs → **How to use:** `/anatomy "<idea> + real numbers"` (TTL 60s, 10 connections) + specify where it will live (standalone HTML / .svg / React) and the theme; "state the idea, not the drawing" — let the skill invent the machine.
- **Scenario:** Print/presentation → **How to use:** After generating the figure, ask for a "printable version" or run `node scripts/print.mjs examples/raptor-engine/sheet.mjs --format all`; check all three formats (poster/technical drawing/detailed) separately (overflowing pins fan out with hairline leaders, and the script errors if page bounds are exceeded).
- **Scenario:** Production-ready figure → **How to use:** Play with the first output and give feedback on "what feels off"; verify numbers on the readout display; inspect `--audit` and `capture.mjs`/`lines.mjs` outputs; allocate a strong frontier model and token budget.
- **Scenario:** Consistent visual language → **How to use:** Pick one of the 5 themes, override colors with `tokens`, and keep the same theme across the set — since the style comes from the skill, results stay consistent.
- **Scenario:** Community/gallery → **How to use:** Open the closest example under `examples/`; submit a good figure as a PR with "publish this figure to the Anatomy community gallery" (the tool also attaches time and token logs).
- **Scenario:** Installation → **How to use:** `npx skills add wheresryan22/anatomy -g -a claude-code` (or `-a antigravity|opencode|codex|minimax-code`); since releases aren't shipping, pin `main` or a commit SHA.

## Alternatives
- **Mermaid / D2 / PlantUML** — fast, standard, doc-embedded diagrams; if you want structural charts.
- **Excalidraw / Figma (hand-drawn)** — full control and brand alignment; slow to produce and not reproducible.
- **Asking an agent directly for an "isometric drawing"** — chart-like output in minutes; sufficient if craft consistency isn't needed.
- **Other diagram skills** — different visual languages; if you don't want machine-based storytelling.
- **anime.js / GSAP + SVG** — if you want to code your own interactive figure; full control, along with the time cost.

## Verdict summary
- ✅ **Use:** If you use Claude Code (or Antigravity/OpenCode/Codex/MiniMax Code), regularly explain systems, and want "one striking figure"; if print/PDF or a consistent visual language matters; if you can accept the time and token cost; and if you'll keep the figure in your own repo.
- ❌ **Skip:** If you need fast, cheap output; if you expect charts/data visualizations or drawings of people/maps; if you use a weak/local model; if you plan to ship 3D to production today; or if you want maintenance guarantees and regular releases (no commits in 18 days, 56 PRs backed up).
- ↻ **2026-12-03 check:** stagnation has deepened: no commits since Oct 18 (46 days), still on v1.1.0; stars 24,998 → **30,259**, 72 open issues/PRs. Assessment still stands.
