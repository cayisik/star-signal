# skills (jakubkrehel) — 17 agent skills that audit, fix, and build interface quality

**Repo:** https://github.com/jakubkrehel/skills · **Language:** Markdown (SKILL.md + reference files) · **License:** MIT

## What does it do?
An agent skill collection written by Jakub Krehel (jakub.kr and the Interfaces magazine) that reviews, fixes, and builds product interfaces against rules. Seven `better-*` domain skills (accessibility, layout, writing, typography, color, UI polish, motion) carry knowledge; `better-interface` merges them into one ranked report; `interface-review`, `viewport-audit`, `break`, `variant`, `state-machine`, `explain-interface`, `build-design`, `afk`, and `upskill` run one-off procedures. It installs via `npx skills add jakubkrehel/skills` and also ships as the Claude Code plugin `interfaces` (v1.26.2) plus an OpenCode config that points at `skills/`.

## Use cases
- Reviewing a screen, flow, or whole interface across accessibility, layout, writing, typography, color, UI, and motion in one report (`better-interface`)
- Catching new or regressed interface problems introduced by a branch, PR, or uncommitted change (`interface-review`)
- Building UI from a Figma file or design image using the project's own tokens and components (`build-design`)
- Finding and fixing breakage at every width from phone to desktop, saving before/after screenshots (`viewport-audit`)
- Stress-testing a component across every scenario/state and generating variants (`break`, `state-machine`, `variant`)
- Working out how a site or effect was built from a live URL or screenshot (`explain-interface`); proposing new skills/hooks/automations from past sessions (`upskill`); making improvements while you are away (`afk`)

## Pros
- **Measured, evidence-demanding rules:** Not "make it nice" but exact values (radius, optical alignment, shadows, duration/easing, contrast thresholds) backed by `path/to/file:line` evidence. The "Evidence, not taste" calibration treats taste debates as non-findings while triggers like WCAG 2.2 and 320px reflow are non-negotiable failures.
- **Clear ownership and hand-off chain:** Every rule lives in one skill; domain skills hold knowledge and verb skills hold procedures. `interface-review` owns scope and classification (Introduced/Regression/Pre-existing) and hands the report to `better-interface`, which refuses to invent a scope it cannot resolve.
- **Serious engineering discipline:** CI runs `scripts/lint.mjs` + `lint.test.mjs` on every PR, checking frontmatter, README lines, invocation switches, links, required sections, mirrored texts, shared contrast thresholds, sentence length (≤30 words), punctuation, and a `plugin.json` version bump whenever `skills/` changes. Weekly dependabot with auto-merge is configured.
- **Multi-client packaging:** `skills` CLI, Claude Code plugin (`/interfaces:better-interface`), OpenCode (`opencode.json`), per-skill `agents/openai.yaml` metadata; a single Markdown copy can be vendored into a project.
- **Honest audit output:** Marks domains it could not inspect as `Not reviewed` and checks it could not run as `Not verified`; `Pre-existing` findings do not affect the verdict. `viewport-audit` installs nothing when there is no browser and only fixes what source alone proves.
- **Adoption and maintenance signal:** 14.5k stars, 582 forks, ~597k installs on skills.sh; 23 commits in the last 30 days, 4 contributors.

## Cons
- **Single-maintainer risk:** 193 of 208 contributions are the author's; a young repo created in 2026-07. Bus factor is 1 against significant star and install volume; maintenance stops if the author steps away.
- **No version tags:** No GitHub releases/tags; the only version signal is `version` inside `.claude-plugin/plugin.json` (1.26.2), and it only updates plugin users. `npx skills add` pulls from `main`; production use needs a commit SHA pin or vendoring the `skills/` folder.
- **English and web/React assumptions:** Content is entirely in English; examples lean on web, React, and CSS. Value is limited outside Tailwind-style systems, on native mobile, Flutter/Android; WCAG 2.2 thresholds do not map directly off the web.
- **Browser and tool dependency:** `viewport-audit` and `explain-interface` need `agent-browser` or Playwright already installed in the project; without them there are no screenshots or runtime verification, so evidence gets weaker.
- **Context cost and density:** 17 skills plus dozens of reference files (notably `better-motion`, `viewport-audit`, `better-accessibility` at ~10–15 KB of SKILL.md each) consume a noticeable share of context in one session. Output quality still needs human review and a well-defined scope.
- **skills.sh listing differs from the repo:** skills.sh shows 25 entries (including legacy/renamed `teardown`, `technical-drawing`, `make-interfaces-feel-better`, etc.) while the repo has 17 SKILL.md files. The 597k installs figure is a download count; there is no independent comparative quality measurement.

## Repo health
- **Data as of 2026-12-23:** Stars: **14,524** · Forks: **582** · Open issues/PRs: **6** (1 issue + 5 PRs, search API) · Last commit: **2026-12-19** · Latest release: **none** (plugin v1.26.2) · Last push: 2026-12-19 · Archived: no
- Assessment (2026-12-23): **active** — Last commit 2026-12-19; 23 commits in the last 30 days, weekly dependabot and PR lint CI are running. 5 of the open items are PRs piling up; no release tag.

## Best practices
- **Scenario:** First review of a new screen/flow → after `npx skills add jakubkrehel/skills`, tell `better-interface` the scope explicitly (screen, flow, or repo); take the single ranked report and apply findings in severity order. For change diffs, route to `interface-review` rather than `better-interface`.
- **Scenario:** Interface regression in a PR → use `interface-review` (user-invoked) to close only `Introduced`/`Regression` findings; leave correctness, security, and performance to the project's general code review. Add `viewport-audit` for width breakage, `break`/`state-machine` for every state of one component.
- **Scenario:** Design to production → build from Figma/images with `build-design` using existing tokens and components; then polish with exact values from `better-typography`, `better-colors`, `better-ui`, `better-motion`, and run the WCAG 2.2 check with `better-accessibility`.
- **Scenario:** Reverse-engineering a visual effect/animation → give `explain-interface` a live URL or screenshot; if there is no browser, follow its `no-browser` path. When adapting the recipe to your project, apply `better-motion` duration/easing values.
- **Scenario:** Pinning a version inside a project → since `npx skills add` pulls `main` every time, copy the `skills/` folder into the repo or pin a commit SHA; take updates as PRs and verify with `node scripts/lint.mjs --base origin/main` and `node --test scripts/lint.test.mjs`.
- **Scenario:** Writing your own skill in this repo's format → use `AGENTS.md` and `scripts/lint.mjs` as the spec: a two-sentence opener, a calibration line, a `Before you finish` table, ≤30-word sentences, no mirrored text, and a version bump.

## Alternatives
- **emilkowalski/skills** — Stronger on motion, animation, and "taste"; pick it when you want motion craft rather than broad interface review, accessibility/color/layout, and PR diff review.
- **Vercel web-interface-guidelines** — A one-page a11y/UX rule list; a lighter alternative when you don't want installable agent procedures, measured audit reports, and browser-based fixes.
- **anthropics/skills** — Official, document/artifact-heavy general skill set; choose it for general agent capabilities rather than interface quality.
- **mattpocock/skills** — Engineering workflow (TDD, review, PR, grilling); prefer it when you target process discipline rather than the interface.
- **W3C WCAG 2.2 + ARIA APG** — Primary reference; use it when you want to read accessibility itself as the source, not an agent layer and automated audit format.
- **Your own project skill + design tokens** — Exact alignment with brand rules and full control; choose it if you are ready to carry the curation and auditing load yourself.

## Verdict summary
- ✅ **Use:** If you want to tie accessibility, layout, typography, color, UI, and motion review in a web/React product to one ranked report, catch interface regressions in PRs, and set up a rule-based quality bar from design to production. Since it's MIT, if you can vendor the `skills/` folder and feed it your own project's tokens, it more than delivers what teams expecting lint/CI discipline in their foundation are looking for.
- ❌ **Skip:** On native mobile, Flutter, or non-web interfaces; if you expect visual/motion verification in environments where you cannot set up a browser tool (`agent-browser`/Playwright); if you require versioned releases, an SLA, and multiple maintainers; or if you want to improve your software process rather than your interface.
