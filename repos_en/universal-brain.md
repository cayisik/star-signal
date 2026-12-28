# universal-brain — Feature extraction from five kinds of brain recordings with one model

**Repo:** https://github.com/facebookresearch/universal-brain · **Language:** Jupyter Notebook · **License:** MIT

## What does it do?
It converts EEG, MEG, iEEG, fMRI and fNIRS recordings into numerical features. Researchers can train predictors of stimuli or movement on those features.

## Use cases
- Distinguish four stimuli using EEG
- Repeat the task with MEG
- Estimate grip force from ECoG
- Identify images containing animals from fMRI

## Pros
- Tiny examples run on CPU.
- Colab notebooks are available.
- NeuralBench supports comparisons.
- Pretraining is documented.

## Cons
- MIT covers code, weights use CC BY-NC 4.0.
- Requires Python 3.12+.
- The EEG/MEG example downloads 1.6 GB.
- The single-patient ECoG example cannot establish generalization across people.

## Repo health
- **Data as of 2026-12-28:** Stars: **1,854** · Forks: **263** · Open issues/PRs: **18** · Last commit: [2026-12-26](https://github.com/facebookresearch/universal-brain/commit/57091e4458ab1a97f2507bd05e66a4dfb182b212) · Latest release: [v0.1.1](https://github.com/facebookresearch/universal-brain/releases/tag/v0.1.1) (2026-12-09) · Last push: 2026-12-26 · Archived: no · [GitHub](https://github.com/facebookresearch/universal-brain)
- Assessment (2026-12-28): Active research project in early release.

## Best practices
- **Scenario:** First run → **How to use:** Try Tiny on the 33 MB iEEG example.
- **Scenario:** Validation → **How to use:** Keep each participant in one split.
- **Scenario:** Comparison → **How to use:** Measure a simple linear baseline on identical splits.

## Alternatives
- MNE-Python — for EEG preprocessing
- Nilearn — for fMRI statistics

## Verdict summary
- ✅ **Use:** If you study feature transfer across recording types.
- ❌ **Skip:** If you need commercially licensed pretrained weights.
