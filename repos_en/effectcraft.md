# EffectCraft — Open-source motion graphics and compositing studio written in pure Rust (After Effects alternative)

**Repo:** https://github.com/storytold/effectcraft · **Language:** Rust · **License:** Apache-2.0 (README: MIT or Apache-2.0 dual-licensed)

## What does it do?
EffectCraft is a free motion graphics and compositing application modeled on Adobe After Effects' layer/keyframe paradigm: it includes compositions, shape/text/video layers, keyframes, a graph editor, expressions, 308 effects, 3D cameras/lights, and a render queue. Written entirely in Rust without FFmpeg, it runs on macOS, Windows, Linux, and in the browser. Projects save as human-readable JSON (`.ecproj`), and it can be scripted by agents via a CLI, JSON control channel, and MCP server. The project explicitly states in its README that it is **alpha** and not yet recommended for client work.

## Use cases
- Learning After Effects or creating personal motion graphics without paying a subscription (titles, lower thirds, logo animations, intros)
- Layer-based motion design on Linux: an alternative to Blender/Resolve's node/3D workflow since After Effects does not run on Linux
- Lottie (`.json`/`.lottie`) import/export: producing web and app animations directly
- Agent-assisted automation: building compositions, writing keyframes, and rendering frames via the MCP server (`effectcraft-cli mcp`), CLI, or control channel
- Simple 2.5D/3D scenes: parallax compositions with cameras, lights, shadows, glTF models, and 3D layers
- Render pipeline: H.264, ProRes (with alpha), HEVC, AV1, WebM, EXR/PNG sequences, GIF, and audio output

## Pros
- Free and dual-licensed under MIT/Apache-2.0; open to commercial use with zero telemetry
- UI and shortcuts closely mirror After Effects (F9 Easy Ease, U/AA/PP, Graph Editor, Character/Paragraph panels)—AE tutorials largely carry over
- Built-in Lottie import/export; `.ecproj` is plain JSON, making it diffable in Git
- Pure Rust codecs without FFmpeg (H.264, ProRes, HEVC, VP9, AV1, Opus) → clean distribution and licensing dependencies
- First-class agent support: MCP server, CLI, control channel, and a ready-made OpenCode skill in the repo
- Very rapid development: first commit October 1, 2026, over 10K stars at review time, with daily/nightly builds

## Cons
- **Alpha and unstable:** the README itself warns "not recommended for client work"; the project's own estimate puts feature coverage at ~91% but professional production readiness at only ~45% (stability 45%, performance 35%)
- **High issue load:** 1,090 open issues + 587 open PRs (1,677 total); crash reports exist (chromatic aberration tweaks, scrubbing timeline during playback, GPU loss during export on M2, out-of-memory on Intel Arc)
- **No After Effects ecosystem:** AE plugins like Trapcode/Element 3D do not work; it has its own WebAssembly plugin system with almost no community plugins; built-in animation presets are scarce compared to AE's 620+
- **Limited file compatibility and doc drift:** partial `.aep` import/export landed in 0.21.1/0.22.0, yet the README and gaps.md still state "`.aep` cannot be opened"; non-convertible effects are logged to a report
- **Performance and hardware:** no hardware video encode/decode; HEVC/AV1 files are larger than mature codecs; heavy 3D scenes can exceed 20 s/frame to render and live preview may drop part of the scene (independent review)
- **Narrow test coverage:** primarily tested on macOS; basic interaction bugs reported on Linux/Windows; expression compatibility is unmeasured and some expressions like `wiggle` can break
- **Origin and sustainability questions:** part of the 13-app ArtCraft suite built largely with AI agents (Claude Opus 5.5) in 10 days; Hacker News comments question whether maintenance will last a year (community opinion, not proof)

## Repo health
- **Data as of 2026-12-22:** Stars: **10,058** · Forks: **4,892** · Open issues/PRs: **1,621** · Last commit: **2026-12-22** · Latest release: **v0.27.0** (2026-12-20) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — last commit 2026-12-22, latest release v0.27.0 2026-12-20; daily development and frequent release pace continue.

## Best practices
- **Scenario:** Personal motion graphics looking to leave AE → **How to use:** Download your platform's installer from getartcraft.com/apps/effectcraft or Releases (macOS Apple silicon/Intel, Windows MSI, Linux AppImage/Flatpak/deb). Store work as `.ecproj` JSON so you can diff and roll back if anything breaks.
- **Scenario:** Opening a client's `.aep` file → **How to use:** Import via File ▸ Import ▸ Adobe After Effects Project and **be sure to read the loss report** (third-party plugins and unsupported effects do not convert; 0.25.1+ brings unknown effects in as placeholders). Compare output against AE before delivery.
- **Scenario:** Web/app animation → **How to use:** Build shape/keyframe-heavy compositions and export via File ▸ Export ▸ Lottie JSON to produce `.json`/`.lottie`; check the warning list for effects Lottie cannot represent (Glow, Gradient Ramp, etc.).
- **Scenario:** Batch rendering/automation with an agent → **How to use:** Run `effectcraft-cli render --comp Main --out main.mp4` or connect the MCP server via `effectcraft-cli mcp`; use the control channel (`effectcraft --control 9877` + per-launch token) for UI commands in a live window. Copy `.opencode/skills/effectcraft` from the repo into OpenCode.
- **Scenario:** Building on your own machine → **How to use:** Requires Rust 1.95+: `cargo run --release -p effectcraft -- --demo`, `cargo test --workspace` for tests, and `cargo xtask web --serve 8765` for the browser version.

## Alternatives
- **Adobe After Effects** — if client delivery, AE plugins, and built-in presets are mandatory; EffectCraft does not replace it yet
- **Blender (VSE + 3D + Compositor)** — if you want a 3D-heavy, free, and mature workflow; EffectCraft slows down on heavy 3D
- **DaVinci Resolve / Fusion** — if you want color, editing, and node-based compositing in one app (free tier available, closed-source)
- **Natron** — if open-source, classic node-based compositing (keying/roto) is enough; lacks a layer/keyframe UI
- **Cavalry** — free layered motion graphics tool (closed-source, Windows/macOS); if you want an AE-like UI without needing Linux
- **Kdenlive / Shotcut** — if video editing and basic titles are all you need, without a motion graphics engine

## Verdict summary
- ✅ **Use:** You want to learn After Effects or do personal title/logo/intro work; you need layer-based motion graphics on Linux; Lottie export or agent-driven video automation via MCP/CLI appeals to you; or you value a transparent architecture like .ecproj JSON and pure Rust codecs.
- ❌ **Skip:** You are delivering client work on deadlines; you need .aep files or AE plugins like Trapcode/Element 3D; hardware-accelerated encoding, mature stability, and low bug rates are mandatory; or you need long-term maintenance guarantees and a mature community ecosystem.
