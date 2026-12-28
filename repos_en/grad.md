# grad — Tools to fine-tune, evaluate and deploy task-specific models

**Repo:** https://github.com/Gradiated/grad · **Language:** Python · **License:** MIT

## What does it do?
grad pairs a dataset with a training recipe. For example, past support requests can train a router to select the model that should answer each query.

## Use cases
- Train a safety classifier.
- Teach a small model a response format through examples.

## Pros
- grad ui opens a local interface.
- You can download LoRA adapter weights and serve them with vLLM.

## Cons
- Training needs a compute budget.
- Label errors can propagate to routing decisions.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,727** · Forks: **107** · Open issues/PRs: **30** · Last commit: [2026-12-28](https://github.com/Gradiated/grad/commit/d1ed79b7a402d4704c9d58d58848cc02ec8f5260) · Latest release: [v0.12.0](https://github.com/Gradiated/grad/releases/tag/v0.12.0) (2026-12-27) · Last push: 2026-12-28 · Archived: no · [GitHub](https://github.com/Gradiated/grad)
- Assessment (2026-12-28): Active beta. CLI flags and recipes may change between releases.

## Best practices
- **Scenario:** Evaluation → **How to use:** Hold out the latest week of tickets and measure the misrouting rate.
- **Scenario:** Reproducibility → **How to use:** Record the dataset version, base model and SFT recipe together.

## Alternatives
- **TRL** — for custom Python training loops.
- **Axolotl** — for configuration-driven fine-tuning.

## Verdict summary
- ✅ **Use:** If you have labeled examples and a metric for a recurring task.
- ❌ **Skip:** If you only need inference with an existing model.
