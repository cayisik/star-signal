# grad — Tools to fine-tune, evaluate and deploy task-specific models

**Repo:** https://github.com/Gradiated/grad · **Language:** Python · **License:** MIT

## What does it do?
grad is a tool for adapting a small language model to one job with your own examples. It focuses on narrow work such as model routing, safety classification or a fixed answer format. It imports data, shows training cost in advance, trains, and then lets you download or publish the model. It can run locally, on your own Kubernetes cluster, or on the paid Gradiated service.

The flow gathers around four commands: import a dataset, view cost with `--plan`, start training, then download or publish the result. The small README example teaches a 0.8-billion-parameter model to talk like Yoda and estimates about $0.02. This is a lesson, not a price for company data.

The central question is not only "can I train?" but "do I need to?" If a clear prompt or simple rule gives the same result, operating another model adds needless work.

## Use cases
- Train a classifier that routes support requests to the right model.
- Teach a small model a fixed answer format.
- Clean production records and turn them into training data.
- Download LoRA weights and run them on your own server.
- Start training from Python, TypeScript, Go or Rust.
- Turn Langfuse or Braintrust records into examples.
- Compare failure types in small and large models for one task.
- Show expected spending to a team before training.

## Pros
- **It shows cost first:** `--plan` gives settings and an estimated price before training starts.
- **There is a spending limit:** set a ceiling with `--max-cost-usd`.
- **You are not locked in:** weights can be downloaded and run in vLLM.
- **Ready recipes:** starting settings exist for routing, decision models and basic fine-tuning.
- **MIT licensed,** with a local interface.
- **A small start is possible:** `--max-cost-usd` and a short dataset test the flow before all records are sent.
- **You can keep the result:** download a LoRA file and run it with its base model elsewhere, so ending a service need not end access.
- **SDK runs can be repeated:** save the same training work from Python, TypeScript, Go or Rust and start it later.
- **The plan covers more than price:** it shows data and training settings before work starts.

## Cons
- **A beta release:** commands and recipes may change between versions.
- **Success depends on data:** the "100-1000x cheaper" claim does not hold for every job, and you cannot decide without your own test.
- **Open evaluation bugs:** the choice grader may reward a wrong answer ([#337](https://github.com/Gradiated/grad/issues/337)), and the Python SDK can drop the turn limit (#331).
- **Preference data is not checked enough:** a fix for identical or empty answer pairs is waiting (#342).
- **The easy path leads to a hosted service:** it needs an account, and you must check where data is processed.
- **Local training needs hardware;** not every graphics card or model size will fit.
- **A wrong scorer can flatter a poor model:** one open report says an example answer "B" may receive reward even when another answer is right. Automatic scoring is not enough.
- **Preparing your data is the real work:** the tool simplifies import and training, but do not assume it cleans conflicting labels or personal details correctly.
- **Local setup is not as easy as a service:** your cluster also leaves you responsible for sign-in, graphics cards and model storage.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,744** · Forks: **113** · Open issues/PRs: **40** · Last commit: [2026-12-30](https://github.com/Gradiated/grad/commit/4d92e5b09d70e54d5b40a1541da41fe9fa65493d) · Latest release: [v0.13.0](https://github.com/Gradiated/grad/releases/tag/v0.13.0) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/Gradiated/grad)
- Assessment (2026-12-30): **active** — opened on November 26, 2026, with 0.13.0 released. Evaluation fixes are waiting as PRs. The README and reports were reviewed; no training was run.

## Best practices
- **Scenario:** Choosing a suitable job → **How to use:** Measure a ready model with a good prompt first. Train if the same error remains and you have enough labels.
- **Scenario:** Data → **How to use:** Keep the last week as a separate test set, and clean duplicate and conflicting examples before training.
- **Scenario:** Cost → **How to use:** Save the `--plan` result, then start one trial with a small `--max-cost-usd`.
- **Scenario:** Release → **How to use:** Besides automatic scores, read at least 50 answers by hand and keep a way back to the old model.
- **Scenario:** First choice → **How to use:** Measure an existing model on ten real inputs. If at least three clear error types do not appear, improve prompt and rules before training.
- **Scenario:** Splitting data → **How to use:** Do not put records from one customer in both train and test. That leakage creates a false belief that the model works on new users.
- **Scenario:** Budget → **How to use:** Record plan output and actual spending separately. Start with a small limit and grow only when measured improvement justifies cost.
- **Scenario:** After release → **How to use:** Keep the old version ready. Test the new model on a small part of traffic and inspect why answers fail.

## Alternatives
- **TRL** — If you want to manage the training loop yourself in Python.
- **Axolotl** — If you want a common fine-tuning tool driven by configuration files.
- **A good prompt with a ready model** — If labels are few or the job changes often.
- **OpenRouter** — If you will compare existing models through one API without training.
- **Hugging Face AutoTrain** — If you want a familiar service without building training infrastructure.

## Verdict summary
- ✅ **Use:** If you have a repeated narrow job, clean examples and a measurable success criterion.
- ❌ **Skip:** If you will only use a ready model, your data is not prepared, or you cannot tolerate beta changes.
