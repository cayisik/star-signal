# universal-brain — Feature extraction from five kinds of brain recordings with one model

**Repo:** https://github.com/facebookresearch/universal-brain · **Language:** Jupyter Notebook · **License:** MIT

## What does it do?
Universal Brain Model is a shared model by Meta researchers that reads five kinds of brain recording: EEG, MEG, iEEG, fMRI and fNIRS. It turns a recording into numeric features; a researcher builds a small model on top to predict things such as a stimulus, movement or age group. It is not a ready mind-reading app. There are Colab notebooks and a small model that runs on a CPU.

The model does not turn brain recordings directly into "thoughts" as text. It first divides a recording into short pieces; one EEG piece is half a second of a channel. It turns these into numerical features. A small classifier on top answers the research question. One notebook tries to identify which of four sounds or images appeared.

Pretraining combined filling in masked brain signals with predicting what a person saw or heard. This does not mean it reads someone's free thoughts.

## Use cases
- Tell stimulus types apart from EEG or MEG.
- Try predicting grip force from ECoG.
- Use ready features on brain data with few labels.
- Compare your method on NeuralBench.
- Try pretraining with your own research data.
- Study research from different devices in a shared measuring setup.
- See whether a small model suits age, stimulus or movement tasks before training more.
- Compare common brain responses from people in one experiment before building a classifier.

## Pros
- **Five devices in one approach:** a separate input layer is ready for each recording type.
- **Easy to start:** the Tiny model and a 33 MB iEEG sample can run on a CPU.
- **Weights can be downloaded:** four sizes are published without a login.
- **Broad comparison:** the team reports first place on every device across 74 tasks and 60 models.
- **Pretraining settings are open** and the code is MIT.
- **Data needs are listed per device:** sampling rate, filters, window and channel position appear in a table, so you know expected preparation.
- **Notebooks ask different questions:** stimulus, grip force and age group show that one model does not work the same way in every task.
- **You can pin a version:** `revision` and a named released weight prevent a study from silently using a changed model.
- **Several sizes exist:** four released encoders from 1.6 million to 85 million parameters allow a small trial on limited hardware.
- **Issue reports are useful to researchers:** short recordings, lost positions and rewritten files show why a successful setup does not mean data is right.

## Cons
- **Commercial use of weights is not allowed:** the code is MIT but the weights are CC BY-NC 4.0.
- **fMRI setup can break:** because an outside atlas file changed, loading fails on machines without a cache ([#23](https://github.com/facebookresearch/universal-brain/issues/23)).
- **Silent data errors are open:** a short NaN segment can spoil all output ([#17](https://github.com/facebookresearch/universal-brain/issues/17)), and a channel without a position can become zero (#25).
- **Problems with EEG/MEG recordings of 33 seconds or less** are reported (#27).
- **The released weights are not the full model:** v0.1 uses a subset of training data and the large model is not out yet.
- **It needs Python 3.12+;** dependencies fail on 3.15. It is not validated for medical diagnosis.
- **Channel position can cause serious error:** an item reports a mismatch between coordinate guide and code (#37). Wrong positions can make a good score scientifically meaningless.
- **Person-level leakage is easy to miss:** putting different seconds from one participant in train and test makes a model seem good on new people.
- **Training was much larger than the small example:** 113,000 hours of pretraining limits a small lab's reproduction; examining released weights is not repeating training.
- **CPU notebooks do not match clinical scale:** a few-minute sample is good for learning, but new devices need more people, outside data and independent repeats.

## Repo health
- **Data as of 2026-12-30:** Stars: **1,872** · Forks: **264** · Open issues/PRs: **18** · Last commit: [2026-12-26](https://github.com/facebookresearch/universal-brain/commit/57091e4458ab1a97f2507bd05e66a4dfb182b212) · Latest release: [v0.1.1](https://github.com/facebookresearch/universal-brain/releases/tag/v0.1.1) (2026-12-09) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/facebookresearch/universal-brain)
- Assessment (2026-12-30): **active research** — opened on December 9, 2026, last changed December 26. Open items call for care in data preparation. The documentation was reviewed; the model was not run.

## Best practices
- **Scenario:** First try → **How to use:** Run the small iEEG notebook with Python 3.12; try fMRI once the atlas problem is solved.
- **Scenario:** Data check → **How to use:** Check NaN values, short recordings, missing positions and sampling rate yourself before using the model.
- **Scenario:** Fair evaluation → **How to use:** Do not split one person's recordings between training and test; compare with a simple linear model.
- **Scenario:** Publication → **How to use:** Pin the weight version you used and state the non-commercial license.
- **Scenario:** Baseline → **How to use:** Train a simple linear classifier on the same data and compare by person. Do not seek reasons to add complexity if the new model makes no difference.
- **Scenario:** Accepting recordings → **How to use:** Mark EEG/MEG under 33 seconds, missing positions, NaNs and event times separately. Report exclusion instead of silently changing a bad row to zero.
- **Scenario:** Clinical research → **How to use:** Finish ethics approval and health-data rules before setup. Do not present a score as diagnosis, treatment or a final judgment about someone.
- **Scenario:** Sharing results → **How to use:** Publish training people, test people, excluded recordings and baseline score in one table. Showing only the best device or participant distorts the outcome.

## Alternatives
- **MNE-Python** — If you will clean EEG/MEG and do classic analysis.
- **Nilearn** — If you need fMRI statistics and visualization.
- **A small task-specific model** — If you have enough labels and explainability matters.
- **Braindecode** — If you want a more focused PyTorch tool for EEG classification.
- **BrainStorm** — If visualizing EEG/MEG and classic analysis without code is enough.

## Verdict summary
- ✅ **Use:** If you study feature transfer across brain recordings and can validate data carefully.
- ❌ **Skip:** If you want a commercial product, medical diagnosis, or a ready system that reads a person's thoughts.
