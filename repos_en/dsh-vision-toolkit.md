# DSH Vision Toolkit — Plugin that adds vision tools and skills to text-only DSH models

**Repo:** https://github.com/Anionex/dsh-vision-toolkit · **Language:** TypeScript · **License:** MIT

## What does it do?
Adds 10 vision tools and the `vision-skills` skill to text-only models in DeepSeek Harness: visual Q&A, long-screenshot OCR, coordinate grounding, cropping, SVG tracing, pixel diffing, and HTML rendering. It sends requests to a configured vision model for image understanding while handling cropping, SVG conversion, and pixel operations in a local Python runtime. When you paste an image in the web UI, the model automatically switches to the `(Vision Toolkit)` variant while preserving session history.

## Use cases
- Sequential OCR of long chat/screen captures while preserving speaker names and timestamps
- Rebuilding HTML/CSS UIs from screenshots or mockups and iterating closely with `vision_pixel_diff`
- Locating button/icon coordinates to feed into GUI automation
- Converting icons, logos, and illustrations into transparent PNGs or editable SVGs, and removing backgrounds
- Turning whiteboard drawings or diagrams into structured code like Mermaid or Graphviz
- Rendering a local HTML page at a specific viewport size or as a full-page capture

## Pros
- **10 tools under one roof:** `vision_glance`, `vision_ground`, `vision_detect`, `vision_crop`, `vision_trace`, `vision_pixel_diff`, `vision_long_screenshot_ocr`, `vision_extract_foreground`, `vision_dominant_colors`, `vision_html_screenshot`. Coordinates use original pixels (`x1,y1,x2,y2`), and grounding output feeds directly into cropping/tracing.
- **Task-aware descriptions:** instead of generic captions, it generates a "focus hint" from the user message or the model's stated reason, targeting shorter descriptions focused on the active step (like an error or button).
- **DSH integration:** web paste support, Settings → Vision Toolkit, Artifacts preview, `/vision-skills`, and Headless profile support; text-only routes automatically switch variants.
- **Provider flexibility:** OpenAI Chat Completions/Responses and Anthropic Messages; supports custom base URLs, `reasoningEffort`, and session headers. API keys use DSH Credential references; Settings doesn't read secrets back into the browser.
- **Local, isolated runtime:** uses system Python 3.11+ if available, or downloads a hash-verified ~35 MB standalone Python; installs Pillow/NumPy/vtracer in an isolated venv. Chrome is only required for HTML rendering.
- **Active maintenance:** 42 releases, comprehensive test suite, real Profile CI pipeline, and compatibility matrix; pinned to an upstream snapshot rather than pulling `main` at runtime.

## Cons
- **Default provider is the author's server:** `provider.baseUrl` defaults to `https://vision.anionex.me/v1`, model `gemini-3.7-flash`, credential reference `ANIONEX_FREE_VISION`. No key is required, but images are sent to this service by default—you must configure your own endpoint for confidential screenshots. The README notes the free service may return 429s.
- **Version lock and bus-factor risk:** peer dependency range ends at `0.2.1-rc.3`. On DSH 0.2.1-rc.5, six `@deepseek-ai/*` packages fail to resolve with `ERR_MODULE_NOT_FOUND` (#185); four more hub issues sit between #183–#187; 383 commits belong to the author and the rest to 7 contributors.
- **Initial setup requires network/disk:** standalone Python and dependencies fetch from Tencent mirrors first, falling back to GitHub/PyPI. Venv reinstallation can push profile startup past the 120-second host limit, and a 15-minute stale lock causes subsequent attempts to fail too (#182).
- **Default `timeoutMs=30000`:** can be shorter than a single upstream attempt on slow providers; queue and execution have separate budgets (#166). If you forget to raise it, requests and retries time out prematurely.
- **Windows and storage limitations:** all vision tools halt in read-only workspaces (#169); shared `storageDir` is rejected on Windows because ACLs cannot be verified; there is also a duplicate-group bug in the model selector (#168).
- **Cost and data retention:** each inspection is a separate multimodal request without accumulated context, meaning long OCR requires many requests. `reasoningEffort` increases tokens and latency; `store: false` only applies to Responses, and the provider's own retention policy still applies.

## Repo health
- **Live (2026-12-03):** Stars: **960** · Forks: **49** · Open issues/PRs: **2** · Last push: 2026-11-29 · Latest release: **v0.1.54** (2026-11-29)
- Last commit: **October 26, 2026** · Stars: **926** · Open issues: **10** · Latest release: **v0.1.48** (October 26, 2026, 42 releases)
- Assessment: **active but under compatibility pressure** — 42 releases in 2.5 months with issues opened up to November 3; however, the last commit is 10 days old and most open issues concern DSH rc compatibility.

## Best practices
- **Scenario:** Pre-install compatibility → **How to use:** Check your version with `dsh --version`; if it isn't in `dsh.compatibility.dsh` inside `package.json`, pin DSH to a supported rc (#185).
- **Scenario:** Confidential images → **How to use:** Configure a custom provider in Settings → Vision Toolkit; append `/v1` for local LM Studio/Ollama endpoints. Reserve the built-in free provider for non-sensitive images.
- **Scenario:** Install verification → **How to use:** Restart DSH after `dsh plugin --profile web add @anionex/dsh-vision-toolkit`; run **Test vision model** in Settings. This sends a real vision request—a `/models` response alone isn't enough.
- **Scenario:** Slow provider → **How to use:** Raise `timeoutMs` to 90,000; check `queueMs`/`upstreamMs` in logs, and lower concurrency if the bottleneck is in the queue.
- **Scenario:** UI reconstruction → **How to use:** Build a `/vision-skills` loop of `vision_glance` → `vision_crop`/`vision_trace` → `vision_html_screenshot` → `vision_pixel_diff`, measuring the diff on each pass.
- **Scenario:** Windows → **How to use:** Pick a writable workspace and leave `storageDir` blank; install Chrome/Chromium/Edge for HTML rendering.

## Alternatives
- **DSH's built-in `read_image` tool + vision-capable model** — if your model is already multimodal, there's no need for the plugin, Python runtime, or an extra provider.
- **agent-vision-toolkit (upstream)** — the same visual workflow for non-DSH agents/CLIs; lacks DSH Settings/Artifacts integration.
- **Tesseract or PaddleOCR** — completely local OCR; no data leaves the machine, but no semantic Q&A or UI restoration.
- **Playwright + pixelmatch** — deterministic screenshots and pixel diffs; zero model cost, no visual interpretation.
- **Direct provider API (OpenAI/Anthropic/Gemini)** — fewer layers and full control, though DSH tool/skill integration must be wired manually.

## Verdict summary
- ✅ **Use if:** You need visual Q&A, OCR, UI restoration, or GUI coordinates with a text-only DSH model; your DSH version is on the supported list and you've chosen your vision provider intentionally.
- ❌ **Skip if:** You don't want confidential screenshots sent to the default free service; you're running DSH 0.2.1-rc.5 or an unlisted rc; you expect zero setup and zero cost.
