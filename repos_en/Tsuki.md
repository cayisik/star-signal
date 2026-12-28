# Tsuki — trains overnight model updates from SmallTide conversations

**Repo:** https://github.com/raspy135/Tsuki · **Language:** Rust · **License:** MIT (README)

## What does it do?
Tsuki uses Rust and CUDA to turn chats, tool outcomes and user corrections into weight overlays. SmallTide applies them as the model loads.

## Use cases
- Experiment with reducing repeated tool selection errors.
- Measure whether corrections carry over to later sessions.

## Pros
- You can restore earlier weights and inspect morning reports.
- Training requires neither Python nor PyTorch.

## Cons
- Training loads a second model copy. Limited VRAM can force the server offline during training.
- Chat logs may contain sensitive data.

## Repo health
- **Data as of 2026-12-28:** Stars: **153** · Forks: **18** · Open issues/PRs: **4** · Last commit: [2026-12-18](https://github.com/raspy135/Tsuki/commit/2cfde47857a8f6f6719e96eac6661a226a5e2c13) · Latest release: [v0.1.1](https://github.com/raspy135/Tsuki/releases/tag/v0.1.1) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/raspy135/Tsuki)
- Assessment (2026-12-28): Early release. The README states MIT but GitHub reports no license.

## Best practices
- **Scenario:** Data selection → **How to use:** Use only sanitized records approved for training.
- **Scenario:** Quality control → **How to use:** Compare old and new weights on held-out tasks.

## Alternatives
- **PEFT** — custom adapter experiments.
- **LlamaFactory** — scheduled fine-tuning on curated datasets.

## Verdict summary
- ✅ **Use:** You want to test continual learning with SmallTide and CUDA.
- ❌ **Skip:** You need uninterrupted serving on a single GPU.
