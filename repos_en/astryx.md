# astryx — Meta's open source, fully customizable, agent-ready React design system

**Repo:** https://github.com/meta/astryx · **Language:** TypeScript · **License:** MIT

## What does it do?
Astryx is the open source beta of the design system Meta has used internally for eight years (spread across 13,000+ apps). Built on React 19+ and StyleX, it ships 150+ accessible components, 7 ready-made themes, dark mode, templates and a CLI as one package. You import pre-compiled CSS and use typed React components; you do not have to adopt StyleX or install a build plugin. The CLI writes guidance into `AGENTS.md`/`CLAUDE.md` files and provides docs/templates/codemods so people and AI agents work from the same reference.

## Use cases
- Building new SaaS, dashboard, admin panel and internal-tool interfaces on React 19
- Giving coding agents like Claude Code, Codex or Cursor a consistent, documented component set
- Swapping brand colors/typography through CSS variables to create a corporate look
- Adding components incrementally to an existing Next.js / Vite / Tailwind project via `className`
- Getting accessibility (a11y) and dark mode groundwork out of the box for teams without a design system
- Quick prototyping and sandbox experiments with ready themes like `theme-neutral`, `butter`, `matcha`, `y2k`

## Pros
- Proven history: 8 years inside Meta across 13,000+ apps; 150+ components, 7 themes, dark mode and templates in one system
- MIT-licensed and free; 38,029 stars and 2,886 forks show large community interest, with a daily release cadence (v0.7.36 on December 25)
- No styling lock-in: CSS is precompiled, so you can override via `className` with Tailwind, CSS modules or plain CSS; migrating to StyleX is optional
- Agent-first design: `astryx init` writes guidance into `AGENTS.md`/`CLAUDE.md`; the CLI offers docs, search, templates, scaffolding and codemods (plus an MCP server)
- Easy to own the source: `swizzle` ejects a component's full source into your project; theming is CSS custom property overrides without forking
- Open internals: components are built to be composed at any level rather than locked behind a closed top-level API, and you can take the source when you need to go deeper

## Cons
- Beta (0.x) and rapid change: v0.7.33 → v0.7.36 shipped in a few days; each release can bring behavior changes and require the `astryx upgrade --from ... --apply` codemod, so APIs can break
- React 19+ is required; `@stylexjs/stylex` is installed as a peer dependency and the CLI needs Node 22.13+ — existing React 18 projects face an upgrade cost
- Crowded queue: 712 open issues, and the monorepo surface is wide (react-native, richtext, charts, lab)
- Agent-workflow surprises: `init` does not create `CLAUDE.md` by default (the guide is skipped if the file doesn't exist), and independent reviews noted dark mode did not apply without passing a mode by hand
- Single-company roadmap: MIT, but Meta steers it; parts like `lab`, `charts` and `vega` have no stable release (only `@canary`), and `lab` is not published to npm
- Release discipline required: without pinning, daily releases can change behavior (a11y roles, component indicators), so tests must be refreshed on every upgrade

## Repo health
- **Data as of 2026-12-27:** Stars: **38029** · Forks: **2886** · Open issues: **712** · Last commit: [2026-12-27](https://github.com/meta/astryx/commit/556c3451cd7c2abbbceb03766b959d7767701dbf) · Latest release: [v0.7.36](https://github.com/meta/astryx/releases/tag/v0.7.36) (2026-12-25) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/meta/astryx)
- Assessment (2026-12-27): **active** — created on 9 January 2026, the repo is still committing today (December 27), with v0.7.36 released two days ago; intense development also means fast API churn.

## Best practices
- **Scenario:** New React 19 project + agent-heavy UI → **How to use:** Install `@astryxdesign/core`, `@astryxdesign/theme-neutral` and `@stylexjs/stylex`, plus `@astryxdesign/cli` as a dev dependency; run `npx @astryxdesign/cli init`, then add the `"astryx": "node node_modules/@astryxdesign/cli/clients/cli/bin/astryx.mjs"` script to `package.json` so agents can call the CLI cleanly
- **Scenario:** Existing Tailwind / CSS modules project → **How to use:** Import the pre-compiled CSS and provide the theme via ThemeProvider; customize with `className` and theme tokens instead of migrating to StyleX
- **Scenario:** Theme and brand → **How to use:** Start from one of the 7 ready themes; define color/typography/radius changes as CSS custom property overrides without copying component source, and use `swizzle` to eject a single component when needed
- **Scenario:** Release discipline → **How to use:** Pin the version; on every upgrade read the "Know before you upgrade" list in the release notes and run the `astryx upgrade --from <old> --apply` codemod; keep `lab`, `charts`, `vega` and the `@canary` tag out of production
- **Scenario:** Agent workflow → **How to use:** If you use Claude Code, create an empty `CLAUDE.md` before `init`; use the version-pinned CLI (`astryx docs`, `astryx component --list`) rather than the MCP server as the agent reference, and refresh tests after releases that change a11y roles

## Alternatives
- **shadcn/ui** — If you want a lean, Tailwind-centric set whose source lives in your project, without the React 19 requirement or theme CLI overhead
- **MUI (Material UI)** — If you want corporate support, a broad ecosystem and a mature 1.x+ API; it supports React 19 but stepping away from the Material look takes more effort
- **Ant Design** — If data-dense admin panels and ready enterprise components (Table, Form) are the priority
- **Radix UI / React Aria + Tailwind** — If you want to build accessible primitives from scratch around your own design and keep full control

## Verdict summary
- ✅ **Use:** If you can move to React 19 and are starting a new app where agents will write the UI, or you want an MIT-licensed, actively maintained design system with 150+ accessible components, easy CSS-variable theming and strong agent tooling.
- ❌ **Skip:** If you cannot upgrade from React 18 or older; if you need a mature 1.x library with a wide, non-breaking version range; or if you lack the maintenance capacity to follow daily releases.
