#!/usr/bin/env python3
"""Render Star Signal Open Graph cards (TR + EN, 1200x630 PNG) into web/.

Uses the project's local Fraunces, Manrope, and JetBrains Mono fonts via
Playwright Chromium so the rendered cards match the site's dark Observatory
theme with crisp typography and proper Turkish glyphs.
"""
from __future__ import annotations

import json
import pathlib
import tempfile
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
WEB = ROOT / "web"
FONTS_DIR = WEB / "fonts"
CATALOG = ROOT / "catalog.json"


def _font_css() -> str:
    return f"""
@font-face {{
  font-family: 'Fraunces';
  font-style: italic;
  font-weight: 300 900;
  src: url('file://{FONTS_DIR}/fraunces-italic-300_900-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}}
@font-face {{
  font-family: 'Fraunces';
  font-style: italic;
  font-weight: 300 900;
  src: url('file://{FONTS_DIR}/fraunces-italic-300_900-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}}
@font-face {{
  font-family: 'Fraunces';
  font-style: normal;
  font-weight: 300 900;
  src: url('file://{FONTS_DIR}/fraunces-normal-300_900-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}}
@font-face {{
  font-family: 'Fraunces';
  font-style: normal;
  font-weight: 300 900;
  src: url('file://{FONTS_DIR}/fraunces-normal-300_900-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}}
@font-face {{
  font-family: 'Manrope';
  font-style: normal;
  font-weight: 400 800;
  src: url('file://{FONTS_DIR}/manrope-normal-400_800-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}}
@font-face {{
  font-family: 'Manrope';
  font-style: normal;
  font-weight: 400 800;
  src: url('file://{FONTS_DIR}/manrope-normal-400_800-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}}
@font-face {{
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  src: url('file://{FONTS_DIR}/jetbrains-normal-400-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}}
@font-face {{
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  src: url('file://{FONTS_DIR}/jetbrains-normal-400-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}}
@font-face {{
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 500;
  src: url('file://{FONTS_DIR}/jetbrains-normal-500-latin-ext.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}}
@font-face {{
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 500;
  src: url('file://{FONTS_DIR}/jetbrains-normal-500-latin.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}}
"""


def render_html(lang: str, repo_count: int, theme_count: int, top_stars_k: int) -> str:
    if lang == "en":
        badge_top = "STAR MAP OF OPEN SOURCE"
        kicker = f"{repo_count} OPEN-SOURCE REPOS · {theme_count} THEMES · EN &amp; TR"
        headline = "Read before<br>you <em>star.</em>"
        sub = "No hype, no filler. What each repo actually does, where it breaks, and a clear Ship / Skip verdict."
        pill_use = "✓ SHIP"
        pill_skip = "× SKIP"
        pill_mcp = "MCP READY"
        url = "star-signal.winternai.workers.dev/en/"
    else:
        badge_top = "KODUN YILDIZ HARİTASI"
        kicker = f"{repo_count} AÇIK KAYNAK DEPO · {theme_count} TEMA · TR &amp; EN"
        headline = "Yıldızlamadan<br><em>önce</em> oku."
        sub = "Reklam yok, hype yok. Her repo için ne işe yarar, nerede zorlanır ve net Kullan / Kullanma kararı."
        pill_use = "✓ KULLAN"
        pill_skip = "× KULLANMA"
        pill_mcp = "MCP HAZIR"
        url = "star-signal.winternai.workers.dev"

    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<style>
{_font_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1200px;
  height: 630px;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}}
body {{
  background: #0a0d12;
  background-image:
    radial-gradient(760px 520px at 84% 24%, rgba(232, 182, 104, .16), transparent 64%),
    radial-gradient(560px 440px at 10% 90%, rgba(127, 212, 168, .08), transparent 62%);
  font-family: 'Manrope', sans-serif;
  color: #f2ead8;
  position: relative;
}}
.grid {{
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(242, 234, 216, .04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(242, 234, 216, .04) 1px, transparent 1px);
  background-size: 60px 60px;
}}
.celestial {{
  position: absolute;
  right: -30px;
  top: -15px;
  width: 600px;
  height: 660px;
}}
.wrap {{
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  padding: 58px 74px 54px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.top {{
  display: flex;
  align-items: center;
  justify-content: space-between;
}}
.brand {{
  display: flex;
  align-items: center;
  gap: 15px;
}}
.brand-name {{
  font-family: 'Fraunces', serif;
  font-size: 34px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #f2ead8;
}}
.brand-name .dot {{ color: #e8b668; margin: 0 1px; }}
.badge-top {{
  font-family: 'JetBrains Mono', monospace;
  font-size: 15px;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: #e8b668;
  border: 1px solid rgba(232, 182, 104, .32);
  background: rgba(232, 182, 104, .09);
  padding: 9px 18px;
  border-radius: 999px;
  white-space: nowrap;
}}
.center {{
  max-width: 780px;
}}
.kicker {{
  font-family: 'JetBrains Mono', monospace;
  font-size: 16px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #e8b668;
  margin-bottom: 16px;
}}
.headline {{
  font-family: 'Fraunces', serif;
  font-size: 86px;
  font-weight: 450;
  line-height: 1.01;
  letter-spacing: -0.03em;
  color: #f2ead8;
  margin-bottom: 22px;
}}
.headline em {{
  font-style: italic;
  color: #e8b668;
}}
.sub {{
  font-size: 25px;
  line-height: 1.44;
  color: #b7afa0;
  max-width: 680px;
}}
.footer {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}}
.stats {{
  display: flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}}
.pill {{
  font-family: 'JetBrains Mono', monospace;
  font-size: 18px;
  font-weight: 500;
  padding: 10px 20px;
  border-radius: 10px;
  white-space: nowrap;
}}
.pill-use {{
  color: #7fd4a8;
  background: rgba(127, 212, 168, .13);
  border: 1px solid rgba(127, 212, 168, .35);
}}
.pill-skip {{
  color: #ef8a94;
  background: rgba(239, 138, 148, .12);
  border: 1px solid rgba(239, 138, 148, .34);
}}
.pill-mcp {{
  color: #d1c8b6;
  background: rgba(242, 234, 216, .06);
  border: 1px solid rgba(242, 234, 216, .16);
}}
.url {{
  font-family: 'JetBrains Mono', monospace;
  font-size: 17px;
  color: #8f949e;
  white-space: nowrap;
}}
</style>
</head>
<body>
<div class="grid"></div>
<svg class="celestial" viewBox="0 0 600 660" fill="none">
  <circle cx="380" cy="315" r="245" stroke="#e8b668" stroke-opacity="0.18" stroke-width="1.2" stroke-dasharray="5 8"/>
  <circle cx="380" cy="315" r="172" stroke="#f2ead8" stroke-opacity="0.12" stroke-width="1.2"/>
  <circle cx="380" cy="315" r="96" stroke="#e8b668" stroke-opacity="0.22" stroke-width="1.2"/>
  <ellipse cx="380" cy="315" rx="240" ry="78" stroke="#e8b668" stroke-opacity="0.45" stroke-width="1.8" transform="rotate(-26 380 315)"/>
  <line x1="380" y1="50" x2="380" y2="580" stroke="#f2ead8" stroke-opacity="0.08" stroke-width="1"/>
  <line x1="115" y1="315" x2="590" y2="315" stroke="#f2ead8" stroke-opacity="0.08" stroke-width="1"/>
  <circle cx="380" cy="315" r="11" fill="#e8b668"/>
  <circle cx="380" cy="315" r="24" stroke="#e8b668" stroke-opacity="0.35" stroke-width="1.2"/>
  <circle cx="505" cy="202" r="5.5" fill="#7fd4a8"/>
  <circle cx="240" cy="210" r="4.5" fill="#e8b668"/>
  <circle cx="468" cy="442" r="4.5" fill="#ef8a94"/>
  <circle cx="290" cy="465" r="3.5" fill="#f2ead8" fill-opacity="0.65"/>
  <circle cx="535" cy="336" r="3" fill="#f2ead8" fill-opacity="0.5"/>
  <circle cx="218" cy="378" r="3" fill="#7fd4a8" fill-opacity="0.7"/>
  <path d="M240 210 L380 315 L505 202 M380 315 L468 442" stroke="#e8b668" stroke-opacity="0.25" stroke-width="1.2"/>
  <text x="505" y="182" text-anchor="middle" fill="#7fd4a8" font-family="JetBrains Mono, monospace" font-size="13" opacity="0.9">★ {top_stars_k}k</text>
  <text x="164" y="205" fill="#e8b668" font-family="JetBrains Mono, monospace" font-size="13" opacity="0.85">#{repo_count}</text>
</svg>
<div class="wrap">
  <div class="top">
    <div class="brand">
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="6.5" fill="#e8b668"/>
        <ellipse cx="24" cy="24" rx="20" ry="8.5" stroke="#e8b668" stroke-width="2.2" transform="rotate(-24 24 24)"/>
        <circle cx="41" cy="14" r="2.8" fill="#e8b668"/>
      </svg>
      <div class="brand-name">Star<span class="dot">·</span>Signal</div>
    </div>
    <div class="badge-top">{badge_top}</div>
  </div>
  <div class="center">
    <div class="kicker">{kicker}</div>
    <h1 class="headline">{headline}</h1>
    <p class="sub">{sub}</p>
  </div>
  <div class="footer">
    <div class="stats">
      <span class="pill pill-use">{pill_use}</span>
      <span class="pill pill-skip">{pill_skip}</span>
      <span class="pill pill-mcp">{pill_mcp}</span>
    </div>
    <div class="url">{url}</div>
  </div>
</div>
</body>
</html>"""


def main() -> None:
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    repos = catalog.get("repos", [])
    repo_count = len(repos)
    theme_count = len(set(catalog.get("themes", {}).keys()) | {"diger"})
    max_stars = max((int(r.get("stars") or 0) for r in repos), default=0)
    top_stars_k = round(max_stars / 1000)

    with tempfile.TemporaryDirectory() as tmp_dir, sync_playwright() as p:
        tmp = pathlib.Path(tmp_dir)
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        for lang in ("tr", "en"):
            html_path = tmp / f"og-card-{lang}.html"
            out_path = WEB / f"og-card-{lang}.png"
            html_path.write_text(render_html(lang, repo_count, theme_count, top_stars_k), encoding="utf-8")
            page.goto(f"file://{html_path}", wait_until="networkidle")
            page.evaluate("() => document.fonts.ready")
            page.screenshot(path=str(out_path), type="png")
            print(f"OK {out_path.relative_to(ROOT)} ({out_path.stat().st_size} bytes)")
        browser.close()


if __name__ == "__main__":
    main()
