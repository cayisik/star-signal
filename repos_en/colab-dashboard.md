# colab-dashboard — a native desktop app turning Colab GPUs into a local OpenAI/Anthropic gateway and MCP server

**Repo:** https://github.com/mbilalbenli/colab-dashboard · **Language:** Rust · **License:** MIT

## What does it do?
It turns Google Colab GPUs (T4, L4, A100, H100, G4) into an OpenAI- and Anthropic-compatible API gateway on a single local port (`:8765`), and runs a built-in MCP (Model Context Protocol — the standard agents use to call tools) server with 10 tools. Incoming requests auto-wake sleeping GPU VMs, an idle watchdog shuts them down, and daily/session Compute Unit (CU — Colab's billing unit) limits stop them. Four independent services are managed: multimodal chat/vision (`qwen_vl`), image generation (`flux`), Turkish/multilingual text-to-speech (`tts_tr`), and a headless Blender GPU render pipeline (`blender`).

## Use cases
- Pointing Claude Code, Codex CLI, or OpenAI SDKs at an open-weight model on Colab: routing to the `/anthropic` and `/openai/v1` endpoints.
- Turkish TTS (text-to-speech) production: XTTS-v2, Chatterbox, F5-TTS Turkish, MMS, and Piper ONNX voices, including zero-shot voice cloning from a reference sample.
- Running image generation from your local toolchain: Flux models with LoRAs and reference images.
- Rendering a Blender scene with Cycles on a Colab GPU: via the `colab-blender` CLI and its agent skill for preview/render/export.
- Monitoring and controlling Colab cost: seeing every machine, live GPU/VRAM/temperature telemetry, and 24h/7d/30d CU spend history.
- Caching model weights in Google Drive (`HF_HOME`) so you do not re-download them on every boot.

## Pros
- **One port, dual protocol:** both OpenAI (`/openai/v1`) and Anthropic (`/anthropic`) clients on `:8765`, with optional local API key auth. Claude Code and Codex point at the same gateway.
- **Agent-ready:** 10 MCP tools over HTTP (`:8766/mcp`) or stdio, with a live audit log and optional manual approval mode. Copyable `mcp_config.json` snippets are provided.
- **Cost brakes:** auto-wake on request plus a background watchdog idle shutdown, daily/session CU limits, and the ability to stop every machine (including ones opened outside the app); tray confirmations guard against accidental stops.
- **Four services, one panel:** chat/vision, image, Turkish TTS, and Blender, each on its own VM with its own API key and spend cap. The Blender service is not exposed through the OpenAI/Anthropic routes.
- **Full visibility:** live GPU utilization, VRAM, temperature, power, RAM/disk per machine; per-account CU history (35-day retention) and a multi-account machines list (v0.7.1).
- **Security hardening:** 403 for non-loopback Host/Origin requests (DNS-rebinding and browser-triggered VM boot protection), redacted tokens in logs, a SHA-256-verifying updater, and 0600 config files.

## Cons
- **Very young and single-maintainer-led:** opened 5 December 2026, 15 stars, 4 forks, 2 contributors (280 vs 3 commits). Little community testing and no long-term maintenance guarantee; bus factor is high.
- **No ready macOS installer:** Linux (AppImage/.deb) and Windows (.exe/.msi) have prebuilt packages; on macOS you must build from source — a heavy setup with Rust, Bun, uv, and Tauri system libraries.
- **Colab dependency and CU cost:** GPU capacity may be unavailable (`NO_RUNTIMES`), first boots take minutes, and A100/H100 burn CUs fast. Quitting the app does not stop remote VMs; a forgotten machine keeps billing.
- **Validation gaps:** the default Blender L4 has not been validated on a live VM (only T4/Linux end-to-end); the Windows build has not been run against a live VM. Open issues include repeated background console/PowerShell window flashing on Windows (#18) and UI simplification (#19).
- **Blender exec risk:** `colab-blender exec` runs as root on the VM with your whole Drive mounted; by the README's own warning, only run code you trust.
- **Setup and model-license complexity:** Drive OAuth, Hugging Face tokens (for gated models), and per-service pinned Python dependencies are separate steps. Model weights are not MIT; each HF model carries its own license, and BILGE models require "Built with Bilge" attribution for public demos, with a reported demo takedown warning.

## Repo health
- **Data as of 2026-12-27:** Stars: **18** · Forks: **4** · Open issues/PRs: **3** · Last commit: [2026-12-18](https://github.com/mbilalbenli/colab-dashboard/commit/af9c284a1f4e1e68544016f20edcf3d67f44bc40) · Latest release: [v0.7.1](https://github.com/mbilalbenli/colab-dashboard/releases/tag/v0.7.1) (2026-12-18) · Last push: 2026-12-18 · Archived: no · [GitHub](https://github.com/mbilalbenli/colab-dashboard)
- Original assessment: active but very young and single-maintainer-led

## Best practices
- **Scenario:** Connecting Claude Code/Codex to a Colab model → **How to use:** First set the daily CU limit, idle shutdown timeout, and a local API key in Settings; then point Claude Code at `http://127.0.0.1:8765/anthropic` and Codex/OpenAI SDKs at `http://127.0.0.1:8765/openai/v1`. Expect the first request to take minutes while the VM boots and the model loads.
- **Scenario:** Turkish speech synthesis / image generation → **How to use:** Add the model with the **Models** wizard; cache weights in Drive, and use a read-only HF token for gated models. The wizard blocks models that do not fit a supported GPU's VRAM, but still verify on a first live run.
- **Scenario:** Blender render jobs → **How to use:** Check `drive_mounted` in `colab-blender status --json` before using `drive:` paths; run `exec` only with your own code, preview at low samples before the full render. The VM bills until you stop it.
- **Scenario:** Keeping cost under control → **How to use:** Check the CU history charts and the Machines page regularly; stop external notebooks from the same list. Know that cancelling the tray "Stop all VMs/Quit" prompt keeps work going — quitting alone does not stop remote VMs.
- **Scenario:** Giving agents GPU work over MCP → **How to use:** Copy the `mcp_config.json` snippet from the MCP page; enable manual approval mode (`require_approval`) for sensitive setups and watch the audit log. Verify tokens are redacted before exporting diagnostics.

## Alternatives
- **stdevMac/colab-forge** — a similar Tauri tray app with a 17-tool MCP server and LoRA training included. Choose this if you also need training or a broader MCP tool set.
- **google-colab-cli (official) + manual notebook/SSH tunnel** — direct Colab without the gateway layer. The simplest path for occasional single-notebook work; no API serving or auto-wake.
- **ColabLLM / colabinet / velaia/colab-llm** — lightweight, LLM-only solutions based on vLLM, ExLlama, or llama.cpp. Choose these if chat inference alone is enough and you do not need a four-service panel.
- **RunPod / Vast.ai / Modal** — rented GPUs without Colab CU unpredictability. Choose these over Colab for always-on production services or SLA needs.
- **Local Ollama / llama.cpp** — if your model fits locally, none of the Colab complexity, CU cost, or privacy tradeoffs apply.

## Verdict summary
- ✅ **Use:** When you have Colab CUs and want to serve a local GPU model to Claude Code/Codex/Open WebUI, or try Turkish TTS, image generation, and Blender rendering from one panel with cost monitoring.
- ❌ **Skip:** If you expect a ready macOS installer, need a production/critical service, do not want to pay Colab CU costs, or a lightweight vLLM solution is enough for single-model inference.
