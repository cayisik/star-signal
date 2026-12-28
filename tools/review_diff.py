"""Compare the built reviews against production with a single request."""
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://star-signal.winternai.workers.dev'


def compare(local, live):
    return {
        'publish': sorted(k for k, v in local.items() if live.get(k) != v),
        'only_live': sorted(live.keys() - local.keys()),
    }


def main():
    local = json.loads((ROOT / 'dist/review-versions.json').read_text())
    response = subprocess.check_output([
        'curl', '-sSL', '--max-time', '30', '--retry', '2', '-A', 'Mozilla/5.0',
        '-H', 'Cache-Control: no-cache', '-w', '\n%{http_code}', SITE + '/review-versions.json',
    ], text=True)
    body, status = response.rsplit('\n', 1)
    if status == '404':
        live = {}  # First deployment predates the manifest.
    elif status == '200':
        live = json.loads(body)
    else:
        raise RuntimeError(f'Production manifest: HTTP {status}')
    print(json.dumps(compare(local, live), ensure_ascii=False))


if __name__ == '__main__':
    main()
