# dsh-openpencil — Plugin for previewing, inspecting, and editing real `.op` design files directly in DSH chat

**Repo:** https://github.com/ZSeven-W/dsh-openpencil · **Language:** TypeScript · **License:** MIT

## What does it do?
Bridges DeepSeek Harness with OpenPencil (an open-source, Rust-written AI-native vector design tool). Instead of a generated PNG inside chat, the agent works on a real, editable design canvas: pixel-accurate preview of multi-frame `.op` documents, a pan-and-zoom read-only canvas, and a managed editor with layers, properties, drawing tools, and undo/redo in the right panel. On the agent side, it builds designs directly on the canvas using `openpencil_new`, `openpencil_pipeline_*`, and `openpencil_create/edit/render/selection` tools.

## Use cases
- **UI/product mockups:** Generating real layouts from prompts like "a modern e-commerce homepage" and editing them layer by layer
- **Inspecting existing designs:** Dropping an `.op` file into chat to review frames, nested nodes, and inactive pages without opening a browser
- **Agent-assisted editing:** Reading the selected node (`openpencil_selection`), modifying a specific node, and restructuring a design
- **Presentation-ready output:** Exporting every top-level frame of a document as a faithful PNG, with snapshots and SHA-256 versioning
- **Design system experiments:** Selecting from the style/guide catalog and generating the same brief across different visual languages
- **Cross-platform teams:** Separately packaged runtimes for macOS (arm64/x64), Linux (glibc), and Windows (x64/arm64)

## Pros
- **Editable output, not just an image:** The result is an `.op` document with layers and properties rather than an image file, so it can also be edited manually afterward
- **Preview fidelity:** PNGs are rendered by the same headless exporter that produces the file; the "preview doesn't match the file" issue is prevented by design
- **Serious security model:** Image/document permissions use signed, hash-bound capabilities; arbitrary host paths do not leak to the browser side, and signed capabilities do not enter the model context
- **Transactional publishing:** A document stays in a private draft until all quality gates pass; publishing does not overwrite an existing file, and an aborted batch leaves no empty target behind
- **No heavy build for users:** Platform-specific binary packages ship via npm; no need to install the OpenPencil desktop app, as the managed runtime launches on its own
- Follows DSH's language and light/dark theme; MIT; broad test coverage (client, host API, MCP, viewer assets, design quality)

## Cons
- **Pre-release pipeline:** `0.1.0-rc.14`, 11 releases, with rapidly changing tool schemas over three months. Even the README's "Current Limits" section states that follow-up edits require an open editor, the canvas is read-only, and a cache retention policy is not yet defined
- **Highly sensitive to model quality:** The two-batch generation budget (at most 32 `I`/`K` calls and 8 KiB in the first batch, with a single repair pass) is a strict contract. The README explicitly notes that layout and copy quality drop on weak/fast models and recommends a top-tier reasoning model; smaller models may waste tool calls
- **Heavy dev environment:** Node 24.11+, pnpm; building from source requires Rust/Cargo, `wasm32-unknown-unknown`, `wasm-bindgen`, `wasm-opt`, Bash, and gzip. While installation is lightweight, contributing or patching requires expertise
- **Tied to a single ecosystem:** Everything relies on OpenPencil's `.op` format and runtime; a breaking change in OpenPencil hits the plugin directly
- **Platform bug still open:** On Windows, `openpencil_render` fails with `spawn jian ENOENT` because it does not try the `.exe` extension when looking up the binary (issue #9); fix PR #10 is open but not merged
- **No DSH version gate:** `package.json` only enforces the Node version and declares no DSH range; installation into an incompatible DSH version is not blocked
- **Dense documentation:** README exists in 15 languages, but the English text is highly technical and long; a newcomer gets little sense of "where to start"
- While the local daemon, loopback proxy, and signed capability flow are well thought out for security, they widen the attack surface; debugging is harder than for an ordinary plugin

## Repo health
- **Live (2026-12-03):** Stars: **271** · Forks: **16** · Open issues/PRs: **0** · Last push: 2026-11-10 · Latest release: none
- Last commit: **October 28, 2026** · Stars: **220** · Open issues: **1** (+1 open PR) · Latest release: **v0.1.0-rc.14 (October 28, 2026)**
- Assessment: **Active, but pre-release.** The last 100 commits are spread across three accounts; 11 releases have shipped since August. 11 days have passed since the last commit—while the release pipeline is moving forward, the pace appears to have slowed. Pin the version if you use it in production.

## Best practices
- **Simple work:** Use the `openpencil_new` path for one-line requests like "design a landing page"; switch to the two-batch `pipeline_begin → batch → finish` flow for production-quality work.
- **Model selection:** Run design rounds on a strong model with reasoning enabled rather than a fast/flash tier; configure your profile default accordingly, otherwise contract violations and wasted batches increase.
- **Version pinning:** Put the exact `0.1.0-rc.x` version you tested in your profile instead of `@latest`; test upgrades in a separate profile and fully restart DSH.
- **Windows:** Do not rely on `openpencil_render` calls on Windows until #10 is merged; generate PNG previews on macOS/Linux or apply the patch locally.
- **Existing canvas:** Follow-up edits require the managed editor to be open; `create`/`edit` results are not persisted until you click "Save" in the editor—make sure to tell users this explicitly.

## Alternatives
- **Figma + Figma skill/MCP** — If designs already live in Figma and the team works there; does the same job without the `.op` ecosystem or local daemon overhead.
- **dsh-guizang-design** — If the output is a presentation, social card, or web page; code-based (HTML/CSS) generation, offers no vector canvas editing but has a lighter setup.
- **dsh-mermaid** — If only diagrams/flowcharts are needed; draws directly in chat without design files or an editor.
- **OpenPencil desktop directly** — If you don't want agent integration and plan to design by hand, the plugin is an unnecessary layer.
- **Image generation models** — If a one-off concept image is enough, you'll get faster results without the hassle of editable files.

## Verdict summary
- ✅ **Use it if:** You repeatedly generate UI/product designs inside DSH, need the output to be an editable file, have a strong model and a Node 24.11+ environment, and accept pre-release risk.
- ❌ **Skip it if:** You want a stable API and guaranteed behavior; work with weak/fast models; need rendering on Windows (the fix has not been merged yet); or only plan to generate a few decks/cards—it is overkill for that.
