# universal-modder — A skill pack that equips AI coding agents to mod PC games, reverse-engineer engines, and generate game assets

**Repo:** https://github.com/rehan-remade/universal-modder · **Language:** Python · **License:** MIT

## What does it do?
universal-modder is an Agent Skills package + `um` CLI tool built so you can tell agents like Claude Code, Codex, Cursor, Gemini CLI, Copilot, and OpenCode to "mod a PC game you own." The agent detects the game's install path and engine (`um scan`), reads real code via reverse engineering, builds the mod, generates sprites/3D/audio via fal/Sprixen/Voidless or local ComfyUI, tests the mod in the running game and captures video, and saves what it learned as "field notes" under `knowledge/` for the next agent. It ships with 13+ skills (mod-any-game, game-recon, reverse-engineering, port-a-mod, mashup-mods, publish-mod, etc.) and 16 engine playbooks (Unity, Unreal, Godot, .NET/XNA, Source, Minecraft, AoE2/Genie, RE Engine, GTA, etc.).

## Use cases
- Adding new items/weapons/bosses/units/civilizations to single-player PC games you own (e.g., Terraria tModLoader, AoE2, Minecraft)
- Porting an older mod to a new game version or another loader (Forge 1.7.10 → Fabric/NeoForge, Skyrim LE → SE/AE)
- Game-within-a-game "mashup" or total conversion experiments (Minecraft × GTA V, Minecraft inside Portal 2)
- Investigating a game's engine/formats and writing shareable reverse-engineering notes
- Generating sprites, textures, PBR, 3D models, SFX, music, and promo videos for a mod using AI
- Pre-publish linting/packaging (checking for game files, decompile outputs, and leaked keys)

## Pros
- End-to-end workflow: recon → safe lab (save backup) → code reading → working slice → asset generation → in-game verification → packaging → field note
- Broad engine coverage and one-command installation across 6 popular agents (Claude Code plugin, `npx skills add`, `codex plugin add`, etc.)
- Community-fed `knowledge/` field notes: what works on which version, pitfalls, and fixes
- MIT license; also includes keyless local tools like local ComfyUI and `um sprite`/`render3d`
- Sets explicit safety boundaries: owned games only, single-player/offline only; anti-cheat bypass and multiplayer cheating are rejected
- Very rapid growth: ~10K stars in 3 months, with continuous new skills and engine notes

## Cons
- Asset generation requires a fal API key (paid); Sprixen and Voidless are separate paid services
- Security audit (SkillCritic, October 2026) flagged unpinned remote code execution like `uv tool install git+...`, a SessionStart hook, and unaudited parts of the CLI source — inspect before installing
- Heavy dependency stack: Python 3.10+, ffmpeg, Git, `uv`/pipx, Blender (3D→sprite), .NET 8 (Blitz3D decomp), Ghidra/IDA MCP, and WinDrive/ProcLoopback for Windows games
- High token cost: the 3-agent orchestrator team burns several times more tokens than a single agent; long mods incur significant cost
- Not fully automated: testing a mod in the actual game requires a working game install + human approval; publish/PR steps also require approval
- 68 open issues/PRs; no GitHub releases published, installs always track `main` — no version stability guarantee
- Legal boundary: porting/distributing game content is subject to the game's own license; must not be used on online/anti-cheat games

## Repo health
- **Live (2026-12-22):** Stars: **10,277** · Forks: **1,178** · Open issues/PRs: **68** · Last commit: **2026-11-19** · Latest release: **none** · Last push: 2026-12-22 · Archived: no
- Assessment: **active** — It counts as active because the last push was today (2026-12-22), but the last commit was 2026-11-19 (33 days ago) and there is no release; code activity appears to have slowed.

## Best practices
- **First run (one game, single-player):** Back up the game → run `um scan` to detect engine/version/anti-cheat → check prior notes with `um kb search "<game>"` → build one small slice (e.g., a single weapon) with the `mod-any-game` skill and verify in-game.
- **Free asset generation:** Start with `um comfy` (local ComfyUI) or `um sprite` conversion commands before getting a fal key; if you really need one, store it in the keyring via `um fal key set`, not in `.env`.
- **Safe installation:** Instead of `uv tool install git+...`, clone the repo, inspect `git log`/`bin/um` and the `.claude/settings.json` hook, then run with `claude --plugin-dir .`; pin the version in your own fork.
- **Control costs on long mods:** Enable the 3-agent team (`mod-orchestrator`) only for multi-step jobs; use a single session + `mod-game-worker` for small tasks.
- **Before publishing:** Run `um publish check`, submit your `knowledge/` note with `um kb check` + `um kb pr`, and make sure no game files or decompile outputs are included.

## Alternatives
- **Manual Nexus/Thunderstore/Workshop + engine SDK** — if official tools and community docs suffice for a single well-known game
- **Ghidra / ILSpy / Cpp2IL / Cheat Engine directly** — if you only need reverse engineering or decoding a single file format without an agent layer
- **Official Unity/Unreal/Godot editor + BepInEx/ModLoader** — if you want to extend an existing game rather than generate new content
- **fal MCP / ComfyUI / Blender for assets only** — if you only need sprite/3D/audio generation without the modding workflow
- **remotion-dev/skills or HyperFrames** — if you only want to produce mod promo videos/media

## Verdict summary
- ✅ **Use:** You want to experiment with modding single-player PC games you own using an AI agent, port an existing mod, or extract engine reverse-engineering notes; and you accept fal/ComfyUI costs and are willing to audit the code before installing.
- ❌ **Skip:** You intend to use it in multiplayer/anti-cheat games or distribute content violating a game's license; you don't want paid API keys and heavy dependencies (Blender, ffmpeg, .NET, Ghidra); or you need a pinned-version, low-risk setup.
