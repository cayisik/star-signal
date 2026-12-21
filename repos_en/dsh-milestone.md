# dsh-milestone — timeline that marks every prompt like a Git graph in long DSH chats

**Repo:** https://github.com/SnowCrescenter-tech/dsh-milestone · **Language:** TypeScript · **License:** MIT

## What does it do?
Adds a strip on the right side of the DSH web UI that draws a dot for every user message. Hovering over a dot reveals a message preview, timestamp, turn number, duration, TTFT (time to first token), tok/s, and token count; clicking jumps straight to that message. Also includes a full-session list, full-text search, bookmarks, and `#msg=` links; the strip can collapse into a draggable translucent orb.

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
- **Live (2026-12-03):** Stars: **26** · Forks: **1** · Open issues/PRs: **2** · Last push: 2026-09-12 · Latest release: **v0.7.2** (2026-09-12)
- Last commit: **September 12, 2026** · Stars: **24** · Open issues: **3** · Latest release: **v0.7.2 (September 12, 2026, 9 releases total)**
- Assessment: **stagnant** — has a mature foundation with 9 releases and 459 tests, but no commits for two months and unverified on the current DSH line.

## Best practices
- **Installation:** `dsh plugin --profile web add dsh-milestone` → `dsh web`. From source: `github:SnowCrescenter-tech/dsh-milestone#main`.
- **Long sessions:** Open the "all prompts" list first and filter there; list + `Enter` is much faster than hopping dot by dot.
- **Before upgrading:** Test in a disposable profile with `DSH_HOME=/tmp/dsh-smoke dsh plugin --profile web add dsh-milestone` and inspect the `dsh --profile web --dump-config` output.
- **Tight screen space:** Switch from "fixed / draggable" in settings and move the orb to the bottom-left corner to avoid clashing with plugins that use the right panel.

## Alternatives
- DSH's built-in in-session search — no plugin needed for short sessions of a few dozen messages.
- Navigation plugins like `dsh-better-sidebar` — better suited if you need session-level navigation.
- Scanning session logs with `jq`/`grep` — the lightest option for a one-off "which session had this" lookup.

## Verdict summary
- ✅ **Use if:** You regularly open 50+ turn sessions and want per-turn TTFT/token visibility.
- ✅ **Use if:** In-session full-text search, persistent bookmarks, and `#msg=` links are part of your workflow.
- ❌ **Skip if:** Stability on the DSH `0.2.x`/`0.3` line is required in your profile; there is no verification evidence for those versions.
- ❌ **Skip if:** You work mostly in short sessions; the payoff won't justify the overhead.
