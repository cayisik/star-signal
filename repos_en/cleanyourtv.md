# CleanYourTV (cleanyourtv) — Open-source toolkit that strips ads and telemetry from Android TV / Google TV over Wi-Fi and switches to an Apple TV-style home screen

**Repo:** https://github.com/Gathin23/cleanyourtv · **Language:** Python (tools) + Java/Kotlin (launcher) · **License:** MIT

## What does it do?
Uses Android TV and Google TV's open ADB bridge to disable (not delete) OEM ads, telemetry, and preinstalled apps via `pm disable-user`, replacing the home screen with its own ~572 KB launcher. You enable Developer Options on the TV and run it from a computer on the same Wi-Fi; no root, cables, or reset required, and a one-line `restore.sh` reverts every step. Its main draw: the repo ships tested "which packages to disable" lists for 433 TV models alongside a ready-made `PROMPT.md` to feed into a coding assistant—the agent does the work, and the knowledge comes from the community.

## Use cases
- Getting rid of a Google TV home screen packed with ads and recommendation rows.
- Speeding up an older/low-spec TV (targeting 1 GB RAM) and simplifying startup.
- Reducing the telemetry and ACR (viewing data) surface; verifiable audit via `privacy.py`.
- Disabling unnecessary bloatware on a new TV before full setup.
- Cleaning a distant relative's TV over Tailscale (a supported scenario).
- Setting up a themed, personal home screen (20+ themes, 34 add-ons, module cards).

## Pros
- **Model coverage:** 433 models / 114 brands, 434 folders under `examples/`; TCL leads with 81 lists, followed by Sony (49) and Xiaomi (42).
- **Lightweight launcher:** ~572 KB plain Java, no network permission, no background services, 31 languages, tuned for 1 GB RAM; genuinely replaces the heavy stock launcher.
- **Reversibility taken seriously:** `disable.sh` logs changes to `~/.cleanyourtv` before applying them, `restore.sh` brings stock back; "no-Home-left-behind" protection skips the stock launcher when applying lists.
- **Mature toolset:** pure Python ADB client (`tv.py`), Docker build support, `check.py` (post-firmware updates), `bench.py` / `trace.py` / `screendiff.py`, plus PowerShell counterparts.
- **Open and transparent:** MIT, no-root/no-flash; documented contribution and security workflows via `SECURITY.md`, `CONTRIBUTING.md`, `AGENTS.md`/`CLAUDE.md`; 412 press articles and READMEs in 5+ languages.
- **Fast maintenance:** daily commits, 11 releases, 2,004 merged PRs; community lists keep growing.

## Cons
- **ADB exposure:** port 5555 runs in plaintext; on some firmware, any device on the same network can get a shell. Forgetting to turn it off afterward leaves the TV exposed on your home network.
- **Soft-brick risk is real:** open issue #2516 (NOVA 32", CVTE) is stuck on the boot logo; closed #795 (Android 4.4.2) hung on "INICIALIZANDO". PCWorld also reports that both projects (cleanyourtv and tv-detox) have put some TVs into boot loops. Recovery often means a factory reset → loss of setup/settings and warranty disputes.
- **Assumes a computer + coding assistant:** no prebuilt APK; building the launcher requires JDK 17–22 and Android SDK 34. "15 minutes" only holds if everything goes smoothly.
- **Dependent on agent interpretation:** `PROMPT.md` is 20 KB and the README is 530 lines; if the agent picks the wrong package, you have to rely on the rollback log. High decision overhead for beginners.
- **Single-maintainer bottleneck + rapid growth:** 2,430 of 5,192 commits come from the maintainer; 133 open issues (266 including PRs). Firmware updates break lists; if contributor interest fades, there is a risk of it becoming an "AI-generated, abandoned project" (PCWorld's critique).
- **Scope limits:** Samsung (Tizen), LG (webOS), Roku, Vizio, and Hisense VIDAA are unsupported; Fire TV cannot swap Home (and even debloating fails on the 2015 box); some Chinese TCL models reject custom launchers.
- **Not all ads disappear:** in-app ads (YouTube, streaming services) remain; DNS only provides partial blocking.

## Repo health
- **Live (2026-12-03):** Stars: **62,691** · Forks: **8,305** · Open issues/PRs: **185** · Last push: 2026-12-01 · Latest release: **v3.6.0** (2026-11-20)
- Last commit: **November 4, 2026** · Stars: **52,167** · Open issues: **133** (266 = including PRs) · Latest release: **v3.3.0 (November 1, 2026)**, 11 total
- Created October 17, 2026 · 5,192 commits · 2,004 merged PRs · 6,636 forks · 3,256 files · ~71 MB · 434 model folders
- Assessment: **active** — daily development and real community contributions, though the repo is 19 days old and maintenance is nearly single-person; don't treat it as "mature."

## Best practices
- **Scenario:** Your TV is on the list → **How to use:** verify model/firmware with `tv.py --probe`, apply `examples/<model>/debloat.txt` via `disable.sh`; check header notes since the same model number can have different hardware variants.
- **Scenario:** Model is not listed → **How to use:** run `PROMPT.md` with your assistant, disable the packages the agent finds in small batches; then contribute your list back in `CONTRIBUTING.md` format.
- **Scenario:** Worried about losing Home → **How to use:** install the launcher first, verify with a HOME query that the new launcher is set as Home, and only then disable the stock launcher. On Google TV, don't disable `setupwraith` while a Wi-Fi network is saved; reconnect the network first.
- **Scenario:** Finished, locking down security → **How to use:** turn off USB/Network/Wireless debugging in Developer Options, reboot the TV, and verify `python3 tools/adb-closed.py <ip>` reports "closed"; if using Tailscale, don't expose the ADB port on your router.
- **Scenario:** After a firmware update → **How to use:** reapply the list with `check.py --fix`, reboot, and verify Home.
- **Scenario:** No computer/AI subscription → **How to use:** use TidyTV (phone-based, one-tap undo) or CleanMyTV; these are independent projects, so use at your own discretion.

## Alternatives
- **TidyTV** — works from a phone if you lack a computer and AI subscription; pulls lists from cleanyourtv.
- **tv-detox** — smaller, single-purpose prompt; less fragmented setup.
- **Universal Android Debloater (UAD)** — general Android debloater; lacks TV-specific lists, but well-known and mature.
- **Projectivy / AT4K / Kyu / FLauncher** — if you only want to swap the launcher; from the Play Store, no ADB needed.
- **ADB AppControl** — for those wanting manual control via a Windows GUI.
- **Pi-hole / AdGuard DNS** — network-level ad/tracker blocking; never touches the TV.
- **Google TV "Apps only mode"** — the official way to simplify the home screen without touching the launcher.

## Verdict summary
- ✅ **Use:** You own an Android/Google TV, are annoyed by ads and telemetry, are disciplined about toggling ADB on and off, and are willing to accept a potential factory reset—especially if your TV model is already ready in `examples/`.
- ❌ **Skip:** The device is your only or critical TV and you don't want to risk warranty/data loss; you don't have a computer or an AI subscription (look at TidyTV); you have a Samsung/LG/Roku/Vizio/Fire TV; you expect in-app ads to disappear; or you only want the "Apple TV look" (Projectivy is enough).
- ↻ **2026-12-03 check:** the repo is now 47 days old (launched Oct 17), release **v3.6.0** (Nov 20), **62,691** stars, 185 open issues/PRs. The "19 days old" note is stale; the "don't treat it as mature" assessment still stands.
