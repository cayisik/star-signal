# liquid-glass — Refractive glass controls for React

**Repo:** https://github.com/bilalgursen/liquid-glass · **Language:** TypeScript · **License:** MIT

## What does it do?
Liquid Glass UI offers glass-look interface parts for React that bend light. Buttons, tabs, menus, dialogs, toasts, date pickers, sliders and form fields are drawn in WebGL2, and they swell, merge or stretch in response to touch. Instead of installing a package you copy the files into your project with a shadcn command, so the code is yours to change. Each part is designed for a single action, such as pressing, merging, dragging or opening.

Components are named around one verb, which makes choosing easier: `GlassSlideToConfirm` is dragged, `GlassAccordion` opens by parting glass tiles, and `GlassToaster` stacks notices. `sweepPage` is not a component but a function that changes the whole page behind a wave of color. Setup is one `shadcn` command, or you can copy `src/components/liquid-glass/` by hand. Every docs page includes the exact demo source.

## Use cases
- Give the main button or tabs on a product page an eye-catching glass effect.
- Show running work such as "Deploying… → Deployed" in a single button.
- Ask for slide-to-confirm on actions that must not be triggered by accident.
- Add a floating bottom navigation bar to a mobile-style web app.
- Apply only the lens effect (`GlassLens`) to existing Radix tabs.
- Have an agent install ready-made glass components correctly.
- Let people choose date and time with spinning wheels.
- Open several search layers from one field.
- Mark a finished action with a colored page transition.

## Pros
- **A wide set:** more than 20 parts, from buttons to a date reel, each with a documentation page and live examples.
- **The code stays with you:** files are copied into your project, so a library update does not change your interface unannounced.
- **Keyboard use is considered:** most behavior is built on UI SDK; arrow keys work in toolbars and typing works in date fields.
- **Agent support:** `llms.txt` and a skill tell the agent which part to install and how.
- **There is a Turkish documentation site.**
- **MIT licensed:** usable in commercial projects.
- **It says when not to use a part:** each component page separates suitable and unsuitable places.
- **Form behavior remains:** the date wheel supports typing and the keyboard, so it is not only a visual effect.
- **Docs are made for agents too:** the build creates English and Turkish pages with Markdown and `llms.txt`.
- **Large menus stay in one body:** `GlassMenu` supports submenus, checkboxes, choices and shortcuts without stacking separate effects.

## Cons
- **Narrow setup requirements:** React 19, Tailwind CSS v4 and an `@/` alias are needed. Vue, Svelte, Solid and Angular versions are "coming soon".
- **Do not assume zero dependencies:** most parts need `@ui-sdk/core` and `@ui-sdk/react`; those that need no package are the minority.
- **It can load the graphics card:** an open report measured 55-67% system-wide GPU use on an M4 Mac mini with the demo page open ([#128](https://github.com/bilalgursen/liquid-glass/issues/128)).
- **The first interaction can stall:** on Windows, pressing while the WebGL program is being prepared may block the interface ([#191](https://github.com/bilalgursen/liquid-glass/issues/191)).
- **Readability is your job:** glass changes with the color behind it, and text can get lost over a busy photo.
- **Manual updates:** you merge fixes into the copied files yourself.
- **One person maintains it,** and there are no GitHub releases.
- **Motion does not suit everyone:** stretching and page-bending effects may bother some users; test reduced-motion settings separately.
- **There is no React Native version:** mobile app support is only an open request (#181).
- **Small design faults remain:** a select box with an empty label leaves extra space (#192).
- **Test many parts together:** each glass surface costs drawing work, so one smooth button does not prove the whole page is smooth.

## Repo health
- **Data as of 2026-12-30:** Stars: **8,427** · Forks: **479** · Open issues/PRs: **13** · Last commit: [2026-12-27](https://github.com/bilalgursen/liquid-glass/commit/64e81488d06060c6e5d3a4625a25d8fcf31afc0b) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/bilalgursen/liquid-glass)
- Assessment (2026-12-30): **active** — opened on October 29, 2026, last changed on December 27. Performance fixes are waiting as PRs. The documentation and open items were reviewed; the components were not measured locally.

## Best practices
- **Scenario:** Highlighting the main button → **How to use:** Use one or two glass parts on a page and keep the rest plain; less effect gives you both emphasis and speed.
- **Scenario:** Saving state → **How to use:** Tie the success state of `GlassActionButton` to the real server response, not a timer, and show the error state too.
- **Scenario:** Readability test → **How to use:** Try the same part over white, black and a busy photo; if contrast drops, switch to the frosted or tinted option.
- **Scenario:** Speed test → **How to use:** Check GPU use on a mid-range Windows laptop and a phone, both idle and while scrolling; also check what appears with WebGL2 disabled.
- **Scenario:** Staying current → **How to use:** Note the commit you copied and keep your own changes in separate commits.
- **Scenario:** Risky action → **How to use:** Use `GlassSlideToConfirm` for account deletion, but keep a plain button that does the same job by keyboard.
- **Scenario:** Agent setup → **How to use:** Add the skill with `npx skills add bilalgursen/liquid-glass` and ask the agent to copy files exactly instead of rewriting the glass.
- **Scenario:** Harder control test → **How to use:** Move through `GlassTabs` and `GlassButtonGroup` with only the keyboard, and check that the focus ring is clear over glass.

## Alternatives
- **shadcn/ui** — If you want a plain, broad form and interface set rather than a glass effect.
- **Radix UI** — If you will draw the look entirely yourself and only need accessible behavior.
- **CSS `backdrop-filter`** — If simple blur is enough; it does not bend light but is far lighter.
- **Motion** — If you want smooth transitions and springs without glass.
- **liquid-glass-react** — If one glass wrapper is enough and you do not need a component set.

## Verdict summary
- ✅ **Use:** If you want to highlight a few interactions with a real glass effect in an interface built on React 19 and Tailwind v4.
- ❌ **Skip:** If you use Vue/Svelte, need low GPU use on weak devices, or plan to cover the whole interface in glass.
