#!/usr/bin/env python3
"""Kartı ve siteyi güncel repo sayısıyla derle, test et, yayınla, canlıda doğrula.

X, kartı sayfa adresine göre saklar ve eskisini günlerce gösterebilir. Bu yüzden
sonda, adresi repo sayısı ve kart özetiyle değişen paylaşım linkleri yazdırılır.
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
        html = fetch(f"{SITE}{path}?{share_key(count, lang)}").decode()
        image = re.search(r'property="og:image" content="([^"]+)"', html)
        text = re.search(r'property="og:description" content="([^"]+)"', html)
        if not image or not image[1].endswith(f"?v={version}"):
            return f"{lang}: canlı sayfa eski kartı gösteriyor"
        if not text or not re.search(rf"\b{count}\b", text[1]):
            return f"{lang}: canlı açıklamada {count} yok"
        if fetch(image[1]) != card:
            return f"{lang}: canlı kart görseli yerelden farklı"
    return None


def share_key(count, lang):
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
    print(f"\nCanlı ve kart: {count} repo\nX'te paylaş (TR): {SITE}/?{share_key(count, 'tr')}"
          f"\nX'te paylaş (EN): {SITE}/en/?{share_key(count, 'en')}")


if __name__ == "__main__":
    main()
