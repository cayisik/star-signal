# astryx — Meta's open source, fully customizable, agent-ready React design system

**Repo:** https://github.com/meta/astryx · **Language:** TypeScript · **License:** MIT

## What does it do?
Astryx is the open source beta of the design system Meta has used internally for eight years (spread across 13,000+ apps). Built on React 19+ and StyleX, it ships 150+ accessible components, 7 ready-made themes, dark mode, templates and a CLI as one package. You import pre-compiled CSS and use typed React components; you do not have to adopt StyleX or install a build plugin. The CLI writes guidance into `AGENTS.md`/`CLAUDE.md` and provides docs/templates/codemods so people and AI agents work from the same reference.

## Use cases
- Building new SaaS, dashboard, admin panel and internal-tool interfaces on React 19
- Giving coding agents like Claude Code, Codex or Cursor a consistent, documented component set
- Swapping brand colors/typography through CSS variables to create a corporate look
- Adding components incrementally to an existing Next.js / Vite / Tailwind project via `className`
- Getting accessibility (a11y) and dark mode groundwork out of the box for teams without a design system
- Quick prototyping and sandbox experiments with ready themes like `theme-neutral`, `butter`, `matcha`, `y2k`

## Pros
- Proven history: 8 years inside Meta across 13,000+ apps; 150+ components, 7 themes, dark mode and templates in one system
- MIT-licensed and free; ~932K weekly npm downloads (`@astryxdesign/core`, Dec 15–21, 2026), 37K+ stars, 2.8K forks
- No styling lock-in: CSS is precompiled, so you can override via `className` with Tailwind, CSS modules or plain CSS; migrating to StyleX is optional
- Agent-first design: `astryx init` writes a guide into `AGENTS.md`/`CLAUDE.md`; the CLI offers docs, search, templates, scaffolding and codemods (plus an MCP server)
- Easy to own: `swizzle` ejects a component's full source into your project; theming is CSS custom property overrides without forking
- Fast, transparent development: commit (2026-12-23), release v0.7.33 (2026-12-22); 13K+ merged/closed PRs and detailed release notes

## Cons
- Beta (0.x) and rapid change: v0.7.31 → v0.7.33 shipped in three days; each release brings "Know before you upgrade" behavior changes (SelectableCard indicator, FileInput size, Spinner role, etc.) and requires the `astryx upgrade --from ... --apply` codemod
- React 19+ required; `@stylexjs/stylex` is installed as a peer dependency, and the CLI needs Node 22.13+ — existing React 18 projects face an upgrade cost
- Known issue: on Chrome 133 (Android), opening a menu/popover/select/tooltip that flips to fit on screen can freeze the page (v0.7.19–v0.7.32); a fix is in progress
- Agent-workflow surprises: `init` does not create `CLAUDE.md` by default (the guide is skipped if the file doesn't exist); independent reviews noted dark mode didn't apply without passing a mode by hand and component counts are inconsistent across sources (90+/150+/153)
- Crowded PR/issue queue: 813 open items (345 issues + 468 PRs); the monorepo is large (~1.5 GB clone) with a wide surface (react-native, richtext, charts, lab)
- Single-company roadmap: MIT, but Meta steers it; parts like `lab`, `charts` and `vega` have no stable release (only `@canary`)

## Repo health
- **Data as of 2026-12-23:** Stars: **37045** · Forks: **2812** · Open issues/PRs: **813** (345 issues + 468 PRs) · Last commit: **2026-12-23** · Latest release: **v0.7.33** (2026-12-22) · Last push: 2026-12-23 · Archived: no
- Assessment (2026-12-23): **active** — created on 9 January 2026, the repo still gets commits daily; the last three releases went out in three days, with 13K+ closed PRs and a lead developer who has 4.7K commits alone. Intense development also means fast API churn.

## Best practices
- **New React 19 project + agent-heavy UI:** `npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex` and `-D @astryxdesign/cli`; run `npx @astryxdesign/cli init`, then add the `"astryx": "node node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs"` script to `package.json` so agents can call the CLI cleanly.
- **Existing Tailwind / CSS modules project:** Import the pre-compiled CSS and provide the theme via ThemeProvider; customize with `className` and theme tokens instead of migrating to StyleX.
- **Theme and brand:** Start from one of the 7 ready themes; define color/typography/radius changes as CSS custom property overrides without copying component source; use `swizzle` to eject a single component when needed.
- **Release discipline:** Pin the version; on every upgrade read the "Know before you upgrade" list in the release notes and run the `astryx upgrade --from <old> --apply` codemod; keep `lab`, `charts`, `vega` and the `@canary` tag out of production.
- **Agent workflow:** If you use Claude Code, create an empty `CLAUDE.md` before `init`; use the version-pinned CLI (`astryx docs`, `astryx component --list`) rather than the MCP server as the agent reference; refresh tests after releases that change a11y roles.
- **Watch known bugs:** Track release notes for the Chrome 133 Android freeze, and smoke-test critical popover/menu flows on your target browsers.

## Alternatives
- **shadcn/ui** — If you want a lean, Tailwind-centric set whose source lives in your project, without the React 19 requirement or theme CLI overhead
- **MUI (Material UI)** — If you want corporate support, a broad ecosystem and a mature 1.x+ API; it supports React 19 but stepping away from the Material look takes more effort
- **Ant Design** — If data-dense admin panels and ready enterprise components (Table, Form) are the priority
- **Radix UI / React Aria + Tailwind** — If you want to build accessible primitives from scratch around your own design and keep full control
- **Meta's older approach: using StyleX directly** — If you only need a styling solution and not a component library

## Verdict summary
- ✅ **Use:** If you can move to React 19 and are starting a new app where agents will write the UI, or you want an MIT-licensed, actively maintained design system with 150+ accessible components, easy CSS-variable theming and strong agent tooling.
- ❌ **Skip:** If you cannot upgrade from React 18 or older; if you need a mature 1.x library with a wide, non-breaking version range; if you lack the maintenance capacity to follow daily releases; or if known issues like the Chrome 133 Android freeze could block production.
