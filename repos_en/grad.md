# grad — Tools to fine-tune, evaluate and deploy task-specific models

**Repo:** https://github.com/Gradiated/grad · **Language:** Python · **License:** MIT

## What does it do?
grad is a tool for adapting a small language model to one job with your own examples. It focuses on narrow work such as model routing, safety classification or a fixed answer format. It imports data, shows training cost in advance, trains, and then lets you download or publish the model. It can run locally, on your own Kubernetes cluster, or on the paid Gradiated service.

## Use cases
- Train a classifier that routes support requests to the right model.
- Teach a small model a fixed answer format.
- Clean production records and turn them into training data.
- Download LoRA weights and run them on your own server.
- Start training from Python, TypeScript, Go or Rust.

## Pros
- **It shows cost first:** `--plan` gives settings and an estimated price before training starts.
- **There is a spending limit:** set a ceiling with `--max-cost-usd`.
- **You are not locked in:** weights can be downloaded and run in vLLM.
- **Ready recipes:** starting settings exist for routing, decision models and basic fine-tuning.
- **MIT licensed,** with a local interface.

## Cons
- **A beta release:** commands and recipes may change between versions.
- **Success depends on data:** the "100-1000x cheaper" claim does not hold for every job, and you cannot decide without your own test.
- **Open evaluation bugs:** the choice grader may reward a wrong answer ([#337](https://github.com/Gradiated/grad/issues/337)), and the Python SDK can drop the turn limit (#331).
- **Preference data is not checked enough:** a fix for identical or empty answer pairs is waiting (#342).
- **The easy path leads to a hosted service:** it needs an account, and you must check where data is processed.
- **Local training needs hardware;** not every graphics card or model size will fit.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,744** · Forks: **113** · Open issues/PRs: **40** · Last commit: [2026-12-30](https://github.com/Gradiated/grad/commit/4d92e5b09d70e54d5b40a1541da41fe9fa65493d) · Latest release: [v0.13.0](https://github.com/Gradiated/grad/releases/tag/v0.13.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/Gradiated/grad)
- Assessment (2026-12-30): **active** — opened on November 26, 2026, with 0.13.0 released. Evaluation fixes are waiting as PRs. The README and reports were reviewed; no training was run.

## Best practices
- **Scenario:** Choosing a suitable job → **How to use:** Measure a ready model with a good prompt first. Train if the same error remains and you have enough labels.
- **Scenario:** Data → **How to use:** Keep the last week as a separate test set, and clean duplicate and conflicting examples before training.
- **Scenario:** Cost → **How to use:** Save the `--plan` result, then start one trial with a small `--max-cost-usd`.
- **Scenario:** Release → **How to use:** Besides automatic scores, read at least 50 answers by hand and keep a way back to the old model.

## Alternatives
- **TRL** — If you want to manage the training loop yourself in Python.
- **Axolotl** — If you want a common fine-tuning tool driven by configuration files.
- **A good prompt with a ready model** — If labels are few or the job changes often.

## Verdict summary
- ✅ **Use:** If you have a repeated narrow job, clean examples and a measurable success criterion.
- ❌ **Skip:** If you will only use a ready model, your data is not prepared, or you cannot tolerate beta changes.
