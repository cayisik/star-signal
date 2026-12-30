# lintapple — UI linter that audits AI-generated interfaces against design rules

**Repo:** https://github.com/gholtzap/lintapple · **Language:** JavaScript (Node.js, ESM) · **License:** MIT

## What does it do?
A linter that opens your running web app in a headless browser (Playwright), measures every element, and lists violations against the design rules in `ui-policy.json`. Findings include the rule, element, measured value, and suggested fix, and wire into CI via exit codes. The idea is that even when AI-generated features work functionally, they ship with visual bugs like wrong font sizes, tiny touch targets, or overflowing buttons—and lintapple catches these mechanically.

**Setup.** See [package.json](https://github.com/gholtzap/lintapple/blob/51a45863b960376aa54323d021bde0a206566e0d/package.json) for the declared environment. Version constraint — `node >=22`. The dependency list includes `axe-core` and `playwright`. Package scripts include `test`, `check`, `test:playwright` and `build`. Inspect what these names invoke before testing a local change.

## Use cases
- UI quality gate in AI/agent-assisted development (`lint:ui` step in CI)
- Design system compliance: allowed fonts/sizes, minimum control size (15px), minimum spacing (8px), button padding
- Accessibility: WCAG contrast (4.5:1 / 3:1), placeholder/hover/focus states (via axe-core)
- Responsive checks: overflow/clipping detection at 390×844 and 1440×900 viewports
- Copy auditing: banned marketing clichés ("seamlessly", "game-changing", etc.)
- UI assertions embedded in Playwright tests (`expectUI`)

## Pros
- Designed right for the AI era: the policy is a concise JSON file that an agent can read and follow; runs like a test in CI; "line-level errors now, not a screenshot review a day later"
- Concrete, measurable output: rule + element + measurement + suggested fix; JSON report; clear exit codes (0/1/2)
- Measurement-based layout rules: stack spacing, button groups, padding, inner/outer radius matching, alignment, digit width, text overflow (via data-ui-* markers)
- Ready-made integrations: Playwright helper, `--ready` selector, selecting existing button containers from policy (`controlContainers`)
- Sound philosophy (AGENTS.md): "fix the UI, don't relax the policy" — prevents agents from gaming the rules
- MIT + published on npm; fast release cadence (0.1.18 → 0.1.21 in its first week)

## Cons
- Very young: created October 7, 2026 (≈1 week old), v0.1.x, solo developer (all 37 commits), tiny community (8 forks, 0 watchers) — API and policy format may change
- Heavy setup: Playwright runtime dependency (browser binaries downloaded separately); requires an extra setup step in CI
- Layout checks require markup: adding `data-ui-*` attributes to components is a one-time task, but real work
- Only checks what the policy encodes: subjective aspects like visual hierarchy and aesthetics are out of scope — the "bad UI impossible" claim is aspirational; it catches measurable defects, not taste
- Opinionated default policy (banned copy list, font list) — produces false positives unless rewritten for your own design system
- Requires Node 22+ and the JS ecosystem; framework-agnostic, focused on the general DOM

## Repo health
- **Data as of 2026-12-22:** Stars: **612** · Forks: **12** · Open issues/PRs: **19** · Last commit: **2026-12-22** · Latest release: **v0.1.23** (2026-10-16) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and last push 2026-12-22 show active development, but the latest release is still v0.1.23 (2026-10-16).

**Development history.** The [30 commits examined on the default branch](https://github.com/gholtzap/lintapple/commits/51a45863b960376aa54323d021bde0a206566e0d/) span 3 distinct dates from 2026-12-22 through 2026-12-24. Of these, 16 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

## Best practices
- **Scenario:** Quality gate in agent-assisted frontend development → **How to use:** `npm install -D lintapple && npx lintapple init`; populate the policy for your own design system (fonts, sizes, viewports); add `npm run lint:ui` to CI; instruct the agent to "resolve findings by fixing the UI, never modify the policy"
- **Scenario:** UI auditing in an existing Playwright test suite → **How to use:** Add `await expectUI(page, testInfo)` once the page is ready; findings fail the test and attach the JSON report; keep both viewports in the policy
- **Scenario:** Gradual adoption → **How to use:** Start with checks that require no markup (font, contrast, control size, viewport bounds); as you mature, add `data-ui-*` markers to components and enable layout rules (stack, actions, radius, align)
- **Scenario:** Async/SPA pages → **How to use:** Pass a selector such as `--ready '[data-app-ready]'` to prevent measurement before the page is truly ready; save the JSON report as a CI artifact
- **Scenario:** Team workflow → **How to use:** Let the designer/design system owner control the policy while agents and developers conform to it; make rule-relaxation PRs visible (policy change = deliberate decision)

**Worked example.** Audit normal, disabled and focused states separately. Confirm keyboard behavior manually before generalizing from screenshots.

Related source — [bin/lintapple.ts](https://github.com/gholtzap/lintapple/blob/51a45863b960376aa54323d021bde0a206566e0d/bin/lintapple.ts).

## Alternatives
- **axe-core / Lighthouse CI** — focused on accessibility and performance; start here first if you don't have design system rules
- **ESLint (jsx-a11y) / Stylelint** — static checks at the code level; don't measure rendered UI, but faster and cheaper
- **Chromatic / Percy / Playwright toHaveScreenshot** — visual regression (pixel comparison); answers "did it change?" rather than "does it follow the rules?"
- **Manual design review** — still necessary for subjective quality (hierarchy, aesthetics); lintapple runs before it, not instead of it

## Verdict summary
- ✅ **Use:** You build frontends with AI/agents and want a measurable UI quality gate; your design system rules can be expressed in JSON; you have Playwright/CI infrastructure; you're an early adopter (v0.1.x tolerance)
- ❌ **Skip:** You need a stable, mature tool; you're looking for subjective design quality (this is a rules linter); you don't have time to add `data-ui-*` attributes to markup; you don't want to set up Playwright in CI; you won't customize the policy for your own system
