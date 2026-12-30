# dsh-theme-plugin — Theme studio for the DSH web UI with 5 built-in palettes and 70+ derived tokens

**Repo:** https://github.com/BeiZi6/dsh-theme-plugin · **Language:** JavaScript · **License:** MIT

## What does it do?
Injects a `<style>` block into every `index.html` served by DSH to change its color palette and fonts, and adds a live editor under **Settings → Theme Studio**. Derives over 70 semantic tokens (borders, surfaces, scrollbar, code blocks, bubbles, sidebar states) from background, foreground, and accent colors plus a contrast value. Includes five built-in palettes: `stock`, `codex-warm`, `nord`, `solarized`, `graphite`; `custom` lets you build a palette from scratch.

**Setup.** See [package.json](https://github.com/BeiZi6/dsh-theme-plugin/blob/b3e7e143532c4b6df71da753d2336bb018949d2a/package.json) for the declared environment. Version constraint — `node >=22.19.0`. The dependency list includes `@deepseek-ai/schemastery`.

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
- **Data as of 2026-12-22:** Stars: **4** · Forks: **1** · Open issues/PRs: **0** · Last commit: **2026-08-14** · Latest release: **none** · Last push: 2026-08-14 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit and last push 2026-08-14, no release published (package.json 0.1.0); a small experimental project with 4 stars/1 fork, untouched for four months.

**Development history.** The [6 commits examined on the default branch](https://github.com/BeiZi6/dsh-theme-plugin/commits/b3e7e143532c4b6df71da753d2336bb018949d2a/) fall on a single date, 2026-08-14. Of these, 0 have multiple parents. Initial upload fixes are a weak predictor of future response times.

- [2026-08-14 · b3e7e14](https://github.com/BeiZi6/dsh-theme-plugin/commit/b3e7e143532c4b6df71da753d2336bb018949d2a) — 126 additions and 0 deletions across 2 files. Files touched — `README.zh-CN.md` and `README.md`.

- [2026-08-14 · 7ac323f](https://github.com/BeiZi6/dsh-theme-plugin/commit/7ac323f6b5651282c2120702636b9a5779101d08) — 81 additions and 50 deletions across 1 file. Files touched — `README.md`.

- [2026-08-14 · 50526cd](https://github.com/BeiZi6/dsh-theme-plugin/commit/50526cd4521c5ff35eed769382869ee601155aaa) — 4 additions and 20 deletions across 1 file. Files touched — `README.md`.

## Best practices

**Checking interface behavior across environments**

Save the initial Theme Studio palette and compare derived colors against that baseline. Capture a baseline at default scale. Adjust only one setting at a time. Zoom, width and input method can interact. Note automatic scale changes when switching displays and distinguish physical pixels from logical width in screenshots.

Apply a preset and reload. In a test profile set conflicting values in the file and GUI. Note which wins at startup before transferring preferences. After host updates, recheck selected tabs, menus and errors for shared token changes.

- **Back up:** Before installing, run `cp ~/.dsh/profiles/web/cordis.patch.yml ~/.dsh/profiles/web/cordis.patch.yml.bak`.
- **Install:** `dsh plugin --profile web add github:BeiZi6/dsh-theme-plugin` → restart with `dsh web` → Settings → Theme Studio.
- **Where to configure:** Make changes in the GUI; GUI selections override `cordis.patch.yml` values, and tweaking both at once gets confusing.
- **Contrast:** Keep it in the 60-80 range; below 40, borders and tooltip boxes disappear.

**Worked example.** After changing the accent, compare selected tabs, disabled buttons and errors. Derived tones may merge against dark backgrounds. Tab through each panel to check focus visibility before sharing a palette.

Related source — [client.js](https://github.com/BeiZi6/dsh-theme-plugin/blob/b3e7e143532c4b6df71da753d2336bb018949d2a/client.js).

**Scope.** We inspected [README.md](https://github.com/BeiZi6/dsh-theme-plugin/blob/b3e7e143532c4b6df71da753d2336bb018949d2a/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
- DSH's built-in theme (system / light / dark) — zero risk, only three options.
- `dsh-skin` — more built-in palettes, wallpapers, and mascots, though it has an open compatibility issue.
- `dsh-anthropic-fonts` — narrower in scope and more up-to-date if you only want typography changes.

## Verdict summary
- ✅ **Use:** If you want to quickly try a palette like Nord/Solarized or lock in a brand color via `cordis.patch.yml`.
- ✅ **Use:** If you want a translucent sidebar and font switching in one plugin, knowing there are no tests or CI.
- ❌ **Skip:** If you are looking for a long-lived, actively maintained theme infrastructure; there are 0 tests, 0 releases, and three months of inactivity.
- ❌ **Skip:** If you require documented DSH 0.2+ compatibility; there is no `engines.dsh` declaration.
