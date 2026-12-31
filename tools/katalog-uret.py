#!/usr/bin/env python3
"""repos/*.md -> catalog.json + KATALOG.md

Her analiz dosyasindan baslik, repo URL'si, dil/lisans, "Ne ise yarar" ozeti,
kullanim alanlari, karar ozeti ve repo sagligi cikarilir; tema eslemesiyle
gruplanir. Kaynak her zaman repos/ altindaki analizlerdir; bu script yalnizca
turev katalog uretir.

Kullanim (arsiv kokunde):
    python3 tools/katalog-uret.py            # yaz
    python3 tools/katalog-uret.py --dry-run  # yalnizca rapor
"""
import argparse
import datetime as dt
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPOS = ROOT / "repos"
CATALOG_JSON = ROOT / "catalog.json"
CATALOG_MD = ROOT / "KATALOG.md"

THEMES = {
    "ses": ("Ses ve konuşma", "TTS, STT, dikte, ses analizi ve üretimi"),
    "video": ("Video ve animasyon", "Kodla video, render, motion design"),
    "tasarim": ("Tasarım ve arayüz", "UI/UX becerileri, tema, görsel kalite"),
    "finans": ("Finans ve trading", "Analiz, backtest, işlem botları"),
    "guvenlik": ("Güvenlik ve OSINT", "Denetim, iz avı, keşif"),
    "web": ("Web arama ve tarayıcı", "Arama, scraping, tarayıcı otomasyonu"),
    "hafiza": ("Hafıza ve bilgi tabanı", "Ajan hafızası, RAG, doküman arama, ikinci beyin"),
    "veri": ("Model ve veri", "ML modelleri, çıkarım, veri işleme"),
    "ajan": ("Ajan becerileri ve harness", "Beceriler, metod paketleri, orkestrasyon, terminal"),
    "medya": ("Medya ve dosya", "İndirme, dönüştürme, transfer"),
    "sistem": ("Sistem ve macOS", "Masaüstü, terminal, sistem araçları"),
    "ofis": ("Doküman ve ofis", "Kelime işlemci, PDF, diyagram"),
    "dsh": ("DSH eklentileri", "DeepSeek Harness arayüz ve işlev eklentileri"),
}

THEME_BY_SLUG = {}
for _theme, _slugs in {
    "ses": "betterwispr crisperwhisper-turkce-kelime-zamani voxcpm2-turkce-ses-tasarimi earshot voicestudio TTS",
    "video": "claude-2D-animation ClaudeAnimationBase awesome-opus5-5-videos cinecode editonny explainroo hyperframes "
             "hyperframes-vs-motionmaxxing manimgx motion2code motionmaxxing opus-video-prompts dsh-media-desk "
             "yumurta-stili VideoTurko",
    "tasarim": "ai-iso-skill anatomy chat-demo claude-drawing-skill claude-skill emilkowalski-skills hairline hallmark impeccable "
               "juliobsz-skills lintapple lucian-uxui-prompt scroll-craft",
    "finans": "TradingAgents Vibe-Trading Kronos daily_stock_analysis day-trader-skill trader-skill "
              "freqtrade tick-stock-panel OpenBB aurelio-finance",
    "guvenlik": "sherlock Zero-Breach-Toolkit zero-breach rea security-audit-skill",
    "web": "Agent-Reach playwright-cli playwright-mcp last30days-skill new-term-radar scrapling openreply "
           "reverse-api-engineer firecrawl-blood",
    "hafiza": "agentmemory claude-mem avenoxbeyin dsh-memory dsh-memento dsh-auto-memory WeKnora DigUp "
              "tolaria jev-doc-search",
    "veri": "DeepInfer MemT-1.0 OXR laya ollaya vegaml harness2 tsrs z-image-turbo-pascal-4gb",
    "ajan": "aegis agent-skills skills andrej-karpathy-skills ECC tstack sphinx jcode cmux harp omux cindy "
            "reason-network thinkrail git-ai replica-skill app-store-connect-cli-skills ai-job-search "
            "claude-seo claude-show-your-work openbot openmuse OpenDots RSI-Anything humanizer instagram-agent-skill "
            "claude-code-aso-skill content-skills ponytail marketingskills claude-skills-edited "
            "herdr t3code i-have-adhd orca",
    "medya": "youtube-dl-gui hatchzip owly",
    "sistem": "RemoveMacAI finder-menu ftop tendedero cleanyourtv omarchy Reminal CCBaga simslim Glint",
    "ofis": "wordcraft pele",
    "dsh": "dsh-agent-conductor dsh-agent-sticky-note dsh-agents-notch dsh-anthropic-fonts dsh-auto-review "
           "dsh-better-sidebar dsh-composer-expand dsh-context dsh-desk-pet dsh-file-mentions dsh-guizang-design "
           "dsh-hud dsh-im dsh-lark-link dsh-meow-cachebilling dsh-mermaid dsh-milestone dsh-openpencil "
           "dsh-output-styles dsh-plugin-choice-refresh dsh-skill-picker dsh-skin dsh-spotlight "
           "dsh-status-rotator dsh-theme-plugin dsh-tui dsh-vision-toolkit dsh-workflow taskfold DS-Bot "
           "dsh-web dsh-prompt-optimizer",
}.items():
    for _slug in _slugs.split():
        THEME_BY_SLUG[_slug] = _theme

# 2026-12-21: toplu 100 repo turunda eklenen slug'lar (+ onceden eslenmemis 4 kayit)
for _theme, _slugs in {
    "ajan": "deepseek-harness craft-anything grok-build experiential artemis qm codex-chatgpt-web no-ai-slop "
            "FreeHand Octop open-seo-mcp-claude-skills crm rakazo anti-slop treg goutoujunshi SoduWork "
            "universal-modder context-mode monid goose",
    "dsh": "dsh-our-free-model awesome-dsh-plugin dsh-superagent-prototype dsh-purge dsh-wallpaper-engine",
    "video": "hypit Concat video-shotcraft rea-video ffmpeg-skill pixelfx stickman-video-director open-higgsfield "
             "openfilm youtube-agent-skill effectcraft cinetic",
    "tasarim": "photocraft sculta unslop solidcraft Compositor ai-design-skills Codex-Dream-Skin rune vectorcraft "
               "scroll-world m3e-canvas ai-pose-gallery-zh mutracer",
    "guvenlik": "gods-eye-view watermarks-remover codex-security Claude-Cage",
    "web": "jev-ultrafast Turnitout-Humanizer AIHOT everything",
    "hafiza": "HowToLiveBetter xerj learnharness openwiki cdyforever-how-to-live-better",
    "veri": "kimi-k3-in-c hydradb cn-math-taxonomy Edge0 kev arc-task-gen",
    "medya": "Filee misterdownloadmanager peach HGhub YunX",
    "ofis": "pdfcraft anydoc",
    "sistem": "freefall Argus rattle openGym DroidDeck Arke phonebox nxnative rust-anything vodka openidea rscode "
              "tailremote aws-emulator NX2Apple tinycast nectarlink TelemetryCleaner android-ad-cleaner",
}.items():
    if _theme in THEMES:
        for _slug in _slugs.split():
            if _slug in THEME_BY_SLUG and THEME_BY_SLUG[_slug] != _theme:
                raise SystemExit(f"tema cakismasi: {_slug} ({THEME_BY_SLUG[_slug]} vs {_theme})")
            THEME_BY_SLUG[_slug] = _theme
    else:
        raise SystemExit(f"bilinmeyen tema: {_theme}")

# 2026-12-23: tek tek gelen 7 repo icin tema eslemesi
for _theme, _slugs in {
    "ajan": "superpowers icm-architect DeskDive",
    "tasarim": "astryx jakubkrehel-skills ui-skills",
    "guvenlik": "Claude-BugHunter",
    "veri": "magnitude",
    "web": "modern-web-guidance-src",
    "ofis": "univer",
    "video": "ashen-engine explainer-video toolkit-video-ia claude-youtube",
    "ses": "voicebox",
}.items():
    for _slug in _slugs.split():
        if _slug in THEME_BY_SLUG and THEME_BY_SLUG[_slug] != _theme:
            raise SystemExit(f"tema cakismasi: {_slug} ({THEME_BY_SLUG[_slug]} vs {_theme})")
        THEME_BY_SLUG[_slug] = _theme

# 2026-12-27: colab-dashboard tek repo tema eslemesi
for _theme, _slugs in {
    "veri": "colab-dashboard",
}.items():
    for _slug in _slugs.split():
        if _slug in THEME_BY_SLUG and THEME_BY_SLUG[_slug] != _theme:
            raise SystemExit(f"tema cakismasi: {_slug} ({THEME_BY_SLUG[_slug]} vs {_theme})")
        THEME_BY_SLUG[_slug] = _theme

# 2026-12-27: wingmode tek repo tema eslemesi
for _theme, _slugs in {
    "sistem": "wingmode smooth pectin iosmux naimer-keyboard phonebox-dekko cat-cursor",
    "ses": "Psyflow speechless voice-disco-codex firing-order dardo",
    "ajan": "alma cli-kit OpenFactory botstack madison piratecontextprotocol",
    "tasarim": "Reyk good-rag blood-native paywall-expert talktofit-3d-exercises",
    "ofis": "darkline hyperbox textglide",
    "video": "bloodshot viral-hook-launch",
    "web": "native-kit slop-sans-extension",
    "veri": "inferrax Last-Drop project-genesis loop0",
    "guvenlik": "Chronos-OSINT",
}.items():
    for _slug in _slugs.split():
        if _slug in THEME_BY_SLUG and THEME_BY_SLUG[_slug] != _theme:
            raise SystemExit(f"tema cakismasi: {_slug} ({THEME_BY_SLUG[_slug]} vs {_theme})")
        THEME_BY_SLUG[_slug] = _theme

# 2026-12-27: 35 repo
for _theme, _slugs in {
    "sistem": "blood kuku-remote ChipCell jillclimb hypermouse skyfall freedive",
    "hafiza": "spannercg grove",
    "ses": "wingsuit notype hover tempu echo TerpPilot",
    "web": "webxtract proxy-server",
    "veri": "P-Accept NemoSand Harmonic-Reasoning",
    "tasarim": "open-ui UiUi caldera gym3d slopsans",
    "ofis": "inboxctl tables papero-engine",
    "ajan": "bento Ui_Nexus_Agent patchbay satoshi-portal",
    "video": "prisma-render antitype",
    "medya": "Rustyrar"
}.items():
    for _slug in _slugs.split():
        if _slug in THEME_BY_SLUG and THEME_BY_SLUG[_slug] != _theme:
            raise SystemExit(f"tema cakismasi: {_slug}")
        THEME_BY_SLUG[_slug] = _theme

# 2026-12-28: toplu repo analizleri
for _theme, _slugs in {
    "ajan": "101-percent-of-astra-6.3 OpenUltron SakanaCode a0lite airglide atel atlas benson claude-exit droidpod embody fcode freemux git-mq infinitary-apps lumo-code notchling ohmyGO omega opendive opensky openwaka owlr-ai problems-of-life project-blueprint rustify stardive tensorfold-iphone ui-harness",
    "finans": "opentick quant-trading-math",
    "guvenlik": "VoxAuth anneal aperture code-proof proof-of-humanity",
    "medya": "holodisc mesh-2-hair open-scenes popost",
    "ofis": "PaperDraw canvi offidia pmd-rs",
    "ses": "ACE-Music-V1-Flash BarkLM caramel-2 cohere-asr.c open-voice-cursor openhoot openpiano",
    "sistem": "Clan-Radar DiskShelf GCPU MacOS-on-Raspberry-Pi NoModem PixelPerch Sweep direct-screen-sharing disbar fibmalloc figOS frame-rust getfoss headerphant rustyard tear tern underlay weird-silicon",
    "tasarim": "GeoMeshy ProcThreeTree ZeroKit bob design-hillclimb fast-justify halcyon html-canvas humanoit icon-design liquid-glass lumos-ar mazat nocamera re-pixel sketch-svg-match tastelab terrabanana visi winkfold",
    "veri": "InSpatio-R2S2R Tsuki grad inference-optimization iris leanvidhan ontology-anything open-recursion pitch-replay plinth poseidons-kiss pretrain-index segsmith tachyon universal-brain warehouse-twin",
    "video": "NeDO-Web-Sim TsubuNova animation-engine baku blender-anything cinematic-city-blender cloud-lab cpp-3d-styles cpp-motion-guide foil kimodo-qwen-adapter mote motionscript mov2rig nanolize nightglass-afterstrike physika playbanana3 sagrada-familia supergif susuki swash true-story-video watershed",
    "web": "RustXNG Strada freedns openaeo rustjx"
}.items():
    for _slug in _slugs.split():
        if _slug in THEME_BY_SLUG:
            raise SystemExit(f"tema cakismasi: {_slug}")
        THEME_BY_SLUG[_slug] = _theme

# 2026-12-30: cera tek repo tema eslemesi
for _theme, _slugs in {
    "hafiza": "cera",
    "video": "claude-video-vision scarlet dub-studio CorridorKey2.0 hook-kutuphanesi",
    "ses": "music-skill",
    "web": "geo-check",
    "tasarim": "concept-app-skill",
}.items():
    for _slug in _slugs.split():
        if _slug in THEME_BY_SLUG and THEME_BY_SLUG[_slug] != _theme:
            raise SystemExit(f"tema cakismasi: {_slug} ({THEME_BY_SLUG[_slug]} vs {_theme})")
        THEME_BY_SLUG[_slug] = _theme

# Tek dosyalik karsilastirma analizi: repo satiri ve standart bolumleri yok.
SPECIAL = {
    "hyperframes-vs-motionmaxxing": {
        "name": "HyperFrames vs motionmaxxing",
        "url": "https://github.com/heygen-com/hyperframes",
        "language": "TypeScript / JavaScript",
        "license": "Apache-2.0",
        "summary": "HTML'den video üreten iki agent iş akışının karşılaştırması: HyperFrames altyapı katmanı, "
                   "motionmaxxing zevk/denetim katmanı.",
        "use_cases": ["Render altyapısı mı yoksa motion kalite katmanı mı gerektiğine karar vermek"],
        "verdict_use": "İki yaklaşım arasında seçim yapacaksan.",
        "verdict_skip": "Tek bir reponun güncel durumunu arıyorsan.",
    }
}

SECTION_RE = re.compile(r"^##\s+(.+?)\s*$", re.M)
URL_RE = re.compile(r"https://github\.com/[^\s·]+")
STARS_RE = re.compile(r"Yıldız:\s*\*\*([\d.,]+)\*\*")


def sections(text):
    """Baslik -> govde eslemesi; ilk H1 oncesi yok sayilir."""
    out = {}
    matches = list(SECTION_RE.finditer(text))
    for i, match in enumerate(matches):
        start = match.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        out[match.group(1).strip()] = text[start:end].strip()
    return out


def first_paragraph(body):
    if not body:
        return ""
    for block in body.split("\n\n"):
        block = block.strip()
        if block and not block.startswith("#") and not block.startswith("|"):
            return re.sub(r"\s+", " ", block)
    return ""


def bullets(body, limit=None):
    items = []
    for line in (body or "").splitlines():
        line = line.strip()
        if line.startswith("- ") or line.startswith("* "):
            items.append(line[2:].strip())
        if limit and len(items) >= limit:
            break
    return items


def strip_md(value):
    value = re.sub(r"\[([^]]+)\]\(https?://[^)]+\)", r"\1", value)
    value = re.sub(r"\*\*(.+?)\*\*", r"\1", value)
    value = re.sub(r"`(.+?)`", r"\1", value)
    return re.sub(r"\s+", " ", value).strip()


def shorten(value, limit):
    value = value.strip()
    if len(value) <= limit:
        return value
    cut = value[:limit].rsplit(" ", 1)[0]
    return cut.rstrip(",;:") + "…"


def parse_file(path):
    slug = path.stem
    text = path.read_text(encoding="utf-8")
    if slug in SPECIAL:
        special = SPECIAL[slug]
        return {
            "slug": slug,
            "name": special["name"],
            "title": text.splitlines()[0].lstrip("# ").strip(),
            "url": special["url"],
            "language": special["language"],
            "license": special["license"],
            "summary": special["summary"],
            "use_cases": special["use_cases"],
            "health": " · ".join(strip_md(line) for line in bullets(sections(text)["Repo sağlığı"])),
            "verdict_use": special["verdict_use"],
            "verdict_skip": special["verdict_skip"],
            "theme": THEME_BY_SLUG.get(slug, "diger"),
            "file": f"repos/{path.name}",
        }

    blocks = sections(text)
    head = text.splitlines()[0].lstrip("# ").strip() if text.strip() else slug
    name = head.split(" — ")[0].strip() if " — " in head else slug

    meta = ""
    for line in text.splitlines()[:6]:
        if line.startswith("**Repo:**"):
            meta = line
            break
    url_match = URL_RE.search(meta)
    lang_match = re.search(r"\*\*Dil:\*\*\s*([^·]+)", meta)
    lic_match = re.search(r"\*\*Lisans:\*\*\s*(.+)$", meta)

    health_lines = bullets(blocks.get("Repo sağlığı", ""), limit=2)
    health = " · ".join(strip_md(line) for line in health_lines[:2])
    stars_match = STARS_RE.search(blocks.get("Repo sağlığı", ""))
    stars = int(re.sub(r"[.,]", "", stars_match.group(1))) if stars_match else None

    verdict = blocks.get("Karar özeti", "")
    use_line = next((b for b in bullets(verdict) if "✅" in b), "")
    skip_line = next((b for b in bullets(verdict) if "❌" in b), "")

    return {
        "slug": slug,
        "name": name,
        "title": head,
        "url": url_match.group(0).rstrip(".,") if url_match else "",
        "language": strip_md(lang_match.group(1)) if lang_match else "",
        "license": strip_md(lic_match.group(1)) if lic_match else "",
        "summary": shorten(strip_md(first_paragraph(blocks.get("Ne işe yarar?", ""))), 400),
        "use_cases": [strip_md(item) for item in bullets(blocks.get("Kullanım alanları", ""), limit=5)],
        "health": health,
        "stars": stars,
        "verdict_use": strip_md(use_line.replace("✅", "").replace("**Kullan:**", "")) if use_line else "",
        "verdict_skip": strip_md(skip_line.replace("❌", "").replace("**Kullanma:**", "")) if skip_line else "",
        "theme": THEME_BY_SLUG.get(slug, "diger"),
        "file": f"repos/{path.name}",
    }


def render_md(entries, generated):
    lines = [
        "# Star Signal kataloğu",
        "",
        f"> Üretildi: {generated} · Kaynak: `repos/*.md` ({len(entries)} analiz) · Üretici: `tools/katalog-uret.py`",
        "> Arşive yeni analiz eklenince bu dosyayı yeniden üret; elle düzenleme.",
        "",
    ]
    counts = {}
    for entry in entries:
        counts[entry["theme"]] = counts.get(entry["theme"], 0) + 1
    lines.append("| Tema | Repo |")
    lines.append("|---|---|")
    for key, (label, _desc) in THEMES.items():
        lines.append(f"| {label} | {counts.get(key, 0)} |")
    lines.append("")

    for key, (label, desc) in THEMES.items():
        group = sorted((e for e in entries if e["theme"] == key), key=lambda e: e["name"].lower())
        if not group:
            continue
        lines.append(f"## {label} ({len(group)})")
        if desc:
            lines.append(f"_{desc}_")
        lines.append("")
        for entry in group:
            bits = [f"**{entry['name']}**"]
            if entry["summary"]:
                bits.append(shorten(entry["summary"], 150))
            tail = []
            if entry["url"]:
                tail.append(f"[repo]({entry['url']})")
            if entry["language"]:
                tail.append(entry["language"])
            if entry["license"]:
                tail.append(entry["license"])
            if entry.get("stars"):
                tail.append(f"⭐ {entry['stars']:,}".replace(",", "."))
            line = " — ".join(bits)
            if tail:
                line += " · " + " · ".join(tail)
            lines.append(f"- {line}")
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    paths = sorted(REPOS.glob("*.md"))
    entries = [parse_file(path) for path in paths]
    slugs = {path.stem for path in paths}
    unmapped = sorted(slugs - set(THEME_BY_SLUG))
    missing = sorted(set(THEME_BY_SLUG) - slugs)
    if unmapped:
        print(f"UYARI: tema eslemesi yok ({len(unmapped)}): {', '.join(unmapped)}")
    if missing:
        print(f"UYARI: dosyasi olmayan esleme ({len(missing)}): {', '.join(missing)}")

    generated = dt.datetime.now().astimezone().strftime("%Y-%m-%d %H:%M")
    catalog = {
        "generated": generated,
        "source": "repos/*.md",
        "count": len(entries),
        "themes": {key: {"label": label, "description": desc} for key, (label, desc) in THEMES.items()},
        "repos": sorted(entries, key=lambda e: e["name"].lower()),
    }
    print(f"{len(entries)} analiz okundu; {len(set(e['theme'] for e in entries))} tema; "
          f"{sum(1 for e in entries if not e['url'])} URL'siz kayıt")
    if args.dry_run:
        return
    CATALOG_JSON.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    CATALOG_MD.write_text(render_md(entries, generated), encoding="utf-8")
    print(f"yazıldı: {CATALOG_JSON.name}, {CATALOG_MD.name}")


if __name__ == "__main__":
    main()
