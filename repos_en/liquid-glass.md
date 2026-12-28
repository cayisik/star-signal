# liquid-glass — Refractive glass controls for React

**Repo:** https://github.com/bilalgursen/liquid-glass · **Language:** TypeScript · **License:** MIT

## What does it do?
Buttons, tabs and sliders drawn with WebGL2 respond to input. GlassTabs moves a lens to the selected tab.

## Use cases
- Show save progress.
- Build a view switcher.
- Style a link as glass.

## Pros
- Source files are editable locally.
- GlassLens works with existing Radix tabs.
- Turkish documentation is available.

## Cons
- Setup assumes React 19, Tailwind v4 and an @/ alias.
- Some controls require UI SDK.
- Rendering needs separate checks with WebGL2 disabled.

## Repo health
- **Data as of 2026-12-28:** Stars: **8,295** · Forks: **470** · Open issues/PRs: **9** · Last commit: [2026-12-27](https://github.com/bilalgursen/liquid-glass/commit/64e81488d06060c6e5d3a4625a25d8fcf31afc0b) · Latest release: none · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/bilalgursen/liquid-glass)
- Assessment (2026-12-28): Recently updated. Record the source commit as there are no GitHub releases.

## Best practices
- **Scenario:** Readability → **How to use:** Test tinted buttons over light and dark photos.
- **Scenario:** Saving → **How to use:** Tie the GlassActionButton success state to server confirmation.

## Alternatives
- **Radix UI** — primitives for custom styling.
- **shadcn/ui** — broader form controls.

## Verdict summary
- ✅ **Use:** You want glass effects for selected React interactions.
- ❌ **Skip:** You need Vue support or CSS-only rendering.
