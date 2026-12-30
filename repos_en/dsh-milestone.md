# dsh-milestone — timeline that marks every prompt like a Git graph in long DSH chats

**Repo:** https://github.com/SnowCrescenter-tech/dsh-milestone · **Language:** TypeScript · **License:** MIT

## What does it do?
Adds a strip on the right side of the DSH web UI that draws a dot for every user message. Hovering over a dot reveals a message preview, timestamp, turn number, duration, TTFT (time to first token), tok/s, and token count; clicking jumps straight to that message. Also includes a full-session list, full-text search, bookmarks, and `#msg=` links; the strip can collapse into a draggable translucent orb.

**Setup.** See [package.json](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/package.json) for the declared environment. The dependency list includes `@deepseek-ai/dsh-session`, `@deepseek-ai/dsh-session-projection` and `zod`. Package scripts include `build`, `typecheck`, `test` and `test:watch`. Inspect what these names invoke before testing a local change.

**Repository layout.** Of 98 files in the [inspected Git tree](https://github.com/SnowCrescenter-tech/dsh-milestone/tree/3bdd8d1327f30b64a1119aeb62c752ef1e12c713), 12 sit at the root. Leading directories by file count include `src/` (79), `assets/` (3) and `qa/` (3). The most frequent extensions under `src/` account for 49 `.ts` and 30 `.tsx` files. 47 source files match test naming patterns, including [qa/surface.spec.ts](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/qa/surface.spec.ts) and [src/test/setup.ts](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/src/test/setup.ts). This counts files, not test cases or coverage. There is one GitHub Actions definition. See [.github/workflows/ci.yml](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/.github/workflows/ci.yml) for triggers and runner environments.

## Use cases
- Solving "where was that question from turn 17" in 50–100+ turn sessions by clicking instead of scrolling
- Inspecting per-turn TTFT and tok/s to spot slow responses
- Searching keywords across the entire session and stepping through matches with `Enter`
- Starring frequently revisited prompts and sharing them via `#msg=` links

## Pros
- Mounts into the `shell.overlay` slot; does not patch harness source, and the host side is empty.
- README reports 459 tests, `typecheck`, and CI across three platforms; the repo includes a `vitest` config and `ci.yml`.
- Because the dot list comes from the session projection, search isn't limited to the DOM-loaded window; the full history of 500+ turn sessions can be scanned.
- As of v0.7.2, clicking an older dot automatically loads up to 20 pages of missing history; previously it silently did nothing.
- The latest commit simplified TTFT reading by scanning the session log locally instead of depending on `dsh-llm`.

## Cons
- **Stagnant for two months:** last commit and latest release were on September 12, 2026. Release notes only report verification against `0.1.5-rc.2`, while the DSH line is moving fast with `0.2.x-rc`.
- Peer range is `>=0.1.5-rc.1 <0.3.0-0`; once DSH 0.3 ships, installation will halt with `ERESOLVE`.
- Solo developer, 94 commits, 0 reviews: no second pair of eyes to fix bugs if something breaks.
- The projection ships the entire session text to the browser; the README warns of ~1 MB and slowdown at 500+ prompts.
- None of the open issues are bug reports: #4 (draggable orb) was implemented in v0.7.0 but left open; #1 and #3 are directory-listing feature requests. UI is Chinese/English only.

## Repo health
- **Data as of 2026-12-22:** Stars: **25** · Forks: **1** · Open issues/PRs: **2** · Last commit: **2026-09-12** · Latest release: **v0.7.2** (2026-09-12) · Last push: 2026-09-12 · Archived: no
- Assessment (2026-12-22): **stagnant** — Last commit and latest release stuck on 2026-09-12, no push since; the base is steady with 25 stars and 2 open issues/PRs.

**Development history.** The [30 commits examined on the default branch](https://github.com/SnowCrescenter-tech/dsh-milestone/commits/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/) span 6 distinct dates from 2026-08-23 through 2026-09-12. Of these, 0 have multiple parents. This window stops at the latest 30 entries. It cannot establish release cadence for older versions.

- [2026-09-12 · 3bdd8d1](https://github.com/SnowCrescenter-tech/dsh-milestone/commit/3bdd8d1327f30b64a1119aeb62c752ef1e12c713) — 68 additions and 11 deletions across 3 files. The largest line changes were in `src/projection/milestone-messages.ts` and `pnpm-lock.yaml`.

- [2026-09-12 · 8882d16](https://github.com/SnowCrescenter-tech/dsh-milestone/commit/8882d16c52fffa2ba349566d20d20ec9ff1de203) — 1 additions and 0 deletions across 1 file. Files touched — `README.md`.

- [2026-09-12 · 233a807](https://github.com/SnowCrescenter-tech/dsh-milestone/commit/233a8076ba178ef2e846b18c719bd10450fdd6d0) — 9 additions and 2 deletions across 2 files. Files touched — `README.md` and `package.json`.

## Best practices
- **Installation:** `dsh plugin --profile web add dsh-milestone` → `dsh web`. From source: `github:SnowCrescenter-tech/dsh-milestone#main`.
- **Long sessions:** Open the "all prompts" list first and filter there; list + `Enter` is much faster than hopping dot by dot.
- **Before upgrading:** Test in a disposable profile with `DSH_HOME=/tmp/dsh-smoke dsh plugin --profile web add dsh-milestone` and inspect the `dsh --profile web --dump-config` output.
- **Tight screen space:** Switch from "fixed / draggable" in settings and move the orb to the bottom-left corner to avoid clashing with plugins that use the right panel.

**Worked example.** Repeat a question at opposite ends of a long session. Verify that each dot restores the right answer and a bookmark survives reload. Open a shared reference yourself if search text is correct but navigation is uncertain.

Related source — [ROADMAP.md](https://github.com/SnowCrescenter-tech/dsh-milestone/blob/3bdd8d1327f30b64a1119aeb62c752ef1e12c713/ROADMAP.md).

## Alternatives
- DSH's built-in in-session search — no plugin needed for short sessions of a few dozen messages.
- Navigation plugins like `dsh-better-sidebar` — better suited if you need session-level navigation.
- Scanning session logs with `jq`/`grep` — the lightest option for a one-off "which session had this" lookup.

## Verdict summary
- ✅ **Use if:** You regularly open 50+ turn sessions and want per-turn TTFT/token visibility.
- ✅ **Use if:** In-session full-text search, persistent bookmarks, and `#msg=` links are part of your workflow.
- ❌ **Skip if:** Stability on the DSH `0.2.x`/`0.3` line is required in your profile; there is no verification evidence for those versions.
- ❌ **Skip if:** You work mostly in short sessions; the payoff won't justify the overhead.
