# Satoshi Portal — a retro terminal for chatting with a local model playing Satoshi in 2009

**Repo:** https://github.com/JusticeGate/satoshi-portal · **Language:** HTML · **License:** MIT

## What does it do?
Satoshi Portal stages a fictional Bitcoin conversation on January 3, 2009. You can get answers from an offline archive without downloading a model or talk to SmolLM2 running on your device.

The knowledge file exposes findNotes, notesFor and archiveAnswer separately from the window. This helps distinguish note matching from new generated prose. Check the date of the matched note first. Relevant files — [assets/knowledge.js](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/assets/knowledge.js) and [main.js](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/main.js).

**Repository layout.** Of 16 files in the [inspected Git tree](https://github.com/JusticeGate/satoshi-portal/tree/a7e4e20556443fb29b0529ff52bc5e22c694f75c), 8 sit at the root. Leading directories by file count include `.github/` (2), `assets/` (2) and `docs/` (2). The most frequent extensions under `.github/` account for 2 `.yml` files. There are 2 GitHub Actions definitions. See [.github/workflows/check.yml](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/.github/workflows/check.yml) and [.github/workflows/windows.yml](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/.github/workflows/windows.yml) for triggers and runner environments.

Establish archive behavior before downloading the model. Cached model data can change startup behavior on a later visit.

Keep generated prose out of historical citations. Mark documentary evidence separately and leave unverified statements in the fictional narrative.

## Use cases
- Recreate early Bitcoin history in class.
- Ask questions about the white paper.
- Compare archive answers with model responses.
- Try a small language model on a phone.

## Pros
- The web version needs no installation.
- It asks before downloading a model.
- The browser caches the model for later visits.
- A portable Windows build is available.

## Cons
- Generated answers cannot serve as historical quotations.
- The web model downloads about 182 MB on phones and 273–388 MB on computers.
- Chat history persists after closing the app.
- Windows executables are unsigned and may trigger SmartScreen warnings.

## Repo health
- **Data as of 2026-12-28:** Stars: **115** · Forks: **20** · Open issues/PRs: **0** · Last commit: [2026-12-27](https://github.com/JusticeGate/satoshi-portal/commit/ef53af0600bc00f47e28f90fdc174bd97839e6d9) · Latest release: [v0.1.0](https://github.com/JusticeGate/satoshi-portal/releases/tag/v0.1.0) (2026-12-22) · Last push: 2026-12-27 · Archived: no · [GitHub](https://github.com/JusticeGate/satoshi-portal)
- Assessment (2026-12-27): active, early release. Both web and Windows options are documented.

**Development history.** The [15 commits examined on the default branch](https://github.com/JusticeGate/satoshi-portal/commits/a7e4e20556443fb29b0529ff52bc5e22c694f75c/) span 4 distinct dates from 2026-12-21 through 2026-12-29. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-29 · a7e4e20](https://github.com/JusticeGate/satoshi-portal/commit/a7e4e20556443fb29b0529ff52bc5e22c694f75c) — 471 additions and 43 deletions across 7 files. The largest line changes were in `assets/knowledge.js` and `index.html`.

- [2026-12-27 · ef53af0](https://github.com/JusticeGate/satoshi-portal/commit/ef53af0600bc00f47e28f90fdc174bd97839e6d9) — 4 additions and 12 deletions across 3 files. The largest line changes were in `SECURITY.md` and `package.json`.

- [2026-12-22 · 28ab6bb](https://github.com/JusticeGate/satoshi-portal/commit/28ab6bb243a2907d1e51c6a226dca93e06063383) — 7 additions and 7 deletions across 3 files. The largest line changes were in `README.md` and `SECURITY.md`.

## Best practices

**Tracing the basis of an answer**

For Satoshi Portal, choose a period date, a disputed view and a concept introduced years later. Choose an invariant fact, an opinion open to interpretation and a claim absent from the source. Expect exactness for the first, understandable reasoning for the second and acknowledgement of missing information for the third. A single score can overvalue fluent writing.

Move the opening paragraph to the end. If the assessment changes, examine which section drives it. Link changed claims to supporting sentences and leave unsupported details out of the next draft. Have two readers annotate independently before discussing disagreements. This keeps one score or one model response from carrying undue weight.

- **Scenario:** Limited bandwidth → **How to use:** Choose N at startup to stay with the archive. Stop an active download with `/cancel`.
- **Scenario:** Classroom → **How to use:** Ask the same question in both modes and check claims against the original paper.
- **Scenario:** Shared browser → **How to use:** Use `/unlink` at the end to clear chat history and the cached model.

**Worked example.** Give one student a question grounded in a historical text and another an event after 2009. Record the archive response and local generation separately. A confident answer to the second question warns of possible anachronism. Label statements as document, interpretation or fiction. A convincing terminal does not authenticate a source.

**Scope.** We inspected [README.md](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance. Additional documentation — [SECURITY.md](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/SECURITY.md).

## Alternatives
Use published archives for quotations and Ollama for model comparisons. The portal adds period atmosphere. Make sure students distinguish presentation from evidence.

- **Satoshi Nakamoto Institute** — for consulting published writings directly.
- **Ollama** — to choose your own local chat model.

## Verdict summary
- ✅ **Use:** If you want to explore Bitcoin history through fictional dialogue.
- ❌ **Skip:** If you need verifiable historical quotes or investment advice.
