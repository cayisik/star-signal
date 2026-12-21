# dsh-status-rotator — Cosmetic plugin that customizes DSH's status line with 1533 phrases, themes, and animations

**Repo:** https://github.com/01Virex/dsh-status-rotator · **Language:** JavaScript · **License:** MIT

## What does it do?
Replaces the "Deep diving…" / "深度求索中…" text displayed while a turn runs in DSH Web with its own phrase bank. Offers 1533 phrases, 14 theme packs, typewriter effect, day/night gradients, danmaku, 5 appearance themes, and 4 whale tail animations. Preserves the host's elapsed timer and screen-reader announcement, changing only the text and visuals. What rotates on screen is just a status phrase—it produces no metrics, adds no functional value, and is purely cosmetic.

## Use cases
- Replacing the status line in personal DSH Web with humorous or literary phrases.
- Selecting Neon, Terminal, Candy, or Glitch themes for screen recordings and demos.
- Using different day/night palettes; switching to an after-hours preset via `schedule`.
- Showing progress in the tab title with templates such as `{phaseLabel} {elapsed}`.
- Keeping danmaku running in the background to reinforce a "working" feel.
- Providing packs, placeholders, or danmaku to other plugins via `ctx.statusRotator`.

## Pros
- **Extensive customization:** 14 packs, 5 themes, 4 tail motions, 18 placeholders (`{model}`, `{tps}`, `{pending}`, `{retry}`, `{tools}`…), `when` conditions, and weighted selection.
- **Active maintenance and release discipline:** 74 releases, v0.38.0; `.github/workflows` includes test, release, and phrase-bot workflows. 44 releases shipped in September 2026.
- **Settings page:** a real four-tab settings UI with instant apply, SSE hot reload, and ETag/If-Match conflict protection.
- **Community automation:** phrase submissions automatically turn from issue forms into PRs; star packs refresh weekly; 9 contributors and 123 closed PRs.
- **Respectful of the host:** reads the clock without modifying it, preserves `aria-live` announcements, supports `prefers-reduced-motion`, and pauses danmaku behind modals/masks.
- **MIT and on npm:** installs via `dsh plugin --profile web add dsh-status-rotator`; requires no privileged permissions.

## Cons
- **Purely cosmetic:** adds no tokens, speed, or accuracy; maintenance overhead is strictly for aesthetics.
- **Coupled to host DOM:** in 0.1.7 the line moved to the fold header, and in 0.2.0 to a separate `div[data-chat-running]` row; the plugin mimics both layouts. Every DSH UI change risks breakage; the README documents separate behavior for two host versions.
- **Size and resource cost:** repo is ~7.9 MB (150-frame SVG animations, GIFs). Danmaku is on by default; 12 concurrent bubbles and gradient animations consume battery/CPU on low-power machines.
- **Outbound network calls:** the phrase bank is fetched from jsDelivr every 6 hours by default; causes delays/errors on air-gapped networks unless disabled (`DSH_STATUS_ROTATOR_BANK_URL=off`).
- **Silent override:** if a `localStorage` override exists, `config.json` is silently ignored with only a console warning. The settings persistence bug (#146) is still open.
- **Security surface and rapid churn:** exposes a local HTTP config route (protected by same-origin + color allowlist) and sees frequent behavior changes on the 0.x release line.

## Repo health
- **Live (2026-12-03):** Stars: **241** · Forks: **7** · Open issues/PRs: **4** · Last push: 2026-12-01 · Latest release: **v0.38.0** (2026-10-26)
- Last commit: **November 3, 2026** · Stars: **220** · Open issues: **5** (3 issues + 2 PRs) · Latest release: **v0.38.0 (October 26, 2026)**, 74 releases total
- Assessment: **active** — weekly fixes and an automated release pipeline continue; however, open #146 is a real persistence bug and 2 phrase PRs are backed up.

## Best practices
- **Scenario:** Installation → **How to use:** `dsh plugin --profile web add dsh-status-rotator` on Web, `--profile desktop` on Desktop; restart the host after first install.
- **Scenario:** Gradual rollout → **How to use:** try `config.labelSource: "host"` first, then switch to `"phrases"` once the look settles; falls back to host text if the bank is empty.
- **Scenario:** Resource savings → **How to use:** turn off Danmaku under Status Texts → Appearance, keeping only gradient + typewriter; leave `whaleTailMotion` off.
- **Scenario:** Air-gapped network → **How to use:** set `DSH_STATUS_ROTATOR_BANK_URL=off` or `DSH_STATUS_ROTATOR_BANK_INTERVAL_MS=0` to keep bank updates completely local.
- **Scenario:** Backup → **How to use:** copy `$DSH_HOME/status-rotator/config.json`; if settings disappear after an upgrade, restore it and follow the release notes.

## Alternatives
- **DSH default status line** — zero risk, zero maintenance; you lose nothing functional.
- **dsh-whale-sway** — if you only want the tail animation; the plugin referenced in the README.
- **Theme/appearance plugins** — if you want to restyle the entire UI.
- **Your own small CSS** — a 7.9 MB plugin is overkill for a one-off color or font tweak.

## Verdict summary
- ✅ **Use if:** You want visual variety and humor in personal DSH Web and don't mind the animation overhead.
- ❌ **Skip if:** You work on a low-power machine or remote desktop; you upgrade DSH frequently; you expect functional info from the status line.
