# kimodo-qwen-adapter — a smaller text encoder for generating motion with Kimodo

**Repo:** https://github.com/ubaada/kimodo-qwen-adapter · **Language:** Python · **License:** Apache-2.0 (README)

## What does it do?
This adapter runs NVIDIA's Kimodo, which creates human motion from text, with less graphics memory. It uses a small Qwen model instead of Kimodo's large Llama 3 text encoder. Give an English description such as "waves hello" and add motion to your own rigged GLB character. The motion model does not need retraining.

Kimodo has two parts: a text encoder that turns a sentence into numbers, and a model that makes human motion from them. The heavy part is an 8-billion-parameter Llama encoder. This project replaces it with a 0.6-billion-parameter Qwen model and a 67 MB adapter. The motion model stays unchanged; only the translator explaining your sentence is replaced.

There are two paths. `kimodo_glb.py` takes a rigged character and returns an animated GLB. The Python path gives raw joint positions and turns, better for someone building a game tool.

## Use cases
- Create a short motion for a game character.
- Try walking, jumping or greeting from text.
- Transfer motion to another humanoid skeleton.
- Use Kimodo on a card with little memory.
- Add a short greeting motion to a character on a web page.
- Compare how large and small encoders interpret one sentence.
- Have an agent prepare many motion drafts from descriptions.

## Pros
- **A large memory saving:** the author measured total use falling from 17.2 GB to 2.43 GB.
- **An even smaller mode:** under 1 GB is reported with the 4-bit option.
- **A ready character path:** supply a GLB and receive an animated one.
- **There is a comparison:** first-result accuracy matched Llama on 64 examples.
- **The download shrinks too:** the encoder needs about 1.27 GB instead of 16, reducing waiting on a short-lived cloud machine.
- **Measures are explained:** the README says plainly what similarity, first-place matching and joint difference mean.
- **Several precisions were tried:** separate rows cover fp16, 8-bit and 4-bit, so you can choose for memory rather than only see the best result.
- **You can look before setup:** a live 3D demo on Hugging Face is meant to compare precisions and sample motions.

## Cons
- **It does not give the same motion:** joints differed from Llama by 0.232 metres on average at the same seed.
- **A small test:** 64 prompts do not prove foot contact, hand contact or long-motion quality.
- **Focused on NVIDIA and CUDA;** Kimodo weights and license are separate.
- **A skeleton is required:** it does not rig a static GLB.
- **A one-day repo:** there is no release or separate license file; Apache-2.0 is stated in the README.
- **Another model gave the scores:** NVIDIA's separate model, not people, judged whether motion matched text. Your own eye is still needed for natural poses.
- **It is not made for non-human bodies:** animals, long-armed creatures or missing joints may bend in unexpected ways.
- **The main code may change:** setup downloads Kimodo from GitHub, so today's command can fail after NVIDIA updates it.
- **Other prompt languages were not measured:** shared results use English descriptions.

## Repo health
- **Data as of 2026-12-30:** Stars: **422** · Forks: **43** · Open issues/PRs: **0** · Last commit: [2026-12-18](https://github.com/ubaada/kimodo-qwen-adapter/commit/9d78389a1478e1e622adf80adf9448e449cb5973) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/ubaada/kimodo-qwen-adapter)
- Assessment (2026-12-30): **quiet** — opened on December 18, 2026 and last changed the same day. The documentation was reviewed; no motion was generated.

## Best practices
- **Scenario:** First try → **How to use:** Pick the same motion from the demo, then create a short wave for your character.
- **Scenario:** Check → **How to use:** Watch for sliding feet, hands entering the body and matching start and end poses.
- **Scenario:** Variations → **How to use:** Try the prompt with several seeds before blaming the text encoder.
- **Scenario:** Preparing a character → **How to use:** Check for one human skeleton, clear joint names and a T or A pose. Add a rig with another tool if it is missing.
- **Scenario:** Writing prompts → **How to use:** Ask for one movement: "A person waves with the right hand." Make walking, turning and sitting separate clips and join them in an engine.
- **Scenario:** Choosing memory → **How to use:** Try bf16 first on an 8 GB card and use q4 if it does not fit. Compare shoulders, knees and feet with the same seed.
- **Scenario:** Fixing feet → **How to use:** Measure sliding in Blender during ground contact. A new seed may cost less than hours repairing a broken clip.
- **Scenario:** License file → **How to use:** Write adapter, Qwen and Kimodo weight terms on separate lines before commercial use. The README's Apache statement does not cover all three.
- **Scenario:** Repeating → **How to use:** Keep Kimodo commit, model version, prompt and seed beside GLB. Export the working environment too, since this repo had one day of activity.

## Alternatives
- **Mixamo** — If choosing tested ready motion is enough.
- **mov2rig** — If you will transfer real movement from video.
- **Kimodo with Llama 3** — If memory is sufficient and you want the original setup.
- **HY-Motion** — If you want to compare another open text-to-motion model.
- **Cascadeur** — If you want to correct a short motion by hand with physics help.

## Verdict summary
- ✅ **Use:** If low NVIDIA memory prevents using Kimodo and you are testing short motions.
- ❌ **Skip:** If you need clean foot contact, long scenes, unrigged models or assured maintenance.
