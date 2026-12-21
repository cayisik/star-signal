# dsh-anthropic-fonts — CSS plugin that switches the DSH web interface to Anthropic's proprietary fonts

**Repo:** https://github.com/Isilsolme/dsh-anthropic-fonts · **Language:** JavaScript · **License:** unclear (NOASSERTION) — code is MIT, font files are outside MIT and restricted to "personal use only"

## What does it do?
Injects a single `<style>` tag into `document.head` to override DSH's typography tokens: UI elements (sidebar, headings, buttons) become Anthropic Sans, Markdown body becomes Anthropic Serif, and code blocks become Anthropic Mono. Chinese text falls back to Noto/Source Han, and if unavailable, to system fonts. Its sole function is styling; the host side is an empty `apply()`.

## Use cases
- A familiar reading experience for eyes accustomed to the Claude interface's typography
- Reading long Markdown responses with a serif body font
- Brand-like appearance in screenshots, tutorial videos, or demo environments
- Latin fonts for Turkish/English UI with automatic fallback for Chinese content

## Pros
- Truly only changes fonts: `lib/client.js` (4.9 KB) only appends a `<style>` node; no `fetch`, `eval`, `innerHTML`, file, or shell access.
- Writes to the right layer: populates both `--dsh-font-family-text/code` for DSH 0.2 and `--dsw-font-family` for 0.1.x, so it works across both lines.
- Rebuilds heading sizes/line-heights/weights from host tokens; doesn't override DSH's "Settings → Appearance" scale setting, changing only the font family.
- Modest compatibility claims: `engines.dsh` is `>=0.1.0-rc.7 <0.3.0`; the `dshReleases` table marks only the 4 versions actually tested in a disposable profile as `compatible`, leaving the rest as `unknown`.

## Cons
- **Unclear license and bundled fonts:** GitHub reports `NOASSERTION` because `LICENSE` appends a font notice beneath the MIT text. The three `.ttf` files (Sans, Serif, Mono; ~220 KB) are Anthropic's proprietary fonts, stated as "extracted from Anthropic's web products", non-MIT, and for "personal use only". That is an author statement, not a license granted by Anthropic; installing from the repo downloads those files too. Clear risk for corporate/commercial use.
- **Not self-sufficient:** The npm package does not ship fonts. After installation, you must manually install the three fonts system-wide (double-click on Windows, Font Book on macOS) and restart the web server; uninstalling the plugin leaves the fonts on the system.
- **Version fragility:** The README notes that the DSH 0.2.1 update reverted the plugin to default fonts; the same breakage in 0.3 would appear to users as "the font didn't change."
- If DSH's built-in font fields are populated, the plugin gets overridden; users may not realize why it isn't working.
- 26 stars, 2 forks, 11 commits, 1 contributor, 0 issues, no releases. No visible channel for bug reports; README is only in Chinese and English.

## Repo health
- **Live (2026-12-03):** Stars: **37** · Forks: **3** · Open issues/PRs: **0** · Last push: 2026-11-01 · Latest release: none
- Last commit: **November 1, 2026** · Stars: **26** · Open issues: **0** · Latest release: **none** (no releases published; `package.json` is 0.3.0)
- Assessment: **maintained** — a small, actively maintained plugin that adapted to DSH 0.2 typography tokens four days ago; the risk is licensing, not technical.

## Best practices
- **Install:** `dsh plugin --profile web add dsh-anthropic-fonts` (the npm version includes no fonts) → install the fonts separately → restart with `dsh web`.
- **License check:** Do not copy the `fonts/` directory from the repo root onto corporate machines; only install the fonts if you obtained them legitimately from Anthropic's own product. The MIT-licensed code portion is separate.
- **Settings:** Leave the text/code font fields in "Settings → Appearance" **empty**; filling them causes DSH's inline variables to override the plugin's styles.
- **Uninstall:** `dsh plugin --profile web remove dsh-anthropic-fonts`; the fonts remain installed on the system.

## Alternatives
- DSH 0.2's built-in "Settings → Appearance" font fields — No plugin needed if entering your own licensed font is enough.
- Open-licensed fonts such as Inter / Source Serif 4 / JetBrains Mono — Similar look without proprietary file risks.
- `dsh-theme-plugin` or `dsh-skin` — If you want to change the color palette along with fonts.

## Verdict summary
- ✅ **Use:** On a personal machine, if you believe you have the right to use Anthropic's fonts and only want the typography changed.
- ✅ **Use:** If you're on DSH 0.2, keep the font fields empty, and want serif body + mono code styling.
- ❌ **Skip:** In a corporate, commercial, or distributed environment; the font license is unclear and the permission notice is merely an author statement.
- ❌ **Skip:** If you expect "install and it just works"; font installation is a separate step and affects the whole system.
