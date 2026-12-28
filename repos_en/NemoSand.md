# NemoSand — an experimental toolkit for connecting DeepSeek conditional memory to NemoChonk

**Repo:** https://github.com/RNA4219/NemoSand · **Language:** Python · **License:** MITNC-1.0

## What does it do?
NemoSand connects DeepSeek’s Engram lookup table for token sequences to a frozen NemoChonk model. The models split text differently, so the toolkit maps between them using shared byte sequences.

## Use cases
- Study memory transfer across model architectures.
- Measure alignment of shared tokens.
- Measure disk lookup latency.
- Compare answers with memory enabled and disabled.

## Pros
- Both GGUF files remain unchanged.
- Lookups wait until an incomplete UTF-8 character is complete.
- The repository includes a training script and verification results.
- It provides a control experiment with shuffled rows.

## Cons
- The donor table alone takes 208.9 GB. Model files require separate downloads.
- The experiment uses a patched llama.cpp build.
- Shuffling changes both gate and value. The result alone cannot establish factual transfer.
- Section 2 of the custom MITNC-1.0 license includes Claude-related restrictions.

## Repo health
- **Data as of 2026-12-28:** Stars: **322** · Forks: **14** · Open issues/PRs: **1** · Last commit: [2026-12-24](https://github.com/RNA4219/NemoSand/commit/7a3903452055d2e687830d4bf6d5c79ad57c23a6) · Latest release: [v0.2.1](https://github.com/RNA4219/NemoSand/releases/tag/v0.2.1) (2026-12-24) · Last push: 2026-12-24 · Archived: no · [GitHub](https://github.com/RNA4219/NemoSand)
- Assessment (2026-12-27): active and experimental. Reported measurements cover one model pair.

## Best practices
- **Scenario:** Baseline → **How to use:** Compare output logits at `alpha = 0` against the unpatched model.
- **Scenario:** Latency → **How to use:** Run the same input with cold and warm caches and report timings separately.
- **Scenario:** Accuracy → **How to use:** Score the same questions with memory disabled, enabled and shuffled.

## Alternatives
- **llama.cpp** — for standard inference with a single GGUF model.
- **Haystack** — for retrieving information from searchable documents.

## Verdict summary
- ✅ **Use:** If you have the hardware to run controlled experiments on model memory transfer.
- ❌ **Skip:** If you need a ready-made chat app or a proven accuracy gain.
