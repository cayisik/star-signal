# Tsuki — trains overnight model updates from SmallTide conversations

**Repo:** https://github.com/raspy135/Tsuki · **Language:** Rust · **License:** MIT (stated in the README, no license file)

## What does it do?
Tsuki is an experimental system that lets a local AI model learn at night from the day's conversations. It works with the SmallTide server. It prepares small training data from chats and updates settings added beside the model. For now it supports only Qwen4-35B-A3B.

## Use cases
- Test whether a local model learns personal preferences.
- Research continual learning.
- Compare answers before and after training.
- Study training code in Rust and CUDA.

## Pros
- **Data can stay on your computer:** serving and training run locally.
- **Uses idle hours:** learning is designed to run at night.
- **The guide was corrected:** it now clearly says training loads the model a second time.
- **A memory overwrite bug was fixed;** the past problem is disclosed.

## Cons
- **Needs a strong machine:** an NVIDIA card with at least 16 GB and 32 GB system memory are advised.
- **Training can drag:** one report shows the SSD at full load while RAM is free ([#1](https://github.com/raspy135/Tsuki/issues/1)).
- **Chat records are private:** passwords, health details or other people's words can enter training data.
- **The model can learn the wrong thing:** one bad night may weaken general answers.
- **The server may stop during training;** deployment fixes are also waiting (PR #3, #4).

## Repo health
- **Data as of 2026-12-30:** Stars: **155** · Forks: **18** · Open issues/PRs: **4** · Last commit: [2026-12-18](https://github.com/raspy135/Tsuki/commit/2cfde47857a8f6f6719e96eac6661a226a5e2c13) · Latest release: [v0.1.1](https://github.com/raspy135/Tsuki/releases/tag/v0.1.1) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/raspy135/Tsuki)
- Assessment (2026-12-30): **active** — v0.1.1 is available, last changed on December 18, 2026. The documentation and items were reviewed; no model was trained.

## Best practices
- **Scenario:** First training → **How to use:** Use 20 synthetic chats and back up the previous adapter.
- **Scenario:** Quality check → **How to use:** Ask the same 30 questions before and after training and confirm general results do not fall.
- **Scenario:** Privacy → **How to use:** Filter chats before the night job and leave private ones out.

## Alternatives
- **Memory file or RAG** — If personal facts can be supplied without changing model weights.
- **Unsloth** — If you will start training yourself and choose the dataset.
- **Axolotl** — If you need different models and training settings.

## Verdict summary
- ✅ **Use:** If you have a suitable NVIDIA machine and will study continual learning as a backed-up experiment.
- ❌ **Skip:** If you would risk your only daily model, private chats or an uninterrupted server.
