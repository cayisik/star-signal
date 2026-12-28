# Plinth — estimates whether a local language model fits your PC before download

**Repo:** https://github.com/sc117-labs/plinth · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Plinth reads the model file header and compares requirements with available VRAM, RAM and disk space. It downloads your choice and serves it through a local API.

## Use cases
- Compare quantizations of one model.
- Share a local model between Cline and Open WebUI.

## Pros
- The endpoint stays fixed across model swaps and accepts OpenAI and Anthropic formats.
- Engine updates are tested before replacement and support rollback.

## Cons
- Windows and Linux only.
- Memory and speed estimates depend on workload. Engine conversion may need extra storage.

## Repo health
- **Data as of 2026-12-28:** Stars: **248** · Forks: **9** · Open issues/PRs: **38** · Last commit: [2026-12-28](https://github.com/sc117-labs/plinth/commit/d7a4ae62e2d790112cb0335de1fe8f6d01325206) · Latest release: [v0.2.4](https://github.com/sc117-labs/plinth/releases/tag/v0.2.4) (2026-12-28) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/sc117-labs/plinth)
- Assessment (2026-12-28): Active 0.2 series. Check engine compatibility on your GPU.

## Best practices
- **Scenario:** Model selection → **How to use:** Measure memory with your longest document.
- **Scenario:** Engine switch → **How to use:** Compare time to first response with the same prompt on both engines.

## Alternatives
- **LM Studio** — desktop model testing.
- **llama.cpp** — direct control over server settings.

## Verdict summary
- ✅ **Use:** You want to narrow your choices before a large download.
- ❌ **Skip:** You need macOS support or guaranteed throughput.
