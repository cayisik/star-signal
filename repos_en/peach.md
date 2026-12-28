# peach — self-hosted media manager that scans video libraries across local disks and cloud drives and scrapes metadata by code

**Repo:** https://github.com/peach-mitao/peach · **Language:** Python · **License:** AGPL-3.0

## What does it do?
Peach is a local-first media manager and player that consolidates your personal video archive (local disks, SMB shares, mounted cloud drives, and PikPak) into one library. It recognizes video codes in filenames, reads NFO files, and fetches titles, performers, studios, and cover art from multiple sources without overwriting fields manually edited by the user. It runs as a Windows/macOS desktop app or via Docker (NAS/VPS); the UI is FastAPI + React and the datastore is local SQLite (`ledger.db`). The project explicitly targets 18+ adult video libraries (JAV codes, performer/studio tags) and carries an age-restriction badge in the README.

## Use cases
- Automatically cataloging an adult video archive identified by code (番号) with covers, titles, and performer info
- Running a browser-accessible personal media server as a desktop app on Windows/macOS or via Docker Compose on a NAS
- Unifying SMB, CloudDrive2-mounted cloud disks, and PikPak libraries in one UI; searching, moving, and renaming by folder
- Sending codes/magnet links to 115, PikPak, or qBittorrent and neatly ingesting downloaded files into the library
- Following performers/studios, managing a want list, and tracking stats and watch history
- Connecting your own Claude/OpenAI/DeepSeek/OpenCode account for natural-language library search, translation, and tag suggestions

## Pros
- Local-first and free: metadata, covers, and watch history stay on-device in SQLite; scanning is read-only and does not modify files automatically
- Broad feature set: code recognition + NFO reading + multi-source scraping, player (subtitles, speed, PiP, timeline preview), duplicate/version/part management, batch tagging
- Diverse install options: Windows x64 installer/portable, macOS ARM64 and Intel DMG, multi-arch Docker images (`longmeidao/peach`, `ghcr.io/peach-mitao/peach`, port 8900), live demo, and detailed docs
- Very fast development: 16,000+ stars in 4 months, 8,000+ commits, 37 releases; regular CHANGELOG, CI, Weblate translations, 40 contributors
- AI assistant runs on the user's own API account, with provider selection and compatible-endpoint support
- Transparent network behavior: diagnostics/data sharing, sources, and security policy are documented in separate files

## Cons
- No stable releases: all 37 releases are marked "prerelease"; 37 releases shipped in two months from v0.49 to v0.65, carrying high churn and regression risk
- Open bug load: 145 open items (101 issues + 44 PRs); notable issues include stuck task queues, `ImportError` after upgrades, timezone filter drift, 15-second cold cache on large libraries, and a fixed 20-second scan timeout on SMB-mapped drives
- Desktop builds are unsigned (Windows) and un-notarized (macOS); you must trust the downloaded binary, and building from source requires Git + uv + Python 3.14+
- Single-user only: no multi-account support; exposing to the internet requires setting an access password and a reverse proxy/VPN first
- AGPL-3.0: if you serve a modified version as a network service, you must share the source code
- Content focus is specific to 18+ adult archives; parts of the UI/translations are still in Chinese and the English README is AI-drafted; metadata sources rely on external sites (regional blocks, FlareSolverr needed)
- If the AI assistant is enabled, library-related queries go to the external provider; use cautiously with sensitive archives

## Repo health
- **Data as of 2026-12-22:** Stars: **16,151** · Forks: **1,867** · Open issues/PRs: **146** · Last commit: **2026-12-06** · Latest release: **v0.65.0** (2026-12-06) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last push 2026-12-21 and last commit 2026-12-06, the newest version v0.65.0 came out the same day as a prerelease; since all releases are prereleases, /releases/latest returns 404 and there is no stable release.

## Best practices
- **NAS setup:** Copy `compose.yaml` from the repo, define a persistent volume for `/data`, mount `/media` read-only, bind `PEACH_BIND` to your LAN IP, and set an access password during initial setup; regularly back up `ledger.db` and the data volume.
- **Pilot archive first:** Scan a small folder (e.g., 50–100 files) with "only local metadata" enabled to disable online scraping and check the result before adding all roots. Back up the data volume before upgrading.
- **Large/SMB libraries:** Run upgrades and scan jobs outside peak hours; watch the task center for new files instead of scanning one by one, and use a local disk path or direct SMB path as a separate root for mapped drives hitting the 20-second timeout.
- **Pin versions:** Use a specific tag (like `longmeidao/peach:0.65.0`) instead of `latest` in production; read the CHANGELOG and upgrade every two or three releases, attaching `/healthz` and diagnostic output when reporting bugs.
- **Security and privacy:** Do not expose the UI directly to the internet; use a VPN/SSH tunnel or authenticated reverse proxy. Enable the AI assistant and cloud downloads only if needed, and use demo data in screenshots.

## Alternatives
- **Stash** — more mature, multi-user, general-purpose (not just JAV) self-hosted media library; if you want a GraphQL API and plugin ecosystem
- **Jellyfin / Plex / Emby** — if movie/TV playback experience and client apps matter more than code recognition and cover scraping
- **Javinizer / MDCx / MetaTube / OpenAver** — if you only need tools that generate metadata/covers from filenames without a library or player
- **Whisparr** — if you want *arr-style automated downloading/tracking for adult content rather than library management
- **CloudDrive2 + file manager** — if mounting cloud drives for simple folder browsing is enough

## Verdict summary
- ✅ **Use:** You want to automatically catalog an adult video archive by code; you're looking for a local-first, free, AGPL-licensed, actively developed solution on NAS/Docker or desktop; you can accept frequent releases and unsigned-binary risks by keeping backups.
- ❌ **Skip:** You require stable releases, low bug load, and long-term API/data-schema guarantees; you need a multi-user, internet-facing media server; you want a general movie/TV library not focused on 18+ content (Stash or Jellyfin is a better fit).
