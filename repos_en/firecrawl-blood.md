# firecrawl-blood — A 3 MB experimental local scraper: Firecrawl Local's scrape/crawl/map/serve commands rebuilt in Blood

**Repo:** https://github.com/kllymx/firecrawl-blood · **Language:** Blood (.blood) + Python (benchmark scripts) · **License:** AGPL-3.0

## What does it do?
A personal experiment that rewrites the four commands of the official (Rust) Firecrawl Local — `scrape`, `crawl`, `map`, `serve` — in the Blood programming language. The output is a single ~3 MB binary called `fcb`: it fetches a page and converts HTML to Markdown, crawls a site to a limited depth, maps its links, and serves a Firecrawl-API-compatible `/v2/scrape` endpoint on `127.0.0.1`. The cleaning rules and file layout are ported from official Local; there is no JavaScript rendering, PDF handling, or search. No Windows or Intel Mac binary exists.

## Use cases
- **Docs archiving:** Turning a static documentation site into per-page Markdown files with `crawl --out`.
- **Local scrape API:** Giving agents/SDKs a credit-free reading endpoint via `serve --port 3002` (Python SDK: `api_key="fc-local"`).
- **Site inventory:** Using `map` to list a site's pages and plan crawl scope.
- **Fast single-page reads:** Grabbing one page as Markdown instantly with `scrape <url> --markdown`.
- **Benchmark reproduction:** Re-running the author's speed claims on your own machine with the scripts and raw results under `bench/`.
- **Language experiment:** Seeing the pre-alpha Blood language handle a real workload (fetching, HTML parsing, HTTP serving).

## Pros
- **Speed on saved pages:** Median 0.26 s for a 1,478-page docs crawl (Rust Local: 2.84 s); the scrape API hits 10,993 pages/s on in-memory pages (64 in flight, Local: 980). Raw JSON results are committed under `bench/results/`.
- **Single small binary:** About 3 MB; download from the release, verify with `SHA256SUMS`, no compiler or API key needed.
- **SDK compatibility:** `/v2/scrape` (and `/v1/scrape`) endpoints, official flag names (`--limit`, `--max-depth`, `--entire-domain`), and the same `--out` file names as Local.
- **Honest documentation:** The README itself notes the gap closes on the live web (100 live pages: Rust Local 1.34 s, fcb 1.38 s); tradeoffs are listed one by one in GUIDE's Limits section.
- **Documented safety details:** Metadata/link-local addresses are refused after DNS resolution, `serve` listens on `127.0.0.1` only, and both `--public-only` and a `FIRECRAWL_CLOUD=off` switch exist.
- **Tests and reproducible benchmarks:** 17 Blood tests (`blood test`), with macOS M5 Max and Linux VM results in the repo.

## Cons
- **One-day experiment:** One commit, one contributor, 28 stars; the author works at Firecrawl as an FDE, but by his own words this is a "personal experiment, not an official release." The supported path is still Rust Local.
- **Pre-alpha language:** Blood changes weekly, has no package registry, and its TLS stack is unaudited. TLS 1.3 only, a strict HTTP/1.1 parser, IPv4 only — TLS 1.2-only sites fail locally.
- **No rendering:** No JavaScript rendering, no local PDF/Office handling, no search; a JS-heavy page may silently return incomplete Markdown.
- **Simple HTML converter:** A streaming tag scanner instead of a WHATWG tree builder; it keeps a bit more boilerplate and leaves some entities undecoded. Three open bugs today: charset mojibake on non-UTF-8 pages, an Accept-caused 404 on content-negotiating sites (react.dev), and unrelated hosts merged under multi-level suffixes like `*.github.io`.
- **Cloud fallback on by default:** `scrape`/`serve` may send a failed page to Firecrawl Cloud with the full URL (query included). A privacy surprise if you don't turn it off.
- **Narrow platforms:** No Windows, no Intel Mac; Linux needs glibc 2.34+ and Haswell or newer (x86-64-v3). The macOS binary is ad-hoc signed, not notarized.
- **Embedded CA list:** Mozilla's list is compiled into `roots.blood` as of Dec 3, 2026; the macOS Keychain is skipped. A CA missing from the list fails, and a CA you distrusted in the Keychain is still trusted if Mozilla lists it.
- **AGPL-3.0 copyleft:** Terms apply to network use too; it cannot be quietly embedded in a closed product.

## Repo health
- **Data as of 2026-12-24:** Stars: **28** · Forks: **0** · Open issues/PRs: **3** · Last commit: **2026-12-23** · Latest release: **v0.3.0** (2026-12-23) · Last push: 2026-12-23 · Archived: no
- Assessment (2026-12-24): **new and experimental** — a single commit and a single release on the same day; no maintenance track record yet.

## Best practices
- **Scenario:** Archiving static docs → **How to use:** set `export FIRECRAWL_CLOUD=off` first, then run `crawl <url> --limit 100 --out docs`. Spot-check a few pages' Markdown bodies by eye; without JS rendering an incomplete page can arrive silently.
- **Scenario:** Agent/SDK integration → **How to use:** run `serve --port 3002` and use `Firecrawl(api_key="fc-local", api_url="http://127.0.0.1:3002")` in the Python SDK. Keep `--allow-private` off and never expose the server beyond localhost (there is no client authentication).
- **Scenario:** Privacy-sensitive URLs → **How to use:** set `FIRECRAWL_CLOUD=off` before starting the CLI or server, and never pass signed links, credentials, or private data, because the default fallback sends the full URL to Firecrawl Cloud.
- **Scenario:** JS/PDF-heavy pages → **How to use:** try locally, but if the result is incomplete, either accept that the retry spends Cloud credits or switch to official Local/Cloud. Don't treat `success: true` as sufficient — audit the body.
- **Scenario:** Safe installation → **How to use:** verify the binary against `SHA256SUMS` before running it. If macOS blocks the ad-hoc-signed binary, build from source instead (Clang 16+; download and read the Blood installer script before running it).

## Alternatives
- **Official Firecrawl Local (Rust)** — the supported release: JavaScript rendering, PDFs, and search included; the right choice for real work.
- **Firecrawl Cloud** — for bot-protected or hard pages and managed scale; costs credits.
- **`scrapling`** (in archive) — when you need adaptive, JS-heavy scraping from Python.
- **`playwright-cli` / `playwright-mcp`** (in archive) — for interactive pages that need a real browser.
- **`Agent-Reach`** (in archive) — search+read fallback without setting up a scraper.

## Verdict summary
- ✅ **Use:** You're curious about the Blood language, want to benchmark speed on static pages, or want to try a lightweight alternative to official Local (with `FIRECRAWL_CLOUD=off`).
- ❌ **Skip:** You need production scraping, JavaScript rendering or PDFs, Windows/Intel Mac support, an audited TLS stack, or license terms compatible with embedding it in a closed product.
