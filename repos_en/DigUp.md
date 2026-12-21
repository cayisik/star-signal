# DigUp — Fully on-device multimodal semantic search for your files by content (Mac / Windows / Linux)

**Repo:** https://github.com/ARahim3/DigUp · **Language:** Swift (+ Rust, Tauri, JavaScript) · **License:** MIT

## What does it do?
Searches photos, PDFs, documents, audio, video, and code on your computer **by what they show or say**. It runs Google DeepMind's EmbeddingGemma 2 model (740M parameters, 768-dimensional shared space, 100+ languages) on-device via llama.cpp to vectorize each file, storing both vector and keyword indexes in a single SQLite file. Natural-language queries like "the moment a zebra appears in a video", "the minute sleep is discussed in a podcast", or "the pet clause in a lease agreement" open directly to the exact page, timestamp, or frame. No agentic features—the goal is content search where Spotlight and Windows Search fall short.

## Use cases
- Content search in photo/screenshot archives, such as "photo with a dog on the beach".
- Semantic clause lookup in PDFs and scanned documents (legal, contracts, reports).
- Finding spoken topics by timestamp in podcasts/audio recordings; jumping to a scene in a video.
- Multilingual workflows: finding Bengali/Arabic notes with an English query (and vice versa).
- Code search: locating a function regardless of its name via `"code: retry a failed call with backoff"` and opening it at the exact line in your editor.
- Privacy-sensitive local search without cloud/telemetry; offline usage.

## Pros
- **True multimodal search:** images, PDF pages, office documents, audio windows (30s), video frames, and code in the same index, ranked together by a single query.
- **On-device and private:** no files uploaded, no account or telemetry; only accesses the network for model downloads and daily update checks (can be disabled).
- **Platform integration:** opens results directly at the exact page/timestamp/line (QuickTime/IINA/Preview, VLC/mpv, Zed/VS Code/Cursor/JetBrains…); menu bar/tray icon, global shortcut (⇧⌘Space / Ctrl+Shift+Space).
- **Hybrid search:** vector similarity + exact keyword index, so invoice numbers and error codes match verbatim.
- **Sensible engineering:** the model runs in a separate process and exits when done; Metal on Mac, Vulkan/CPU on Windows/Linux; incremental indexing and index version/vector compatibility tests.
- **Open and honest documentation:** MIT license, 4 CI workflows, evals, tests; the README doesn't hide limitations (865 MB model, initial pass duration, platform differences); 20.7k downloads, 6.2k stars.
- **Easy installation:** macOS DMG + Homebrew cask, Windows installer, Linux .deb/AppImage; automatic updates.

## Cons
- **Beta and single maintainer:** Windows/Linux are still on `v0.7.0-beta.3` (Mac 0.6.2); 73 open issues, 18 open PRs; last commit **October 26, 2026** — quiet for 10 days. 204 commits pushed over 17 days, then activity stopped.
- **Apple Silicon + macOS 14 required on Mac:** no Intel Mac support; won't run on older Macs.
- **Windows/Linux gaps:** no OCR for text inside screenshots; legacy .doc/RAW/SVG are Mac-only; Windows installer is unsigned (SmartScreen "unknown app" warning).
- **Heavy resource usage:** 865 MB model download; the index takes additional disk space (~130 MB for a llama.cpp code index); ~5s per photo on CPU-only machines, so the initial pass on large archives can take hours; high battery/CPU consumption.
- **Quality varies by language and platform:** the model isn't equally strong across all languages; no word segmentation for CJK languages; false matches and wrong video timestamps reported for non-English queries on Windows (#186). The README also states it has only been tested with English, Bengali, and Arabic.
- **Index encryption unspecified:** a single local SQLite file; without disk encryption (FileVault/BitLocker), personal data remains readable. Must be evaluated for enterprise compliance.
- **Privacy isn't 100% absolute:** the model downloads from Hugging Face and update checks run daily; network traffic and supply chain (unsigned Windows installer, auto-updates) should be evaluated separately.
- **Out of scope:** no cloud sync, mobile, team/sharing, or server mode; single machine, single user. The warning against unofficial download sites also points to brand impersonation risks.

## Repo health
- **Live (2026-12-03):** Stars: **6,620** · Forks: **528** · Open issues/PRs: **102** · Last push: 2026-10-26 · Latest release: **v0.6.2** (2026-10-21)
- Last commit: **October 26, 2026** · Stars: **6,247** · Forks: 494 · Watchers: 22 · Open issues: **73** (91 count includes PRs) · Open PRs: **18** (merged: 10)
- Latest release: **v0.7.0-beta.3 (October 22, 2026, Windows/Linux)**, Mac **v0.6.2 (October 21)**; 6 releases total · 204 commits · 13 contributors · ~16 MB repo · 20,769 downloads
- First commit: October 9, 2026 · Assessment: **active but early beta** — started fast, no commits in 10 days; risky for production given the single maintainer and beta label.

## Best practices
- **Scenario:** Trying it out → **How to use:** Pick a small folder first (e.g., a subfolder of Downloads), note the installer's time estimate, and don't add your entire disk before the initial pass finishes.
- **Scenario:** Privacy → **How to use:** Enable disk encryption (FileVault/BitLocker); exclude `.ssh`, keys, passwords, and build/log folders; enable code search only on the repos you need.
- **Scenario:** Battery/performance → **How to use:** Exclude constantly changing folders (logs, databases, build outputs) from the index; run the initial pass while plugged in; verify in settings that Metal (Mac) or Vulkan (Windows/Linux) is selected.
- **Scenario:** Search quality → **How to use:** Combine semantic queries with exact keywords (like `"invoice 2026-114"`); if a result won't open, check the file type and platform differences (OCR is Mac-only).
- **Scenario:** Updates/security → **How to use:** Download only from GitHub Releases or digup.arahim.dev; verify hashes/sources before accepting the unsigned Windows installer; manage automatic updates carefully.
- **Scenario:** Uninstall/cleanup → **How to use:** On macOS, delete the app + `~/Library/Application Support/DigUp`; on Linux, `sudo apt remove dig-up` + `~/.local/share/digup`; the index and model live in those directories.

## Alternatives
- **Spotlight / Windows Search** — file names, text, and metadata; built-in and fast, no semantic/content search.
- **Everything (Windows)** — file names only; instant, but not semantic.
- **Recoll / DocFetcher** — full-text content search; no semantic understanding of images/audio/video.
- **DEVONthink (Mac)** — document management + search; paid, Mac-only.
- **Immich / PhotoPrism** — face/object/location search in photo archives; self-hosted, narrow scope for video/audio/documents.
- **Copilot+ Recall (Windows)** — searches screen history; strict hardware requirements and major privacy controversy.
- **Rewind / Screenpipe** — screen and meeting recording recall; not a file indexer.
- **Khoj / custom AI search** — LLM-powered search over documents; higher setup and model cost.

## Verdict summary
- ✅ **Use if:** You have an Apple Silicon Mac and want content-based search across photo/PDF/audio/video archives; keeping files off the cloud is critical; you have a multilingual archive; you're comfortable with open-source beta software; you also want code search in the same tool.
- ❌ **Skip if:** You're on an Intel Mac; you work heavily with non-English queries on Windows (#186); you need to index a large archive on a CPU-only machine; you require an encrypted index; enterprise compliance or signed packages are mandatory; you expect a stable release and regular maintenance (no commits in 10 days, single maintainer).
