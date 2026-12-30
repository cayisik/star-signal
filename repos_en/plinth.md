# Plinth — estimates whether a local language model fits your PC before download

**Repo:** https://github.com/sc117-labs/plinth · **Language:** Rust · **License:** Apache-2.0

## What does it do?
Plinth estimates whether a local AI model will run on your computer before downloading a large file. It reads the model header and compares it with graphics memory, RAM and disk. Then it downloads and starts a suitable version and gives one local address in OpenAI or Anthropic format. It is a desktop app for Windows and Linux.

## Use cases
- Rule out a model before downloading 40 GB.
- Connect different apps to the same local model.
- Compare two model engines on one computer.
- Import an existing GGUF folder.

## Pros
- **A clear early decision:** it shows which version fits before download.
- **The address stays the same:** changing models does not require new settings in Cline or chat apps.
- **Four engine choices** and trials before updates.
- **No account or telemetry;** Apache 2.0 licensed.

## Cons
- **An estimate is not certainty:** long documents and parallel use need extra memory.
- **macOS is not supported,** and the Windows installer is unsigned.
- **Engine support can confuse:** an RTX 4070 SUPER report shows Basalt refused while another engine is suggested ([#763](https://github.com/sc117-labs/plinth/issues/763)).
- **Some engines need model conversion;** reserve additional disk space.
- **Downloads may start with `hf-mirror.com`;** change the order in Settings if company rules require it.

## Repo health
- **Data as of 2026-12-30:** Stars: **269** · Forks: **13** · Open issues/PRs: **41** · Last commit: [2026-12-30](https://github.com/sc117-labs/plinth/commit/25932f3dccc19e20b9b997f251f925a3c5baf14b) · Latest release: [v0.2.6](https://github.com/sc117-labs/plinth/releases/tag/v0.2.6) (2026-12-29) · Last push: 2026-12-30 · Archived: no · [GitHub](https://github.com/sc117-labs/plinth)
- Assessment (2026-12-30): **very active** — opened on December 7, 2026, with 0.2.6 released. Many open items are in Chinese and concern engine compatibility. The documentation was reviewed; no model was run.

## Best practices
- **Scenario:** First model → **How to use:** Enter your context length, leave several GB beyond the estimate and begin with a small version.
- **Scenario:** Safe download → **How to use:** Choose source order and check SHA-256 and the model license.
- **Scenario:** Connecting apps → **How to use:** Use `127.0.0.1:17870/v1`; leave network sharing off unless needed.

## Alternatives
- **LM Studio** — If you want macOS or a more mature desktop model tool.
- **Ollama** — If simple commands and a common local API are enough.
- **llama.cpp** — If you will manage every setting yourself.

## Verdict summary
- ✅ **Use:** If you want to narrow choices before a large model download on Windows or Linux.
- ❌ **Skip:** If you use a Mac, require a signed installer or expect estimated speed to be guaranteed.
