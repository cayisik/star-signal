# dsh-skin — Plugin adding 7 preset palettes, wallpaper support, and a 奶龙 desktop mascot to the DSH web UI

**Repo:** https://github.com/KinGao294/dsh-skin · **Language:** JavaScript · **License:** MIT

## What does it do?
Registers 7 curated palettes into DSH's theme runtime and adds three rows under **Settings → General**: skin selection, wallpaper (opacity/blur/fit), and a draggable dragon mascot. Palettes override the `--dsw-alias-*` layer; the main canvas and sidebar become translucent so the wallpaper shows through, while message cards stay opaque. The mascot tracks the agent's state (idle → thinking → working → done → sleeping).

## Use cases
- Dark theme variants: `skin-ocean`, `skin-graphite`, `skin-forest`, `skin-sunset`, `skin-midnight` (pure black OLED)
- Light themes: `skin-paper`, `skin-sakura`
- Personalizing the workspace with a desktop wallpaper or video background
- Keeping an eye on the agent's "working / done" state at a glance during long tasks

## Pros
- The 7 palettes are namespaced with the `skin-*` prefix; they don't clash with official `sakura` / `graphite` themes, and legacy unprefixed IDs are migrated on read.
- Overrides only alias tokens; keeping inner surfaces opaque is the right call for readability.
- The wallpaper sits on a fixed `z-index: -1` layer; it only shows through the translucent canvas and sidebar without sitting behind text.
- The mascot is purely inline SVG — no extra assets, network requests, or dependencies; scales between 64–180 px.
- Very detailed README: documents which API is used, `localStorage` keys, and DSH's `WEB_SETTINGS_NAMESPACES` limit.
- 17 stars / 7 forks; small but visible interest. MIT-licensed, 99 KB.

## Cons
- **Likely fails to load on current DSH:** `lib/client.js` still requires `@deepseek-ai/dsh-client-runtime/client`. Open PR #20 (September 7, 2026) shows that this package was removed in DSH 0.1.3 and the plugin fails to open with a "module table" error; the fix has gone unmerged for two months.
- **Persistence claim doesn't hold up in practice:** issue #15 reports the skin disappearing on restart in 0.3.1 (the 80 ms re-apply is insufficient; raising it to 500 ms fixes it). Issue #18 explains that the desktop app uses a different port on each launch, `localStorage` is isolated per port, and that's why the wallpaper gets wiped.
- 4 open issues + 1 open PR with no response to any of them; issue #19 is just a directory listing invitation.
- Local wallpaper images are written to `localStorage` as data URLs up to 2 MB; once the browser quota (~5 MB) is full, saves fail silently.
- The mascot is non-functional and takes up screen space. No Turkish UI.

## Repo health
- **Live (2026-12-03):** Stars: **19** · Forks: **7** · Open issues/PRs: **4** · Last push: 2026-08-18 · Latest release: none
- Last commit: **August 18, 2026** · Stars: **17** · Open issues: **4** (+1 open PR) · Latest release: **none** (no release published; `package.json` 0.4.0)
- Assessment: **stagnant** — no commits since August, an open PR carries a critical compatibility fix, and two reported persistence bugs remain unanswered.

## Best practices
- **Installation:** `dsh plugin --profile web add -w /path/dsh-skin` — `-w` is required; plain `add` throws `ERR_PNPM_ADDING_TO_ROOT` due to `pnpm-workspace.yaml` in the profile. Then run `dsh web`.
- **Compatibility:** If you are on DSH 0.1.3+, apply PR #20 first (`gh pr checkout 20`, change the `inject` field in `package.json` to `@deepseek-ai/dsh-client-store`), otherwise the plugin won't load at all.
- **Wallpaper:** Use an `https://` URL instead of a local file; data URLs fill the storage quota and cause settings to disappear silently.

## Alternatives
- `dsh-theme-plugin` — more flexible color/token customization, no wallpaper or mascot; appears less coupled to the newer DSH line.
- DSH's built-in theme setting (system / light / dark) — zero risk, three options.
- `dsh-anthropic-fonts` — narrower scope if you only want to change typography.

## Verdict summary
- ✅ **Use if:** You run `dsh web` on a fixed port, don't mind applying PR #20, and like the preset palettes.
- ✅ **Use if:** You supply the wallpaper via an external URL and turn off the mascot.
- ❌ **Skip if:** You expect persistent wallpaper/skin in the desktop app; a known, unfixed limitation.
- ❌ **Skip if:** You want it to work effortlessly out of the box on current DSH.
