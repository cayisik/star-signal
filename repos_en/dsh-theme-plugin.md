# dsh-theme-plugin — Theme studio for the DSH web UI with 5 built-in palettes and 70+ derived tokens

**Repo:** https://github.com/BeiZi6/dsh-theme-plugin · **Language:** JavaScript · **License:** MIT

## What does it do?
Injects a `<style>` block into every `index.html` served by DSH to change its color palette and fonts, and adds a live editor under **Settings → Theme Studio**. Derives over 70 semantic tokens (borders, surfaces, scrollbar, code blocks, bubbles, sidebar states) from background, foreground, and accent colors plus a contrast value. Includes five built-in palettes: `stock`, `codex-warm`, `nord`, `solarized`, `graphite`; `custom` lets you build a palette from scratch.

## Use cases
- Trying familiar palettes like Nord / Solarized / Graphite with a single click
- Setting a corporate brand color as `accent` to generate both light and dark palettes
- Enabling a translucent (frosted) sidebar
- Locking the team to a consistent look via `cordis.patch.yml`

## Pros
- Uses official extension points: `webServer.tapIndex` on the host side and `ctx.theme.overrideTokens` on the browser side. Does not patch vendor files.
- Deriving 70+ tokens from three colors requires far less maintenance than writing tokens individually; status colors (success/error/warning) preserve their stock semantics.
- Selectors are written as `html body` / `html body[data-ds-dark-theme]`, overriding the theme's static CSS variables via specificity.
- Supports both GUI and config file; GUI selections take precedence and persist in `localStorage`.
- Translucent sidebar uses the real `--dsw-specific-sidebar-fill` variable rather than a fake overlay.

## Cons
- **Very small and single-author:** 4 stars, 1 fork, 1 contributor, 23 KB repo, version `0.1.0`, zero releases, zero issues, zero tests and CI. No safety net to catch regressions.
- **Stale:** last commit was August 14, 2026; no changes since. DSH 0.2 changed typography tokens (the sibling plugin `dsh-anthropic-fonts` documents this in its README); this plugin doesn't even declare `engines.dsh`, only `node >= 22.19`.
- README says "install from the official registry" but the command it gives is `github:BeiZi6/dsh-theme-plugin`; there is no evidence of a published npm release.
- The host injects styles into every `index.html` response and embeds config values into the template; it relies on the assumption that profile configuration is trusted.
- Color controls are disabled in the `stock` preset; users expecting "customize everything" may be misled.

## Repo health
- **Live (2026-12-03):** Stars: **4** · Forks: **1** · Open issues/PRs: **0** · Last push: 2026-08-14 · Latest release: none
- Last commit: **August 14, 2026** · Stars: **4** · Open issues: **0** · Latest release: **none** (no release published; `package.json` is at 0.1.0)
- Assessment: **stale** — no commits for nearly three months, no tests/CI, and version remains at 0.1.0; should be treated as a small experimental project.

## Best practices
- **Back up:** Before installing, run `cp ~/.dsh/profiles/web/cordis.patch.yml ~/.dsh/profiles/web/cordis.patch.yml.bak`.
- **Install:** `dsh plugin --profile web add github:BeiZi6/dsh-theme-plugin` → restart with `dsh web` → Settings → Theme Studio.
- **Where to configure:** Make changes in the GUI; GUI selections override `cordis.patch.yml` values, and tweaking both at once gets confusing.
- **Contrast:** Keep it in the 60-80 range; below 40, borders and tooltip boxes disappear.

## Alternatives
- DSH's built-in theme (system / light / dark) — zero risk, only three options.
- `dsh-skin` — more built-in palettes, wallpapers, and mascots, though it has an open compatibility issue.
- `dsh-anthropic-fonts` — narrower in scope and more up-to-date if you only want typography changes.

## Verdict summary
- ✅ **Use:** If you want to quickly try a palette like Nord/Solarized or lock in a brand color via `cordis.patch.yml`.
- ✅ **Use:** If you want a translucent sidebar and font switching in one plugin, knowing there are no tests or CI.
- ❌ **Skip:** If you are looking for a long-lived, actively maintained theme infrastructure; there are 0 tests, 0 releases, and three months of inactivity.
- ❌ **Skip:** If you require documented DSH 0.2+ compatibility; there is no `engines.dsh` declaration.
