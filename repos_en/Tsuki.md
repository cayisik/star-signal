# Tsuki — trains overnight model updates from SmallTide conversations

**Repo:** https://github.com/raspy135/Tsuki · **Language:** Rust · **License:** MIT (stated in the README, no license file)

## What does it do?
Tsuki is an experimental system that lets a local AI model learn at night from the day's conversations. It works with the SmallTide server. It prepares small training data from chats and updates settings added beside the model. For now it supports only Qwen4-35B-A3B.

Tsuki does not rewrite the full model every night. It makes a 6 to 32 MB addition, and the server uses the original model with it. If learning goes wrong, remove that addition and return. Small size does not make its effect harmless; a few bad corrections may alter common answers.

Training can use tool results and user corrections as well as good chats. If a card cannot hold server and training together, the server stops overnight and returns after work. Someone who chats at night or uses the card for another task must plan for this.

The main example is Qwen4-35B-A3B and asks for 32 GB of system memory. Ready kernels cover RTX 30, 40 and 50, GB10 and A100, with Windows and Linux paths. A listed card is no promise of a full stable night; measure heat, power and free memory on your computer.

## Use cases
- Test whether a local model learns personal preferences.
- Research continual learning.
- Compare answers before and after training.
- Study training code in Rust and CUDA.
- Measure whether one technical term becomes more accurate over time.
- Compare a memory note with a model addition on the same questions.
- Plan for people using a server while it restarts.

## Pros
- **Data can stay on your computer:** serving and training run locally.
- **Uses idle hours:** learning is designed to run at night.
- **The guide was corrected:** it now clearly says training loads the model a second time.
- **A memory overwrite bug was fixed;** the past problem is disclosed.
- **The small addition is separate:** no permanent large copy replaces the model, helping you return between nights.
- **Hardware limits are detailed:** supported NVIDIA generations are listed, and small-memory results say whether they used a real card.
- **The other model has a warning:** Inkling-2-Mini may run but is not recommended for nightly use or shown to match results.
- **Parts may stay in system memory:** expert blocks can enter graphics memory when needed, making smaller-card trials possible.

## Cons
- **Needs a strong machine:** an NVIDIA card with at least 16 GB and 32 GB system memory are advised.
- **Training can drag:** one report shows the SSD at full load while RAM is free ([#1](https://github.com/raspy135/Tsuki/issues/1)).
- **Chat records are private:** passwords, health details or other people's words can enter training data.
- **The model can learn the wrong thing:** one bad night may weaken general answers.
- **The server may stop during training;** deployment fixes are also waiting (PR #3, #4).
- **No real 16 GB card result exists:** low memory was simulated on a 96 GB card. Test speed and stability on your computer.
- **AMD cannot train:** SmallTide may serve on AMD, but overnight work needs CUDA.
- **One night does not prove learning:** separate training from prompt changes and random improvement.

## Repo health
- **Data as of 2026-12-30:** Stars: **155** · Forks: **18** · Open issues/PRs: **4** · Last commit: [2026-12-18](https://github.com/raspy135/Tsuki/commit/2cfde47857a8f6f6719e96eac6661a226a5e2c13) · Latest release: [v0.1.1](https://github.com/raspy135/Tsuki/releases/tag/v0.1.1) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/raspy135/Tsuki)
- Assessment (2026-12-30): **active** — v0.1.1 is available, last changed on December 18, 2026. The documentation and items were reviewed; no model was trained.

## Best practices
- **Scenario:** First training → **How to use:** Use 20 synthetic chats and back up the previous adapter.
- **Scenario:** Quality check → **How to use:** Ask the same 30 questions before and after training and confirm general results do not fall.
- **Scenario:** Privacy → **How to use:** Filter chats before the night job and leave private ones out.
- **Scenario:** Choosing data → **How to use:** Prepare ten correct technical repairs and ten unrelated chats. Remove names, phones and keys before the training folder.
- **Scenario:** Control questions → **How to use:** Use five desired, five unrelated and five safety questions. Check the other ten did not become worse.
- **Scenario:** Memory plan → **How to use:** Try a low limit with the server stopped. Record NVMe and RAM and watch for heat or shutdown overnight.
- **Scenario:** Version → **How to use:** Keep model, addition, chat source and command with a date. Do not start another night before finding which addition caused a bad answer.
- **Scenario:** Going back → **How to use:** Keep yesterday's addition. Return the server to it after a short morning test if results fail.
- **Scenario:** Privacy → **How to use:** Local training may leak through backup, logs or a shared model. Ask a user before including their chat.
- **Scenario:** First night → **How to use:** Do not train just before a workday. Try on a free day and check in the morning that the server opens and the old model answers.
- **Scenario:** Memory comparison → **How to use:** Add the same fact as a short prompt note first. If it works, prefer this readable and removable path over changing a model nightly.

## Alternatives
- **Memory file or RAG** — If personal facts can be supplied without changing model weights.
- **Unsloth** — If you will start training yourself and choose the dataset.
- **Axolotl** — If you need different models and training settings.
- **LLaMA-Factory** — If you want ready training paths and an interface for several models.
- **Letta** — If you will study long agent memory without changing model weights.

## Verdict summary
- ✅ **Use:** If you have a suitable NVIDIA machine and will study continual learning as a backed-up experiment.
- ❌ **Skip:** If you would risk your only daily model, private chats or an uninterrupted server.
