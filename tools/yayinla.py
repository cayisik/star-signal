#!/usr/bin/env python3
"""Siteyi derle, test et, yayınla, canlıda repo sayısını ve sosyal kartı doğrula.

Kart sabit çizimdir ve repo sayısı içermez; repo eklenince değişmez.

X eski kartı kendi önbelleğinde bir süre gösterebilir; bu komut onu temizleyemez.
Yalnız derleyip test etmek için: python3 tools/yayinla.py --dry-run
"""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://star-signal.winternai.workers.dev"


def run(*cmd):
    print("$", " ".join(cmd), flush=True)
    subprocess.run(cmd, cwd=ROOT, check=True)


def fetch(url):
    return subprocess.check_output(
        ["curl", "-fsSL", "--max-time", "30", "--retry", "2", "-A", "Mozilla/5.0", url])


def live_error(count):
    """Canlı sayfa ve kart yerel derlemeyle aynı değilse nedenini döndür."""
    for lang, path in (("tr", "/"), ("en", "/en/")):
        card = (ROOT / f"web/og-card-{lang}.png").read_bytes()
        version = hashlib.sha256(card).hexdigest()[:12]
        html = fetch(f"{SITE}{path}?{cache_key(count, lang)}").decode()
        image = re.search(r'property="og:image" content="([^"]+)"', html)
        shown = re.search(r'data-count="(\d+)"', html)
        if not image or not image[1].endswith(f"?v={version}"):
            return f"{lang}: canlı sayfa eski kartı gösteriyor"
        if not shown or int(shown[1]) != count:
            return f"{lang}: canlı sayfada repo sayısı {count} değil"
        if fetch(image[1]) != card:
            return f"{lang}: canlı kart görseli yerelden farklı"
    return None


def cache_key(count, lang):
    card = (ROOT / f"web/og-card-{lang}.png").read_bytes()
    return f"v={count}-{hashlib.sha256(card).hexdigest()[:4]}"


def main():
    count = len(json.loads((ROOT / "catalog.json").read_text())["repos"])
    files = len(list((ROOT / "repos").glob("*.md")))
    if count != files:
        sys.exit(f"catalog.json {count}, repos/ {files}: önce tools/katalog-uret.py çalıştır")
    run(sys.executable, "tools/site-uret.py")
    run("npm", "test")
    run(sys.executable, "-m", "unittest", "discover", "-s", "tests")
    if "--dry-run" in sys.argv:
        return
    run("npx", "wrangler", "deploy")
    for _ in range(6):
        error = live_error(count)
        if not error:
            break
        time.sleep(5)
    else:
        sys.exit(f"HATA: {error}")
    print(f"\nCanlı: {count} repo, kart güncel\n{SITE}")


if __name__ == "__main__":
    main()
