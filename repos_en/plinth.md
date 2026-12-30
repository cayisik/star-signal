# Plinth — estimates whether a local language model fits your PC before download

**Repo:** https://github.com/sc117-labs/plinth · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Plinth estimates whether a local AI model will run on your computer before downloading a large file. It reads the model header and compares it with graphics memory, RAM and disk. Then it downloads and starts a suitable version and gives one local address in OpenAI or Anthropic format. It is a desktop app for Windows and Linux.

The beginning of a GGUF file states layers, precision and context. Plinth reads only this small part and compares it with graphics memory, RAM and disk. It then says whether a version fits or suggests another. This is an estimate, not a test of the full model.

Apps connect to `127.0.0.1:17870` when a model runs. The address stays when its model or engine changes. Claude Code uses an Anthropic form and tools such as Cline use OpenAI's. One address does not mean two models have equal quality or features.

## Use cases
- Rule out a model before downloading 40 GB.
- Connect different apps to the same local model.
- Compare two model engines on one computer.
- Import an existing GGUF folder.
- Choose the largest useful version for an older graphics card.
- Share one local model between editor and chat app.
- Save different context and layer settings per model.

## Pros
- **A clear early decision:** it shows which version fits before download.
- **The address stays the same:** changing models does not require new settings in Cline or chat apps.
- **Four engine choices** and trials before updates.
- **No account or telemetry;** Apache 2.0 licensed.
- **Partial downloads continue:** a broken connection need not restart a large file, and damaged files are set aside.
- **Existing folders stay:** import from the same drive without copying tens of gigabytes.
- **Engine updates can go back:** a new version is tried first and the older one remains if it fails.
- **Measurements are visible:** speed, first response, context and graphics load share a page, so you can choose from your own computer.

## Cons
- **An estimate is not certainty:** long documents and parallel use need extra memory.
- **macOS is not supported,** and the Windows installer is unsigned.
- **Engine support can confuse:** an RTX 4070 SUPER report shows Basalt refused while another engine is suggested ([#763](https://github.com/sc117-labs/plinth/issues/763)).
- **Some engines need model conversion;** reserve additional disk space.
- **Downloads may start with `hf-mirror.com`;** change the order in Settings if company rules require it.
- **Three engines had little hardware testing:** the README says Strata, PolyStrata and Basalt results come from one RTX 5070 Ti. Listed support does not promise trouble-free use elsewhere.
- **Several layers complicate faults:** model, engine, driver and Plinth each have a version, so "did not start" needs investigation.
- **Opening a home network adds risk:** the sample key is the public word `plinth`; do not treat it as a password.
- **Following source needs language help:** many issue discussions are in Chinese, and translation may lose a small setting.

## Repo health
- **Data as of 2026-12-30:** Stars: **269** · Forks: **13** · Open issues/PRs: **41** · Last commit: [2026-12-30](https://github.com/sc117-labs/plinth/commit/25932f3dccc19e20b9b997f251f925a3c5baf14b) · Latest release: [v0.2.6](https://github.com/sc117-labs/plinth/releases/tag/v0.2.6) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/sc117-labs/plinth)
- Assessment (2026-12-30): **very active** — opened on December 7, 2026, with 0.2.6 released. Many open items are in Chinese and concern engine compatibility. The documentation was reviewed; no model was run.

## Best practices
- **Scenario:** First model → **How to use:** Enter your context length, leave several GB beyond the estimate and begin with a small version.
- **Scenario:** Safe download → **How to use:** Choose source order and check SHA-256 and the model license.
- **Scenario:** Connecting apps → **How to use:** Use `127.0.0.1:17870/v1`; leave network sharing off unless needed.
- **Scenario:** Memory margin → **How to use:** Measure with daily programs open. Choose a smaller version or shorter context if the estimate sits near its limit.
- **Scenario:** Comparing versions → **How to use:** Ask Q4 and Q6 ten real questions. Check numbers and code errors as well as speed.
- **Scenario:** Choosing an engine → **How to use:** Start with llama.cpp. Measure disk and lasting gain before moving to one that converts a model.
- **Scenario:** Connecting an app → **How to use:** Give Claude Code the address without `/v1` and OpenAI tools the one with it. Check this first when connection fails.
- **Scenario:** Network sharing → **How to use:** Use only a trusted home network, a long random key and no open router port. Turn it off afterward.
- **Scenario:** Reporting faults → **How to use:** Include card, driver, model, engine version and context length. "The model is slow" cannot be reproduced.

## Alternatives
- **LM Studio** — If you want macOS or a more mature desktop model tool.
- **Ollama** — If simple commands and a common local API are enough.
- **llama.cpp** — If you will manage every setting yourself.
- **Jan** — If you want an open local chat app on three systems including Mac.
- **KoboldCpp** — If one program with writing and game interfaces for GGUF is enough.

## Verdict summary
- ✅ **Use:** If you want to narrow choices before a large model download on Windows or Linux.
- ❌ **Skip:** If you use a Mac, require a signed installer or expect estimated speed to be guaranteed.
