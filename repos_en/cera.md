# cera — local-first shared memory for MCP agents with a compact project map, searchable archive and task handoffs

**Repo:** https://github.com/lingobuilds/cera · **Language:** TypeScript · **License:** MIT

## What does it do?
Cera keeps a "tablet" per project (`~/.cera/tablets/*.md`): a short active section plus a searchable archive. Claude Code, Claude Desktop, Codex, Cursor, Antigravity, Gemini CLI, Windsurf and any MCP-compatible agent share this local memory; instead of reopening the full tablet every time an agent reads a compact map/brief, checks what changed, lets old notes overflow into the archive, and hands tasks between agents. Data stays on the machine; install the prebuilt v0.1.2 tarball with `npm install -g`, link installed clients with `cera init`, and open the visual console with `cera ui`.

## Use cases
- Project continuity across several agents: Codex writes the decision, Claude Code picks it up next session from the brief instead of a raw transcript (latest decision, preferences, tasks addressed to it)
- Cutting repeated startup cost: a lite/standard brief plus a `since` revision check instead of dumping the full memory every session
- Handing work between agents: `cera_handoff` assignment, `received`/`working` claims, `doneId` completion; per-tablet locks serialize concurrent writes
- Finding an old decision in a long-lived project: overflowing notes move to the archive, keyword index plus `[[project]]` references plus `tablet#id` full-record reads; optional multilingual MiniLM meaning search with `~`
- Visual inspection and measurement: tablets and linked agents in the `cera ui` console, link status and a local token-savings estimate from `cera doctor`
- Encrypted copy for a sensitive project: AES-256-GCM into a new home with a separate key file (planning for the plaintext original to remain)

## Pros
- Only 4 MCP tools: `cera_map`, `cera_open`, `cera_save`, `cera_handoff` — lite mode starts with one tool (`cera_map`) and loads the full list on demand, keeping the tool-definition token load low
- Measured repeated-read savings: over ten checks of one project, Lite briefs used 569 tokens versus 10,448 for map+open every time (94.6% fewer) — the project's own benchmark (Turkish sandbox, 30 projects/12 tasks, `o200k_base`, median of three runs), with its limits stated openly in the README
- Lightweight and local-first: Node ≥18.18, four runtime dependencies (MCP SDK, zod, js-tiktoken, TOML parser); no separate server/daemon/cloud, clients launch `cera mcp` over stdio
- Thermal memory and revision diffs: tablets with open tasks or pinned notes stay hot; untouched ones cool with a 7-day half-life and drop off the map below 15°; `since` returns only changes, with a `RESET` brief warning after restart
- Safe collaboration mechanics: per-tablet locks, a 1–128-note batch committed under one lock, optimistic revision diffs, the same ID reused for an identical retry within 60 seconds, SHA-256 integrity checksum on rewritten tablets
- Easy setup: `cera init` auto-detects seven clients, leaves `.cera.bak` backups and `cera unlink` removes the link (open bugs below); manifest-checked `cera backup`/`restore` and optional encrypted storage

## Cons
- Very new and single-handed: created December 29, 2026, with v0.1.0→v0.1.2 shipped the same day; one merged contributor and 18 stars — eight open PRs (zero open issues) include pending security fixes (#5 stop serving the console session to unauthenticated local requests, #6 `doctor` permission warnings, #8 keep the MCP server responsive on very large/unbroken notes)
- Data-loss and settings-loss bugs are reported in v0.1.2, with fixes waiting to be merged (#2 is per the PR description and was not reproduced; we confirmed the `env` deletion in #3 in the source code). [#2](https://github.com/lingobuilds/cera/pull/2): in an encrypted home, if the vault file goes missing and no key path is given, new notes are written in plain text; a note with half an emoji leaves its tablet unopenable; one corrupt record stops global search. [#3](https://github.com/lingobuilds/cera/pull/3): running `cera init` again deletes the `env` setting in JSON clients, so a client using an encrypted home can fall back to the default one
- The benchmark is the project's own and fits the repeated-read scenario: on small projects reading the tablet directly can be cheaper (the README says so); the all-time savings percentage in `doctor` rests on an assumed full-memory cost and measures neither provider billing, quota nor caching
- Plaintext by default: new directories/files request 0700/0600 modes, but existing permissions and Windows ACLs need separate review; an encrypted copy does not delete the plaintext home, losing the key makes the data inaccessible, and metadata such as tablet IDs, file sizes and timestamps stays visible
- Shared home means shared access: processes using the same `CERA_HOME` can read and write the same memory; unbound clients self-report their name (no authentication), and local programs can fetch the console session value — keep it on loopback under a trusted OS account
- No delivery guarantee: a handoff task appears only when the recipient reads its map; brief previews are capped at 220 characters and `cera_open` budgets 1,600 characters for the summary, so a full note needs a second `tablet#id` call; cold/sealed tablets stay off the default map until searched or reopened
- No multi-device yet: merging two devices over SSH is open PR #4; semantic search additionally needs a Python/MiniLM install and model download, and falls back to labeled keyword results on error or timeout; the limited Turkish/English synonym list does not always catch inflected Turkish words (#2 open)

## Repo health
- **Data as of 2026-12-30:** Stars: **18** · Forks: **5** · Open issues: **0** · Open PRs: **8** · Last commit: [2026-12-29](https://github.com/lingobuilds/cera/commit/c51648da3b6edd120a2bc058fb0d6d592a7d40a6) · Latest release: [v0.1.2](https://github.com/lingobuilds/cera/releases/tag/v0.1.2) (2026-12-29) · Last push: 2026-12-29 · Archived: no · [GitHub](https://github.com/lingobuilds/cera)
- Assessment (2026-12-30): **active but very young** — created December 29 with three releases the same day (release notes report all 57 local tests passing for v0.1.2); CI runs Node 22 on three operating systems, with one merged contributor and eight pending PRs the tempo rests on a single person.

## Best practices
- **Scenario:** First pilot on a multi-agent machine → **How to use:** Install the v0.1.2 tarball on one non-sensitive project, link clients with `cera init` and review `cera doctor`; start with the default four tools if you write often or your client keeps static tool lists, with `--lite` if repeated reading dominates
- **Scenario:** Reinstalling or updating → **How to use:** Until PR #3 is merged, back up client config files before running `cera init` a second time, then check that `CERA_HOME` and `CERA_KEY_FILE` are still there
- **Scenario:** Resuming a session where you left off → **How to use:** Read the `cera_map` brief first, keep the previous revision in the same session and poll `since` for changes only; fetch the full note by its `tablet#id` when the preview is not enough, and open the whole tablet only when needed
- **Scenario:** Handing a task between agents → **How to use:** Assign with `cera_handoff` (`tablet`, `from`, `stage`); the recipient reads its map under the same agent name, claims with `working` and closes with `doneId` — remember delivery depends on the recipient actually reading the map
- **Scenario:** Finding a past decision in a long project → **How to use:** Start with keyword/`[[project]]` search, install MiniLM for `~question` meaning search only if needed, and try the stemmed/root word for inflected Turkish; the archive is indexed on first search
- **Scenario:** Sensitive data and backup → **How to use:** Pause writers for `cera backup` and trial-restore into a new home; for encryption use a new home plus a separate key file outside both homes, keep a separate key backup, and plan for the plaintext original to remain

## Alternatives
- **agentmemory** — if you want automatic hook-based capture, a viewer/audit trail and a mature community; trade-off is a daemon with ports and a much larger tool surface
- **claude-mem** — if a lightweight Claude Code-only solution is enough; multi-agent MCP sharing is Cera's job
- **@modelcontextprotocol/server-memory** — if the official single-file knowledge-graph memory is enough; trade-off is no brief, handoff or thermal map, in exchange for simplicity
- **Mem0 / Letta** — if you want an app-embedded cloud/managed memory API; trade-off is no local file audit or MCP tablet flow
- **Plain Markdown (CLAUDE.md / AGENTS.md)** — if one agent plus one repo is enough with zero dependencies and full auditability; Cera only pays off with multi-agent repeated startups

## Verdict summary
- ✅ **Use:** If you rotate several MCP agents on one machine over the same project, re-explaining context each session costs real tokens/time, and you will start with a pilot watched via `doctor`/console — wanting lightweight, local, four-tool shared memory.
- ❌ **Skip:** If a one-day-old v0.1.2 with a single maintainer would become the only memory source for critical or multi-user work; if multi-device sync is a hard requirement (PR #4 open); if you need to rely on encrypted storage today (#2 and #3 open); if plaintext-by-default or key-loss risk is unacceptable; or if CLAUDE.md already suffices for a single-agent small project.
