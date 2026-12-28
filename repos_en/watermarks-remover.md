# watermarks-remover — a privacy-focused agent skill and local Python service aimed at scrubbing multi-vendor AI provenance traces (invisible Unicode, statistical text watermarks, C2PA/EXIF metadata) from content you own

**Repo:** https://github.com/guillaumemeyer/watermarks-remover · **Language:** Python · **License:** MIT

## What does it do?
A tool designed to remove traces indicating AI generation from your own content: a thin-client agent skill (running in hosts like Claude Code, Codex, Cursor, Grok, and Cowork) drives a local Python service over HTTP. Layer A deterministically strips invisible Unicode, exotic whitespace, bidi, and tag characters via scripts; Layer B addresses statistical (token-sampling) text watermarks through agent rewriting; on the file side, it strips C2PA / EXIF / XMP / document properties across many formats from PNG to PDF and DOCX to MP4. Target vendors cited include Claude, Gemini/SynthID-Text, Mistral, OpenAI provenance surfaces, and open-model green-list markers.

## Use cases
- Scrubbing AI traces from files written by a coding agent before commit/publish (hook `check`/`clean` or pre-commit gate, SARIF output in CI)
- Cleaning invisible Unicode and statistical traces from your own texts (drafts, docs, web copy)
- Stripping C2PA and EXIF/XMP metadata from your own image/document files for privacy before sharing (auditing first with `/inspect`)
- Personal or project skill installation via the Claude Code plugin marketplace or `install_skill.py` (including Codex, Cursor, Cowork)
- Service-free text-only version: using the included `clean-user-facing-text` skill in cloud/Cowork sessions

## Pros
- Local-first and zero-dependency base: the service runs on Python 3.10+ standard library only, no Docker needed; data never leaves the machine
- Deterministic side (Layer A + hook/pre-commit) does not rely on model cooperation; defaults to `check` mode to report findings first rather than silently mutating files
- Multi-vendor and multi-format coverage: audit (`/inspect`) and clean (`/clean`) from a single interface covering text traces to file provenance markers
- Broad host support: Claude Code (personal/project/plugin), Codex, Cursor, Grok, Cowork/claude.ai bundle; installer includes backups and verification
- MIT-licensed, actively maintained with a CI badge and published releases

## Cons
- The full skill is a thin client: the service must be running (`make serve`, default `http://127.0.0.1:8765`); cloud/Cowork sessions require a reachable URL + API key, so it isn't zero-setup
- Statistical watermarks (Layer B) rely solely on agent rewriting and are "best-effort": there is no 100% removal guarantee, and rewriting can alter meaning and tone
- Hooks only cover agent-written files and pre-commit; they cannot rewrite a chat message before it is read—final response text still depends on invoking the skill
- Stripping provenance markers (C2PA, etc.) may conflict with disclosure rules on certain platforms or organizations; use only on your own content and responsibly
- Very new repo (launched August 2026), and star count (~31K in ~4 months) isn't proof of quality on its own; the latest release dates back to September while commits continue into December—risk of unreleased changes
- Without configuring exclude globs (e.g., agent memory files), the hook operates across a wide surface; every output should be manually verified after cleaning

## Repo health
- **Data as of 2026-12-22:** Stars: **31,009** · Forks: **3,433** · Open issues/PRs: **47** · Last commit: **2026-12-17** · Latest release: **v0.7.0** (2026-09-03) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-17 and last push 2026-12-21; latest release v0.7.0 (2026-09-03) is still in September, release pace lags behind commits; stars 30,967 → 31,009.

## Best practices
- **Scenario:** Cleaning agent outputs in a local Claude Code project → **How to use:** Start the service with `make serve`, install the skill (preferably via plugin marketplace), enable the hook in `check` mode first to review findings; only then switch to `clean` mode and exclude paths like memory files via exclude globs.
- **Scenario:** Removing provenance traces from your own PDF/image before sharing → **How to use:** Back up the original, inspect the trace with `/inspect`, open the cleaned copy to check for corruption or rendering issues, and verify whether sharing policies require disclosure.
- **Scenario:** Cloud/Cowork session where the service isn't reachable → **How to use:** Don't force the full service setup; install the text-only `clean-user-facing-text` bundle and stick to text-only scope.
- **Scenario:** Suspected statistical text watermark → **How to use:** Specify constraints to preserve meaning before asking the agent to rewrite, re-inspect afterward, and review the output manually; never assume it is "completely clean."

## Alternatives
- **`clean-user-facing-text` (inside this repo)** — if deterministic Layer A cleanup on your own text without running a service is enough
- **General metadata tools like EXIFTool** — if stripping EXIF/XMP alone is enough; don't expect C2PA or AI text-trace coverage
- **Manual human rewriting / editing** — the most reliable route when preserving exact meaning matters more than removing statistical watermarks
- **Provenance-preserving verification/disclosure flow** — if you are required to disclose AI origin, choose C2PA/SynthID verification and disclosure instead of removal
- **Visible watermark removal tools (e.g., Snapseed Healing)** — if you only need to erase visible logos/marks; this repo targets invisible AI provenance traces, which is a different problem

## Verdict summary
- ✅ **Use if:** You want to scrub AI provenance traces from your own content locally and auditably for privacy; you want to gate agent-written files via hooks or pre-commit; you want to add it as a skill in your Claude Code/Codex/Cursor workflow.
- ❌ **Skip if:** You require guarantees on statistical watermark removal, need a zero-service one-click solution, intend to strip traces where provenance disclosure is mandatory, or are thinking about removing markers from someone else's content.
