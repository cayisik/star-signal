# sherlock — an OSINT tool that searches for a username across 480+ sites

**Repo:** https://github.com/sherlock-project/sherlock · **Language:** Python · **License:** MIT

## What does it do?
Checks a given username against profile URLs across hundreds of sites to answer "does an account exist on this site?" It produces found / not found / uncertain results for each site, prints them to the terminal, and writes them to `.txt`, `.csv`, or `.xlsx` files. Runs with a single command and requires no API keys, accounts, or configuration.

## Use cases
- Auditing your own digital footprint: checking which sites still have open accounts for you.
- Reconnaissance in pentesting and red teaming: mapping an attack surface from a target's username.
- Brand protection and hunting down fake or impersonation accounts.
- Journalism and OSINT verification: finding which platforms a username appears on.
- Training, demos, and CTFs: the best-known starter tool for teaching OSINT fundamentals.
- Automation: embedding into your own scanning pipeline as a Python module.

## Pros
- **Zero setup barrier:** `pipx install sherlock-project`, one command (`sherlock kullaniciadi`) and it works; Docker image is also available, no database or keys needed.
- **Broad, inspectable coverage:** **481 sites** in `data.json` (19 NSFW, disabled by default); site definitions live in a single auditable JSON file.
- **Fast:** 20 concurrent requests (`requests-futures`); supports multiple usernames in a single call and narrowed scans via `--site`.
- **Practical output:** per-user `.txt`, `--csv`, `--xlsx`; `--print-all/--print-found`, plus `--browse` to open results in a browser.
- **Mature ecosystem:** open since 2018, 315 contributors, MIT, Docker, distro packages (dnf/Homebrew/Kali), dedicated docs site, pytest + CI.
- **Exclusion list for accuracy:** false-positive-prone sites are updated daily via CI on the `exclusions` branch and fetched at runtime; can be disabled with `--ignore-exclusions`.
- **Python API:** `sherlock(username=..., site_data=...)` can be imported directly; easy to mock network calls in tests.

## Cons
- **Username only:** no email, phone, or real-name search; this request has been sitting in an open issue since 2019.
- **Accuracy depends on the site:** login walls, JavaScript rendering, Cloudflare, and bot protection cause inevitable false positives/negatives. As a result, **131 sites** have been moved to `removed-sites.md`, and a large share of the 114 open issues are "false positive/negative" reports.
- **Slow maintenance cadence:** 1 commit in the last 30 days, 5 PRs merged in the last 90 days, while **263 open PRs** sit in the queue. Site fixes and new platforms can lag for months.
- **Scan overhead:** default request timeout is 60s, so the slowest site dictates total runtime. 20 concurrent requests can trigger rate limits or IP blocks on target sites, with no built-in delay or rotation.
- **Heavy dependencies:** `pandas` + `openpyxl` are only needed for CSV/XLSX but are mandatory dependencies; importing pandas alone takes ~1s, slowing down CLI startup.
- **Network-dependent by default:** the exclusion list is fetched from GitHub (10s timeout); `--local` / `--ignore-exclusions` is required for offline or strictly reproducible environments.
- **Legal/ethical gap:** no prominent legal disclaimer in the README; site ToS, GDPR/KVKK, and profiling risks rest entirely on the user. Third-party Ubuntu 24.04 and Parrot packages are broken.

## Repo health
- **Live (2026-12-03):** Stars: **120,586** · Forks: **13,705** · Open issues/PRs: **440** · Last push: 2026-12-03 · Latest release: **v0.16.2** (2026-09-08)
- Last commit: **November 1, 2026** · Stars: **102,968** · Forks: 12,094 · Open issues: **114** · Open PRs: **263** · Latest release: **v0.16.2 (September 8, 2026)**
- 315 contributors · 4 tags / 3 GitHub releases · MIT · Created December 24, 2018 · ~19 MB repo
- Assessment: **maintained, but slow** — release and CI discipline are in place and critical fixes land, but the contribution backlog isn't shrinking; it's growing. Not "abandoned," rather "bottlenecked."

## Best practices
- **Scenario:** Building your own account inventory → **How to use:** After `pipx install sherlock-project`, run `sherlock kullaniciadi --print-found --csv`; review the resulting CSV and verify suspicious hits one by one with `--browse`.
- **Scenario:** Enterprise recon/pentest → **How to use:** Narrow the scope: `--site GitHub --site Reddit --site Instagram`, `--timeout 20`, and `--proxy socks5://...` if needed. Save results with `--csv` as an evidence artifact; manually verify any automated "found" hit before putting it in a report.
- **Scenario:** Filtering out false positives → **How to use:** Open suspicious profile URLs in a browser; if there's a login wall or redirect, treat the result as "uncertain." Only use `--ignore-exclusions` for debugging; keep the default exclusion list in production.
- **Scenario:** Reproducible/offline runs → **How to use:** Pin to the repo's `data.json` with `--local --ignore-exclusions`; record the version via `pyproject.toml`/`sherlock --version` so results can be reproduced later against the same list.
- **Scenario:** Embedding in your own tool → **How to use:** Pass `site_data` to `from sherlock_project.sherlock import sherlock` and handle `QueryStatus` results; mock the network in tests with `requests_mock`/fixtures and isolate live tests with `@pytest.mark.online`.
- **Scenario:** Adding a new site → **How to use:** Add an entry to `sherlock_project/resources/data.json` with `url`, `urlMain`, `errorType`, and `username_claimed`; validate with `pytest tests/test_manifest.py` and `--site YeniSite test`, then open a PR.

## Alternatives
- **Maigret** (39.9k ⭐, MIT, very active) — 5,900 sites, tag/country filters, Tor/I2P, HTML/PDF/GraphML reports, and AI analysis. Choose this over Sherlock if you need depth, reporting, and an up-to-date site list.
- **Blackbird** (10k ⭐, unlicensed) — username + email across 600+ platforms, AI profiling, PDF/CSV. Good if you want speed and ready-made reports, though the lack of a license creates legal ambiguity for commercial/enterprise use.
- **WhatsMyName** (3k ⭐) — site dataset + simple verifier. Useful if you don't trust Sherlock's list or want data for your own tool.
- **social-analyzer** (24.5k ⭐, JS, AGPL) — web UI and API. Good if you want a ready-made service, though the AGPL license imposes distribution restrictions.
- **holehe** (15.6k ⭐) — checks accounts registered to an email address; a different job. For email-focused rather than username-focused checks, keeping in mind it has been quiet since 2024.
- **Manual search / Google dorking** — for a handful of targets, the most accurate, lowest-noise, and most defensible approach.

## Verdict summary
- ✅ **Use:** For fast initial scans, auditing your own account footprint, training/demos, embedding into a Python pipeline, and projects requiring an MIT license—as long as you're willing to verify results manually.
- ❌ **Skip:** If you need legal evidence or definitive results, email/phone lookups, deep scans across 5,000+ sites (Maigret), a continuously updated site list, or enterprise support/SLAs.
