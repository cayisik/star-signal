# weird-silicon — Neural network experiments in video decoders, fonts and PDFs

**Repo:** https://github.com/alesha-pro/weird-silicon · **Language:** Python · **License:** MITNC-1.0

## What does it do?

Seven experiments move computation into unusual hardware and document processing environments. The team also documents why TEX-KAN missed its performance target.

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

## Best practices

- **Scenario:** Seminar → **How to use:** Ask students to diagram which component computes each PDF and font result.
- **Scenario:** Performance review → **How to use:** Read output error alongside latency in the TEX-KAN table.
- **Scenario:** Classroom setup → **How to use:** Choose the CPU-verifiable video example for a class without GPUs.

## Alternatives

- **PyTorch** — For conventional model training.
- **ONNX Runtime** — For embedding inference in applications.

## Verdict summary

- ✅ **Use:** If you study the limits of specialized processors.
- ❌ **Skip:** If you need portable production inference through one API.
