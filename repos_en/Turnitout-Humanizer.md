# Turnitout-Humanizer — A closed-source-engine web tool claiming to bypass AI and similarity detectors like Turnitin and GPTZero via rule-based text perturbation

**Repo:** https://github.com/AhmadHassan-BTed/Turnitout-Humanizer · **Language:** HTML · **License:** none (proprietary license)

## What does it do?
Turnitout is a tool claiming to lower scores on AI detectors (Turnitin, GPTZero, CopyLeaks, ZeroGPT) and similarity reports by rewriting text "without using AI" (100% rule-based). According to the README, it processes `.docx`, `.tex`, `.md`, `.xlsx`, source code files, and `.zip` archives, breaks n-gram sequences, strips invisible zero-width Unicode characters and C2PA metadata, and "humanizes" code comments. The app runs as a web app hosted on Streamlit (8 mirror servers); **this GitHub repository does not contain the engine, only documentation and the static landing site (HTML/CSS/JS/Markdown)** — the engine's source code is closed.

## Use cases
- Attempting to lower similarity/AI scores on academic texts (papers, theses, assignments — note ethical risks)
- Batch rewriting in LaTeX (`.tex`) and Word (`.docx`) documents without breaking formatting or equations
- Rewriting comments and docstrings in source code files in a different tone (junior/mid/senior developer)
- Auto-inserting citations into text and generating BibTeX/LaTeX/JSON reference bundles
- Processing single files or multi-file ZIP projects in a browser (Streamlit web UI) with zero installation
- Pre-checking your content's "entropy/detectability" (claimed ZipPy scorer)

## Pros
- Claims to be free with no word limit; zero-install web interface
- States it does not use LLMs: claims zero hallucination or fact-alteration risk
- Focused on format preservation: aims to preserve DOCX XML styles, LaTeX equations/`\cite{}`, and code logic
- Additional features like comment humanization, citation generator, and ZIP batch processing in one UI
- Active updates: last commit December 17, 2026, 3 contributors, 67 commits (mostly a single developer)
- Availability considered with 7 backup mirrors + primary server

## Cons
- **No source code:** The repo has no `streamlit_app.py`, `requirements.txt`, or engine code; only `docs/` and the static site exist. Requests for self-hosting/Docker (issues #3, #13) were rejected as "closed source"; a contributed in-browser engine PR (#8) has not been merged
- **Proprietary license:** Copying, distributing, and reusing are prohibited; "FREE FOREVER" applies only to free use of the web tool
- **No proof, extreme claims:** No independent benchmark, test set, or methodology is published; absolute claims like "bypasses SynthID 100%" or "removes Claude watermarks" are unverifiable. User issues report ZeroGPT/QuillBot still flagging 100% AI (#11, #23, #29)
- **Privacy and auditability:** Processing runs on a closed-source server; sensitive or unpublished documents must be uploaded to third-party Streamlit infrastructure. Several README links are broken/suspect (TERMS and ARCHITECTURE_RULES links point to Google search URLs)
- **Ethical/legal risk:** Using it to evade Turnitin violates academic integrity policies at most institutions; account/grade risk rests with the user
- **Version confusion:** No GitHub releases/tags; the README carries an "Engine v2.8" badge while the changelog stops at 1.6.0 (July 31, 2026). Issue #24 also reports DOCX formatting corruption

## Repo health
- Last commit: December 17, 2026 · Stars: **13,214** · Forks: **395** · Open issues: **1** (feature request #21) · Latest release: none (no GitHub releases/tags; README shows "Engine v2.8" badge)
- Status: active — created July 10, 2026, 13.2K stars in 5 months; last push December 17, 2026. However, recent activity is mostly promo site/docs PRs; the engine is closed and unversioned.

## Best practices
- **Verify against your institution's detector before relying on it:** Check the output with tools like GPTZero/QuillBot/Turnitin; given the 100% AI complaints in issues, do not trust "guaranteed bypass" claims.
- **Check DOCX/LaTeX formatting:** Open the output file and manually inspect tables, headings, equations, and bibliographies; keep a backup of the original.
- **Don't upload sensitive data:** Avoid sending unpublished papers, theses, or proprietary code to a closed-source third-party server; test only with public or non-sensitive text.
- **Use selectively on code comments:** Test automated comment rewriting on a small branch of production code and review the diff; the "code logic preserved" claim is not independently tested.
- **Draw the ethical line upfront:** Use it only to vary phrasing in text you wrote yourself or for pre-checks, not to hide AI usage in graded coursework or theses.

## Alternatives
- **QuillBot / paraphrasing tools** — mature, widely used UI if you just want text paraphrasing (has paid tiers)
- **Undetectable AI / StealthGPT** — if you want to try commercial "humanizers"; they also offer no independent guarantees
- **Your own rule/dictionary script (open source)** — if you want a local solution with auditable source code and self-hosting
- **Human editing / rewriting** — the real, lasting solution; eliminates academic integrity risk
- **Grammar/style tools (LanguageTool, etc.)** — if your goal is fixing errors and repetition rather than "humanizing" text

## Verdict summary
- ✅ **Use:** You only want to run a free "lower similarity/AI score" experiment via the web UI on public or non-sensitive text; you accept closed-source code and unverified claims; or you want to test its format-preservation claims (DOCX/LaTeX/code comments) on your own files.
- ❌ **Skip:** You want to inspect source code, self-host, or run via Docker (the engine is closed and proprietary); you will process unpublished or sensitive documents; you expect "guaranteed results" for institutional Turnitin evasion (lack of independent proof and contrary user reports); or you are at an institution governed by academic integrity rules.
