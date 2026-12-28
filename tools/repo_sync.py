"""Refresh GitHub snapshots independently of the site build. Requires authenticated gh."""
import argparse
import datetime as dt
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import quote
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
COMPARISON = 'hyperframes-vs-motionmaxxing'
HEALTH = re.compile(r'^(## (?:Repo sağlığı|Repo health)[ \t]*\n+)(.*?)(?=^## |\Z)', re.M | re.S)
STAMP = re.compile(r'^- \*\*(?:Veri tarihi|Data as of) (\d{4}-\d\d-\d\d):\*\*')
TZ = ZoneInfo('Europe/Istanbul')
FIELDS = """stargazerCount forkCount isArchived isPrivate pushedAt
  issues(states:OPEN){totalCount} pullRequests(states:OPEN){totalCount}
  latestRelease{tagName publishedAt url}
  defaultBranchRef{target{... on Commit{committedDate url}}}"""


def fetch(names):
    # Keep partial data for inaccessible repositories, never date a failed response.
    found = {}
    for start in range(0, len(names), 20):
        batch = names[start:start+20]
        queries = []
        for i, name in enumerate(batch):
            owner, repo = name.split('/')
            queries.append(f'r{i}:repository(owner:"{owner}",name:"{repo}"){{{FIELDS}}}')
        run = subprocess.run(['gh', 'api', 'graphql', '-f', 'query=query {'+'\n'.join(queries)+'}'],
                             capture_output=True, text=True, timeout=90)
        data = json.loads(run.stdout or '{}')
        if not data.get('data'):
            raise RuntimeError('GitHub query failed. Check gh auth status and rate limits.')
        errors = {e['path'][0] for e in data.get('errors', []) if e.get('path')}
        for i, name in enumerate(batch):
            key = f'r{i}'
            item = data['data'].get(key)
            if item and key not in errors and not item['isPrivate']:
                found[name] = item, dt.datetime.now(TZ).date().isoformat()
    return found


def snapshot(name, item, stamp, en):
    def label(tr, english):
        return english if en else tr

    def number(n):
        return f'{n:,}' if en else f'{n:,}'.replace(',', '.')

    release = item['latestRelease']
    version = label('yok', 'none')
    if release:
        tag = re.sub(r'[^\w./+@-]', '_', release['tagName'])
        version = f"[{tag}]({quote(release['url'], safe=':/%')}) ({release['publishedAt'][:10]})"
    commit = (item['defaultBranchRef'] or {}).get('target')
    last = f"[{commit['committedDate'][:10]}]({commit['url']})" if commit else '—'
    opened = item['issues']['totalCount'] + item['pullRequests']['totalCount']
    archived = label('evet','yes') if item['isArchived'] else label('hayır','no')
    return ' · '.join([
        f"- **{label('Veri tarihi','Data as of')} {stamp}:** {label('Yıldız','Stars')}: **{number(item['stargazerCount'])}**",
        f"{label('Fork','Forks')}: **{number(item['forkCount'])}**",
        f"{label('Açık issue/PR','Open issues/PRs')}: **{number(opened)}**",
        f"{label('Son commit','Last commit')}: {last}",
        f"{label('Son sürüm','Latest release')}: {version}",
        f"{label('Son push','Last push')}: {(item['pushedAt'] or '—')[:10]}",
        f"{label('Arşiv','Archived')}: {archived}",
        f"[GitHub](https://github.com/{name})",
    ])


def section(text):
    match = HEALTH.search(text)
    if not match or not match[2].strip().startswith('- '):
        raise ValueError('Missing repo health section')
    return match[2].strip().splitlines()


def replace_health(text, lines):
    return HEALTH.sub(lambda m: m[1] + '\n'.join(lines) + '\n\n', text, count=1)


def sync(full=False, dry_run=False):
    dirs = [ROOT / 'repos', ROOT / 'repos_en']
    paths = [{p.stem: p for p in d.glob('*.md')} for d in dirs]
    if paths[0].keys() != paths[1].keys():
        raise ValueError('TR/EN slug mismatch')
    files = {p:p.read_text() for group in paths for p in group.values()}
    pending = {}
    for slug, path in paths[0].items():
        if slug == COMPARISON:
            continue
        pair = [path, paths[1][slug]]
        stamps = [STAMP.match(section(files[p])[0]) for p in pair]
        if full or not all(stamps) or stamps[0][1] != stamps[1][1]:
            name = re.search(r'https://github\.com/([\w.-]+/[\w.-]+)', files[path])
            if not name:
                raise ValueError(f'Missing GitHub URL: {slug}')
            pending[name[1]] = pair
    found = fetch(sorted(pending))
    updates = {}
    for name, (item, date) in found.items():
        for en, p in enumerate(pending[name]):
            lines = section(files[p])
            lines[0] = snapshot(name, item, date, en)
            updates[p] = replace_health(files[p], lines)
    # Comparison shares both snapshots, including their individual dates.
    for group in paths:
        p = group[COMPARISON]
        lines = []
        for slug in ('hyperframes', 'motionmaxxing'):
            src = group[slug]
            line = section(updates.get(src, files[src]))[0]
            lines.append(f'- **{slug}** · ' + line[2:])
        updates[p] = replace_health(files[p], lines)
    changed = [p for p, text in updates.items() if files[p] != text]
    if not dry_run:
        for p in changed:
            tmp = p.with_suffix('.md.tmp')
            tmp.write_text(updates[p])
            tmp.replace(p)
    failed = sorted(pending.keys() - found.keys())
    print(f'GitHub {len(found)}/{len(pending)}, changed files: {len(changed)}, failed: {failed}')
    return bool(failed)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--full', action='store_true', help='Refresh every repository')
    parser.add_argument('--dry-run', action='store_true')
    opts = parser.parse_args()
    raise SystemExit(sync(opts.full, opts.dry_run))
