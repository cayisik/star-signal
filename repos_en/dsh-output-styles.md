# dsh-output-styles — A prompt layer for switching response styles per session in DSH

**Repo:** https://github.com/PerryLink/dsh-output-styles · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
The DSH counterpart to Claude Code's `outputStyles` feature. Styles live in `styles/*.md` files: frontmatter holds metadata, and the body holds the directive given to the model. When you type `/style concise`, the choice is saved with the session ID in the `output_style` storage domain and injected into the system prompt via `systemPrompt.section()` (order 90) on every prompt assembly. Six styles come out of the box: `concise`, `explanatory`, `formal`, `learning`, `proactive`, and `step-by-step`.

**Setup.** See [package.json](https://github.com/PerryLink/dsh-output-styles/blob/6c6fb8ebc2433d03a9f828bf866631da307877b6/package.json) for the declared environment. Version constraint — `node >=24.9.0 <25 || >=26.13.1` and `dsh >=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`. The dependency list includes `yaml` and `zod`. Package scripts include `check`, `build`, `test` and `test:coverage`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 113 files in the [inspected Git tree](https://github.com/PerryLink/dsh-output-styles/tree/6c6fb8ebc2433d03a9f828bf866631da307877b6), 33 sit at the root. Leading directories by file count include `docs/` (21), `tests/` (16) and `src/` (14). The most frequent extensions under `docs/` account for 7 `.md`, 5 `.svg` and 4 `.png` files. 16 source files match test naming patterns, including [tests/harness.ts](https://github.com/PerryLink/dsh-output-styles/blob/6c6fb8ebc2433d03a9f828bf866631da307877b6/tests/harness.ts) and [tests/client.spec.ts](https://github.com/PerryLink/dsh-output-styles/blob/6c6fb8ebc2433d03a9f828bf866631da307877b6/tests/client.spec.ts). This counts files, not test cases or coverage. There are 5 GitHub Actions definitions. See [.github/workflows/ci.yml](https://github.com/PerryLink/dsh-output-styles/blob/6c6fb8ebc2433d03a9f828bf866631da307877b6/.github/workflows/ci.yml) and [.github/workflows/compat.yml](https://github.com/PerryLink/dsh-output-styles/blob/6c6fb8ebc2433d03a9f828bf866631da307877b6/.github/workflows/compat.yml) for triggers and runner environments.

## Use cases
- Getting short, zero-preamble responses during long coding sessions (`/style concise`).
- Tutorial mode that requests a brief "Insight" at each step while learning a codebase (`learning`, `explanatory`).
- Full-sentence formal prose for writing reports, release notes, and documentation (`formal`).
- Unattended multi-step mode that proceeds without asking for confirmation (`proactive`).
- Exporting a session as Markdown or sanitized HTML: `/transcript md --save report.md`.
- Migrating styles from Claude Code `outputStyles` JSON and `CLAUDE.md`-style files (`compatJson`, `stylesDir`).

## Pros
- Truly takes effect immediately: because the system prompt is reassembled on every request, no `/clear` or new session is needed as in Claude Code.
- Persistent and session-scoped: the selection is stored with `sessionId` in the `output_style` domain and remembered across restarts.
- Transparent: the style name can be read from `command/run` and the injected text from the `system/message` event; no new session event type is invented.
- Broad Claude Code compatibility: `keep-coding-instructions`, `force-for-plugin`, layered `stylesDir`, and automatic reload on file changes (`watchStyles`).
- Small and single-purpose: ~1 MB repo, 156 tests, Apache-2.0; easy to read and audit.
- Honest about core collisions: if an official `outputStyles` service ships in the future, it throttles itself and appends a "degraded coexistence mode" note to every `/style` response.

## Cons
- **Main conversation only:** Subagent sessions run with their own prompts, so the style does not propagate to them. Same behavior as Claude Code, but fails the expectation that it "applies everywhere."
- **Prompt budget:** The style body is truncated at `maxStyleChars` (default 4000); a long style is silently shortened, leaving only a `[style truncated]` marker.
- **`keep-coding-instructions: false` door is open:** If a style file sets this to false, the harness's own prompt is altered. The six bundled styles use `true`, but user-added styles carry this risk.
- **Weak community validation:** 13 stars, 3 contributors, 0 open issues. Zero issues can signal maintenance discipline, but it also means very few people are actually using it.
- Bound to the DSH `0.2.1-0`/`0.2.2-0` range; because the settings API changed in 0.1.7, older `output-style` settings sections were removed and require manual migration on the `cordis.yml` side.
- `/transcript --save` writes files to the workspace; if there is no approval service it refuses to write (fail-closed), but when approval is present the write capability is real.

## Repo health
- **Data as of 2026-12-22:** Stars: **17** · Forks: **2** · Open issues/PRs: **0** · Last commit: **2026-12-21** · Latest release: **v0.8.15** (2026-12-21) · Last push: 2026-12-21 · Archived: no
- Assessment (2026-12-22): **active** — Last commit and latest release on 2026-12-21, clean with release rhythm advancing from v0.8.5 to v0.8.15 in three weeks and 0 open issues/PRs.

## Best practices
- **Scenario:** Daily coding → **How to use:** `dsh plugin --profile web add dsh-output-styles`, then `/style concise`; verify installation with `dsh --profile web --dump-config | grep -A3 'id: output-styles'`.
- **Scenario:** Custom style → **How to use:** Add `stylesDir: ["./styles"]`, put `name` and `description` frontmatter plus a body in `styles/mystyle.md`; thanks to `watchStyles: true`, iterate without waiting for a reload.
- **Scenario:** Project default → **How to use:** Set `defaultStyle: concise` (editable live from the Plugins page in Web); `/style off` reverts to this value.
- **Scenario:** Tool-based presentation → **How to use:** Use `rules: [{match: {tool: 'bash'}, style: 'concise'}]`; the renderer goes through the `output.render/before` waterfall and preserves the original text.
- **Scenario:** Exporting reports → **How to use:** `/transcript md --save report.md`; once approved, content is written after `sanitizeText`, and HTML output is sanitized.

**Worked example.** Compare concise and detailed sessions for dates, uncertainty and exceptions. Ensure a new session does not inherit an unintended style.

Related source — [PRIVACY.md](https://github.com/PerryLink/dsh-output-styles/blob/6c6fb8ebc2433d03a9f828bf866631da307877b6/PRIVACY.md).

## Alternatives
- **AGENTS.md / project system prompt** — If a fixed tone for a single project is enough, you don't need a plugin at all.
- **dsh-soul-md** — If the goal is persona/character rather than tone (the plugin cited as a neighbor in the README).
- **Claude Code outputStyles** — If you already use Claude Code and aren't switching to DSH.
- **Custom slash command + short prompt snippet** — If you only want a few sentences of tone adjustment.
- **Model-side system prompt setting** — If you are working in a non-DSH client.

## Verdict summary
- ✅ **Use it if:** You want to switch response tone within the same session; are migrating Claude Code style files; or are looking for a lightweight, single-purpose, readable plugin.
- ❌ **Skip it if:** You expect the style to carry over to subagents; if keeping the prompt verbatim is critical (4000-character truncation); or if you want broad community validation and long-term user proof.
