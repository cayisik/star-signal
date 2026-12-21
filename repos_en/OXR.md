# OXR — 1.3B-parameter open-source document parsing model trained with an RSI loop (Markdown/JSON + layout coordinates)

**Repo:** https://github.com/SoMarkAI/OXR · **Language:** Python · **License:** OXR Open Source License (Apache-2.0 based, with additional terms — commercial threshold and competing API restriction)

## What does it do?
Converts PDFs and document images into agent-ready structures: Markdown or JSON across 13 element types (paragraph, table, formula, code, chemical structure, handwriting, vertical text, newspaper/A3 exam page…) with bounding box coordinates for every element. The 1.3B-parameter model is named "Optical Everything Recognition"; layout analysis is a separate, swappable plug-in module, while recognition and reading order remain in OXR. Training is claimed to use a recursive self-improvement (RSI) loop during training/logging. It claims #1 on olmOCR-Bench, OmniDocBench, and DocParsingBench, and a speed record at 1.3B.

## Use cases
- PDF → Markdown/JSON conversion for feeding RAG/agents (including tables and formulas).
- Parsing invoices, contracts, forms, academic papers, and scanned newspapers.
- Agent tools that answer "where is this table" on a document using layout coordinates.
- Structured extraction on table-heavy documents (bridging to DOCX/Excel).
- Customizable pipeline for organizations wanting to plug in their own layout model.
- Quick testing via the free API; production deployment on your own GPU with Docker/vLLM.

## Pros
- **Small model, bold claims:** 1.3B parameters; claims #1 across three benchmarks and high speed, especially a wide lead in table parsing.
- **Pluggable layout:** you can plug in your own layout model while getting recognition and reading order from OXR; easy to adapt to specific domains.
- **Rich output:** 13 element types, coordinates, Markdown/JSON; targets hard documents (A3 exams, newspapers, vertical text, handwriting).
- **Deployment options:** Docker all-in-one (single command), three services from source, out-of-tree vLLM plugin; HF/ModelScope weights; free online demo/API.
- **Active community signals:** 3.3k stars, 236 forks, Discord/WeChat; responsive to issues.
- **Open weights and BF16:** run on your own infrastructure without data leaving your environment.

## Cons
- **License is not "open source":** adds conditions on top of Apache-2.0: separate commercial license required if total funding/revenue exceeds $2M USD; hosted services competing with SoMark's hosted API are prohibited; attribution is mandatory for online services. Not OSI-compliant, restricted-use license — legal review is required for enterprise/commercial use.
- **Hardware gate:** Linux + NVIDIA, CUDA 13-compatible driver, BF16; 24 GB on a single GPU minimum, ≥48 GB recommended. No CPU/AMD/Apple Silicon; Ascend support has been requested (#29) but is unavailable.
- **Three-service architecture:** OXR model (8080), layout (8081), parsing API (8000); cumbersome to launch outside Docker. Official vLLM does not yet support OXR; requires an out-of-tree plugin.
- **Low maturity:** 14 commits, 2 contributors, no release tags, last commit Oct 24. 19 open issues; super-linear slowdown on large tables (#28), post-processing error after formulas (#24), no arXiv paper yet (#26).
- **Self-reported benchmarks:** #1 claims should be treated cautiously until independently reproduced; "RSI training" is also unverified until a technical report arrives.
- **Language/ecosystem:** documentation primarily in Chinese/English; WeChat/Discord-centered support; no enterprise SLA.

## Repo health
- **Live (2026-12-03):** Stars: **4,388** · Forks: **306** · Open issues/PRs: **33** · Last push: 2026-11-06 · Latest release: none
- Last commit: **October 24, 2026** · Stars: **3,353** · Forks: 236 · Open issues: **19** · Open PRs: 6 · Merged PRs: 3
- Releases: **none** · 14 commits · 2 contributors · OXR-1.0 weights on HF · Docker/vLLM setup
- Assessment: **early research/model release** — code and weights are available, but lacks production support and release discipline; good for quick evaluation, risky for production.

## Best practices
- **Scenario:** Quick evaluation → **How to use:** Measure output quality on your own documents using the free API/demo; then run Docker all-in-one at low concurrency on a 24 GB GPU.
- **Scenario:** Production → **How to use:** ≥48 GB GPU, CUDA 13, pin the vLLM plugin version; monitor all three services separately; tune chunk size and `max-num-seqs` for long documents; test #28 for large tables.
- **Scenario:** Licensing → **How to use:** Review the revenue/funding threshold and the "competing hosted API" ban with your legal team; add SoMark attribution in the UI/docs for online services; otherwise obtain a commercial license.
- **Scenario:** Custom layout model → **How to use:** Replace the `layout_analysis` module; preserve the coordinate/reading-order contract; validate output against OXR's JSON schema.
- **Scenario:** Data privacy → **How to use:** In local/Docker setups, documents never leave the device; do not send sensitive documents to the free API.

## Alternatives
- **olmOCR / olmOCR-2** — open, strong PDF→Markdown; the baseline OXR benchmarks against.
- **MinerU** — popular in the Chinese ecosystem, layout + table + formula; similar use case.
- **Docling (IBM)** — open-source document parsing; broad format support, layout model.
- **Marker** — fast PDF→Markdown; GPU/CPU options.
- **Azure Document Intelligence / Google Document AI** — managed, SLA-backed; data goes to the cloud, paid.
- **Unstructured / LlamaParse** — RAG-focused parsing services; easy integration, commercial.
- **Tesseract + table tools** — classic OCR; weak layout/semantic support.

## Verdict summary
- ✅ **Use:** If you have Linux + NVIDIA (≥24 GB), want to convert table/formula-heavy documents into Markdown/JSON, want to swap in your own layout model, accept the license terms, and are in a research/evaluation phase.
- ❌ **Skip:** If you exceed the commercial revenue/funding threshold without obtaining a separate license, need to run on AMD/Apple Silicon/CPU, require production support with an SLA, need independently verified benchmarks, or expect a versioned, stable API.
