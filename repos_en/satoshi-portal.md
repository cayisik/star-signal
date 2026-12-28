# Satoshi Portal — a retro terminal for chatting with a local model playing Satoshi in 2009

**Repo:** https://github.com/JusticeGate/satoshi-portal · **Language:** HTML · **License:** MIT

## What does it do?
Satoshi Portal stages a fictional Bitcoin conversation on January 3, 2009. You can get answers from an offline archive without downloading a model or talk to SmolLM2 running on your device.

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

## Best practices
- **Scenario:** Limited bandwidth → **How to use:** Choose N at startup to stay with the archive. Stop an active download with `/cancel`.
- **Scenario:** Classroom → **How to use:** Ask the same question in both modes and check claims against the original paper.
- **Scenario:** Shared browser → **How to use:** Use `/unlink` at the end to clear chat history and the cached model.

## Alternatives
- **Satoshi Nakamoto Institute** — for consulting published writings directly.
- **Ollama** — to choose your own local chat model.

## Verdict summary
- ✅ **Use:** If you want to explore Bitcoin history through fictional dialogue.
- ❌ **Skip:** If you need verifiable historical quotes or investment advice.
