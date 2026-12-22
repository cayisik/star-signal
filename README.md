# Star Signal

Hand-reviewed open-source repository archive (TR + EN). *Read before you star.*

- Live site: <https://star-signal.winternai.workers.dev>
- MCP endpoint: `https://star-signal.winternai.workers.dev/mcp` (Streamable HTTP, stateless, read-only)
  - Tools: `search_repos`, `get_repo_review`, `list_themes`, `top_picks`
  - Setup guides: <https://star-signal.winternai.workers.dev/mcp-kurulum/> · <https://star-signal.winternai.workers.dev/en/mcp-setup/>

## Layout

- `repos/` — Turkish reviews
- `repos_en/` — English translations
- `KATALOG.md`, `catalog.json`, `catalog_en.json` — generated catalog
- `web/` — site CSS, JS and fonts
- `tools/katalog-uret.py` — rebuilds the catalog from `repos/*.md`
- `tools/site-uret.py` — builds `dist/` (static site + MCP data bundle)
- `worker/` — Cloudflare Worker (`/mcp` endpoint and static asset routing)
- `tests/` — `node:test` and Python unit tests
- `wrangler.jsonc` — Worker configuration

## Development

```sh
python3 tools/katalog-uret.py
python3 tools/site-uret.py
npm test
python3 -m unittest tests/test_site_uret.py
npx --yes wrangler deploy
```

The optional Cloudflare Web Analytics beacon token is read from `CF_ANALYTICS_TOKEN` in the environment or from a local `.env` file; it is never committed.

## Production notes

- Configure a per-IP rate limit for `POST /mcp` via Cloudflare dashboard WAF / Rate Limiting rules (rather than relying on in-memory Worker isolate state).
