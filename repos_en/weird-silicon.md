# weird-silicon — Neural network experiments in video decoders, fonts and PDFs

**Repo:** https://github.com/alesha-pro/weird-silicon · **Language:** Python · **License:** MITNC-1.0

## What does it do?

Seven experiments move computation into unusual hardware and document processing environments. The team also documents why TEX-KAN missed its performance target.

The font script rebuilds from trained tables and repeats verification. The LOP3 Python file combines data loading, training, evaluation and BaselineMLP. Timing reconstruction on one side and training on the other would confound any speed comparison. Relevant files — [06-shaper-net/run_all.sh](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/06-shaper-net/run_all.sh) and [03-lop3-net/train.py](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/03-lop3-net/train.py).

**Repository layout.** Of 175 files in the [inspected Git tree](https://github.com/alesha-pro/weird-silicon/tree/ebcce89e15776bab8c2f66d53dfe10059afea678), 4 sit at the root. Leading directories by file count include `06-shaper-net/` (62), `02-pte-tuning/` (24) and `04-lazarus-crc/` (18). The most frequent extensions under `06-shaper-net/` account for 20 `.py`, 17 `.json` and 12 `.png` files. 3 source files match test naming patterns, including [04-lazarus-crc/test_join.py](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/04-lazarus-crc/test_join.py) and [05-codec-puppet/core/test_avc.py](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/05-codec-puppet/core/test_avc.py). This counts files, not test cases or coverage.

When comparing the PDF experiment with a model file, include the viewer in the analysis. A tiny document can rely on a substantial existing runtime. Report document size, first-open latency and viewer version separately. If only one reader displays the result, record the portability constraint. Test the same saved file before attributing a difference to the model itself.

Read the negative TEX-KAN result alongside successes. Its rejection criteria identify costs worth measuring again on another device. Evaluate speed alongside output error.

## Use cases

- Teach fixed-function hardware
- Discuss the limits of H.264 image processing
- Compare text shaping engines
- Review a failed acceleration experiment

## Pros

- Each experiment has its own directory.
- Some examples require no GPU.
- A hardware map connects experiments to processing units.
- Negative results provide comparison data too.

## Cons

- Some work targets NVIDIA SM86 specifically.
- The Linux memory experiment has platform dependencies.
- The custom license restricts Claude use.
- One demo’s timing cannot predict general model throughput.

## Repo health

- **Data as of 2026-12-28:** Stars: **590** · Forks: **82** · Open issues/PRs: **11** · Last commit: [2026-12-21](https://github.com/alesha-pro/weird-silicon/commit/ebcce89e15776bab8c2f66d53dfe10059afea678) · Latest release: none · Last push: 2026-12-21 · Archived: no · [GitHub](https://github.com/alesha-pro/weird-silicon)
- Assessment (2026-12-28): active.

**Development history.** The [5 commits examined on the default branch](https://github.com/alesha-pro/weird-silicon/commits/ebcce89e15776bab8c2f66d53dfe10059afea678/) span 4 distinct dates from 2026-12-16 through 2026-12-21. Of these, 0 have multiple parents. These dates describe Git history. Check your release tag to determine which changes made it into a distributed build.

- [2026-12-21 · ebcce89](https://github.com/alesha-pro/weird-silicon/commit/ebcce89e15776bab8c2f66d53dfe10059afea678) — 1 additions and 1 deletions across 1 file. Files touched — `07-kilo-pdf/README.md`.

- [2026-12-21 · 528dcd9](https://github.com/alesha-pro/weird-silicon/commit/528dcd94da5ddb0be98c3e8a782288b15a73350c) — 4710 additions and 6 deletions across 19 files. The largest line changes were in `07-kilo-pdf/src/sdf_compiler.py` and `07-kilo-pdf/src/train_3d_sdf.py`.

- [2026-12-20 · 49145a5](https://github.com/alesha-pro/weird-silicon/commit/49145a5ec98190982801c8dcdbd5923c43191bbf) — 6643 additions and 5 deletions across 63 files. The largest line changes were in `06-shaper-net/src/glyphs.py` and `06-shaper-net/metrics/results.json`.

## Best practices

**Reading experimental results**

In the PDF experiment, include the time between opening the file and seeing its first rendered result. Draw the timing boundary before interpreting a speed claim. Preparation, transfer, computation and retrieval have distinct costs. Dividing compute-only time by end-to-end time does not give a meaningful speedup. Record input size and numerical precision with each result.

Identify which part of the conventional implementation is replaced. If preparation happens once, calculate the break-even number of repeated calls. Compare a hundred inputs sharing prepared weights with a hundred separately prepared runs. Repeated-workload gains may not carry over to one interactive call.


- **Scenario:** Seminar → **How to use:** Ask students to diagram which component computes each PDF and font result.
- **Scenario:** Performance review → **How to use:** Read output error alongside latency in the TEX-KAN table.
- **Scenario:** Classroom setup → **How to use:** Choose the CPU-verifiable video example for a class without GPUs.

**Worked example.** For the font example, put the displayed glyph beside the character sequence supplied to the shaping engine and the expected class. Different displays in two applications do not imply retraining. Font selection and shaping transformations can differ. Record the actual engine and font alongside the operating system so another reader can interpret the experiment on another machine.

**Scope.** We inspected [README.md](https://github.com/alesha-pro/weird-silicon/blob/ebcce89e15776bab8c2f66d53dfe10059afea678/README.md) and the corresponding source tree on December 30, 2026. The worked example is a proposed evaluation. We did not run the project or measure performance.

## Alternatives
Use a standard implementation on identical data as a reference. This research asks whether an operation can run in an unusual host. Standard format and deployment support may matter more when shipping updates.


- **PyTorch** — For conventional model training.
- **ONNX Runtime** — For embedding inference in applications.

## Verdict summary

- ✅ **Use:** If you study the limits of specialized processors.
- ❌ **Skip:** If you need portable production inference through one API.
