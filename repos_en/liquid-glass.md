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
- Last commit: [2026-12-25](https://github.com/bilalgursen/liquid-glass/commit/2107a389cc0afecacc98e94c3ebb935123eea4d9) · Stars: **8233** · Forks: 465 · Open issues/PRs: 12 · Latest release: none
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
