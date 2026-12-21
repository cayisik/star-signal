# DS-Bot — Persistent bot teams on DeepSeek Harness: main bot, inter-bot messaging, and group chats

**Repo:** https://github.com/Fei-Craft/DS-Bot · **Language:** JavaScript (Electron + Node.js) · **License:** Apache-2.0

> ↻ 2026-12-03: repo renamed — `Fei2411/DS-Bot` → `Fei-Craft/DS-Bot`. Analysis dated 2026-11-05; 9,708 stars on that date, last push 2026-12-03.

## What does it do?
A plugin built for DeepSeek Harness (DSH) that turns DSH into a "bot team." You create your own bots and work with them in a single window; each bot has persistent memory, a chosen model, and a permission profile. A main bot named "Chief" manages other bots and group chats; in a group chat, an admin responds by default, delegates work via `@bot`, and bots assign tasks to each other and post results back to the group. For larger tasks, the group sets a goal and splits it into phases. It runs as a desktop app (bundled with its own DSH, ~212 MB), a DSH Web plugin, or a Docker image—it's a community project, not an official DeepSeek product.

## Use cases
- Building a solo "team": running writer, coder, and researcher bots together on the same project.
- Long-lived assistant: persistent memory, scheduled tasks, and folder-based workspaces.
- Parallel work via group chat: splitting tasks across bots, handing off with `@mention`, and collecting results in one place.
- Office generation: creating and editing `.docx`/`.pptx`/`.xlsx` files, structural ID validation, and rendered previews.
- Per-bot authorization for a shared library of MCP servers, skills, and packs.
- NAS / always-on setup: 24/7 bot team via the Docker image (bounded by container sandboxing).

## Pros
- **True multi-agent experience:** main bot hierarchy, inter-bot messaging, group memory, goal/phase execution, and `@mention` handoffs—persistent, unlike DSH's single-session subagents.
- **Easy setup:** the Windows/macOS/Linux desktop app bundles its own DSH; runs without installing Node/DSH and installs to the user directory (no admin required). Also available as the `ds-bot` npm plugin and a GHCR Docker image.
- **Solid engineering signals:** 1,576 commits, 16 releases (0.2.2→0.2.7 in nine days), 362 merged PRs, bilingual docs, CHANGELOG, known issues, and a CI matrix (Node 22/24, DSH 0.2.0-rc.2/0.2.1-rc.5, Linux/Windows).
- **Documented security model:** `SECURITY_MODEL.md` explicitly lists the threat model (especially prompt injection), assets, controls, and boundaries; includes secret redaction, per-bot permission presets, private bots, and sandboxed iframes.
- **Office and capabilities:** docx/pptx/xlsx generation and editing; shared library of MCPs, skills, and packs; token/cost tracking on the usage page.
- **Local data:** bots and sessions live under `~/.dsh`; no cloud account, data stays on your machine.

## Cons
- **Tightly coupled to DSH version:** the app is pinned to DSH **0.2.1-rc.5**; breakages have been reported on other versions (#922: `"Cannot read properties of undefined"` on every turn with DSH 0.2.2-alpha.3; #926: sessions unreadable after an rc upgrade). DSH is a fast-moving harness, so the plugin can lag behind every rc.
- **Early 0.x release:** v0.2.7, so pre-1.0 minor releases may introduce breaking changes; 133 open issues, 41 open PRs. 6 contributors and effectively a single maintainer—sustainability risk.
- **Unsigned packages:** the Windows installer is unsigned (SmartScreen/Smart App Control may block it), macOS Gatekeeper requires "Open Anyway," and antivirus false positives may occur.
- **Costs multiply quickly:** every bot and every turn is a separate model call; group chats are "noticeably more expensive" (README). Token usage draws from your DeepSeek account/API key; long goals and inter-bot handoffs burn through budget fast.
- **Large security surface:** bots read/write files and execute commands; the primary threat is prompt injection (web pages, files, MCP outputs, messages from another bot). In Docker mode, `DSH_PERMISSION_MODE=danger-full-access` and approval is `"never"`—the only security boundary is the container itself, and a misconfigured mount exposes the host. Main Bot holds high privileges.
- **Privacy nuance:** even though files stay local, their contents are sent in model calls; secret redaction is thorough but not airtight. Uninstalling doesn't remove data (`~/.dsh` must be deleted manually).
- **Platform rough edges:** Linux requires glibc 2.28+ and FUSE 2 for AppImage; AppImage may fail to launch on Ubuntu 24.04 (`.deb` recommended); Docker is required on older systems like CentOS 7.
- **Group coordination can be fragile:** if bots get stuck in a `"Got it"` ping-pong loop, it halts after 6 turns; Office rendering/creation is limited in DSH Web.

## Repo health
- **Live (2026-12-03):** Stars: **9,714** · Forks: **976** · Open issues/PRs: **391** · Last push: 2026-12-03 · Latest release: **v0.4.6** (2026-12-03)
- Last commit: **November 5, 2026** · Stars: **5,629** · Forks: 519 · Watchers: 11 · Open issues: **133** (174 count includes PRs) · Open PRs: **41** · Merged PRs: **362**
- Latest release: **v0.2.7 (November 3, 2026)**, 16 total · 17 versions on npm · 1,576 commits · 6 contributors · ~18 MB repo · 46,219 downloads
- First release: October 10, 2026 · Assessment: **very active but early (0.2 preview)** — weekly releases and high downloads; DSH dependency and a single maintainer are the main risks.

## Best practices
- **Scenario:** First trial → **How to use:** Use `DS-Bot-<version>-win-x64.exe` on Windows, the arm64/x64 zip on macOS, or `.deb` on Linux (instead of AppImage on Ubuntu 24.04). After installation, ask Chief in one sentence to set up your bot team and configure models in Settings.
- **Scenario:** DSH version compatibility → **How to use:** Use the pinned DSH bundled with the app; if updating DSH separately, check compatibility with the plugin version (breakages like #922/#926 occur) and back up `~/.dsh` before upgrading.
- **Scenario:** Cost control → **How to use:** Start with a single bot and a single model; enable group chat only for genuinely parallel work; monitor Settings → Usage; keep goal/phase executions small.
- **Scenario:** Security → **How to use:** Grant bots access only to required folders; approve MCP/command additions manually; in Docker, minimize mounts and never expose the port to LAN; pass secrets via `$DSH_SECRET_*`.
- **Scenario:** Office workflows → **How to use:** Full docx/pptx/xlsx generation and rendering work in the desktop app; expect only inspection/editing commands in DSH Web.
- **Scenario:** Contributing → **How to use:** Read `AGENTS.md`, `CONTRIBUTING.md`, and `SECURITY_MODEL.md`; run tests under `ds-bot/`; open an issue before large changes.

## Alternatives
- **DSH's built-in subagent/workflow** — parallel work within a single session; no persistent bot team or group memory.
- **Claude Code subagents / agent teams** — similar team concept in the Claude ecosystem; not tied to DSH.
- **CrewAI / AutoGen / LangGraph** — code-first multi-agent orchestration; more control, more setup.
- **MetaGPT / ChatDev** — role-based software team simulation; more research-oriented than production tooling.
- **OpenMausBot / Hermes Bot Mode** — similar group/`@mention` patterns that inspired DS-Bot.
- **Cursor background agents / Codex cloud tasks** — cloud-based background agents; no local-first data or Office support.

## Verdict summary
- ✅ **Use if:** You use DSH and want a persistent bot team or group chats; easy Windows installation matters; you want to distribute Office generation and MCP capabilities across bots; you're willing to give feedback knowing it's a 0.2 preview.
- ❌ **Skip if:** You're looking for a stable release and long-term maintenance guarantees; you update DSH frequently (pinned compatibility may break); you can't control API costs; signed packages and audited sandboxing are required for security or enterprise compliance; you don't want single-maintainer risk; you don't want to deal with legacy glibc/FUSE issues on Linux.
