# kimodo-qwen-adapter — a smaller text encoder for generating motion with Kimodo

**Repo:** https://github.com/ubaada/kimodo-qwen-adapter · **Language:** Python · **License:** Apache-2.0 (README)

## What does it do?
This adapter runs NVIDIA's Kimodo, which creates human motion from text, with less graphics memory. It uses a small Qwen model instead of Kimodo's large Llama 3 text encoder. Give an English description such as "waves hello" and add motion to your own rigged GLB character. The motion model does not need retraining.

## Use cases
- Create a short motion for a game character.
- Try walking, jumping or greeting from text.
- Transfer motion to another humanoid skeleton.
- Use Kimodo on a card with little memory.

## Pros
- **A large memory saving:** the author measured total use falling from 17.2 GB to 2.43 GB.
- **An even smaller mode:** under 1 GB is reported with the 4-bit option.
- **A ready character path:** supply a GLB and receive an animated one.
- **There is a comparison:** first-result accuracy matched Llama on 64 examples.

## Cons
- **It does not give the same motion:** joints differed from Llama by 0.232 metres on average at the same seed.
- **A small test:** 64 prompts do not prove foot contact, hand contact or long-motion quality.
- **Focused on NVIDIA and CUDA;** Kimodo weights and license are separate.
- **A skeleton is required:** it does not rig a static GLB.
- **A one-day repo:** there is no release or separate license file; Apache-2.0 is stated in the README.

## Repo health
- **Data as of 2026-12-30:** Stars: **422** · Forks: **43** · Open issues/PRs: **0** · Last commit: [2026-12-18](https://github.com/ubaada/kimodo-qwen-adapter/commit/9d78389a1478e1e622adf80adf9448e449cb5973) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/ubaada/kimodo-qwen-adapter)
- Assessment (2026-12-30): **quiet** — opened on December 18, 2026 and last changed the same day. The documentation was reviewed; no motion was generated.

## Best practices
- **Scenario:** First try → **How to use:** Pick the same motion from the demo, then create a short wave for your character.
- **Scenario:** Check → **How to use:** Watch for sliding feet, hands entering the body and matching start and end poses.
- **Scenario:** Variations → **How to use:** Try the prompt with several seeds before blaming the text encoder.

## Alternatives
- **Mixamo** — If choosing tested ready motion is enough.
- **mov2rig** — If you will transfer real movement from video.
- **Kimodo with Llama 3** — If memory is sufficient and you want the original setup.

## Verdict summary
- ✅ **Use:** If low NVIDIA memory prevents using Kimodo and you are testing short motions.
- ❌ **Skip:** If you need clean foot contact, long scenes, unrigged models or assured maintenance.
