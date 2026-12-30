# universal-brain — Feature extraction from five kinds of brain recordings with one model

**Repo:** https://github.com/facebookresearch/universal-brain · **Language:** Jupyter Notebook · **License:** MIT

## What does it do?
Universal Brain Model is a shared model by Meta researchers that reads five kinds of brain recording: EEG, MEG, iEEG, fMRI and fNIRS. It turns a recording into numeric features; a researcher builds a small model on top to predict things such as a stimulus, movement or age group. It is not a ready mind-reading app. There are Colab notebooks and a small model that runs on a CPU.

## Use cases
- Tell stimulus types apart from EEG or MEG.
- Try predicting grip force from ECoG.
- Use ready features on brain data with few labels.
- Compare your method on NeuralBench.
- Try pretraining with your own research data.

## Pros
- **Five devices in one approach:** a separate input layer is ready for each recording type.
- **Easy to start:** the Tiny model and a 33 MB iEEG sample can run on a CPU.
- **Weights can be downloaded:** four sizes are published without a login.
- **Broad comparison:** the team reports first place on every device across 74 tasks and 60 models.
- **Pretraining settings are open** and the code is MIT.

## Cons
- **Commercial use of weights is not allowed:** the code is MIT but the weights are CC BY-NC 4.0.
- **fMRI setup can break:** because an outside atlas file changed, loading fails on machines without a cache ([#23](https://github.com/facebookresearch/universal-brain/issues/23)).
- **Silent data errors are open:** a short NaN segment can spoil all output ([#17](https://github.com/facebookresearch/universal-brain/issues/17)), and a channel without a position can become zero (#25).
- **Problems with EEG/MEG recordings of 33 seconds or less** are reported (#27).
- **The released weights are not the full model:** v0.1 uses a subset of training data and the large model is not out yet.
- **It needs Python 3.12+;** dependencies fail on 3.15. It is not validated for medical diagnosis.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,872** · Forks: **264** · Open issues/PRs: **18** · Last commit: [2026-12-26](https://github.com/facebookresearch/universal-brain/commit/57091e4458ab1a97f2507bd05e66a4dfb182b212) · Latest release: [v0.1.1](https://github.com/facebookresearch/universal-brain/releases/tag/v0.1.1) (2026-12-09) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/facebookresearch/universal-brain)
- Assessment (2026-12-30): **active research** — opened on December 9, 2026, last changed December 26. Open items call for care in data preparation. The documentation was reviewed; the model was not run.

## Best practices
- **Scenario:** First try → **How to use:** Run the small iEEG notebook with Python 3.12; try fMRI once the atlas problem is solved.
- **Scenario:** Data check → **How to use:** Check NaN values, short recordings, missing positions and sampling rate yourself before using the model.
- **Scenario:** Fair evaluation → **How to use:** Do not split one person's recordings between training and test; compare with a simple linear model.
- **Scenario:** Publication → **How to use:** Pin the weight version you used and state the non-commercial license.

## Alternatives
- **MNE-Python** — If you will clean EEG/MEG and do classic analysis.
- **Nilearn** — If you need fMRI statistics and visualization.
- **A small task-specific model** — If you have enough labels and explainability matters.

## Verdict summary
- ✅ **Use:** If you study feature transfer across brain recordings and can validate data carefully.
- ❌ **Skip:** If you want a commercial product, medical diagnosis, or a ready system that reads a person's thoughts.
