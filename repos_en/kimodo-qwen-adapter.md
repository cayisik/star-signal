# kimodo-qwen-adapter — a smaller text encoder for generating motion with Kimodo

**Repo:** https://github.com/ubaada/kimodo-qwen-adapter · **Language:** Python · **License:** Apache-2.0 (README)

## What does it do?
The adapter maps Qwen3-Embedding-0.6B outputs to the representation Kimodo expects. It replaces the Llama 3 8B encoder while keeping the motion model frozen.

## Use cases
- Generating walks from text
- Retargeting motion to another skeleton
- Building a GLB animation library
- Comparing encoders

## Pros
- The adapter is 67 MB.
- Encoder downloads total about 1.27 GB with Qwen.
- The author reports total GPU memory dropping from 17.2 GB to 2.43 GB.
- Can save animation alone.

## Cons
- Kimodo weights are still required.
- Memory figures can vary by hardware.
- Similar retrieval scores do not measure foot sliding.
- GitHub detects no license file. The Apache-2.0 declaration is in the README.

## Repo health
- **Data as of 2026-12-28:** Stars: **414** · Forks: **43** · Open issues/PRs: **0** · Last commit: [2026-12-18](https://github.com/ubaada/kimodo-qwen-adapter/commit/9d78389a1478e1e622adf80adf9448e449cb5973) · Latest release: none · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/ubaada/kimodo-qwen-adapter)
- Assessment (2026-12-28): Recently updated. Record a commit in the absence of a release.

## Best practices
- **Scenario:** Memory → **How to use:** Measure peak usage at equal duration and precision.
- **Scenario:** Rig → **How to use:** Inspect foot contact during a short turn.
- **Scenario:** Library → **How to use:** Save extra clips for one character with --anims-only.

## Alternatives
- **Kimodo + Llama 3** — for the original encoder baseline.
- **Mixamo** — for selecting premade clips.

## Verdict summary
- ✅ **Use:** If the original encoder exceeds your Kimodo memory budget.
- ❌ **Skip:** If you need clips that require no checks on the target rig.
