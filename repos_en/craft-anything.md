# craft-anything — Open-source Rust desktop app and CLI/MCP engine that inspects a website, app, or game and drives an AI coding agent to build a clean-room replica

**Repo:** https://github.com/storytold/craft-anything · **Language:** Rust · **License:** Apache-2.0

## What does it do?
When you point Craft Anything at a target (a website, desktop/mobile app, game, or file) and tell it to "rebuild this," it runs a four-stage loop: **Inspect → Build → Compare → Done**. During inspection, real tools examine the target (pages across viewport widths, code, files, games via self-play); during build, a coding agent installed on your machine (primarily Claude Code) writes the new project in your chosen language/framework; during comparison, the output is diffed against the original as a checklist, repeating rounds to close gaps. The engine is pure Rust (320 tools; the egui desktop app, CLI, and MCP server share the same core, with some parts also running in the browser via WebAssembly). In the default **Clean room** mode, the original's internals are never read—only visitor-visible details (screenshots, visible text, measured layout, colors/fonts/spacing) are used; **Deep** mode reads code/binaries for your own software (via built-in engines and Ghidra if installed). Install: `cargo run --release -p craft-anything` or grab macOS/Windows/Linux/FreeBSD installers from the releases page (requires Rust 1.97+).

## Use cases
- Reproducing a website in clean-room mode (without reading source, strictly from observable behavior) and running page-by-page similarity checks
- Rebuilding a game's gameplay (Unity/Unreal/Godot or Rust) and testing a playable version right away
- Analyzing your own program (or one you have permission to inspect) in Deep mode: functions, strings, pseudo-C, disassembly, call graphs, and evidence records
- Using the desktop app strictly for inspection ("Just look inside")—asking questions without building anything
- Driving Craft Anything's 320 tools from your own coding agent via CLI/MCP: `craft-anything-cli rebuild https://... "..."` or `craft-anything-cli mcp`
- Exporting inspection findings as evidence records complete with confidence, scope, and limitations

## Pros
- End-to-end loop: inspect → build → compare → fix; not guesswork—every discrepancy is listed and distances are measured (three viewport widths for websites)
- Clean-room default: builds without reading the original's code/source—a deliberate design choice around copyright and reverse-engineering risk
- One engine, three interfaces: desktop app (Simple/Advanced), CLI, and MCP server; inspection also works without AI
- Uses your own agent: Claude Code runs on your own account so Craft Anything never sees your credentials; ACP agents like Copilot/Grok/Kimi are also supported
- Broad platform/target coverage: native, .NET, Java, Android, Apple, Electron/JS, web, firmware, databases, game files; signed/notarized installers
- Open license (API metadata lists Apache-2.0; README badge states MIT OR Apache-2.0) and multilingual README (including Turkish)

## Cons
- **Early alpha:** The README itself calls it "early alpha"; some engine tools are only tested against stand-in targets, app/game behavior checks are only partially ready, and some agent adapters (e.g., Codex) haven't been verified on real setups
- **Requires a separate agent:** Building requires an already logged-in coding agent on your machine (Claude Code, etc.); subscription/API costs are yours, not Craft Anything's, and `doctor` flags what's missing
- **Security surface:** Dependency installation (`npm`, `cargo`, etc.) executes code on your machine; clicking "always allow" for tool approvals is risky even on trusted projects (the README warns explicitly about this)
- **Legal/ethical gray area:** The clean-room rule is a constraint enforced by Craft Anything, not an OS sandbox; the agent is told not to copy logos/photos/text, but final responsibility rests with you—there's also community debate over whether "AI clean-room replicas" are legal
- **Huge scope, maintenance burden:** 320 tools, 714 open issues, and 54k stars in ~7 weeks; response quality and alpha stability after viral attention remain to be seen
- **High barrier to entry:** Rust 1.97+ (when building from source), many system packages on Debian/Ubuntu; Deep mode requires installing external tools like Ghidra separately

## Repo health
- **Data as of 2026-12-22:** Stars: **54,787** · Forks: **10,742** · Open issues/PRs: **683** · Last commit: **2026-12-22** · Latest release: **v0.7.0** (2026-12-08) · Last push: 2026-12-22 · Archived: no
- Assessment (2026-12-22): **active** — Last commit 2026-12-22, latest release v0.7.0 (2026-12-08); 54,787 stars in 7 weeks since 31 October 2026, 683 open issues accumulated.

## Best practices
- **Pilot with a small target:** Start in Clean room mode on a single-page site or simple game (e.g., Snake) → read the comparison checklist → approve fixes one by one. Don't jump straight into Deep mode on a large target on your first try.
- **Prepare the agent first:** Run `craft-anything-cli doctor` to spot missing agents/engines → verify your Claude Code login works; then test the `rebuild` command from the terminal.
- **Don't blanket-approve `npm`:** Review dependency-install command approvals individually; use `npm install --ignore-scripts` for untrusted packages.
- **Don't build without inspecting:** Verify results against the "evidence" records—each answer carries confidence and scope metadata; review mismatches in the "Checks" list.
- **Automate via CLI/MCP:** Connect it to your own agent with `craft-anything-cli setup`; have the agent run repeated inspections through the `mcp` server.

## Alternatives
- **Claude Code / Codex (directly)** — if you just need code written and don't need an inspect+compare loop, skip the extra layer
- **v0 / Lovable / Replit Agent** — if you only want a website clone and a browser-based hosted service suffices (closed source, subscription-based)
- **Ghidra (standalone)** — if you only want reverse engineering/analysis and are handling the build phase yourself
- **jadx / ILSpy, etc.** — if reading code for a single platform (Android/.NET) is enough without installing the whole engine

## Verdict summary
- ✅ **Use:** If you want to understand how a site, app, or game works and build a clean-room replica using your own coding agent; if you want evidence-backed inspection and measured comparisons; or if you want to expose the inspection engine to your own agent via CLI/MCP.
- ❌ **Skip:** If you need a production-ready, stable tool (it's early alpha); if you don't have a signed-in coding agent on your machine or don't want to cover agent subscription costs; if you'd be analyzing software you don't have permission to inspect in Deep mode; or if a full reverse-engineering engine is overkill for copying a simple template or site.
