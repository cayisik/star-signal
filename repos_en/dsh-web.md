# dsh-web — Plugin suite turning the DSH Web GUI into a full workstation with a task board, cron automation, agent teams, and CDP browser view

**Repo:** https://github.com/zhu1090093659/dsh-web · **Language:** TypeScript · **License:** Apache-2.0

## What does it do?
A monorepo that extends DeepSeek Harness's web UI via the official profile mechanism without forking it. The `@linxin666/dsh-web-all` package installs ~20 plugins in a single command: a host-side task board (5 columns, cron/one-shot scheduling, subtask tree, GitHub Issues and phone pairing), "LiangShen" mode (minimal persona + code-driven tool calling), agent teams, a live CDP browser view in the right panel, a phone remote-access bridge, web SSH/SFTP, a token-cost dashboard, and a session archive. Themes, pets, and agent presets come from a separate distribution site (dsh-market.com), deliberately separating functional code from visual assets.

## Use cases
- **Overnight automation:** Cron-linked cards running on the Host even when the browser is closed; overnight maintenance jobs using sleep prevention (`caffeinate` / `systemd-inhibit`).
- **Breaking large tasks into subtasks:** 1–3 level subtask tree, parent cards spawning `subagent`s on their own, and concurrency limits (`runLaunchWidth`) for independent cards.
- **Issue-to-PR flow:** GitHub Issues sync where an agent picks up a bug as a card, fixes it, runs tests, and opens a PR.
- **Browser workflows:** Watching what the agent sees via the live CDP stream in the right panel, and testing forms and navigation with 11 browser tools.
- **Remote access:** Pairing from a phone via QR code to continue the same session, or connecting to a server via web terminal/SFTP.
- **Cost control:** Daily token consumption, provider balance tracking, and per-card spending circuit breakers via `spendBudgetTokens`.
- **Visual customization:** Try-on previews from the skin/pet/preset store without writing code, then applying what you like.

## Pros
- **Scheduler runs on the Host:** Card execution and cron triggers live in the `dsh web` backend and keep running even if the browser tab is closed. This is its key differentiator over frontend-polling boards and its strongest feature.
- **Does not fork DSH:** Uses the official profile/plugin mechanism; uninstalling leaves `dsh web` clean, and layers can be verified with `--dump-config`.
- **Modular installation:** Can be installed all at once or individually (`dsh-task-board`, `dsh-browser-view`, `dsh-ssh`, …); bundle IDs use a `web-ui-` prefix so they don't collide in the loader with standalone packages.
- **Solid engineering details:** Schema v7 transaction ledger, Fail-Closed PIN verification, Permission Gate, frozen handoff bundle (`<<<FREEZE`), and one session per running card.
- **Desktop client support:** Also installs into the `desktop` profile of official DeepSeek Harness Desktop, sharing the same `~/.dsh` directory as `dsh web`.
- **Mature release cadence:** 69 releases, latest v0.4.19 (November 16, 2026), daily commits; the README documents real installation pitfalls (pnpm `allowBuilds`, isolated linker, `minimumReleaseAge`) one by one.

## Cons
- **Heavy repo:** ~1.5 GB; building from source requires Node ≥24.9 + pnpm ≥9. Pulling the whole repo into agent context or CI cache is expensive.
- **Install fragility:** `allowBuilds` must be pre-written as a map for all three packages; using a list format causes a silent partial install (exit 0, but no `dsh.profile.bundles` entry). pnpm 11's release-age gate can also downgrade a fresh version to an older one.
- **Default-on remote access:** The phone bridge ships enabled over a public relay by default; turning it off if unused is up to you. SSH passwords/key passphrases are stored in `~/.dsh/dsh-ssh.json` with 0600 permissions, and commands may be resent on dropped connections.
- **Version pin:** Requires DSH `>= 0.2.2-rc.3`; won't load on older hosts and risks falling behind on a fast rc track.
- **Thin maintenance base:** Even with 100+ listed contributors, the surface area is huge (SSH, bridge, CDP, scheduler); debugging often requires digging into the Chinese package READMEs (English translations exist but lag behind).
- **No issue signal:** 0 open issues; issue tracking appears to have moved to Discord/QQ — reading "0 issues = no bugs" is misleading.
- **No independent benchmarks:** Most "enterprise-grade" claims come from the README; no load or performance tests are published.

## Repo health
- **Live (2026-12-03):** Stars: **10,720** · Forks: **654** · Open issues/PRs: **0** · Last push: 2026-12-03 · Latest release: **v0.4.22** (2026-11-24)
- Last commit: **November 17, 2026** (`1d0ee42`) · Stars: **10,484** · Open issues: **0** · Latest release: **v0.4.19 (November 16, 2026)**, 69 releases
- Founded: August 12, 2026 · ~1.5 GB · 100+ contributors · Apache-2.0 · DSH ≥ 0.2.2-rc.3
- Assessment: **very active** — multiple commits and releases per day; the risk is operational rather than technical (setup, defaults, and single-runner weight).

## Best practices
- **Scenario:** Initial setup → **How to use:** In a clean `web` profile, add the `allowBuilds` map (cloudflared, cpu-features, ssh2) to `pnpm-workspace.yaml`, then run `dsh plugin --profile web add @linxin666/dsh-web-all`; verify the layer with `dsh --profile web --dump-config` and fully restart `dsh web`.
- **Scenario:** Production security → **How to use:** Disable the relay if you don't use the phone bridge; isolate SSH credentials to a separate user account; pin workspace + permissions + model on cards and keep the Permission Gate enabled.
- **Scenario:** Overnight job → **How to use:** Schedule the card with `cron`, set `maxRuns` and `spendBudgetTokens` budgets, and enable sleep prevention; in the morning, read the card's `record-external-outcome` output. If a job runs at an unexpected hour, check relay/phone pairing first.
- **Scenario:** Single feature only → **How to use:** Install a single package like `@linxin666/dsh-task-board` or `@linxin666/dsh-ssh` instead of the full suite; because bundle IDs are deduplicated, switching to the full suite later won't conflict.
- **Scenario:** Agent context → **How to use:** Don't feed the entire repo; pass the relevant package's `README.zh.md` + `docs/plugins.md`, and verify the rest with `dsh --dump-config` output.

## Alternatives
- **DSH's individual plugins** — if you only want a notification or theme, installing the full suite is unnecessary weight.
- **dsh-TUI** — if you run long sessions in the terminal and value keyboard speed over a task board and phone bridge.
- **GitHub Issues + Actions** — if you want scheduled agent work kept outside Harness with no Host dependency.
- **Archived dsh-agent-conductor / DS-Bot** — narrower, single-purpose plugins for multi-agent orchestration.

## Verdict summary
- ✅ **Use:** If you want to turn DSH into an always-on workstation (scheduled cards, subtask trees, Issue→PR, phone/SSH access) and are willing to accept the initial setup friction.
- ❌ **Skip:** If you are considering installing the full suite for a single small feature; don't want to deal with the default-open relay and broad permission surface; or are put off by the repo size and Chinese-first docs.
